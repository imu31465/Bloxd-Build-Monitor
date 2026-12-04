export const id = 104;
export const ids = [104, 120];
export const modules = {
    6646: (ss, ds, xs) => {
      xs.d(ds, {
        b: () => Fs,
        e: () => is
      });
      var fs = xs(1311),
        Bs = xs.n(fs),
        Gs = xs(66),
        Ys = xs(1418),
        Xs = xs(6648),
        rs = xs(2307),
        Es = xs(3847),
        qs = xs(6652),
        Ns = xs(1518);
      const Ks = new WeakMap;
      let ws = 0;

      function Ls(ss) {
        let ds = Ks.get(ss);
        return void 0 === ds && (ds = ws++, Ks.set(ss, ds)), ds
      }

      function Vs(ss) {
        let {
          piece: ds
        } = ss;
        return "space" === ds.kind ? (0, Ns.jsx)(Ns.Fragment, {
          children: ds.text
        }) : (0, Ns.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${ds.delayMs}ms`
          },
          children: (0, Ns.jsx)(Xs.d, {
            text: "icon" === ds.kind ? `[[${ds.icon}]]` : ds.text
          })
        })
      }

      function Fs(ss) {
        let {
          display: ds
        } = ss;
        const {
          selectedLanguage: xs
        } = (0, Ys.I)(), fs = (0, Gs.useMemo)((() => (0, qs.b)((0, qs.d)(ds).plan.pieces)), [ds, xs.code]);
        return (0, Ns.jsxs)("div", {
          className: Bs()("Dialogue", {
            DialogueAnimateIn: !1 !== ds.animateIn
          }),
          children: [ds.speakerName && (0, Ns.jsx)(rs.e, {
            text: ds.speakerName,
            className: "DialogueSpeaker"
          }), (0, Ns.jsx)("p", {
            className: "DialogueLine",
            children: fs.map(((ss, ds) => 1 === ss.length && "space" === ss[0].kind ? ss[0].text : (0, Ns.jsx)("span", {
              className: "DialogueGlue",
              children: ss.map(((ss, ds) => (0, Ns.jsx)(Vs, {
                piece: ss
              }, ds)))
            }, ds)))
          })]
        })
      }
      const is = (0, Gs.memo)((function() {
        const ss = (0, Es.g)("dialogue");
        return (0, Ns.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: ss && (0, Ns.jsx)(Fs, {
            display: ss
          }, Ls(ss))
        })
      }))
    },
    6512: (ss, ds, xs) => {
        xs.r(ds), xs.d(ds, {
          default: () => JB
        });
        var fs = xs(66),
          Bs = xs(1311),
          Gs = xs.n(Bs),
          Ys = xs(1854),
          Xs = xs(1861),
          rs = xs(16),
          Es = xs(88),
          qs = xs(6514),
          Ns = xs(6530),
          Ks = xs(6539),
          ws = xs(5689),
          Ls = xs(1518);
        const Vs = "/textures/docs/icons";

        function Fs(ss) {
          let {
            name: ds,
            isTinted: xs,
            className: fs,
            style: Bs
          } = ss;
          const Ys = `${Vs}/${ds}.png`;
          return xs ? (0, Ls.jsxs)("span", {
            className: Gs()("DocsPixelIcon", "Tinted", fs),
            "aria-hidden": "true",
            style: Bs,
            children: [(0, Ls.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${Ys}")`,
                WebkitMaskImage: `url("${Ys}")`
              }
            }), (0, Ls.jsx)("img", {
              src: Ys,
              alt: ""
            })]
          }) : (0, Ls.jsx)("img", {
            className: Gs()("DocsPixelIcon", fs),
            src: Ys,
            alt: "",
            "aria-hidden": "true",
            style: Bs
          })
        }
        const is = 1500;

        function Os() {
          const [ss, ds] = (0, fs.useState)(null);
          (0, fs.useEffect)((() => {
            if (null === ss) return;
            const xs = setTimeout((() => {
              ds(null)
            }), is);
            return () => {
              clearTimeout(xs)
            }
          }), [ss]);
          return [ss, ss => {
            (0, ws.e)(ss).then((() => {
              ds({
                text: ss,
                failed: !1
              })
            }), (xs => {
              console.error("Could not copy to the clipboard", xs), ds({
                text: ss,
                failed: !0
              })
            }))
          }]
        }

        function ps(ss) {
          let {
            text: ds,
            label: xs,
            className: fs
          } = ss;
          const [Bs, Ys] = Os(), Xs = !1 === (null === Bs || void 0 === Bs ? void 0 : Bs.failed);
          return (0, Ls.jsxs)("button", {
            type: "button",
            className: Gs()("DocsCopyButton", fs, {
              Copied: Xs
            }),
            title: "Copy to clipboard",
            "aria-label": xs ? void 0 : `Copy ${ds}`,
            onClick: ss => {
              ss.stopPropagation(), Ys(ds)
            },
            children: [(0, Ls.jsx)(Fs, {
              name: Xs ? "check" : "copy"
            }), xs && (0, Ls.jsx)("span", {
              children: Xs ? "Copied" : null !== Bs && void 0 !== Bs && Bs.failed ? "Copy failed" : xs
            })]
          })
        }
        qs.b.registerLanguage("javascript", Ns.b), qs.b.registerLanguage("typescript", Ks.d);
        const us = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          gs = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          es = 24;

        function Rs(ss) {
          let {
            code: ds,
            lang: xs,
            compact: Bs = !1
          } = ss;
          const Ys = (0, fs.useMemo)((() => function(ss, ds) {
              const xs = us[ds];
              return xs ? qs.b.highlight(ss, {
                language: xs
              }).value : ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(ds, xs)), [ds, xs]),
            Xs = ds.split("\n").length,
            rs = !Bs && Xs > es + 6,
            [Es, Ns] = (0, fs.useState)(!1),
            Ks = us[xs];
          return (0, Ls.jsxs)("div", {
            className: Gs()("DocsCodeBlock", {
              Compact: Bs,
              Collapsed: rs && !Es
            }),
            children: [!Bs && (0, Ls.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Ls.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: Ks ? gs[Ks] : "Text"
              }), (0, Ls.jsx)(ps, {
                text: ds,
                label: "Copy"
              })]
            }), (0, Ls.jsx)("pre", {
              children: (0, Ls.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: Ys
                }
              })
            }), rs && (0, Ls.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": Es,
              onClick: () => {
                Ns(!Es)
              },
              children: [(0, Ls.jsx)(Fs, {
                name: Es ? "chevron-up" : "chevron-down"
              }), Es ? "Show less" : `Show all ${Xs} lines`]
            })]
          })
        }
        var Ss = xs(6566);
        var bs = xs(6547);
        const Ws = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function cs(ss) {
          const ds = new Map;
          let xs, fs = [],
            Bs = !1;
          const Gs = () => {
            xs && ds.set(xs.name, xs.lines.join("\n").trimEnd())
          };
          for (const Ys of ss.split("\n")) {
            const ss = Ys.match(Ws);
            Bs || Ys.startsWith("/*") ? (Bs || (Gs(), xs = void 0), fs.push(Ys), Bs = !Ys.includes("*/")) : ss ? (Gs(), xs = {
              name: ss[1],
              lines: [...fs, Ys]
            }, fs = []) : xs && (Ys.startsWith(" ") || Ys.startsWith("\t") || /^[}\])|]/.test(Ys)) ? xs.lines.push(Ys) : xs && "" !== Ys.trim() && (Gs(), xs = void 0)
          }
          return Gs(), ds
        }

        function Hs(ss) {
          return "methods" === ss || "callbacks" === ss || "settings" === ss
        }
        const vs = {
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
              setterSnippet: (ss, ds) => `api.setClientOption(playerId, "${ss}", ${ds})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (ss, ds) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${ss}", ${ds})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (ss, ds) => `api.setMobSetting(mobId, "${ss}", ${ds})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (ss, ds) => `api.setVehicleSetting(vehicleId, "${ss}", ${ds})`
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
          Us = {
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

        function Ts(ss) {
          return ss.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function ys(ss) {
          let ds = !1;
          return ss.split("\n").map((ss => (ss.startsWith("```") && (ds = !ds), !ds && /^#{3,} /.test(ss) ? ss.slice(1) : ss))).join("\n")
        }

        function Zs(ss) {
          return "readme" === ss ? "getting-started" : Ts(ss)
        }
        const Cs = "## Glossary of Referenced Types";
        const As = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...bs.b.flatMap((ss => {
            const ds = {
              id: ss.id,
              slug: Zs(ss.id),
              title: ss.title,
              markdown: ss.content,
              ...vs[ss.id]
            };
            if ("readme" === ss.id) return function(ss) {
              const ds = ss.markdown.indexOf(Cs),
                xs = ss.markdown.indexOf("\n```", ds),
                fs = ss.markdown.indexOf("\n```", xs + 1);
              if (-1 === ds || -1 === xs || -1 === fs) throw new Error(`Getting started has no "${Cs}" section with a code block`);
              const Bs = ss.markdown.slice(ds + 31, xs).trim(),
                Gs = [...cs(ss.markdown.slice(ss.markdown.indexOf("\n", xs + 1) + 1, fs))].map((ss => {
                  let [ds, xs] = ss;
                  return `## ${ds}\n\n\`\`\`ts\n${xs}\n\`\`\`\n`
                })),
                Ys = ss.markdown.slice(ss.markdown.indexOf("\n", fs + 1) + 1);
              return [{
                ...ss,
                markdown: `${ss.markdown.slice(0,ds)}${Ys}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${Bs}\n\n${Gs.join("\n")}`
              }]
            }(ds);
            if ("howTo" === ss.id) {
              const {
                parent: ss,
                guides: xs
              } = function(ss) {
                const [ds, ...xs] = ss.markdown.split(/^(?=## )/m), fs = [ds], Bs = [];
                for (const Ys of xs) {
                  var Gs;
                  const ds = Ys.indexOf("\n"),
                    xs = Ys.slice(3, ds).trim(),
                    Xs = Ys.slice(ds + 1);
                  if (!Xs.includes("```")) {
                    fs.push(Ys);
                    continue
                  }
                  const rs = null !== (Gs = Us[xs]) && void 0 !== Gs ? Gs : {
                    icon: "lightbulb",
                    summary: `How to use ${xs.toLowerCase()} in World Code.`
                  };
                  Bs.push({
                    id: `${ss.id}${xs.split(/[^A-Za-z0-9]+/).map((ss=>ss.charAt(0).toUpperCase()+ss.slice(1))).join("")}`,
                    slug: `${ss.slug}-${Ts(xs)}`,
                    title: xs,
                    layout: "article",
                    sourceAnchor: (0, Ss.v)(xs),
                    markdown: `# ${xs}\n\n${ys(Xs)}`,
                    ...rs
                  })
                }
                return {
                  parent: {
                    ...ss,
                    markdown: fs.join(""),
                    childPageIds: Bs.map((ss => ss.id))
                  },
                  guides: Bs
                }
              }(ds);
              return [ss, ...xs]
            }
            return [ds]
          }))],
          zs = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...As.filter((ss => void 0 !== ss.sourceAnchor)).map((ss => ss.id))]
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

        function as(ss) {
          return As.find((ds => ds.id === ss))
        }
        const ls = new Map;

        function os(ss) {
          let ds = ls.get(ss.id);
          return ds || (ds = (0, Ss.C)(ss.markdown, "changelog" === ss.layout ? 3 : 2), ls.set(ss.id, ds)), ds
        }

        function ms(ss, ds) {
          return os(ss).sections.some((ss => ss.heading.anchor === ds || ss.blocks.some((ss => "heading" === ss.kind && ss.anchor === ds))))
        }

        function Is(ss) {
          const [ds, ...xs] = ss.replace(/^#/, "").split("-"), fs = As.find((ss => ss.id === ds));
          if (!fs) return null;
          const Bs = xs.length > 0 ? (0, Ss.v)(xs.join("-")) : "";
          for (const Ys of null !== (Gs = fs.childPageIds) && void 0 !== Gs ? Gs : []) {
            var Gs;
            const ss = as(Ys);
            if (ss.sourceAnchor === Bs) return {
              page: ss,
              anchor: ""
            };
            if (ms(ss, Bs)) return {
              page: ss,
              anchor: Bs
            }
          }
          return {
            page: fs,
            anchor: Bs
          }
        }
        const Qs = {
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

        function ks(ss, ds) {
          let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const fs = ds.slug ? `${ss}/${ds.slug}` : ss;
          return xs ? `${fs}#${xs}` : fs
        }
        var Ps = xs(6570);
        const ns = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          Ms = new Set(["GameApi", "Console", "_TypeOf"]),
          ts = 4;

        function hs(ss) {
          let ds = ss.length;
          for (; ds > 0 && "" === ss[ds - 1].trim();) ds--;
          return ss.slice(0, ds)
        }

        function Ds(ss) {
          var ds;
          const xs = hs(ss);
          if (null === (ds = xs.at(-1)) || void 0 === ds || !ds.trimEnd().endsWith("*/")) return {
            lines: xs,
            doc: ""
          };
          const fs = xs.findLastIndex((ss => ss.startsWith("/**")));
          return -1 === fs ? {
            lines: xs,
            doc: ""
          } : {
            lines: hs(xs.slice(0, fs)),
            doc: xs.slice(fs).join("\n")
          }
        }

        function sj(ss) {
          var ds;
          const xs = ss.split("\n"),
            fs = xs.flatMap(((ss, ds) => ns.test(ss) ? [ds] : []));
          let Bs = Ds(xs.slice(0, null !== (ds = fs[0]) && void 0 !== ds ? ds : xs.length)).doc;
          return fs.map(((ss, ds) => {
            var Gs;
            const Ys = Ds(xs.slice(ss, null !== (Gs = fs[ds + 1]) && void 0 !== Gs ? Gs : xs.length)),
              Xs = {
                name: xs[ss].match(ns)[1],
                doc: Bs,
                lines: Ys.lines
              };
            return Bs = Ys.doc, Xs
          }))
        }

        function jj(ss) {
          var ds;
          const xs = ss.match(/^readonly \[([\s\S]*)\]$/);
          return xs ? null !== (ds = xs[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== ds ? ds : [] : null
        }

        function dj(ss) {
          if (!ss.startsWith("{") || !ss.endsWith("}")) return null;
          const ds = {
              keys: [],
              values: []
            },
            xs = ss => {
              const xs = ss.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              xs && (ds.keys.push(xs[1].startsWith('"') ? xs[1] : `"${xs[1]}"`), ds.values.push(xs[2].trim()))
            };
          let fs = 0,
            Bs = "";
          for (const Gs of ss.slice(1, -1)) "{[(".includes(Gs) ? fs++ : "}])".includes(Gs) && fs--, ";" === Gs && 0 === fs ? (xs(Bs), Bs = "") : Bs += Gs;
          return xs(Bs), ds
        }

        function xj(ss) {
          return ss.length > ts ? `\n\t| ${ss.join("\n\t| ")}` : ss.join(" | ")
        }

        function fj(ss, ds) {
          const xs = function(ss, ds) {
            return ss.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((ss, xs) => {
              var fs;
              const Bs = null === (fs = ds.get(xs)) || void 0 === fs ? void 0 : fs.object;
              return Bs ? xj(Bs.values) : ss
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((ss, xs) => {
              var fs, Bs;
              const Gs = null === (fs = ds.get(xs)) || void 0 === fs || null === (Bs = fs.object) || void 0 === Bs ? void 0 : Bs.values.map(jj);
              return null !== Gs && void 0 !== Gs && Gs.every((ss => null !== ss)) ? xj([...new Set(Gs.flat())]) : ss
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((ss, xs) => {
              var fs;
              const Bs = null === (fs = ds.get(xs)) || void 0 === fs ? void 0 : fs.members;
              return Bs ? xj(Bs) : ss
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((ss, xs) => {
              var fs;
              const Bs = null === (fs = ds.get(xs)) || void 0 === fs ? void 0 : fs.object;
              return Bs ? xj(Bs.keys) : ss
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((ss, xs) => {
              var fs, Bs;
              return null !== (fs = null === (Bs = ds.get(xs)) || void 0 === Bs ? void 0 : Bs.text) && void 0 !== fs ? fs : ss
            }))
          }(ss.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), ds);
          return [ss.doc, xs].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function Jj(ss) {
          const ds = sj(ss),
            xs = function(ss) {
              const ds = new Map,
                xs = ss.find((ss => "_TypeOf" === ss.name));
              let fs = null;
              const Bs = () => {
                if (fs) {
                  const ss = fs.lines.join("\n");
                  ds.set(fs.name, {
                    text: ss,
                    members: jj(ss),
                    object: dj(ss)
                  })
                }
              };
              for (const Gs of xs.lines.slice(1, -1)) {
                const ss = Gs.match(/^\t([\w$]+): (.+)$/);
                ss ? (Bs(), fs = {
                  name: ss[1],
                  lines: [ss[2]]
                }) : fs && fs.lines.push(Gs.replace(/^\t/, ""))
              }
              return Bs(), ds
            }(ds),
            fs = new Map;
          for (const Bs of ds) Ms.has(Bs.name) || fs.has(Bs.name) || fs.set(Bs.name, fj(Bs, xs));
          return fs
        }
        let Bj, Gj, Yj;

        function Xj() {
          return Gj ??= function(ss) {
            const ds = sj(ss).find((ss => "GameApi" === ss.name)),
              xs = new Map,
              fs = ds.lines;
            for (let Gs = 0; Gs < fs.length; Gs++) {
              var Bs;
              if (!fs[Gs].trimStart().startsWith("/**")) continue;
              const ss = Gs;
              for (; Gs < fs.length && !fs[Gs].includes("*/");) Gs++;
              const ds = null === (Bs = fs[Gs + 1]) || void 0 === Bs ? void 0 : Bs.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!ds) continue;
              let Ys = null;
              const Xs = [];
              let rs = "description",
                Es = !1;
              for (const xs of fs.slice(ss, Gs + 1).join("\n").split("\n").map((ss => ss.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const ss = xs.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                ss ? (Ys = ss[1].trim(), rs = "deprecation") : xs.startsWith("@") ? (rs = "otherTag", Es = !0) : "" === xs.trim() ? Es || (rs = "description", Xs.push(xs)) : "deprecation" !== rs || /^[A-Z]/.test(xs.trim()) ? "otherTag" !== rs && (rs = "description", Xs.push(xs)) : Ys = `${Ys} ${xs.trim()}`.trim()
              }
              xs.set(ds[1], {
                deprecation: Ys,
                description: Xs.join("\n").trim()
              })
            }
            return xs
          }(Ps.default), Gj
        }

        function rj() {
          if (!Yj) {
            Yj = new Map;
            for (const ss of As) {
              const ds = (0, Ss.y)(os(ss)).flatMap((ss => ss.blocks));
              for (const ss of (0, Ss.k)(ds))
                if ("ts" === ss.lang || "typescript" === ss.lang)
                  for (const [ds, xs] of cs(ss.code)) Yj.set(ds, xs)
            }
            for (const [ss, ds] of(Bj ??= Jj(Ps.default), Bj)) Yj.has(ss) || Yj.set(ss, ds)
          }
          return Yj
        }
        const Ej = {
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
        let qj;

        function Nj() {
          if (!qj) {
            qj = new Map;
            for (const ss of As)
              if (Hs(ss.layout))
                for (const ds of os(ss).sections) qj.has(ds.heading.text) || qj.set(ds.heading.text, {
                  pageId: ss.id,
                  anchor: ds.heading.anchor
                })
          }
          return qj
        }

        function Kj(ss) {
          const ds = ss.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return ds ? Nj().get(ds[1]) : void 0
        }
        var wj = xs(1515);
        const Lj = (0, fs.createContext)("/docs"),
          Vj = (0, fs.createContext)(null),
          Fj = (0, fs.createContext)(!1),
          ij = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function Oj(ss) {
          const ds = ss.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return ds ? ds[1] : null
        }

        function pj(ss) {
          let {
            colour: ds
          } = ss;
          return (0, Ls.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: ds
            },
            "aria-hidden": "true"
          })
        }

        function uj(ss) {
          const ds = [];
          let xs = 0;
          for (const fs of ss.matchAll(ij)) ds.push(ss.slice(xs, fs.index), (0, Ls.jsx)(pj, {
            colour: fs[0]
          }), fs[0]), xs = fs.index + fs[0].length;
          return ds.push(ss.slice(xs)), ds
        }

        function gj(ss) {
          let {
            href: ds,
            children: xs
          } = ss;
          const Bs = (0, fs.useContext)(Lj);
          if (ds.startsWith("#")) {
            const ss = Is(ds);
            if (ss) return (0, Ls.jsx)(Ys.b, {
              to: ks(Bs, ss.page, ss.anchor),
              children: (0, Ls.jsx)(Fj.Provider, {
                value: !0,
                children: xs
              })
            })
          }
          return (0, Ls.jsx)("a", {
            href: ds,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Ls.jsx)(Fj.Provider, {
              value: !0,
              children: xs
            })
          })
        }

        function ej(ss) {
          let {
            code: ds
          } = ss;
          const xs = (0, fs.useContext)(Lj);
          if ((0, fs.useContext)(Fj)) return (0, Ls.jsx)("code", {
            className: "DocsInlineCode",
            children: ds
          });
          if (rj().has(ds)) return (0, Ls.jsx)(Wj, {
            type: ds
          });
          const Bs = Kj(ds);
          if (Bs) return (0, Ls.jsx)(Ys.b, {
            className: "DocsInlineCode DocsSymbolLink",
            to: ks(xs, as(Bs.pageId), Bs.anchor),
            children: ds
          });
          const Gs = Oj(ds);
          return (0, Ls.jsxs)("code", {
            className: "DocsInlineCode",
            children: [Gs && (0, Ls.jsx)(pj, {
              colour: Gs
            }), ds]
          })
        }

        function Rj(ss) {
          let {
            text: ds
          } = ss;
          const xs = [];
          let Bs = 0;
          for (const fs of ds.matchAll(Ss.f)) {
            fs.index > Bs && xs.push(...uj(ds.slice(Bs, fs.index)));
            const [, ss, Gs, Ys, Xs, rs] = fs;
            ss ? xs.push((0, Ls.jsx)(ej, {
              code: (0, Ss.o)(ss, Gs)
            })) : Ys ? xs.push((0, Ls.jsx)("strong", {
              children: (0, Ls.jsx)(Rj, {
                text: Ys
              })
            })) : xs.push((0, Ls.jsx)(gj, {
              href: rs,
              children: (0, Ls.jsx)(Rj, {
                text: Xs
              })
            })), Bs = fs.index + fs[0].length
          }
          return Bs < ds.length && xs.push(...uj(ds.slice(Bs))), (0, Ls.jsx)(Ls.Fragment, {
            children: xs.map(((ss, ds) => (0, Ls.jsx)(fs.Fragment, {
              children: ss
            }, ds)))
          })
        }
        const Sj = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          bj = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function Wj(ss) {
          let {
            type: ds
          } = ss;
          const xs = rj(),
            Bs = [];
          for (const fs of ds.trim().matchAll(Sj)) {
            const [ss, ds, Gs, Ys, Xs] = fs;
            ds ? Bs.push((0, Ls.jsx)("span", {
              className: "DocsTypeString",
              children: ss
            })) : Gs && xs.has(Gs) ? Bs.push((0, Ls.jsx)(Uj, {
              name: Gs,
              definition: xs.get(Gs)
            })) : Gs ? Bs.push((0, Ls.jsx)("span", {
              className: bj.has(Gs) ? "DocsTypeKeyword" : "DocsTypeName",
              children: ss
            })) : Ys ? Bs.push((0, Ls.jsx)("span", {
              className: "DocsTypeNumber",
              children: ss
            })) : Xs ? Bs.push(" ") : Bs.push((0, Ls.jsx)("span", {
              className: "DocsTypePunctuation",
              children: ss
            }))
          }
          return (0, Ls.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: Bs.map(((ss, ds) => (0, Ls.jsx)(fs.Fragment, {
              children: ss
            }, ds)))
          })
        }
        const cj = 480,
          Hj = 6;
        let vj = 0;

        function Uj(ss) {
          let {
            name: ds,
            definition: xs
          } = ss;
          const Bs = (0, fs.useContext)(Lj),
            Gs = Ej[ds],
            Xs = (0, fs.useRef)(null),
            rs = (0, fs.useRef)(null),
            qs = (0, fs.useRef)(null),
            [Ns, Ks] = (0, fs.useState)(!1),
            [ws, Vs] = (0, fs.useState)(null),
            is = (0, fs.useRef)(),
            Os = (0, fs.useContext)(Vj),
            [ps] = (0, fs.useState)((() => "DocsTypePopover-" + vj++)),
            us = () => {
              clearTimeout(is.current), Ks(!0)
            },
            gs = () => {
              clearTimeout(is.current), is.current = setTimeout((() => {
                Ks(!1)
              }), 120)
            };
          return (0, fs.useEffect)((() => {
            if (!Ns) return;
            const ss = ss => {
              if ("Escape" === ss.key) {
                var ds, xs;
                if (null !== (ds = rs.current) && void 0 !== ds && ds.contains(document.activeElement)) null === (xs = Xs.current) || void 0 === xs || xs.focus();
                Ks(!1)
              }
            };
            return document.addEventListener("keydown", ss), () => {
              document.removeEventListener("keydown", ss)
            }
          }), [Ns]), (0, fs.useEffect)((() => () => {
            clearTimeout(is.current)
          }), []), (0, fs.useLayoutEffect)((() => {
            if (!Ns || !Xs.current || !rs.current) return void Vs(null);
            const ss = Xs.current.getBoundingClientRect(),
              ds = rs.current.offsetHeight,
              xs = Math.min(cj, window.innerWidth - 32),
              fs = Math.min(Math.max(16, ss.left), window.innerWidth - xs - 16),
              Bs = ss.bottom + Hj + ds < window.innerHeight;
            Vs({
              left: fs,
              top: Bs ? ss.bottom + Hj : Math.max(16, ss.top - Hj - ds)
            })
          }), [Ns]), (0, Ls.jsxs)(Ls.Fragment, {
            children: [(0, Ls.jsx)("button", {
              type: "button",
              ref: Xs,
              className: "DocsTypeLink",
              "aria-expanded": Ns,
              "aria-describedby": Ns ? ps : void 0,
              onMouseEnter: us,
              onMouseLeave: gs,
              onFocus: us,
              onBlur: gs,
              onKeyDown: ss => {
                "Tab" === ss.key && !ss.shiftKey && qs.current && (ss.preventDefault(), qs.current.focus())
              },
              onClick: us,
              children: ds
            }), Ns && (0, Es.createPortal)((0, Ls.jsxs)("span", {
              ref: rs,
              id: ps,
              className: "DocsTypePopover",
              role: "tooltip",
              style: ws ? {
                left: ws.left,
                top: ws.top,
                maxWidth: cj
              } : {
                visibility: "hidden"
              },
              onMouseEnter: us,
              onMouseLeave: gs,
              onFocus: us,
              onBlur: gs,
              children: [(0, Ls.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Ls.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: ds
                }), Gs && (0, Ls.jsxs)(Ys.b, {
                  ref: qs,
                  className: "DocsTypePopoverLink",
                  to: ks(Bs, as(Gs)),
                  onClick: () => {
                    Ks(!1)
                  },
                  onKeyDown: ss => {
                    if ("Tab" === ss.key) {
                      var ds;
                      if (ss.preventDefault(), ss.shiftKey || !Xs.current || ! function(ss, ds) {
                          const xs = [...document.querySelectorAll(wj.b)],
                            fs = xs.slice(xs.indexOf(ss) + 1).find((ss => ss.getClientRects().length > 0 && !(null !== ds && void 0 !== ds && ds.contains(ss))));
                          return null === fs || void 0 === fs || fs.focus(), void 0 !== fs
                        }(Xs.current, rs.current)) null === (ds = Xs.current) || void 0 === ds || ds.focus();
                      ss.shiftKey || Ks(!1)
                    }
                  },
                  children: [as(Gs).title, (0, Ls.jsx)(Fs, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Ls.jsx)(Rs, {
                lang: "ts",
                code: xs,
                compact: !0
              })]
            }), null !== Os && void 0 !== Os ? Os : document.body)]
          })
        }
        var Tj = xs(856),
          yj = xs(6577),
          Zj = xs(6579),
          Cj = xs(6583);
        const Aj = {
          progressBar: {
            yf: 30,
            Zf: .075,
            Cf: 5,
            Af: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            lf: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Qf: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            kf: !0,
            scale: 3,
            rotation: 15,
            Pf: !1
          },
          gravityBar: {
            yf: 30,
            Mf: .25,
            tf: 3,
            hf: .8,
            gravity: 1,
            Df: 1.5,
            sJ: 8,
            jJ: 4,
            Af: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            xJ: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            JJ: 5,
            BJ: 1200,
            GJ: .15,
            YJ: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var zj = xs(447),
          aj = xs(2342);

        function lj(ss) {
          return ss.startsWith("fa-")
        }
        const oj = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          mj = {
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

        function Ij(ss) {
          return "string" === typeof ss ? "text" : "entityName" in ss || "translationKey" in ss ? "other" : (0, zj.Qb)(ss) ? "progressBar" : (0, zj.Nb)(ss) ? "keyBinding" : "icon" in ss ? "icon" : "str" in ss && "string" === typeof ss.str ? "text" : "other"
        }
        const Qj = [{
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
          kj = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...Qj],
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
                options: aj.k
              },
              isRequired: !0
            }, ...Qj],
            other: []
          };

        function Pj(ss) {
          return "string" === typeof ss ? {
            str: ss
          } : ss
        }

        function nj(ss, ds) {
          let xs = Pj(ss);
          for (const fs of ds) xs = xs && "object" === typeof xs ? xs[fs] : void 0;
          return xs
        }

        function Mj(ss, ds, xs) {
          const fs = (ss, Bs) => {
            var Gs;
            const Ys = ds[Bs],
              Xs = {
                ...ss
              };
            if (Bs === ds.length - 1) return void 0 === xs ? delete Xs[Ys] : Xs[Ys] = xs, Xs;
            const rs = fs(null !== (Gs = ss[Ys]) && void 0 !== Gs ? Gs : {}, Bs + 1);
            return 0 === Object.keys(rs).length ? delete Xs[Ys] : Xs[Ys] = rs, Xs
          };
          return function(ss) {
            const ds = Object.keys(ss);
            return "string" === typeof ss.str && 1 === ds.length ? ss.str : ss
          }(fs(Pj(ss), 0))
        }

        function tj(ss, ds) {
          const xs = Ij(ss),
            fs = kj[xs].find((ss => ss.path.join(".") === ds.join("."))),
            Bs = null !== fs && void 0 !== fs && fs.isRequired && "other" !== xs ? nj(mj[xs], ds) : void 0;
          return Mj(ss, ds, Bs)
        }

        function hj(ss) {
          switch (Ij(ss)) {
            case "text":
              return String(nj(ss, ["str"]));
            case "icon":
              return String(nj(ss, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(nj(ss,["progress"])))}%`;
            case "keyBinding":
              return String(nj(ss, ["action"]));
            case "other":
              return JSON.stringify(ss)
          }
        }
        const Dj = /^[A-Za-z_$][\w$]*$/;

        function sd(ss) {
          if (Array.isArray(ss)) return `[${ss.map(sd).join(", ")}]`;
          if (ss && "object" === typeof ss) {
            const ds = Object.entries(ss).map((ss => {
              let [ds, xs] = ss;
              return `${Dj.test(ds)?ds:JSON.stringify(ds)}: ${sd(xs)}`
            }));
            return 0 === ds.length ? "{}" : `{ ${ds.join(", ")} }`
          }
          return JSON.stringify(ss)
        }

        function jd(ss) {
          const ds = ss.map(sd),
            xs = `[${ds.join(", ")}]`;
          return xs.length <= 60 ? xs : `[\n${ds.map((ss=>`    ${ss},`)).join("\n")}\n]`
        }
        const dd = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function xd(ss) {
          let ds = "";
          for (let Bs = 0; Bs < ss.length; Bs++) {
            const Gs = ss[Bs];
            if ("\\" === Gs) {
              var xs;
              const fs = null !== (xs = ss[Bs + 1]) && void 0 !== xs ? xs : "";
              ds += "'" === fs ? "'" : Gs + fs, Bs++
            } else if ('"' === Gs) ds += '\\"';
            else {
              var fs;
              ds += null !== (fs = dd[Gs]) && void 0 !== fs ? fs : Gs
            }
          }
          return `"${ds}"`
        }

        function fd(ss) {
          if ("string" === typeof ss) return !0;
          if (!ss || "object" !== typeof ss || Array.isArray(ss)) return !1;
          const ds = ss;
          return "ProgressBar" === ds.type ? "number" === typeof ds.progress : "StyledKeyBinding" === ds.type ? aj.k.includes(ds.action) : "string" === typeof ds.icon || "string" === typeof ds.str || "string" === typeof ds.entityName || "string" === typeof ds.translationKey
        }

        function Jd(ss) {
          let ds;
          try {
            ds = function(ss) {
              let ds = "",
                xs = "",
                fs = 0;
              const Bs = () => {
                ds += xs.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), xs = ""
              };
              for (; fs < ss.length;) {
                const Gs = ss.slice(fs).search(/["'`]|\/\//);
                if (-1 === Gs) {
                  xs += ss.slice(fs);
                  break
                }
                xs += ss.slice(fs, fs + Gs);
                const Ys = fs + Gs,
                  Xs = ss[Ys];
                if ("/" === Xs) {
                  const ds = ss.indexOf("\n", Ys);
                  fs = -1 === ds ? ss.length : ds;
                  continue
                }
                if (Bs(), "`" === Xs) throw new Error("Use quotes rather than template strings.");
                let rs = Ys + 1;
                for (; rs < ss.length && ss[rs] !== Xs;) rs += "\\" === ss[rs] ? 2 : 1;
                if (rs >= ss.length) throw new Error("A string is missing its closing quote.");
                const Es = ss.slice(Ys + 1, rs);
                ds += xd(Es), fs = rs + 1
              }
              return Bs(), JSON.parse(ds)
            }(ss.trim())
          } catch (fs) {
            return {
              parts: null,
              error: fs instanceof SyntaxError ? "This isn't a valid array yet." : fs.message
            }
          }
          if (!Array.isArray(ds)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const xs = ds.findIndex((ss => !fd(ss)));
          return -1 !== xs ? {
            parts: null,
            error: `Part ${xs+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: ds,
            error: null
          }
        }
        const Bd = 1 / Tj.e.clientTicksPerSecond,
          Gd = 700,
          Yd = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          Xd = {
            progressBar: Aj.progressBar.lf,
            timedClick: Aj.timedClick.icon,
            gravityBar: Aj.gravityBar.icon,
            precisionBar: Aj.precisionBar.icon,
            rhythmClick: Aj.rhythmClick.icon
          };

        function rd(ss) {
          let {
            type: ds
          } = ss;
          const [xs, Bs] = (0, fs.useState)("ready"), [Ys, Xs] = (0, fs.useState)(1), [rs, Es] = (0, fs.useState)(!0), qs = (0, fs.useRef)(null), Ns = (0, fs.useRef)(null), Ks = (0, fs.useRef)(null), ws = (0, fs.useRef)(new Set), Vs = (0, fs.useRef)(!1), is = Xd[ds], Os = (0, fs.useMemo)((() => ({
            getState: () => {
              var ss, ds;
              return null !== (ss = null === (ds = Ks.current) || void 0 === ds ? void 0 : ds.getState()) && void 0 !== ss ? ss : Yd
            },
            onFrame: ss => (ws.current.add(ss), () => {
              ws.current.delete(ss)
            })
          })), []);
          (0, fs.useEffect)((() => {
            const ss = qs.current,
              ds = Ns.current;
            if (!ss || !ds) return;
            const xs = new ResizeObserver((() => {
              Xs(ss.clientWidth / Math.max(1, ds.offsetWidth))
            }));
            return xs.observe(ss), () => {
              xs.disconnect()
            }
          }), []), (0, fs.useEffect)((() => {
            var ss;
            if ("playing" !== xs) return;
            let fs = !1;
            const Gs = new Cj.h[ds](Aj[ds], (ss => {
              fs = !0, Es(!1), Bs(ss ? "succeeded" : "failed")
            }), (() => {}));
            Ks.current = Gs;
            let Ys = 0,
              Xs = performance.now(),
              rs = requestAnimationFrame((function ss(ds) {
                for (Ys += Math.min(.25, (ds - Xs) / 1e3), Xs = ds; Ys >= Bd && !fs;) Ys -= Bd, Gs.handleTick(Bd);
                for (const xs of ws.current) xs();
                fs || (rs = requestAnimationFrame(ss))
              }));
            return null === (ss = qs.current) || void 0 === ss || ss.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(rs), Gs.tearDown(), Ks.current = null, Vs.current = !1
            }
          }), [xs, ds]), (0, fs.useEffect)((() => {
            if (rs) return;
            const ss = setTimeout((() => {
              Es(!0)
            }), Gd);
            return () => {
              clearTimeout(ss)
            }
          }), [rs]);
          const ps = ss => {
            var ds;
            "playing" === xs && Vs.current !== ss && (Vs.current = ss, null === (ds = Ks.current) || void 0 === ds || ds.handleMouseInput(ss))
          };
          return (0, Ls.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Ls.jsxs)("div", {
              ref: qs,
              className: Gs()("DocsQteStage", {
                Playing: "playing" === xs
              }),
              tabIndex: "playing" === xs ? 0 : -1,
              role: "playing" === xs ? "button" : void 0,
              "aria-label": "playing" === xs ? `${ds} quick time event: click or press Space` : void 0,
              onPointerDown: ss => {
                0 === ss.button && ps(!0)
              },
              onPointerUp: () => {
                ps(!1)
              },
              onPointerLeave: () => {
                ps(!1)
              },
              onPointerCancel: () => {
                ps(!1)
              },
              onKeyDown: ss => {
                "playing" !== xs || " " !== ss.key && "Enter" !== ss.key || (ss.preventDefault(), ps(!0))
              },
              onKeyUp: ss => {
                "playing" !== xs || " " !== ss.key && "Enter" !== ss.key || ps(!1)
              },
              children: [(0, Ls.jsx)("div", {
                ref: Ns,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${Ys})`
                },
                children: "playing" === xs && (0, Ls.jsx)(Zj.c.Provider, {
                  value: Os,
                  children: (0, Ls.jsx)(yj.b, {
                    qte: {
                      type: ds,
                      parameters: Aj[ds]
                    }
                  })
                })
              }), "playing" !== xs && (0, Ls.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== xs && (0, Ls.jsxs)("div", {
                  className: Gs()("DocsQteResult", "succeeded" === xs ? "Succeeded" : "Failed"),
                  children: [(0, Ls.jsx)(Fs, {
                    name: "succeeded" === xs ? "check" : "cross",
                    isTinted: !0
                  }), (0, Ls.jsx)("span", {
                    children: "succeeded" === xs ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Ls.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !rs,
                  onClick: () => {
                    Bs("playing")
                  },
                  children: [(0, Ls.jsx)(Fs, {
                    name: "ready" === xs ? "play" : "replay"
                  }), (0, Ls.jsx)("span", {
                    children: "ready" === xs ? `Try ${ds}` : "Play again"
                  })]
                })]
              })]
            }), is && !lj(is) && (0, Ls.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Ls.jsx)("code", {
                children: is
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function Ed(ss) {
          let {
            level: ds,
            text: xs,
            anchor: fs,
            className: Bs
          } = ss;
          const Ys = `h${Math.min(ds,6)}`;
          return (0, Ls.jsxs)(Ys, {
                id: fs,
                className: Gs()("DocsHeading", Bs),
                children: [(0, Ls.jsx)(Rj, {
                      text: xs
                    }), (0, Ls.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${fs}`,
                        "aria-label": `Link to ${xs.replace(/`/g,"")}`,children:"#"})]})}function qd(ss){let{items:ds,ordered:xs}=ss;const fs=xs?"ol":"ul";return(0,Ls.jsx)(fs,{className:"DocsList",children:ds.map(((ss,ds)=>(0,Ls.jsxs)("li",{children:[(0,Ls.jsx)(Rj,{text:ss.text}),ss.children.length>0&&(0,Ls.jsx)(qd,{items:ss.children,ordered:xs})]},ds)))})}function Nd(ss){const ds=ss[0],xs="paragraph"===(null===ds||void 0===ds?void 0:ds.kind)?ds.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(xs)?"warning":/^\*\*(tip|prefer)/.test(xs)?"tip":"note"}function Kd(ss){let{block:ds}=ss;switch(ds.kind){case"heading":return(0,Ls.jsx)(Ed,{level:ds.level,text:ds.text,anchor:ds.anchor});case"paragraph":return(0,Ls.jsx)("p",{children:(0,Ls.jsx)(Rj,{text:ds.text})});case"code":{const ss="ts"===ds.lang?function(ss){const ds=ss.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return ds&&Object.hasOwn(Aj,ds[1])?ds[1]:null}(ds.code):null;return(0,Ls.jsxs)(Ls.Fragment,{children:[(0,Ls.jsx)(Rs,{code:ds.code,lang:ds.lang}),ss&&(0,Ls.jsx)(rd,{type:ss})]})}case"table":return(0,Ls.jsx)("div",{className:"DocsTableScroll",children:(0,Ls.jsxs)("table",{className:"DocsTable",children:[(0,Ls.jsx)("thead",{children:(0,Ls.jsx)("tr",{children:ds.header.map(((ss,ds)=>(0,Ls.jsx)("th",{children:(0,Ls.jsx)(Rj,{text:ss})},ds)))})}),(0,Ls.jsx)("tbody",{children:ds.rows.map(((ss,ds)=>(0,Ls.jsx)("tr",{children:ss.map(((ss,ds)=>(0,Ls.jsx)("td",{children:(0,Ls.jsx)(Rj,{text:ss})},ds)))},ds)))})]})});case"list":return(0,Ls.jsx)(qd,{items:ds.items,ordered:ds.ordered});case"quote":return(0,Ls.jsx)("aside",{className:Gs()("DocsCallout",Nd(ds.blocks)),children:(0,Ls.jsx)(wd,{blocks:ds.blocks})});case"rule":return(0,Ls.jsx)("hr",{className:"DocsRule"})}}function wd(ss){let{blocks:ds}=ss;return(0,Ls.jsx)(Ls.Fragment,{children:ds.map(((ss,ds)=>(0,Ls.jsx)(Kd,{block:ss},ds)))})}var Ld=xs(6551),Vd=xs(6558);function Fd(ss){return"blocks"===ss||"items"===ss}const Od=new Map;function pd(ss){let ds=Od.get(ss);return ds||(ds=function(ss){const ds={entries:[],legend:[],notes:[],examples:[]};let xs=!1;for(const Gs of ss.split(/\r?\n/).slice(1)){if(Gs.startsWith("#")){const ss=Gs.replace(/^# ?/,""),fs=ss.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);fs?ds.legend.push({code:fs[1],meaning:fs[2],usage:fs[3].trim()}):/^Examples:/.test(ss.trim())?xs=!0:xs&&ss.trim()?ds.examples.push(ss.trim()):ss.trim()&&!/^\s/.test(ss)&&ds.notes.push(ss.trim());continue}const ss=Gs.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var fs,Bs;ss&&ds.entries.push({name:ss[1],variants:null!==(fs=null===(Bs=ss[2])||void 0===Bs?void 0:Bs.split(","))&&void 0!==fs?fs:[]})}return ds}("blocks"===ss?Ld:Vd),Od.set(ss,ds)),ds}function ud(ss){let{className:ds,value:xs,placeholder:fs,label:Bs,onChange:Gs,count:Ys,children:Xs}=ss;return(0,Ls.jsxs)("div",{className:ds,children:[(0,Ls.jsx)(Fs,{name:"magnifying-glass"}),(0,Ls.jsx)("input",{type:"search",value:xs,placeholder:fs,"aria-label":Bs,onChange:ss=>{Gs(ss.target.value)}}),Xs,Ys&&(0,Ls.jsxs)("span",{className:"DocsFilterCount",children:[Ys.visible," of ",Ys.total]})]})}var gd=xs(1676);function ed(ss){const ds=ss.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return ds?ds[2]:null}function Rd(ss){return"paragraph"===ss.kind&&""===ss.text.trim()}function Sd(ss){const ds={name:ss.heading.text,description:[],params:[],returns:null};let xs="description";for(const Bs of ss.blocks)if(!Rd(Bs))if("heading"===Bs.kind&&/^Parameters:?$/.test(Bs.text))xs="params";else if("heading"===Bs.kind&&/^Returns:?$/.test(Bs.text))xs="returns",ds.returns={type:"",description:[]};else if("params"!==xs||"table"!==Bs.kind){if("returns"===xs&&"paragraph"===Bs.kind&&""===ds.returns.type){const ss=ed(Bs.text);if(null!==ss){ds.returns.type=ss.replaceAll("\\|","|");continue}}"returns"===xs?ds.returns.description.push(Bs):ds.description.push(Bs)}else for(const[ss,xs,Gs]of Bs.rows){var fs;ds.params.push({name:ss,type:null!==(fs=ed(xs))&&void 0!==fs?fs:xs,description:null!==Gs&&void 0!==Gs?Gs:""})}return ds}const bd=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Wd(ss){return ss.filter((ss=>!Rd(ss)))}const cd=/^[\w][\w .'&!:()-]*$/,Hd=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function vd(ss){var ds;if("code"===ss.kind&&"text"===ss.lang){const ds=ss.code.split("\n").map((ss=>ss.trim())).filter(Boolean);return ds.length>0&&ds.every((ss=>cd.test(ss)))?ds.map((ss=>({name:ss}))):null}return"paragraph"===ss.kind&&Hd.test(ss.text.trim())?[...ss.text.matchAll(/`([ ^ `]+)` / g)].flatMap((ss => ss[1].split(/,\s*/).map((ss => ({
                              name: ss.trim()
                            }))))): "table" === ss.kind && null !== (ds = ss.header[0]) && void 0 !== ds && ds.startsWith("Song") ? ss.rows.map((ss => {
                              let [ds, xs] = ss;
                              return {
                                name: ds.replace(/`/g, ""),
                                caption: xs
                              }
                            })) : null
                          }

                          function Ud(ss) {
                            const ds = [];
                            for (const xs of ss) {
                              const ss = vd(xs),
                                fs = ds.at(-1),
                                Bs = "table" === xs.kind;
                              ss ? "names" === (null === fs || void 0 === fs ? void 0 : fs.kind) && fs.isSongs === Bs ? fs.names.push(...ss) : ds.push({
                                kind: "names",
                                names: ss,
                                isSongs: Bs
                              }) : ds.push({
                                kind: "block",
                                block: xs
                              })
                            }
                            return ds
                          }
                          const Td = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function yd(ss, ds) {
                            return `${Td[ss]}-${(0,Ss.v)(ds)}`
                          }
                          const Zd = new WeakMap;

                          function Cd(ss, ds, xs) {
                            let fs = Zd.get(ds);
                            if (!fs) {
                              fs = new Map;
                              const xs = new Set;
                              for (const Bs of (0, Ss.y)(ds)) {
                                const ds = Ud(Wd(Bs.blocks)).map((ds => {
                                  if ("block" === ds.kind) return ds;
                                  return {
                                    kind: "names",
                                    names: ds.names.map((ds => {
                                      var fs, Gs;
                                      const Ys = yd(ss, ds.name);
                                      let Xs = Ys;
                                      for (let ss = 2; xs.has(Xs); ss++) Xs = `${Ys}-${ss}`;
                                      return xs.add(Xs), {
                                        ...ds,
                                        anchor: Xs,
                                        heading: null !== (fs = null === (Gs = Bs.heading) || void 0 === Gs ? void 0 : Gs.text) && void 0 !== fs ? fs : ""
                                      }
                                    })),
                                    isSongs: ds.isSongs
                                  }
                                }));
                                fs.set(Bs.blocks, ds)
                              }
                              Zd.set(ds, fs)
                            }
                            const Bs = fs.get(xs);
                            if (!Bs) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return Bs
                          }
                          const Ad = "/textures/docs/skinPreviews",
                            zd = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var ld = xs(3393),
                            od = xs(3409);

                          function md(ss) {
                            return Object.hasOwn(ld.i, ss) ? ld.i[ss] : null
                          }
                          const Id = {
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
                            blendMode: od.f.Standard
                          };

                          function Qd(ss, ds, xs) {
                            return ds + (xs - ds) * ss()
                          }

                          function kd(ss, ds, xs) {
                            return ss + (ds - ss) * xs
                          }

                          function Pd(ss) {
                            return ss.length > 0 && "timeFraction" in ss[0]
                          }

                          function nd(ss, ds) {
                            if (0 === ss.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Pd(ss.colorGradients)) {
                              const xs = ss.colorGradients,
                                {
                                  color: fs
                                } = xs[Math.floor(ds() * xs.length) % xs.length];
                              return [{
                                at: 0,
                                colour: [fs[0] / 255, fs[1] / 255, fs[2] / 255, 1]
                              }]
                            }
                            return [...ss.colorGradients].sort(((ss, ds) => ss.timeFraction - ds.timeFraction)).map((ss => {
                              var xs, fs, Bs;
                              const Gs = ss.minColor,
                                Ys = null !== (xs = ss.maxColor) && void 0 !== xs ? xs : Gs,
                                Xs = ds(),
                                rs = [kd(Gs[0], Ys[0], Xs) / 255, kd(Gs[1], Ys[1], Xs) / 255, kd(Gs[2], Ys[2], Xs) / 255, kd(null !== (fs = Gs[3]) && void 0 !== fs ? fs : 1, null !== (Bs = Ys[3]) && void 0 !== Bs ? Bs : 1, Xs)];
                              return {
                                at: ss.timeFraction,
                                colour: rs
                              }
                            }))
                          }

                          function Md(ss, ds, xs, fs) {
                            const Bs = Qd(fs, ss.minEmitPower, ss.maxEmitPower),
                              Gs = ds => Qd(fs, Math.min(ss.dir1[ds], ss.dir2[ds]), Math.max(ss.dir1[ds], ss.dir2[ds])) * Bs,
                              Ys = [...ss.velocityGradients].sort(((ss, ds) => ss.timeFraction - ds.timeFraction)).map((ss => ({
                                at: ss.timeFraction,
                                factor: Qd(fs, ss.factor, ss.factor2)
                              })));
                            return {
                              pos: [Qd(fs, ds[0], xs[0]), Qd(fs, ds[1], xs[1]), Qd(fs, ds[2], xs[2])],
                              dir: [Gs(0), Gs(1), Gs(2)],
                              age: 0,
                              life: Qd(fs, ss.minLifeTime, ss.maxLifeTime),
                              size: Qd(fs, ss.minSize, ss.maxSize),
                              colours: nd(ss, fs),
                              velocityFactors: Ys
                            }
                          }

                          function td(ss, ds, xs, fs) {
                            if (ds < ss[0].at) return xs(Math.min(1, ss.length - 1));
                            for (let Bs = 0; Bs < ss.length - 1; Bs++)
                              if (ds <= ss[Bs + 1].at) {
                                const Gs = ss[Bs + 1].at - ss[Bs].at;
                                return fs(xs(Bs), xs(Bs + 1), Gs > 0 ? (ds - ss[Bs].at) / Gs : 1)
                              } return xs(ss.length - 1)
                          }

                          function hd(ss) {
                            return td(ss.colours, ss.age / ss.life, (ds => ss.colours[ds].colour), ((ss, ds, xs) => [kd(ss[0], ds[0], xs), kd(ss[1], ds[1], xs), kd(ss[2], ds[2], xs), kd(ss[3], ds[3], xs)]))
                          }

                          function Dd(ss, ds, xs) {
                            if (ss.age += xs, ss.age >= ss.life) return !1;
                            const fs = function(ss) {
                              return 0 === ss.velocityFactors.length ? 1 : td(ss.velocityFactors, ss.age / ss.life, (ds => ss.velocityFactors[ds].factor), kd)
                            }(ss) * xs;
                            for (let Gs = 0; Gs < 3; Gs++) {
                              var Bs;
                              ss.pos[Gs] += ss.dir[Gs] * fs, ss.dir[Gs] += (null !== (Bs = ds[Gs]) && void 0 !== Bs ? Bs : 0) * xs
                            }
                            return !0
                          }

                          function sx(ss) {
                            return String(Math.round(1e6 * ss) / 1e6)
                          }

                          function jx(ss) {
                            return `[${ss.map(sx).join(", ")}]`
                          }

                          function dx(ss, ds) {
                            const xs = `${ds}    `;
                            return `[\n${(Pd(ss)?ss.map((ss=>{const ds=[`${xs}    timeFraction: ${sx(ss.timeFraction)},`,`${xs}    minColor: ${jx(ss.minColor)},`];return ss.maxColor&&ds.push(`${xs}    maxColor: ${jx(ss.maxColor)},`),`${xs}{\n${ds.join("\n")}\n${xs}},`})):ss.map((ss=>`
                            $ {
                              xs
                            } {
                              color: $ {
                                jx(ss.color)
                              }
                            }, `))).join("\n")}\n${ds}]`
                          }
                          const xx = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            fx = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const Jx = .6;

                          function Bx(ss, ds) {
                            return `${ds?"song":"sound"}:${ss}`
                          }
                          let Gx = {
                              track: null,
                              volume: Jx
                            },
                            Yx = null,
                            Xx = 0,
                            rx = 0;
                          const Ex = new Set;

                          function qx(ss) {
                            Gx = {
                              ...Gx,
                              ...ss
                            }, Ex.forEach((ss => {
                              ss()
                            }))
                          }

                          function Nx(ss) {
                            Gx.track && qx({
                              track: {
                                ...Gx.track,
                                ...ss
                              }
                            })
                          }

                          function Kx(ss) {
                            const [ds, xs] = (0, fs.useState)((() => ss(Gx))), Bs = (0, fs.useRef)(ss);
                            return Bs.current = ss, (0, fs.useEffect)((() => {
                              const ss = () => {
                                xs((() => Bs.current(Gx)))
                              };
                              return Ex.add(ss), ss(), () => {
                                Ex.delete(ss)
                              }
                            }), []), ds
                          }

                          function wx() {
                            Xx++;
                            const ss = Yx;
                            Yx = null, null === ss || void 0 === ss || ss.stop()
                          }

                          function Lx(ss, ds) {
                            let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            wx();
                            const Bs = Xx,
                              {
                                track: Gs
                              } = Gx,
                              Ys = Gs && Gs.name === ss && Gs.isSong === ds ? Gs.duration : 0;
                            rx = fs, qx({
                              track: {
                                name: ss,
                                isSong: ds,
                                status: "loading",
                                duration: Ys
                              }
                            }), Promise.all([xs.e(281), xs.e(311)]).then((() => xs(43531))).then((xs => {
                              let {
                                playDocsSound: Gs
                              } = xs;
                              Bs === Xx && (Yx = Gs(ss, ds, Gx.volume, fs, {
                                onPlay: ss => {
                                  Bs === Xx && Nx({
                                    status: "playing",
                                    duration: ss
                                  })
                                },
                                onEnd: ss => {
                                  var ds, xs;
                                  Bs === Xx && (Yx = null, ss ? qx({
                                    track: null
                                  }) : (rx = null !== (ds = null === (xs = Gx.track) || void 0 === xs ? void 0 : xs.duration) && void 0 !== ds ? ds : 0, Nx({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((ds => {
                              console.error(`Could not play docs sound ${ss}`, ds), Bs === Xx && qx({
                                track: null
                              })
                            }))
                          }

                          function Vx() {
                            const {
                              track: ss
                            } = Gx;
                            if (!ss) return;
                            if ("playing" === ss.status && Yx) return rx = Yx.JR(), Yx.pause(), void Nx({
                              status: "paused"
                            });
                            if ("loading" === ss.status) return wx(), void Nx({
                              status: "paused"
                            });
                            if (Yx) return void Yx.resume();
                            const ds = ss.duration > 0 && rx >= ss.duration - .05;
                            Lx(ss.name, ss.isSong, ds ? 0 : rx)
                          }

                          function Fx() {
                            var ss;
                            return Yx && "playing" === (null === (ss = Gx.track) || void 0 === ss ? void 0 : ss.status) ? Yx.JR() : rx
                          }

                          function ix(ss) {
                            var ds;
                            null === (ds = Yx) || void 0 === ds || ds.setVolume(ss), qx({
                              volume: ss
                            })
                          }

                          function Ox() {
                            wx(), rx = 0, qx({
                              track: null
                            })
                          }
                          const px = (0, fs.createContext)(null);
                          let ux = null;

                          function gx() {
                            const [ss, ds] = (0, fs.useState)(null);
                            return (0, fs.useEffect)((() => {
                              let ss = !1;
                              return ux ??= Promise.all([xs.e(92), xs.e(96), xs.e(93), xs.e(97), xs.e(94), xs.e(95), xs.e(224), xs.e(39), xs.e(286)]).then((() => xs(43527))), ux.then((xs => {
                                ss || ds(xs)
                              }), (ss => {
                                console.error("Could not load the docs gallery's textures", ss), ux = null
                              })), () => {
                                ss = !0
                              }
                            }), []), ss
                          }
                          const ex = 24,
                            Rx = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Sx(ss, ds) {
                            const xs = "skins" === ss ? function(ss, ds) {
                              const xs = zd.find((ds => ss.startsWith(ds.heading)));
                              return xs ? function(ss, ds) {
                                return `${ss}-${ds}`
                              }(xs.prefix, ds) : null
                            }(ds.heading, ds.name) : null;
                            return null === xs ? null : `${Ad}/${xs}.webp`
                          }

                          function bx(ss) {
                            let {
                              kind: ds,
                              entry: xs,
                              assets: Bs,
                              renderedUrl: Ys
                            } = ss;
                            const {
                              name: Xs
                            } = xs, [rs, Es] = (0, fs.useState)(!1);
                            if ("icons" === ds && lj(Xs)) return (0, Ls.jsx)(gd.e, {
                              className: "DocsTileIcon",
                              name: Xs
                            });
                            let qs = null;
                            var Ns;
                            if ("icons" === ds) qs = null !== (Ns = null === Bs || void 0 === Bs ? void 0 : Bs.getIngameIconUrl(Xs)) && void 0 !== Ns ? Ns : null;
                            else if ("particles" === ds) {
                              var Ks, ws, Vs;
                              qs = null !== (Ks = null === Bs || void 0 === Bs ? void 0 : Bs.getParticleTextureUrl(null !== (ws = null === (Vs = md(Xs)) || void 0 === Vs ? void 0 : Vs.texture) && void 0 !== ws ? ws : Xs)) && void 0 !== Ks ? Ks : null
                            } else "skins" === ds && (qs = null !== Ys && void 0 !== Ys ? Ys : Rx.test(Xs) ? `/textures/charSkins/previews/${Xs}_preview.png` : null);
                            return !qs || rs ? (0, Ls.jsx)(Fs, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === ds ? "person" : "image"
                            }) : (0, Ls.jsx)("img", {
                              className: Gs()("DocsTileImage", {
                                Pixelated: "skins" !== ds
                              }),
                              src: qs,
                              srcSet: qs === Ys ? `${qs} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${qs}`), Es(!0)
                              }
                            })
                          }

                          function Wx(ss) {
                            let {
                              entry: ds,
                              isSong: xs
                            } = ss;
                            const fs = Kx((ss => {
                                let {
                                  track: fs
                                } = ss;
                                return (null === fs || void 0 === fs ? void 0 : fs.name) === ds.name && fs.isSong === xs ? fs.status : null
                              })),
                              Bs = null !== fs && "paused" !== fs;
                            return (0, Ls.jsxs)("button", {
                              type: "button",
                              id: ds.anchor,
                              className: Gs()("DocsSoundTile", {
                                Playing: Bs
                              }),
                              "data-docs-track": Bx(ds.name, xs),
                              "aria-label": Bs ? `Pause ${ds.name}` : `Play ${ds.name}`,
                              onClick: () => {
                                null !== fs ? Vx() : Lx(ds.name, xs)
                              },
                              children: [(0, Ls.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Ls.jsx)(Fs, {
                                  name: Bs ? "pause" : "play"
                                })
                              }), (0, Ls.jsx)("code", {
                                className: "DocsSoundName",
                                children: ds.name
                              }), ds.caption && (0, Ls.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: ds.caption
                              })]
                            })
                          }

                          function cx(ss) {
                            let {
                              kind: ds,
                              names: xs,
                              isSongs: Bs
                            } = ss;
                            const Ys = gx(),
                              [Xs, rs] = Os(),
                              Es = !1 === (null === Xs || void 0 === Xs ? void 0 : Xs.failed) ? Xs.text : null,
                              qs = (0, fs.useContext)(px),
                              [Ns, Ks] = (0, fs.useState)(""),
                              ws = Ns.trim().toLowerCase(),
                              Vs = ws ? xs.filter((ss => ss.name.toLowerCase().includes(ws))) : xs;
                            return (0, Ls.jsxs)("div", {
                              className: "DocsGallery",
                              children: [xs.length > ex && (0, Ls.jsx)(ud, {
                                className: "DocsGalleryFilter",
                                value: Ns,
                                placeholder: `Filter ${xs.length} names\u2026`,
                                label: "Filter names",
                                onChange: Ks,
                                count: ws ? {
                                  visible: Vs.length,
                                  total: xs.length
                                } : null
                              }), (0, Ls.jsx)("div", {
                                className: Gs()("DocsGalleryGrid", `Kind-${ds}`, {
                                  Songs: Bs
                                }),
                                children: Vs.map((ss => {
                                  if ("sounds" === ds) return (0, Ls.jsx)(Wx, {
                                    entry: ss,
                                    isSong: Bs
                                  }, ss.anchor);
                                  if (qs && "particles" === ds && md(ss.name)) return (0, Ls.jsxs)("button", {
                                    type: "button",
                                    id: ss.anchor,
                                    className: Gs()("DocsTile Previewable", {
                                      Copied: Es === ss.name
                                    }),
                                    title: `Play "${ss.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      qs(ss.name), rs(ss.name)
                                    },
                                    children: [(0, Ls.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Ls.jsx)(bx, {
                                        kind: ds,
                                        entry: ss,
                                        assets: Ys,
                                        renderedUrl: null
                                      }), (0, Ls.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Ls.jsx)(Fs, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Ls.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Es === ss.name ? "Copied!" : ss.name
                                    })]
                                  }, ss.anchor);
                                  const xs = Sx(ds, ss);
                                  return (0, Ls.jsxs)("button", {
                                    type: "button",
                                    id: ss.anchor,
                                    className: Gs()("DocsTile", {
                                      Copied: Es === ss.name
                                    }),
                                    title: `Copy "${ss.name}"`,
                                    onClick: () => {
                                      rs(ss.name)
                                    },
                                    children: [(0, Ls.jsx)("span", {
                                      className: Gs()("DocsTilePreview", {
                                        Rendered: null !== xs
                                      }),
                                      children: (0, Ls.jsx)(bx, {
                                        kind: ds,
                                        entry: ss,
                                        assets: Ys,
                                        renderedUrl: xs
                                      })
                                    }), (0, Ls.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Es === ss.name ? "Copied!" : ss.name
                                    })]
                                  }, ss.anchor)
                                }))
                              })]
                            })
                          }

                          function Hx(ss) {
                            let {
                              kind: ds,
                              content: xs,
                              blocks: fs
                            } = ss;
                            return (0, Ls.jsx)(Ls.Fragment, {
                              children: Cd(ds, xs, fs).map(((ss, xs) => "block" === ss.kind ? (0, Ls.jsx)(Kd, {
                                block: ss.block
                              }, xs) : (0, Ls.jsx)(cx, {
                                kind: ds,
                                names: ss.names,
                                isSongs: ss.isSongs
                              }, xs)))
                            })
                          }
                          const vx = [{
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

                          function Ux(ss) {
                            let {
                              cards: ds = vx,
                              label: xs = "Start here"
                            } = ss;
                            const Bs = (0, fs.useContext)(Lj);
                            return (0, Ls.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": xs,
                              children: ds.map((ss => {
                                let {
                                  pageId: ds,
                                  countNoun: xs
                                } = ss;
                                const fs = as(ds);
                                return (0, Ls.jsxs)(Ys.b, {
                                  to: ks(Bs, fs),
                                  className: "DocsLandingCard",
                                  children: [(0, Ls.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Ls.jsx)(Fs, {
                                      name: fs.icon
                                    })
                                  }), (0, Ls.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: fs.title
                                  }), (0, Ls.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: fs.summary
                                  }), xs && (0, Ls.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [os(fs).sections.length, " ", xs]
                                  })]
                                }, ds)
                              }))
                            })
                          }
                          const Tx = 240;

                          function yx(ss) {
                            let {
                              faces: ds
                            } = ss;
                            return (0, Ls.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Ls.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${ds.top}")`
                                }
                              }), (0, Ls.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${ds.left}")`
                                }
                              }), (0, Ls.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${ds.right}")`
                                }
                              })]
                            })
                          }

                          function Zx(ss) {
                            let {
                              src: ds
                            } = ss;
                            const [xs, Bs] = (0, fs.useState)(!1);
                            return xs ? null : (0, Ls.jsx)("img", {
                              src: ds,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${ds}`), Bs(!0)
                              }
                            })
                          }

                          function Cx(ss) {
                            let {
                              kind: ds
                            } = ss;
                            const xs = pd(ds),
                              Bs = gx(),
                              Ys = (0, Xs.v)(),
                              [rs, Es] = (0, fs.useState)(""),
                              [qs, Ns] = (0, fs.useState)(null),
                              [Ks, ws] = (0, fs.useState)(Tx),
                              [Vs, is] = (0, fs.useState)(null),
                              Os = (0, fs.useRef)(null),
                              us = rs.trim().toLowerCase();
                            (0, fs.useEffect)((() => {
                              const ss = (0, Ss.s)(Ys.hash),
                                fs = xs.entries.find((xs => yd(ds, xs.name) === ss));
                              if (fs) Os.current = fs.name, Es(fs.name), Ns(null), is(fs.name);
                              else if (null !== Os.current) {
                                const ss = Os.current;
                                Os.current = null, Es((ds => ds === ss ? "" : ds)), is(null)
                              }
                            }), [xs, ds, Ys.hash, Ys.key]), (0, fs.useEffect)((() => {
                              var ss;
                              null !== Vs && (null === (ss = document.getElementById(yd(ds, Vs))) || void 0 === ss || ss.scrollIntoView({
                                block: "center"
                              }))
                            }), [ds, Vs]);
                            const gs = xs.entries.filter((ss => (!us || ss.name.toLowerCase().includes(us)) && (!qs || ss.variants.includes(qs))));
                            return (0, Ls.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [xs.notes.length > 0 && (0, Ls.jsx)("div", {
                                className: "DocsProse",
                                children: xs.notes.map((ss => (0, Ls.jsx)("p", {
                                  children: ss
                                }, ss)))
                              }), xs.legend.length > 0 && (0, Ls.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, Ls.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, Ls.jsx)("thead", {
                                    children: (0, Ls.jsxs)("tr", {
                                      children: [(0, Ls.jsx)("th", {
                                        children: "Code"
                                      }), (0, Ls.jsx)("th", {
                                        children: "Variant"
                                      }), (0, Ls.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, Ls.jsx)("tbody", {
                                    children: xs.legend.map((ss => (0, Ls.jsxs)("tr", {
                                      children: [(0, Ls.jsx)("td", {
                                        children: (0, Ls.jsx)("button", {
                                          type: "button",
                                          className: Gs()("DocsVariantChip", {
                                            Active: qs === ss.code
                                          }),
                                          "aria-pressed": qs === ss.code,
                                          title: `Show only ${ds} with ${ss.meaning} variants`,
                                          onClick: () => {
                                            Ns(qs === ss.code ? null : ss.code)
                                          },
                                          children: ss.code
                                        })
                                      }), (0, Ls.jsx)("td", {
                                        children: ss.meaning
                                      }), (0, Ls.jsx)("td", {
                                        children: (0, Ls.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: ss.usage
                                        })
                                      })]
                                    }, ss.code)))
                                  })]
                                })
                              }), xs.examples.length > 0 && (0, Ls.jsx)(Rs, {
                                lang: "text",
                                code: xs.examples.join("\n")
                              }), (0, Ls.jsx)(ud, {
                                className: "DocsFilterBar",
                                value: rs,
                                placeholder: `Search ${xs.entries.length} ${ds}\u2026`,
                                label: `Search ${ds}`,
                                onChange: ss => {
                                  Es(ss), ws(Tx)
                                },
                                count: us || qs ? {
                                  visible: gs.length,
                                  total: xs.entries.length
                                } : null,
                                children: qs && (0, Ls.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    Ns(null)
                                  },
                                  children: [qs, " ", (0, Ls.jsx)(Fs, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Ls.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: gs.slice(0, Ks).map((ss => {
                                  const xs = "blocks" === ds ? null === Bs || void 0 === Bs ? void 0 : Bs.getBlockFaces(ss.name) : null,
                                    fs = Bs && !xs ? Bs.getItemTextureUrl(ss.name) : null;
                                  return (0, Ls.jsxs)("div", {
                                    id: yd(ds, ss.name),
                                    className: Gs()("DocsCatalogueTile", {
                                      Linked: ss.name === Vs
                                    }),
                                    children: [(0, Ls.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [xs && (0, Ls.jsx)(yx, {
                                        faces: xs
                                      }), fs && (0, Ls.jsx)(Zx, {
                                        src: fs
                                      })]
                                    }), (0, Ls.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: ss.name
                                    }), ss.variants.length > 0 && (0, Ls.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: ss.variants.map((ss => (0, Ls.jsx)("span", {
                                        children: ss
                                      }, ss)))
                                    }), (0, Ls.jsx)(ps, {
                                      text: ss.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ss.name)
                                }))
                              }), gs.length > Ks && (0, Ls.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  ws(gs.length)
                                },
                                children: ["Show all ", gs.length]
                              }), 0 === gs.length && (0, Ls.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", ds, " match."]
                              })]
                            })
                          }
                          var Ax = xs(6634),
                            zx = xs(784);
                          const ax = .95 * Ax.e;

                          function lx(ss) {
                            return /^\s*```/.test(ss)
                          }

                          function ox(ss, ds) {
                            const xs = [
                              []
                            ];
                            let fs = !1;
                            for (const Bs of ss.split("\n")) !fs && ds(Bs) && xs.at(-1).length > 0 && xs.push([]), lx(Bs) && (fs = !fs), xs.at(-1).push(Bs);
                            return xs.map((ss => ss.join("\n").trim())).filter(Boolean)
                          }

                          function mx(ss, ds) {
                            const xs = `${"#".repeat(ds)} `,
                              fs = [];
                            let Bs = !1;
                            for (const Gs of ss.split("\n")) lx(Gs) ? Bs = !Bs : !Bs && Gs.startsWith(xs) && fs.push(Gs.slice(xs.length).trim());
                            return fs
                          }

                          function Ix(ss) {
                            return ss.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class Qx {
                            constructor(ss, ds) {
                              this.origin = ds, this.pages = void 0, this.partPaths = new Map;
                              const xs = ss.map((ss => {
                                const ds = ds => this.resolveLinks(ss, ds).length,
                                  xs = function(ss, ds) {
                                    const xs = ss.map((ss => ds(ss.markdown) + 2)),
                                      fs = xs.reduce(((ss, ds) => ss + ds), 0),
                                      Bs = fs / Math.ceil(fs / ax),
                                      Gs = [];
                                    let Ys = 0;
                                    return ss.forEach(((ss, ds) => {
                                      const fs = xs[ds];
                                      (0 === Gs.length || Ys + fs > ax || Ys + fs / 2 > Bs) && (Gs.push([]), Ys = 0), Gs.at(-1).push(ss), Ys += fs
                                    })), Gs
                                  }(function(ss, ds) {
                                    return ox(ss, (ss => ss.startsWith("## "))).flatMap((ss => {
                                      var xs;
                                      const fs = null !== (xs = mx(ss, 2)[0]) && void 0 !== xs ? xs : "";
                                      if (ds(ss) <= ax) return [{
                                        markdown: ss,
                                        section: fs
                                      }];
                                      let Bs = !1,
                                        Gs = "";
                                      return ox(ss, (ss => {
                                        const ds = Bs && "" !== ss.trim();
                                        return Bs = "" === ss.trim(), ds
                                      })).map((ss => {
                                        var ds;
                                        const xs = mx(ss, 3),
                                          Bs = ss.startsWith("### ") ? xs[0] : Gs;
                                        return Gs = null !== (ds = xs.at(-1)) && void 0 !== ds ? ds : Gs, {
                                          markdown: ss,
                                          section: fs || Bs
                                        }
                                      }))
                                    }))
                                  }(Ix(ss), ds), ds);
                                return {
                                  page: ss,
                                  groups: xs.length > 1 ? xs : []
                                }
                              }));
                              for (const {
                                  page: fs,
                                  groups: Bs
                                }
                                of xs) Bs.forEach(((ss, ds) => {
                                const xs = (0, Ax.s)(fs.slug, ds);
                                for (const Bs of ss.flatMap((ss => [...mx(ss.markdown, 2), ...mx(ss.markdown, 3)]))) {
                                  const ss = `${fs.id}#${(0,Ss.v)(Bs)}`;
                                  this.partPaths.has(ss) || this.partPaths.set(ss, xs)
                                }
                              }));
                              this.pages = xs.map((ss => {
                                let {
                                  page: ds,
                                  groups: xs
                                } = ss;
                                return {
                                  page: ds,
                                  path: (0, Ax.r)(ds.slug),
                                  markdown: `# ${ds.title}\n\n${this.resolveLinks(ds,Ix(ds))}\n`,
                                  parts: xs.map(((ss, fs) => this.renderPart(ds, ss, fs, xs.length)))
                                }
                              }))
                            }
                            url(ss) {
                              return `${this.origin}${ss}`
                            }
                            getPage(ss) {
                              return this.pages.find((ds => ds.page.id === ss))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((ss => (ss.parts.length > 0 ? ss.parts : [{
                                path: ss.path,
                                label: "",
                                markdown: ss.markdown
                              }]).filter((ss => ss.markdown.length > Ax.e))))
                            }
                            markdownUrl(ss, ds) {
                              const xs = ds && this.partPaths.get(`${ss.id}#${ds}`) || (0, Ax.r)(ss.slug);
                              return this.url(ds ? `${xs}#${ds}` : xs)
                            }
                            resolveLinks(ss, ds) {
                              return ds.replace(/\]\((#[^)]+)\)/g, ((ds, xs) => {
                                var fs;
                                const Bs = null !== (fs = Is(xs)) && void 0 !== fs ? fs : this.samePageTarget(ss, xs);
                                return Bs ? `](${this.markdownUrl(Bs.page,Bs.anchor)})` : ds
                              }))
                            }
                            samePageTarget(ss, ds) {
                              const xs = (0, Ss.v)(ds.slice(1));
                              return ms(ss, xs) ? {
                                page: ss,
                                anchor: xs
                              } : null
                            }
                            renderPart(ss, ds, xs, fs) {
                              const Bs = function(ss) {
                                  const ds = ss.map((ss => ss.section)).filter(Boolean);
                                  if (0 === ds.length) return "";
                                  const xs = ds[0],
                                    fs = ds.at(-1);
                                  return xs === fs ? xs : `${xs} to ${fs}`
                                }(ds),
                                Gs = ds.map((ss => ss.markdown)).join("\n\n"),
                                Ys = Bs ? `It covers ${Bs}. ` : "",
                                Xs = `Part ${xs+1} of ${fs} of [${ss.title}](${this.url((0,Ax.r)(ss.slug))}). ${Ys}[llms.txt](${this.url(Ax.h)}) lists every part.`;
                              return {
                                path: (0, Ax.s)(ss.slug, xs),
                                label: Bs,
                                markdown: `# ${ss.title}, part ${xs+1} of ${fs}\n\n${Xs}\n\n${this.resolveLinks(ss,Gs)}\n`
                              }
                            }
                            llmsTxt(ss) {
                              const ds = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${kx(Ax.e)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const xs of zs) {
                                ds.push("", `## ${xs.title}`, "");
                                for (const ss of xs.pageIds) {
                                  const xs = this.getPage(ss),
                                    {
                                      page: fs,
                                      parts: Bs
                                    } = xs,
                                    Gs = `About ${kx(xs.markdown.length)} tokens${Bs.length>0?`, in ${Bs.length} parts:`:"."}`;
                                  ds.push(`- [${fs.title}](${this.url(xs.path)}): ${fs.summary} ${Gs}`), Bs.forEach(((ss, xs) => {
                                    ds.push(`  - [Part ${xs+1}${ss.label?`: ${ss.label}`:""}](${this.url(ss.path)})`)
                                  }))
                                }
                              }
                              return ds.push("", "## Optional", "", `- [Every page in one file](${this.url(Ax.g)}): About ${kx(ss.length)} tokens, for a model with a large context window.`, ""), ds.join("\n")
                            }
                            llmsFullTxt() {
                              return zs.flatMap((ss => ss.pageIds.map((ss => this.getPage(ss).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const ss = this.llmsFullTxt(),
                                ds = this.llmsTxt(ss),
                                xs = new Map([
                                  [Ax.n, ds],
                                  [Ax.h, ds],
                                  [Ax.g, ss]
                                ]);
                              for (const fs of this.pages) {
                                xs.set(fs.path, fs.markdown);
                                for (const ss of fs.parts) xs.set(ss.path, ss.markdown)
                              }
                              return xs
                            }
                          }

                          function kx(ss) {
                            return `${Math.max(1,Math.round(ss/4e3))}K`
                          }
                          let Px = null;

                          function nx() {
                            return Px ??= new Qx(As, zx.c), Px
                          }
                          var Mx = xs(6642);
                          const tx = [Mx.h, Mx.l];

                          function hx(ss) {
                            return nx().getPage(ss.id).parts.length > 0 ? `Read ${Ax.l}, then the parts of the Bloxd Code API's ${ss.title} page it lists, so I can ask questions about it.` : `Read ${zx.c}${(0,Ax.r)(ss.slug)} so I can ask questions about it. ${Mx.k}`
                          }

                          function Dx(ss) {
                            let {
                              page: ds
                            } = ss;
                            const [xs, fs] = Os();
                            return (0, Ls.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Ls.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  fs(nx().getPage(ds.id).markdown)
                                },
                                children: [(0, Ls.jsx)(Fs, {
                                  name: !1 === (null === xs || void 0 === xs ? void 0 : xs.failed) ? "check" : "copy"
                                }), (0, Ls.jsx)("span", {
                                  children: xs ? xs.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), tx.map((ss => (0, Ls.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Mx.d)(ss, hx(ds)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Ls.jsx)(Fs, {
                                  name: "external-link"
                                }), (0, Ls.jsxs)("span", {
                                  children: ["Open in ", ss.name]
                                })]
                              }, ss.name)))]
                            })
                          }

                          function sf(ss) {
                            return `#${[0,1,2].map((ds=>Math.round(Math.min(255,Math.max(0,ss[ds]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function jf(ss) {
                            return [parseInt(ss.slice(1, 3), 16), parseInt(ss.slice(3, 5), 16), parseInt(ss.slice(5, 7), 16)]
                          }

                          function df(ss) {
                            let {
                              label: ds,
                              min: xs,
                              max: fs,
                              step: Bs,
                              low: Gs,
                              high: Ys,
                              onChange: Xs
                            } = ss;
                            return (0, Ls.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Ls.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Ls.jsx)("span", {
                                  children: ds
                                }), (0, Ls.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Gs === Ys ? Gs : `${Gs}\u2013${Ys}`
                                })]
                              }), (0, Ls.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Ls.jsx)("input", {
                                  type: "range",
                                  min: xs,
                                  max: fs,
                                  step: Bs,
                                  value: Math.min(fs, Gs),
                                  "aria-label": `Minimum ${ds.toLowerCase()}`,
                                  onChange: ss => {
                                    const ds = Number(ss.target.value);
                                    Xs(ds, Math.max(ds, Ys))
                                  }
                                }), (0, Ls.jsx)("input", {
                                  type: "range",
                                  min: xs,
                                  max: fs,
                                  step: Bs,
                                  value: Math.min(fs, Ys),
                                  "aria-label": `Maximum ${ds.toLowerCase()}`,
                                  onChange: ss => {
                                    const ds = Number(ss.target.value);
                                    Xs(Math.min(ds, Gs), ds)
                                  }
                                })]
                              })]
                            })
                          }

                          function xf(ss) {
                            let {
                              label: ds,
                              min: xs,
                              max: fs,
                              step: Bs,
                              value: Gs,
                              onChange: Ys,
                              format: Xs = String
                            } = ss;
                            return (0, Ls.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Ls.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Ls.jsx)("span", {
                                  children: ds
                                }), (0, Ls.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Xs(Gs)
                                })]
                              }), (0, Ls.jsx)("input", {
                                type: "range",
                                min: xs,
                                max: fs,
                                step: Bs,
                                value: Math.min(fs, Math.max(xs, Gs)),
                                "aria-label": ds,
                                onChange: ss => {
                                  Ys(Number(ss.target.value))
                                }
                              })]
                            })
                          }

                          function ff(ss) {
                            let {
                              opts: ds,
                              onChange: xs
                            } = ss;
                            const fs = ds.colorGradients;
                            if (!Pd(fs)) return (0, Ls.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Ls.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Ls.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Ls.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: fs.map(((ss, ds) => (0, Ls.jsx)("input", {
                                  type: "color",
                                  value: sf(ss.color),
                                  "aria-label": `Colour ${ds+1}`,
                                  onChange: ss => {
                                    const Bs = [...fs];
                                    Bs[ds] = {
                                      color: jf(ss.target.value)
                                    }, xs(Bs)
                                  }
                                }, ds)))
                              })]
                            });
                            const Bs = (ss, ds) => {
                              const Bs = [...fs];
                              Bs[ss] = ds, xs(Bs)
                            };
                            return (0, Ls.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Ls.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Ls.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, Ls.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), fs.map(((ss, ds) => {
                                var xs;
                                const fs = null !== (xs = ss.maxColor) && void 0 !== xs ? xs : ss.minColor;
                                return (0, Ls.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Ls.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * ss.timeFraction), "%"]
                                  }), (0, Ls.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${sf(ss.minColor)}, ${sf(fs)})`
                                    }
                                  }), (0, Ls.jsx)("input", {
                                    type: "color",
                                    value: sf(ss.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*ss.timeFraction)}%`,
                                    onChange: xs => {
                                      Bs(ds, {
                                        ...ss,
                                        minColor: [...jf(xs.target.value), ss.minColor[3]]
                                      })
                                    }
                                  }), (0, Ls.jsx)("input", {
                                    type: "color",
                                    value: sf(fs),
                                    "aria-label": `Maximum colour at ${Math.round(100*ss.timeFraction)}%`,
                                    onChange: xs => {
                                      Bs(ds, {
                                        ...ss,
                                        maxColor: [...jf(xs.target.value), fs[3]]
                                      })
                                    }
                                  })]
                                }, ds)
                              }))]
                            })
                          }
                          const Jf = [-.5, -.5, -.5],
                            Bf = [.5, .5, .5],
                            Gf = [0, 1, 2, 3, 4, 5, 6, 7].map((ss => [1 & ss ? Bf[0] : Jf[0], 2 & ss ? Bf[1] : Jf[1], 4 & ss ? Bf[2] : Jf[2]]));class Yf {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(ss, ds, xs, fs) {
                              const Bs = Math.round(31 * ds),
                                Gs = Math.round(31 * xs),
                                Ys = Math.round(31 * fs),
                                Xs = `${Bs}|${Gs}|${Ys}`;
                              let rs = this.tints.get(ss);
                              (!rs || rs.size > 2e3) && (rs = new Map, this.tints.set(ss, rs));
                              let Es = rs.get(Xs);
                              if (Es) return Es;
                              Es = document.createElement("canvas"), Es.width = ss.naturalWidth || 16, Es.height = ss.naturalHeight || 16;
                              const qs = Es.getContext("2d");
                              return qs ? (qs.imageSmoothingEnabled = !1, qs.drawImage(ss, 0, 0, Es.width, Es.height), qs.globalCompositeOperation = "multiply", qs.fillStyle = `rgb(${Bs/31*255}, ${Gs/31*255}, ${Ys/31*255})`, qs.fillRect(0, 0, Es.width, Es.height), qs.globalCompositeOperation = "destination-in", qs.drawImage(ss, 0, 0, Es.width, Es.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), rs.set(Xs, Es), Es
                            }
                          }

                          function Xf(ss) {
                            let {
                              opts: ds,
                              textureUrl: xs,
                              burst: Bs,
                              paused: Gs
                            } = ss;
                            const Ys = (0, fs.useRef)(null),
                              Xs = (0, fs.useRef)(ds);
                            Xs.current = ds;
                            const rs = (0, fs.useRef)(Gs);
                            rs.current = Gs;
                            const Es = (0, fs.useRef)(null),
                              qs = (0, fs.useRef)(null),
                              Ns = (0, fs.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(ss) {
                                let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const xs = [-.5, -.5, -.5],
                                  fs = [.5, .5, .5];
                                let Bs = .5;
                                for (let Gs = 0; Gs < 40; Gs++) {
                                  const Gs = Md(ss, xs, fs, ds),
                                    Ys = Math.max(Gs.life / 30, .001);
                                  for (; Dd(Gs, ss.gravity, Ys);) Bs = Math.max(Bs, Math.hypot(Gs.pos[0], Gs.pos[1], Gs.pos[2]) + Gs.size / 2)
                                }
                                return Bs
                              }(ds)))), [ds]),
                              Ks = (0, fs.useRef)(Ns);
                            return Ks.current = Ns, (0, fs.useEffect)((() => {
                              if (Es.current = null, !xs) return;
                              const ss = new Image;
                              let ds = !1;
                              return ss.onload = () => {
                                ds || (Es.current = ss)
                              }, ss.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${xs}`)
                              }, ss.src = xs, () => {
                                ds = !0
                              }
                            }), [xs]), (0, fs.useEffect)((() => {
                              var ss;
                              null === (ss = qs.current) || void 0 === ss || ss.call(qs)
                            }), [ds, Bs]), (0, fs.useEffect)((() => {
                              const ss = Ys.current,
                                ds = null === ss || void 0 === ss ? void 0 : ss.getContext("2d");
                              if (!ss || !ds) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const xs = new Yf;
                              let fs = [],
                                Bs = 0,
                                Gs = -.7,
                                Ns = Ks.current,
                                ws = performance.now(),
                                Ls = 0,
                                Vs = !0,
                                Fs = null;
                              const is = () => {
                                const ss = Xs.current,
                                  ds = Math.min(400, Math.max(0, Math.ceil(ss.manualEmitCount)));
                                fs = [];
                                for (let xs = 0; xs < ds; xs++) fs.push(Md(ss, Jf, Bf, Math.random));
                                Bs = 0
                              };
                              qs.current = is, is();
                              const Os = Ys => {
                                Ls = requestAnimationFrame(Os);
                                const qs = Math.min(.05, (Ys - ws) / 1e3);
                                if (ws = Ys, !Vs) return;
                                const ps = window.devicePixelRatio || 1,
                                  us = Math.round(ss.clientWidth * ps),
                                  gs = Math.round(ss.clientHeight * ps);
                                if (0 === us || 0 === gs) return;
                                ss.width === us && ss.height === gs || (ss.width = us, ss.height = gs);
                                const es = Xs.current;
                                null === Fs && (Gs += .18 * qs), Ns += (Ks.current - Ns) * Math.min(1, 4 * qs);
                                const Rs = .6 * qs;
                                fs = fs.filter((ss => Dd(ss, es.gravity, Rs))), 0 !== fs.length || rs.current || (Bs += qs, Bs > .6 && is());
                                const Ss = function(ss, ds, xs, fs) {
                                  const Bs = 3.2 * fs,
                                    Gs = .44 * Math.min(ss, ds) * Bs / fs,
                                    Ys = Math.cos(xs),
                                    Xs = Math.sin(xs),
                                    rs = Math.cos(.42),
                                    Es = Math.sin(.42);
                                  return (xs, fs, qs) => {
                                    const Ns = xs * Xs + qs * Ys,
                                      Ks = Bs - (fs * Es + Ns * rs);
                                    if (Ks < .05) return null;
                                    const ws = Gs / Ks;
                                    return {
                                      x: ss / 2 + (xs * Ys - qs * Xs) * ws,
                                      y: ds / 2 - (fs * rs - Ns * Es) * ws,
                                      scale: ws,
                                      depth: Ks
                                    }
                                  }
                                }(us, gs, Gs, Ns);
                                ! function(ss, ds, xs, fs, Bs) {
                                  const Gs = ss.createLinearGradient(0, 0, 0, xs);
                                  Gs.addColorStop(0, "#23262d"), Gs.addColorStop(1, "#16181c"), ss.globalCompositeOperation = "source-over", ss.globalAlpha = 1, ss.fillStyle = Gs, ss.fillRect(0, 0, ds, xs);
                                  const Ys = (ds, xs) => {
                                      const Bs = fs(ds[0], ds[1], ds[2]),
                                        Gs = fs(xs[0], xs[1], xs[2]);
                                      Bs && Gs && (ss.beginPath(), ss.moveTo(Bs.x, Bs.y), ss.lineTo(Gs.x, Gs.y), ss.stroke())
                                    },
                                    Xs = Math.ceil(Bs) + 1,
                                    rs = Jf[1];
                                  ss.lineWidth = 1, ss.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let Es = -Xs; Es <= Xs; Es++) Ys([Es + .5, rs, .5 - Xs], [Es + .5, rs, Xs + .5]), Ys([.5 - Xs, rs, Es + .5], [Xs + .5, rs, Es + .5]);
                                  ss.strokeStyle = "rgba(255, 255, 255, 0.28)", ss.setLineDash([4, 4]);
                                  for (const Es of Gf)
                                    for (const ss of Gf) {
                                      const ds = [0, 1, 2].filter((ds => Es[ds] !== ss[ds]));
                                      1 === ds.length && Es[ds[0]] < ss[ds[0]] && Ys(Es, ss)
                                    }
                                  ss.setLineDash([])
                                }(ds, us, gs, Ss, Ns);
                                const bs = Es.current,
                                  Ws = fs.map((ss => ({
                                    particle: ss,
                                    at: Ss(ss.pos[0], ss.pos[1], ss.pos[2])
                                  }))).filter((ss => null !== ss.at)).sort(((ss, ds) => ds.at.depth - ss.at.depth));
                                ds.imageSmoothingEnabled = !1;
                                for (const ss of function(ss) {
                                    switch (ss) {
                                      case od.f.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case od.f.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case od.f.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case od.f.MultiplyAdd:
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
                                  }(es.blendMode)) {
                                  ds.globalCompositeOperation = ss.operation;
                                  for (const {
                                      particle: fs,
                                      at: Bs
                                    }
                                    of Ws) {
                                    const [Gs, Ys, Xs, rs] = hd(fs), Es = Math.max(1, fs.size * Bs.scale);
                                    ds.globalAlpha = ss.usesAlpha ? Math.min(1, Math.max(0, rs)) : 1, bs ? ds.drawImage(xs.get(bs, Gs, Ys, Xs), Bs.x - Es / 2, Bs.y - Es / 2, Es, Es) : (ds.fillStyle = `rgb(${255*Gs}, ${255*Ys}, ${255*Xs})`, ds.fillRect(Bs.x - Es / 2, Bs.y - Es / 2, Es, Es))
                                  }
                                }
                                ds.globalCompositeOperation = "source-over", ds.globalAlpha = 1
                              };
                              Ls = requestAnimationFrame(Os);
                              const ps = new IntersectionObserver((ss => {
                                let [ds] = ss;
                                Vs = ds.isIntersecting
                              }));
                              ps.observe(ss);
                              const us = ds => {
                                  Fs = ds.clientX, ss.setPointerCapture(ds.pointerId)
                                },
                                gs = ss => {
                                  null !== Fs && (Gs += .01 * (ss.clientX - Fs), Fs = ss.clientX)
                                },
                                es = () => {
                                  Fs = null
                                };
                              return ss.addEventListener("pointerdown", us), ss.addEventListener("pointermove", gs), ss.addEventListener("pointerup", es), ss.addEventListener("pointercancel", es), () => {
                                cancelAnimationFrame(Ls), ps.disconnect(), qs.current = null, ss.removeEventListener("pointerdown", us), ss.removeEventListener("pointermove", gs), ss.removeEventListener("pointerup", es), ss.removeEventListener("pointercancel", es)
                              }
                            }), []), (0, Ls.jsx)("canvas", {
                              ref: Ys,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${ds.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const rf = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            Ef = [{
                              mode: od.f.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: od.f.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: od.f.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: od.f.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: od.f.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            qf = (0, fs.forwardRef)((function(ss, ds) {
                              var xs, Bs;
                              let {
                                textures: Ys
                              } = ss;
                              const Xs = gx(),
                                rs = (0, fs.useRef)(null),
                                [Es, qs] = (0, fs.useState)(Id),
                                [Ns, Ks] = (0, fs.useState)("example"),
                                [ws, Vs] = (0, fs.useState)(0),
                                [is, Os] = (0, fs.useState)(!1),
                                us = ss => {
                                  const ds = "example" === ss ? Id : md(ss);
                                  ds && (qs(ds), Ks(ss))
                                };
                              (0, fs.useImperativeHandle)(ds, (() => ({
                                preview: ss => {
                                  var ds;
                                  us(ss), null === (ds = rs.current) || void 0 === ds || ds.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const gs = ss => {
                                  qs({
                                    ...Es,
                                    ...ss
                                  }), Ks(null)
                                },
                                es = function(ss, ds) {
                                  if (null !== ds) return `${xx}    presetId: "${ds}",\n${fx}\n})`;
                                  const xs = ss.velocityGradients.map((ss => `        {\n            timeFraction: ${sx(ss.timeFraction)},\n            factor: ${sx(ss.factor)},\n            factor2: ${sx(ss.factor2)},\n        },`)),
                                    fs = [`    dir1: ${jx(ss.dir1)},`, `    dir2: ${jx(ss.dir2)},`, fx, `    texture: "${ss.texture}",`, `    minLifeTime: ${sx(ss.minLifeTime)},`, `    maxLifeTime: ${sx(ss.maxLifeTime)},`, `    minEmitPower: ${sx(ss.minEmitPower)},`, `    maxEmitPower: ${sx(ss.maxEmitPower)},`, `    minSize: ${sx(ss.minSize)},`, `    maxSize: ${sx(ss.maxSize)},`, `    manualEmitCount: ${sx(ss.manualEmitCount)},`, `    gravity: ${jx(ss.gravity)},`, `    colorGradients: ${dx(ss.colorGradients,"    ")},`, `    velocityGradients: ${xs.length>0?`[\n${xs.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${sx(ss.blendMode)},`];
                                  return void 0 !== ss.hideDist && fs.push(`    hideDist: ${sx(ss.hideDist)},`), `${xx}${fs.join("\n")}\n})`
                                }(Es, null === Ns || "example" === Ns ? null : Ns),
                                Ss = Ys.includes(Es.texture) ? Ys : [...Ys, Es.texture];
                              return (0, Ls.jsxs)("section", {
                                ref: rs,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, Ls.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, Ls.jsxs)("div", {
                                    children: [(0, Ls.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, Ls.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, Ls.jsx)(ps, {
                                    text: es,
                                    label: "Copy code"
                                  })]
                                }), (0, Ls.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Ls.jsx)("button", {
                                    type: "button",
                                    className: Gs()("DocsVariantChip", {
                                      Active: "example" === Ns
                                    }),
                                    onClick: () => {
                                      us("example")
                                    },
                                    children: "Example"
                                  }), rf.filter((ss => null !== md(ss))).map((ss => (0, Ls.jsx)("button", {
                                    type: "button",
                                    className: Gs()("DocsVariantChip", {
                                      Active: Ns === ss
                                    }),
                                    onClick: () => {
                                      us(ss)
                                    },
                                    children: ss
                                  }, ss))), (0, Ls.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== Ns && void 0 !== Ns ? Ns : "custom",
                                    "aria-label": "Preset",
                                    onChange: ss => {
                                      us(ss.target.value)
                                    },
                                    children: [(0, Ls.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === Ns && (0, Ls.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), ld.e.map((ss => (0, Ls.jsx)("option", {
                                      value: ss,
                                      children: ss
                                    }, ss)))]
                                  })]
                                }), (0, Ls.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Ls.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Ls.jsx)(Xf, {
                                      opts: Es,
                                      textureUrl: null !== (xs = null === Xs || void 0 === Xs ? void 0 : Xs.getParticleTextureUrl(Es.texture)) && void 0 !== xs ? xs : null,
                                      burst: ws,
                                      paused: is
                                    }), (0, Ls.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Ls.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          Vs(ws + 1)
                                        },
                                        children: [(0, Ls.jsx)(Fs, {
                                          name: "replay"
                                        }), (0, Ls.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Ls.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": is,
                                        onClick: () => {
                                          Os(!is)
                                        },
                                        children: [(0, Ls.jsx)(Fs, {
                                          name: is ? "play" : "pause"
                                        }), (0, Ls.jsx)("span", {
                                          children: is ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, Ls.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, Ls.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Ls.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, Ls.jsx)("span", {
                                          children: "Texture"
                                        }), (0, Ls.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: Es.texture
                                        })]
                                      }), (0, Ls.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: Ss.map((ss => {
                                          var ds;
                                          const xs = null !== (ds = null === Xs || void 0 === Xs ? void 0 : Xs.getParticleTextureUrl(ss)) && void 0 !== ds ? ds : null;
                                          return (0, Ls.jsx)("button", {
                                            type: "button",
                                            className: Gs()("DocsParticleTexture", {
                                              Active: Es.texture === ss
                                            }),
                                            title: ss,
                                            "aria-label": ss,
                                            "aria-pressed": Es.texture === ss,
                                            onClick: () => {
                                              gs({
                                                texture: ss
                                              })
                                            },
                                            children: xs ? (0, Ls.jsx)("img", {
                                              src: xs,
                                              alt: ""
                                            }) : (0, Ls.jsx)(Fs, {
                                              name: "image"
                                            })
                                          }, ss)
                                        }))
                                      })]
                                    }), (0, Ls.jsx)(xf, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: Es.manualEmitCount,
                                      onChange: ss => {
                                        gs({
                                          manualEmitCount: ss
                                        })
                                      }
                                    }), (0, Ls.jsx)(df, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: Es.minLifeTime,
                                      high: Es.maxLifeTime,
                                      onChange: (ss, ds) => {
                                        gs({
                                          minLifeTime: ss,
                                          maxLifeTime: ds
                                        })
                                      }
                                    }), (0, Ls.jsx)(df, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: Es.minEmitPower,
                                      high: Es.maxEmitPower,
                                      onChange: (ss, ds) => {
                                        gs({
                                          minEmitPower: ss,
                                          maxEmitPower: ds
                                        })
                                      }
                                    }), (0, Ls.jsx)(df, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: Es.minSize,
                                      high: Es.maxSize,
                                      onChange: (ss, ds) => {
                                        gs({
                                          minSize: ss,
                                          maxSize: ds
                                        })
                                      }
                                    }), (0, Ls.jsx)(xf, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (Bs = Es.gravity[1]) && void 0 !== Bs ? Bs : 0,
                                      onChange: ss => {
                                        var ds, xs;
                                        gs({
                                          gravity: [null !== (ds = Es.gravity[0]) && void 0 !== ds ? ds : 0, ss, null !== (xs = Es.gravity[2]) && void 0 !== xs ? xs : 0]
                                        })
                                      }
                                    }), (0, Ls.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Ls.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, Ls.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, Ls.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: Es.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: ss => {
                                          gs({
                                            blendMode: Number(ss.target.value)
                                          })
                                        },
                                        children: Ef.map((ss => {
                                          let {
                                            mode: ds,
                                            label: xs
                                          } = ss;
                                          return (0, Ls.jsx)("option", {
                                            value: ds,
                                            children: xs
                                          }, ds)
                                        }))
                                      })]
                                    }), (0, Ls.jsx)(ff, {
                                      opts: Es,
                                      onChange: ss => {
                                        gs({
                                          colorGradients: ss
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Ls.jsx)(Rs, {
                                  code: es,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var Nf = xs(5875),
                            Kf = xs(2307);

                          function wf(ss, ds) {
                            return ss ? Nf.b.includes(ds) ? ss.getIngameIconUrl(ds) : ss.getItemIconUrl(ds) : null
                          }

                          function Lf(ss) {
                            var ds, xs, fs;
                            let {
                              part: Bs,
                              assets: Ys
                            } = ss;
                            const Xs = wf(Ys, Bs.icon),
                              rs = null !== (ds = null === (xs = Bs.style) || void 0 === xs ? void 0 : xs.fontSize) && void 0 !== ds ? ds : "1.8em",
                              Es = (0, zj.zc)(Bs.style);
                            return (0, Ls.jsxs)("span", {
                              className: Gs()("DocsBloxdTextIcon", {
                                Missing: !Xs
                              }),
                              style: {
                                width: rs,
                                height: rs,
                                opacity: null === (fs = Bs.style) || void 0 === fs ? void 0 : fs.opacity
                              },
                              title: Xs ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [Xs && Es && (0, Ls.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: Es,
                                  maskImage: `url("${Xs}")`,
                                  WebkitMaskImage: `url("${Xs}")`
                                }
                              }), Xs ? (0, Ls.jsx)("img", {
                                src: Xs,
                                alt: "",
                                className: Gs()({
                                  Tinted: Es
                                })
                              }) : (0, Ls.jsx)(Fs, {
                                name: "image"
                              })]
                            })
                          }

                          function Vf(ss) {
                            let {
                              parts: ds,
                              className: xs
                            } = ss;
                            const fs = gx(),
                              Bs = [];
                            let Ys = [];
                            const Xs = ss => {
                              Ys.length > 0 && (Bs.push((0, Ls.jsx)(Kf.e, {
                                text: Ys
                              }, `run-${ss}`)), Ys = [])
                            };
                            return ds.forEach(((ss, ds) => {
                              "icon" !== Ij(ss) || lj(ss.icon) ? Ys.push(ss) : (Xs(ds), Bs.push((0, Ls.jsx)(Lf, {
                                part: ss,
                                assets: fs
                              }, `icon-${ds}`)))
                            })), Xs(ds.length), (0, Ls.jsx)("div", {
                              className: Gs()("DocsStyledTextPreview", xs),
                              children: Bs
                            })
                          }
                          const Ff = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let Of = null;

                          function pf(ss) {
                            if (Of ??= document.createElement("canvas").getContext("2d"), !Of) return "#000000";
                            Of.fillStyle = "#000000", Of.fillStyle = ss;
                            const ds = Of.fillStyle;
                            return ds.startsWith("#") ? ds : "#000000"
                          }

                          function uf(ss) {
                            let {
                              value: ds,
                              label: xs,
                              onChange: fs
                            } = ss;
                            return (0, Ls.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Ls.jsx)("input", {
                                type: "color",
                                value: pf(ds),
                                "aria-label": `${xs} picker`,
                                onChange: ss => {
                                  fs(ss.target.value)
                                }
                              }), (0, Ls.jsx)("input", {
                                type: "text",
                                value: ds,
                                placeholder: "#ffb914 or gold",
                                "aria-label": xs,
                                spellCheck: !1,
                                onChange: ss => {
                                  fs(ss.target.value)
                                }
                              })]
                            })
                          }

                          function gf(ss) {
                            let {
                              value: ds,
                              fontAwesomeIcons: xs,
                              onChange: Bs
                            } = ss;
                            const Ys = gx(),
                              [Xs, rs] = (0, fs.useState)(lj(ds) ? "fontAwesome" : "bloxd"),
                              [Es, qs] = (0, fs.useState)(""),
                              Ns = Es.trim().toLowerCase(),
                              Ks = "bloxd" === Xs ? Nf.b : xs,
                              ws = Ns ? Ks.filter((ss => ss.toLowerCase().includes(Ns))) : Ks;
                            return (0, Ls.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Ls.jsx)("input", {
                                type: "text",
                                value: ds,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: ss => {
                                  Bs(ss.target.value)
                                }
                              }), (0, Ls.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, Ls.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((ss => (0, Ls.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": Xs === ss,
                                    className: Gs()("DocsVariantChip", {
                                      Active: Xs === ss
                                    }),
                                    onClick: () => {
                                      rs(ss)
                                    },
                                    children: "bloxd" === ss ? `Bloxd icons (${Nf.b.length})` : `Font Awesome (${xs.length})`
                                  }, ss))), (0, Ls.jsx)("input", {
                                    type: "search",
                                    value: Es,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: ss => {
                                      qs(ss.target.value)
                                    }
                                  })
                                ]
                              }), (0, Ls.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [ws.map((ss => {
                                  const xs = "bloxd" === Xs ? wf(Ys, ss) : null;
                                  return (0, Ls.jsx)("button", {
                                    type: "button",
                                    title: ss,
                                    "aria-label": ss,
                                    "aria-pressed": ss === ds,
                                    className: Gs()("DocsIconPickerOption", {
                                      Active: ss === ds
                                    }),
                                    onClick: () => {
                                      Bs(ss)
                                    },
                                    children: "fontAwesome" === Xs ? (0, Ls.jsx)(gd.e, {
                                      name: ss
                                    }) : xs ? (0, Ls.jsx)("img", {
                                      src: xs,
                                      alt: ""
                                    }) : (0, Ls.jsx)(Fs, {
                                      name: "image"
                                    })
                                  }, ss)
                                })), 0 === ws.length && (0, Ls.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", Es, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function ef(ss) {
                            let {
                              property: ds,
                              value: xs,
                              fontAwesomeIcons: fs,
                              onChange: Bs
                            } = ss;
                            const {
                              field: Gs,
                              label: Ys
                            } = ds, Xs = ss => "" !== ss || ds.isRequired ? ss : void 0;
                            switch (Gs.kind) {
                              case "text":
                                return Gs.multiline ? (0, Ls.jsx)("textarea", {
                                  value: String(null !== xs && void 0 !== xs ? xs : ""),
                                  rows: 2,
                                  "aria-label": Ys,
                                  onChange: ss => {
                                    Bs(ss.target.value)
                                  }
                                }) : (0, Ls.jsx)("input", {
                                  type: "text",
                                  value: String(null !== xs && void 0 !== xs ? xs : ""),
                                  "aria-label": Ys,
                                  onChange: ss => {
                                    Bs(Xs(ss.target.value))
                                  }
                                });
                              case "size":
                                return (0, Ls.jsx)("input", {
                                  type: "text",
                                  value: String(null !== xs && void 0 !== xs ? xs : ""),
                                  placeholder: ds.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": Ys,
                                  spellCheck: !1,
                                  onChange: ss => {
                                    Bs(Xs(ss.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Ls.jsx)(uf, {
                                  value: String(null !== xs && void 0 !== xs ? xs : ""),
                                  label: Ys,
                                  onChange: ss => {
                                    Bs(Xs(ss))
                                  }
                                });
                              case "colours": {
                                const ss = Array.isArray(xs) ? xs : [],
                                  ds = ss => {
                                    Bs(ss.length > 0 ? ss : void 0)
                                  };
                                return (0, Ls.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [ss.map(((xs, fs) => (0, Ls.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Ls.jsx)(uf, {
                                      value: xs,
                                      label: `${Ys} ${fs+1}`,
                                      onChange: xs => {
                                        ds(ss.map(((ss, ds) => ds === fs ? xs : ss)))
                                      }
                                    }), (0, Ls.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${fs+1}`,
                                      onClick: () => {
                                        ds(ss.filter(((ss, ds) => ds !== fs)))
                                      },
                                      children: (0, Ls.jsx)(Fs, {
                                        name: "cross"
                                      })
                                    })]
                                  }, fs))), (0, Ls.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var xs;
                                      ds([...ss, null !== (xs = ss.at(-1)) && void 0 !== xs ? xs : "#ffffff"])
                                    },
                                    children: [(0, Ls.jsx)(Fs, {
                                      name: "plus"
                                    }), 0 === ss.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var rs;
                                const ss = "number" === typeof xs ? xs : Number(null !== (rs = ds.defaultText) && void 0 !== rs ? rs : 0);
                                return (0, Ls.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Ls.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ss,
                                    "aria-label": Ys,
                                    onChange: ss => {
                                      Bs(Number(ss.target.value))
                                    }
                                  }), (0, Ls.jsx)("output", {
                                    children: ss.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Ls.jsxs)("select", {
                                  value: String(null !== xs && void 0 !== xs ? xs : ""),
                                  "aria-label": Ys,
                                  onChange: ss => {
                                    Bs(Xs(ss.target.value))
                                  },
                                  children: [!ds.isRequired && (0, Ls.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", ds.defaultText, ")"]
                                  }), Gs.options.map((ss => (0, Ls.jsx)("option", {
                                    value: ss,
                                    children: ss
                                  }, ss)))]
                                });
                              case "icon":
                                return (0, Ls.jsx)(gf, {
                                  value: String(null !== xs && void 0 !== xs ? xs : ""),
                                  fontAwesomeIcons: fs,
                                  onChange: Bs
                                })
                            }
                          }

                          function Rf(ss) {
                            let ds;
                            try {
                              ds = JSON.parse(ss)
                            } catch (xs) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${xs.message}`
                              }
                            }
                            return fd(ds) ? {
                              part: ds,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function Sf(ss) {
                            let {
                              parts: ds,
                              index: xs,
                              fontAwesomeIcons: Bs,
                              onChange: Gs,
                              rD: Ys,
                              onClose: Xs
                            } = ss;
                            const rs = (0, fs.useContext)(Vj),
                              qs = (0, fs.useRef)(null),
                              Ns = ds[xs],
                              Ks = Ij(Ns),
                              [ws, Vs] = (0, fs.useState)((() => JSON.stringify(Ns, null, 2))),
                              is = (0, fs.useMemo)((() => "other" === Ks ? Rf(ws).error : null), [Ks, ws]);
                            (0, fs.useEffect)((() => {
                              var ss;
                              null === (ss = qs.current) || void 0 === ss || ss.focus()
                            }), []);
                            const Os = (0, Ls.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: ss => {
                                ss.target === ss.currentTarget && Xs()
                              },
                              children: (0, Ls.jsxs)("div", {
                                ref: qs,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${xs+1}: ${oj[Ks]}`,
                                tabIndex: -1,
                                onKeyDown: ss => {
                                  "Escape" === ss.key ? (ss.stopPropagation(), Xs()) : "Tab" === ss.key && qs.current && function(ss, ds) {
                                    const xs = Array.from(ss.querySelectorAll(wj.b)),
                                      fs = xs[0],
                                      Bs = xs.at(-1);
                                    if (!fs || !Bs) return;
                                    const Gs = document.activeElement;
                                    !ds.shiftKey || Gs !== fs && Gs !== ss ? ds.shiftKey || Gs !== Bs || (ds.preventDefault(), fs.focus()) : (ds.preventDefault(), Bs.focus())
                                  }(qs.current, ss)
                                },
                                children: [(0, Ls.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Ls.jsxs)("div", {
                                    children: [(0, Ls.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", xs + 1]
                                    }), (0, Ls.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: oj[Ks]
                                    })]
                                  }), (0, Ls.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: Xs,
                                    children: (0, Ls.jsx)(Fs, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Ls.jsx)(Vf, {
                                  parts: ds,
                                  className: "DocsTextDialogPreview"
                                }), (0, Ls.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === Ks ? (0, Ls.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Ls.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Ls.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: ws,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: ss => {
                                        Vs(ss.target.value);
                                        const ds = Rf(ss.target.value);
                                        null !== ds.part && Gs(ds.part)
                                      }
                                    }), is && (0, Ls.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: is
                                    })]
                                  }) : kj[Ks].map((ss => {
                                    const ds = nj(Ns, ss.path),
                                      xs = ss.isRequired ? JSON.stringify(tj(Ns, ss.path)) === JSON.stringify(Ns) : void 0 === ds;
                                    return (0, Ls.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Ls.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Ls.jsx)("span", {
                                          children: ss.label
                                        }), (0, Ls.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: xs,
                                          "aria-label": `Reset ${ss.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Gs(tj(Ns, ss.path))
                                          },
                                          children: [(0, Ls.jsx)(Fs, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Ls.jsx)(ef, {
                                        property: ss,
                                        value: ds,
                                        fontAwesomeIcons: Bs,
                                        onChange: ds => {
                                          Gs(Mj(Ns, ss.path, ds))
                                        }
                                      }), !ss.isRequired && (0, Ls.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", ss.defaultText]
                                      })]
                                    }, ss.path.join("."))
                                  }))
                                }), (0, Ls.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, Ls.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: Ys,
                                    children: [(0, Ls.jsx)(Fs, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Ls.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: Xs,
                                    children: "Done"
                                  })]
                                }), (0, Ls.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: Ff.map((ss => (0, Ls.jsx)("option", {
                                    value: ss
                                  }, ss)))
                                })]
                              })
                            });
                            return rs ? (0, Es.createPortal)(Os, rs) : Os
                          }
                          const bf = [{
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
                            Wf = Object.keys(mj);

                          function Hf(ss) {
                            let {
                              fontAwesomeIcons: ds
                            } = ss;
                            const [xs, Bs] = (0, fs.useState)(bf[0].parts), [Ys, Xs] = (0, fs.useState)((() => jd(bf[0].parts))), [rs, Es] = (0, fs.useState)(null), [qs, Ns] = (0, fs.useState)(!1), [Ks, ws] = (0, fs.useState)(null), [Vs, is] = (0, fs.useState)(!1), [Os, ps] = (0, fs.useState)(null), us = (0, fs.useRef)(null), gs = jd(xs);
                            (0, fs.useLayoutEffect)((() => {
                              var ss;
                              if (!Os) return;
                              const ds = ss => {
                                  var ds;
                                  return null === (ds = us.current) || void 0 === ds ? void 0 : ds.querySelector(`[data-focus-key="${ss}"]`)
                                },
                                xs = ds(Os.key);
                              null === (ss = xs && !xs.disabled ? xs : ds(Os.fallback)) || void 0 === ss || ss.focus(), ps(null)
                            }), [Os]);
                            const es = ss => {
                                Bs(ss), Xs(jd(ss)), Es(null)
                              },
                              Ss = ss => {
                                es(xs.filter(((ds, xs) => xs !== ss))), ps({
                                  key: `edit-${Math.min(ss,xs.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              bs = (ss, ds) => {
                                const fs = [...xs],
                                  [Bs] = fs.splice(ss, 1);
                                fs.splice(ss + ds, 0, Bs), es(fs);
                                ps({
                                  key: `${ds<0?"up":"down"}-${ss+ds}`,
                                  fallback: `edit-${ss+ds}`
                                })
                              };
                            return (0, Ls.jsxs)("section", {
                              ref: us,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, Ls.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, Ls.jsxs)("div", {
                                  children: [(0, Ls.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, Ls.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, Ls.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: bf.map((ss => (0, Ls.jsx)("button", {
                                  type: "button",
                                  className: Gs()("DocsVariantChip", {
                                    Active: gs === jd(ss.parts)
                                  }),
                                  onClick: () => {
                                    es(ss.parts)
                                  },
                                  children: ss.label
                                }, ss.label)))
                              }), (0, Ls.jsx)(Vf, {
                                parts: xs,
                                className: "DocsTextEditorPreview"
                              }), (0, Ls.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, Ls.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Ls.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, Ls.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [xs.map(((ss, ds) => {
                                      const fs = Ij(ss);
                                      return (0, Ls.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Ls.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${ds}`,
                                          "aria-label": `Edit part ${ds+1}, ${oj[fs]}`,
                                          onClick: () => {
                                            ws(ds)
                                          },
                                          children: [(0, Ls.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: oj[fs]
                                          }), (0, Ls.jsx)(Vf, {
                                            parts: [ss],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== fs && (0, Ls.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: hj(ss)
                                          })]
                                        }), (0, Ls.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Ls.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${ds+1} up`,
                                            "data-focus-key": `up-${ds}`,
                                            disabled: 0 === ds,
                                            onClick: () => {
                                              bs(ds, -1)
                                            },
                                            children: (0, Ls.jsx)(Fs, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Ls.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${ds+1} down`,
                                            "data-focus-key": `down-${ds}`,
                                            disabled: ds === xs.length - 1,
                                            onClick: () => {
                                              bs(ds, 1)
                                            },
                                            children: (0, Ls.jsx)(Fs, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Ls.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${ds+1}`,
                                            onClick: () => {
                                              Ss(ds)
                                            },
                                            children: (0, Ls.jsx)(Fs, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, ds)
                                    })), 0 === xs.length && (0, Ls.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Ls.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: ss => {
                                      "Escape" === ss.key && Vs && (ss.stopPropagation(), is(!1), ps({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Ls.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": Vs,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        is(!Vs)
                                      },
                                      children: [(0, Ls.jsx)(Fs, {
                                        name: "plus"
                                      }), "Add a part", (0, Ls.jsx)(Fs, {
                                        name: Vs ? "chevron-up" : "chevron-down"
                                      })]
                                    }), Vs && (0, Ls.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Wf.map((ss => (0, Ls.jsx)("li", {
                                        children: (0, Ls.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (ss => {
                                              es([...xs, mj[ss]]), is(!1), ws(xs.length)
                                            })(ss)
                                          },
                                          children: oj[ss]
                                        })
                                      }, ss)))
                                    })]
                                  })]
                                }), (0, Ls.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Ls.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, Ls.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": qs,
                                      onClick: () => {
                                        Ns(!qs)
                                      },
                                      children: [(0, Ls.jsx)(Fs, {
                                        name: qs ? "check" : "pencil"
                                      }), qs ? "Done" : "Edit"]
                                    })]
                                  }), qs ? (0, Ls.jsxs)(Ls.Fragment, {
                                    children: [(0, Ls.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: Ys,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: ss => {
                                        Xs(ss.target.value);
                                        const ds = Jd(ss.target.value);
                                        Es(ds.error), ds.parts && Bs(ds.parts)
                                      }
                                    }), rs && (0, Ls.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: rs
                                    })]
                                  }) : (0, Ls.jsx)(Rs, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${gs})`
                                  })]
                                })]
                              }), null !== Ks && Ks < xs.length && (0, Ls.jsx)(Sf, {
                                parts: xs,
                                index: Ks,
                                fontAwesomeIcons: ds,
                                onChange: ss => {
                                  ((ss, ds) => {
                                    es(xs.map(((xs, fs) => fs === ss ? ds : xs)))
                                  })(Ks, ss)
                                },
                                rD: () => {
                                  Ss(Ks), ws(null)
                                },
                                onClose: () => {
                                  ws(null), ps({
                                    key: `edit-${Ks}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var vf = xs(6657),
                            Uf = xs(6646),
                            Tf = xs(6652),
                            yf = xs(6666);
                          const Zf = 40,
                            Cf = 800,
                            Af = 150,
                            zf = 8e3,
                            af = 2e3;

                          function lf(ss, ds) {
                            return 12 * Math.log2(ds / ss)
                          }

                          function of(ss, ds) {
                            return Math.round(ss * 2 ** (ds / 12) * 10) / 10
                          }

                          function mf(ss) {
                            return `${ss} ms`
                          }

                          function If(ss) {
                            return `${ss} st`
                          }
                          const Qf = [{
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

                          function kf(ss) {
                            let {
                              synth: ds,
                              onChange: xs
                            } = ss;
                            const fs = (0, vf.i)(ds);
                            return (0, Ls.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, Ls.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Ls.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, Ls.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, Ls.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, Ls.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, Ls.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: vf.d.map((ss => (0, Ls.jsx)("button", {
                                      type: "button",
                                      className: Gs()("DocsVariantChip", {
                                        Active: ds.waveform === ss
                                      }),
                                      "aria-pressed": ds.waveform === ss,
                                      onClick: () => {
                                        xs({
                                          waveform: ss
                                        })
                                      },
                                      children: ss
                                    }, ss)))
                                  })]
                                }), (0, Ls.jsx)(xf, {
                                  label: "Pitch",
                                  min: 0,
                                  max: lf(Zf, Cf),
                                  step: .1,
                                  value: lf(Zf, ds.pitchHz),
                                  format: () => `${ds.pitchHz} Hz`,
                                  onChange: ss => {
                                    xs({
                                      pitchHz: of(Zf, ss)
                                    })
                                  }
                                }), (0, Ls.jsx)(xf, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: ds.syllableMs,
                                  format: mf,
                                  onChange: ss => {
                                    xs({
                                      syllableMs: ss
                                    })
                                  }
                                }), (0, Ls.jsx)(xf, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: ds.volume,
                                  onChange: ss => {
                                    xs({
                                      volume: ss
                                    })
                                  }
                                })]
                              }), (0, Ls.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Ls.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Ls.jsx)(xf, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: ds.durationMs,
                                  format: mf,
                                  onChange: ss => {
                                    xs({
                                      durationMs: ss
                                    })
                                  }
                                }), (0, Ls.jsx)(xf, {
                                  label: "Fade in",
                                  min: 0,
                                  max: fs.durationMs,
                                  step: 1,
                                  value: fs.attackMs,
                                  format: mf,
                                  onChange: ss => {
                                    xs({
                                      attackMs: ss
                                    })
                                  }
                                }), (0, Ls.jsx)(xf, {
                                  label: "Fade out",
                                  min: 0,
                                  max: fs.durationMs - fs.attackMs,
                                  step: 1,
                                  value: fs.releaseMs,
                                  format: mf,
                                  onChange: ss => {
                                    xs({
                                      releaseMs: ss
                                    })
                                  }
                                }), (0, Ls.jsx)(xf, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: ds.glideSemitones,
                                  format: If,
                                  onChange: ss => {
                                    xs({
                                      glideSemitones: ss
                                    })
                                  }
                                }), (0, Ls.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Ls.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== ds.lowpassHz,
                                    onChange: ss => {
                                      xs({
                                        lowpassHz: ss.target.checked ? af : null
                                      })
                                    }
                                  }), (0, Ls.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== ds.lowpassHz && (0, Ls.jsx)(xf, {
                                  label: "Filter",
                                  min: 0,
                                  max: lf(Af, zf),
                                  step: .1,
                                  value: lf(Af, ds.lowpassHz),
                                  format: () => `${ds.lowpassHz} Hz`,
                                  onChange: ss => {
                                    xs({
                                      lowpassHz: of(Af, ss)
                                    })
                                  }
                                })]
                              }), (0, Ls.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Ls.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Qf.map((ss => {
                                  let {
                                    key: fs,
                                    label: Bs,
                                    max: Gs
                                  } = ss;
                                  return (0, Ls.jsx)(xf, {
                                    label: Bs,
                                    min: 0,
                                    max: Gs,
                                    step: .1,
                                    value: ds.intonation[fs],
                                    format: If,
                                    onChange: ss => {
                                      xs({
                                        intonation: {
                                          ...ds.intonation,
                                          [fs]: ss
                                        }
                                      })
                                    }
                                  }, fs)
                                }))]
                              })]
                            })
                          }
                          const Pf = Object.keys(vf.g),
                            nf = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function Mf(ss) {
                            var ds;
                            const xs = JSON.stringify((0, vf.i)(ss));
                            return null !== (ds = Pf.find((ss => JSON.stringify((0, vf.i)(vf.g[ss])) === xs))) && void 0 !== ds ? ds : null
                          }

                          function tf(ss) {
                            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof ss || null === ss) return JSON.stringify(ss);
                            return `{\n${Object.entries(ss).map((ss=>{let[xs,fs]=ss;return`${ds}    ${xs}: ${tf(fs,`${ds}    `)},`})).join("\n")}\n${ds}}`
                          }

                          function hf(ss, ds, xs) {
                            const fs = Mf(ss),
                              Bs = [`    line: ${JSON.stringify(ds)},`];
                            return xs && Bs.push(`    speakerName: ${JSON.stringify(xs)},`), Bs.push("    voice,"), `const voice = ${fs?JSON.stringify(fs):tf((0,vf.i)(ss))}\n\napi.setClientOption(playerId, "dialogue", {\n${Bs.join("\n")}\n})`
                          }
                          const Df = 400,
                            sJ = 90;
                          let jJ = null;

                          function dJ(ss, ds, xs) {
                            return jJ ??= new AudioContext, jJ.resume(), (0, yf.d)(jJ, jJ.destination, ss, ds, xs, (() => {}))
                          }

                          function xJ() {
                            const [ss, ds] = (0, fs.useState)(vf.g.regular), [xs, Bs] = (0, fs.useState)(nf[0]), [Ys, Xs] = (0, fs.useState)("Innkeeper"), [rs, Es] = (0, fs.useState)(0), qs = Kx((ss => ss.volume)), Ns = (0, fs.useRef)(null), Ks = (0, fs.useRef)(0), ws = (0, fs.useRef)(0), Vs = () => {
                              var ss;
                              null === (ss = Ns.current) || void 0 === ss || ss.call(Ns), Ns.current = null
                            };
                            (0, fs.useEffect)((() => () => {
                              var ss;
                              null === (ss = Ns.current) || void 0 === ss || ss.call(Ns), window.clearTimeout(Ks.current)
                            }), []);
                            const is = (0, fs.useMemo)((() => ({
                                line: xs,
                                speakerName: Ys || void 0,
                                voice: ss
                              })), [xs, Ys, ss]),
                              Os = (0, fs.useRef)(is);
                            Os.current = is;
                            const us = Mf(ss),
                              gs = ss => {
                                window.clearTimeout(Ks.current), Vs();
                                const {
                                  plan: ds,
                                  synth: xs
                                } = (0, Tf.d)(ss);
                                xs && (Ns.current = dJ(xs, ds.blips, qs)), Es((ss => ss + 1))
                              },
                              es = hf(ss, xs, Ys);
                            return (0, Ls.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, Ls.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, Ls.jsxs)("div", {
                                  children: [(0, Ls.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, Ls.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, Ls.jsx)(ps, {
                                  text: es,
                                  label: "Copy code"
                                })]
                              }), (0, Ls.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Pf.map((ss => (0, Ls.jsx)("button", {
                                  type: "button",
                                  className: Gs()("DocsVariantChip", {
                                    Active: us === ss
                                  }),
                                  "aria-pressed": us === ss,
                                  onClick: () => {
                                    (ss => {
                                      const xs = vf.g[ss];
                                      ds(xs), gs({
                                        ...is,
                                        voice: xs
                                      })
                                    })(ss)
                                  },
                                  children: ss
                                }, ss))), !us && (0, Ls.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Ls.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Ls.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Ls.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Ls.jsx)(Uf.b, {
                                      display: is
                                    }, rs)
                                  }), (0, Ls.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: ss => {
                                      ss.preventDefault(), gs(is)
                                    },
                                    children: [(0, Ls.jsx)("input", {
                                      value: xs,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: ss => {
                                        Bs(ss.target.value)
                                      }
                                    }), (0, Ls.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Ls.jsx)(Fs, {
                                        name: "play"
                                      }), (0, Ls.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Ls.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: nf.map((ss => (0, Ls.jsx)("button", {
                                      type: "button",
                                      className: Gs()("DocsVariantChip", {
                                        Active: xs === ss
                                      }),
                                      onClick: () => {
                                        var ds;
                                        Bs(ds = ss), gs({
                                          ...is,
                                          line: ds
                                        })
                                      },
                                      children: ss
                                    }, ss)))
                                  }), (0, Ls.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Ls.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Ls.jsx)("input", {
                                      value: Ys,
                                      placeholder: "No name",
                                      onChange: ss => {
                                        Xs(ss.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Ls.jsx)(kf, {
                                  synth: ss,
                                  onChange: xs => {
                                    const fs = {
                                      ...ss,
                                      ...xs
                                    };
                                    ds(fs);
                                    const Bs = {
                                        ...is,
                                        voice: fs
                                      },
                                      Gs = performance.now();
                                    if (Gs - ws.current >= sJ) {
                                      ws.current = Gs, Vs();
                                      const ss = (0, Tf.d)(Bs).plan.blips[0];
                                      ss && (Ns.current = dJ((0, vf.i)(fs), [{
                                        ...ss,
                                        atMs: 0
                                      }], qs))
                                    }
                                    window.clearTimeout(Ks.current), Ks.current = window.setTimeout((() => {
                                      gs(Os.current)
                                    }), Df)
                                  }
                                })]
                              }), (0, Ls.jsx)(Rs, {
                                code: es,
                                lang: "ts"
                              })]
                            })
                          }
                          var fJ = xs(6676);
                          const JJ = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            BJ = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            GJ = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${BJ}`, "g"), fJ.k],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, fJ.k]
                            ];

                          function YJ(ss) {
                            return `${ss.pageId}#${ss.anchor}`
                          }
                          let XJ, rJ, EJ;

                          function qJ(ss) {
                            const ds = (0, Ss.i)(ss),
                              xs = new Set;
                            for (const [, , fs] of ds.matchAll(Ss.e)) {
                              const ss = fs.startsWith("#") ? Is(fs) : null,
                                ds = ss ? YJ({
                                  pageId: ss.page.id,
                                  anchor: ss.anchor
                                }) : null;
                              null !== ds && (XJ || (XJ = new Set(As.flatMap((ss => Hs(ss.layout) ? os(ss).sections.map((ds => YJ({
                                pageId: ss.id,
                                anchor: ds.heading.anchor
                              }))) : [])))), XJ).has(ds) && xs.add(ds)
                            }
                            for (const [, , fs] of ds.matchAll(JJ)) {
                              const ss = Kj(fs);
                              ss && xs.add(YJ(ss))
                            }
                            return xs
                          }

                          function NJ(ss, ds) {
                            const xs = new Set,
                              fs = function(ss) {
                                return ss.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(ss);
                            for (const [, Bs] of fs.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) xs.add(Bs);
                            for (const [Bs, Gs] of GJ)
                              for (const [, ss] of(0, fJ.g)(fs, Bs, Gs)) ds.has(ss) && xs.add(ss);
                            return xs
                          }

                          function KJ(ss, ds, xs, fs) {
                            const Bs = ss.get(ds);
                            Bs ? !fs && Bs.some((ss => ss.pageId === xs.pageId)) || Bs.push(xs) : ss.set(ds, [xs])
                          }
                          const wJ = /^[A-Za-z_$][\w$]*$/;

                          function LJ(ss) {
                            return wJ.test(ss.name) ? ss.name : "options"
                          }

                          function VJ(ss, ds) {
                            const xs = ss.params.map(LJ).join(", ");
                            return ds ? `${ss.name} = (${xs}) => {\n\t\n}` : `api.${ss.name}(${xs})`
                          }

                          function FJ(ss) {
                            let {
                              method: ds,
                              isCallback: xs
                            } = ss;
                            return (0, Ls.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Ls.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [xs ? (0, Ls.jsxs)(Ls.Fragment, {
                                  children: [(0, Ls.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: ds.name
                                  }), (0, Ls.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, Ls.jsxs)(Ls.Fragment, {
                                  children: [(0, Ls.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, Ls.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: ds.name
                                  }), (0, Ls.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), ds.params.map(((ss, xs) => (0, Ls.jsxs)(fs.Fragment, {
                                  children: [xs > 0 && (0, Ls.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Ls.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${ds.name}-${LJ(ss)}`,
                                    children: ss.name
                                  })]
                                }, ss.name))), (0, Ls.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: xs ? ") => " : ")"
                                }), xs && !ds.returns && (0, Ls.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), ds.returns && ds.returns.type && (0, Ls.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!xs && (0, Ls.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Ls.jsx)(Wj, {
                                  type: ds.returns.type
                                })]
                              })]
                            })
                          }

                          function iJ(ss) {
                            let {
                              title: ds,
                              references: xs
                            } = ss;
                            const Bs = (0, fs.useContext)(Lj);
                            return (0, Ls.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Ls.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: ds
                              }), xs.map((ss => (0, Ls.jsx)(Ys.b, {
                                to: ks(Bs, as(ss.pageId), ss.anchor),
                                children: ss.label
                              }, `${ss.pageId}#${ss.anchor}`)))]
                            })
                          }

                          function OJ(ss) {
                            var ds, xs;
                            let {
                              pageId: fs,
                              anchor: Bs
                            } = ss;
                            const Gs = YJ({
                                pageId: fs,
                                anchor: Bs
                              }),
                              Ys = null !== (ds = function() {
                                if (!EJ) {
                                  EJ = new Map;
                                  const fs = new Set(As.filter((ss => "callbacks" === ss.layout)).flatMap((ss => os(ss).sections.map((ss => ss.heading.text)))));
                                  for (const Bs of As)
                                    if ("article" === Bs.layout || "snippets" === Bs.layout)
                                      for (const Gs of (0, Ss.y)(os(Bs)))
                                        for (const {
                                            code: Ys
                                          }
                                          of(0, Ss.k)(Gs.blocks))
                                          for (const Xs of NJ(Ys, fs)) {
                                            const fs = Nj().get(Xs);
                                            if (fs) {
                                              var ss, ds, xs;
                                              const Ys = {
                                                pageId: Bs.id,
                                                anchor: null !== (ss = null === (ds = Gs.heading) || void 0 === ds ? void 0 : ds.anchor) && void 0 !== ss ? ss : "",
                                                label: null !== (xs = Bs.navTitle) && void 0 !== xs ? xs : Bs.title
                                              };
                                              KJ(EJ, YJ(fs), Ys, !1)
                                            }
                                          }
                                }
                                return EJ
                              }().get(Gs)) && void 0 !== ds ? ds : [],
                              Xs = null !== (xs = function() {
                                if (!rJ) {
                                  rJ = new Map;
                                  const ss = as("changelog");
                                  for (const ds of os(ss).sections) {
                                    const xs = new Set(ds.blocks.flatMap((ss => [...qJ(ss)])));
                                    for (const fs of xs) {
                                      const xs = {
                                        pageId: ss.id,
                                        anchor: ds.heading.anchor,
                                        label: ds.heading.text
                                      };
                                      KJ(rJ, fs, xs, !0)
                                    }
                                  }
                                }
                                return rJ
                              }().get(Gs)) && void 0 !== xs ? xs : [];
                            return 0 === Ys.length && 0 === Xs.length ? null : (0, Ls.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [Ys.length > 0 && (0, Ls.jsx)(iJ, {
                                title: "Used in",
                                references: Ys
                              }), Xs.length > 0 && (0, Ls.jsx)(iJ, {
                                title: "Changelog",
                                references: Xs
                              })]
                            })
                          }

                          function pJ(ss) {
                            let {
                              method: ds,
                              pageId: xs,
                              anchor: fs,
                              isCallback: Bs
                            } = ss;
                            const Gs = Bs ? void 0 : Xj().get(ds.name),
                              Ys = ds.description.length > 0 || null === Gs || void 0 === Gs || !Gs.description ? ds.description : (0, Ss.E)(Gs.description);
                            return (0, Ls.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Ls.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Ls.jsx)(Ed, {
                                  level: 2,
                                  text: ds.name,
                                  anchor: fs,
                                  className: "DocsCardTitle"
                                }), (0, Ls.jsx)(ps, {
                                  text: VJ(ds, Bs),
                                  label: Bs ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Ls.jsx)(FJ, {
                                method: ds,
                                isCallback: Bs
                              }), Gs && null !== Gs.deprecation && (0, Ls.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Ls.jsx)("strong", {
                                  children: "Deprecated"
                                }), Gs.deprecation && (0, Ls.jsxs)(Ls.Fragment, {
                                  children: [": ", (0, Ls.jsx)(Rj, {
                                    text: (Xs = Gs.deprecation, (0, fJ.r)(Xs, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, fJ.j)("`\\w"), (ss => {
                                      let [ds] = ss;
                                      return Nj().has(ds) ? `\`${ds}\`` : ds
                                    })))
                                  })]
                                })]
                              }), Ys.length > 0 && (0, Ls.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Ls.jsx)(wd, {
                                  blocks: Ys
                                })
                              }), ds.params.length > 0 && (0, Ls.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Ls.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Ls.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: ds.params.map((ss => (0, Ls.jsxs)("div", {
                                    id: `${ds.name}-${LJ(ss)}`,
                                    className: "DocsParam",
                                    children: [(0, Ls.jsxs)("dt", {
                                      children: [(0, Ls.jsx)("code", {
                                        className: "DocsParamName",
                                        children: ss.name
                                      }), (0, Ls.jsx)(Wj, {
                                        type: ss.type
                                      })]
                                    }), ss.description && (0, Ls.jsx)("dd", {
                                      children: (0, Ls.jsx)(Rj, {
                                        text: ss.description
                                      })
                                    })]
                                  }, ss.name)))
                                })]
                              }), ds.returns && (ds.returns.type || ds.returns.description.length > 0) && (0, Ls.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Ls.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Ls.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [ds.returns.type && (0, Ls.jsx)(Wj, {
                                    type: ds.returns.type
                                  }), ds.returns.description.length > 0 && (0, Ls.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Ls.jsx)(wd, {
                                      blocks: ds.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Ls.jsx)(OJ, {
                                pageId: xs,
                                anchor: fs
                              })]
                            });
                            var Xs
                          }

                          function uJ(ss) {
                            var ds;
                            return null !== ss.defaultValue && "undefined" !== ss.defaultValue ? ss.defaultValue : null !== (ds = ss.example) && void 0 !== ds ? ds : "value"
                          }

                          function gJ(ss) {
                            let {
                              setting: ds,
                              pageId: xs,
                              anchor: fs,
                              setterSnippet: Bs
                            } = ss;
                            const Gs = null === ds.defaultValue ? null : Oj(ds.defaultValue);
                            return (0, Ls.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Ls.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Ls.jsx)(Ed, {
                                  level: 2,
                                  text: ds.name,
                                  anchor: fs,
                                  className: "DocsCardTitle"
                                }), (0, Ls.jsx)(ps, {
                                  text: Bs(ds.name, uJ(ds)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Ls.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Ls.jsxs)("div", {
                                  children: [(0, Ls.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Ls.jsx)("dd", {
                                    children: (0, Ls.jsx)(Wj, {
                                      type: ds.type
                                    })
                                  })]
                                }), null !== ds.defaultValue && (0, Ls.jsxs)("div", {
                                  children: [(0, Ls.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Ls.jsx)("dd", {
                                    children: (0, Ls.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Gs && (0, Ls.jsx)(pj, {
                                        colour: Gs
                                      }), ds.defaultValue]
                                    })
                                  })]
                                }), null !== ds.example && (0, Ls.jsxs)("div", {
                                  children: [(0, Ls.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Ls.jsx)("dd", {
                                    children: (0, Ls.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: ds.example
                                    })
                                  })]
                                })]
                              }), ds.description.length > 0 && (0, Ls.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Ls.jsx)(wd, {
                                  blocks: ds.description
                                })
                              }), (0, Ls.jsx)(OJ, {
                                pageId: xs,
                                anchor: fs
                              })]
                            })
                          }

                          function eJ(ss) {
                            let {
                              section: ds
                            } = ss;
                            return (0, Ls.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Ls.jsx)(Ed, {
                                level: 2,
                                text: ds.heading.text,
                                anchor: ds.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Ls.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Ls.jsx)(wd, {
                                  blocks: ds.blocks
                                })
                              })]
                            })
                          }

                          function RJ(ss) {
                            let {
                              section: ds
                            } = ss;
                            return (0, Ls.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Ls.jsx)(Ed, {
                                level: ds.heading.level,
                                text: ds.heading.text,
                                anchor: ds.heading.anchor
                              }), (0, Ls.jsx)(wd, {
                                blocks: ds.blocks
                              })]
                            })
                          }
                          const SJ = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function bJ(ss) {
                            let {
                              page: ds,
                              section: xs
                            } = ss;
                            if ("methods" === ds.layout || "callbacks" === ds.layout) return (0, Ls.jsx)(pJ, {
                              method: Sd(xs),
                              pageId: ds.id,
                              anchor: xs.heading.anchor,
                              isCallback: "callbacks" === ds.layout
                            });
                            if ("settings" === ds.layout) {
                              const ss = function(ss) {
                                const ds = {
                                  name: ss.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const fs of ss.blocks) {
                                  var xs;
                                  if (Rd(fs)) continue;
                                  const ss = "paragraph" === fs.kind ? fs.text.match(bd) : null;
                                  if (!ss) {
                                    ds.description.push(fs);
                                    continue
                                  }
                                  const Bs = null !== (xs = ed(ss[2])) && void 0 !== xs ? xs : ss[2];
                                  "Type" === ss[1] ? ds.type = Bs : "Default" === ss[1] ? ds.defaultValue = Bs : "" !== Bs && (ds.example = Bs)
                                }
                                return ds.type ? ds : null
                              }(xs);
                              if (ss) return (0, Ls.jsx)(gJ, {
                                setting: ss,
                                pageId: ds.id,
                                anchor: xs.heading.anchor,
                                setterSnippet: ds.setterSnippet
                              })
                            }
                            return "snippets" === ds.layout ? (0, Ls.jsx)(eJ, {
                              section: xs
                            }) : "changelog" === ds.layout ? (0, Ls.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Ls.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Ls.jsx)(Ed, {
                                  level: 2,
                                  text: xs.heading.text,
                                  anchor: xs.heading.anchor
                                })
                              }), (0, Ls.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Ls.jsx)(wd, {
                                  blocks: Wd(xs.blocks)
                                })
                              })]
                            }) : ds.gallery ? (0, Ls.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Ls.jsx)(Ed, {
                                level: xs.heading.level,
                                text: xs.heading.text,
                                anchor: xs.heading.anchor
                              }), (0, Ls.jsx)(Hx, {
                                kind: ds.gallery,
                                content: os(ds),
                                blocks: xs.blocks
                              })]
                            }) : (0, Ls.jsx)(RJ, {
                              section: xs
                            })
                          }

                          function WJ(ss) {
                            let {
                              page: ds,
                              onTocChange: xs
                            } = ss;
                            const Bs = os(ds),
                              [Gs, Ys] = (0, fs.useState)(""),
                              Xs = "article" !== ds.layout,
                              rs = Fd(ds.gallery) ? ds.gallery : null,
                              Es = null !== rs,
                              qs = Gs.trim().toLowerCase(),
                              Ns = (0, fs.useRef)(null),
                              Ks = (0, fs.useCallback)((ss => {
                                var ds;
                                null === (ds = Ns.current) || void 0 === ds || ds.preview(ss)
                              }), []),
                              ws = (0, fs.useMemo)((() => {
                                if (!ds.hasParticlePlayground) return [];
                                const ss = Ud(Bs.intro).find((ss => "names" === ss.kind && !ss.names.some((ss => null !== md(ss.name)))));
                                return "names" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.names.map((ss => ss.name)) : []
                              }), [ds, Bs]),
                              Vs = (0, fs.useMemo)((() => {
                                if (!ds.hasTextPlayground) return [];
                                const ss = Bs.sections.flatMap((ss => ss.blocks.flatMap((ss => {
                                  var ds;
                                  return (null !== (ds = vd(ss)) && void 0 !== ds ? ds : []).flatMap((ss => lj(ss.name) ? [ss.name] : []))
                                }))));
                                return [...new Set(ss)]
                              }), [ds, Bs]),
                              Fs = (0, fs.useMemo)((() => qs ? Bs.sections.filter((ss => function(ss, ds) {
                                return !!ss.heading.text.toLowerCase().includes(ds) || ss.blocks.some((ss => (0, Ss.i)(ss).toLowerCase().includes(ds)))
                              }(ss, qs))) : Bs.sections), [Bs, qs]),
                              is = (0, fs.useMemo)((() => function(ss, ds) {
                                return "article" !== ss.layout ? ds.map((ss => ({
                                  anchor: ss.heading.anchor,
                                  text: ss.heading.text,
                                  level: 2
                                }))) : ds.flatMap((ss => {
                                  const ds = ss.blocks.flatMap((ss => "heading" === ss.kind && 3 === ss.level ? [{
                                    anchor: ss.anchor,
                                    text: ss.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: ss.heading.anchor,
                                    text: ss.heading.text,
                                    level: 2
                                  }, ...ds]
                                }))
                              }(ds, Fs)), [ds, Fs]);
                            return (0, fs.useEffect)((() => {
                              xs(is)
                            }), [is, xs]), (0, Ls.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Ls.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Ls.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: Bs.title || ds.title
                                }), (0, Ls.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: ds.summary
                                }), (0, Ls.jsx)(Dx, {
                                  page: ds
                                }), Xs && (0, Ls.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Ls.jsxs)("span", {
                                    children: [(0, Ls.jsx)("strong", {
                                      children: Bs.sections.length
                                    }), " ", SJ[ds.layout]]
                                  })
                                })]
                              }), "" === ds.slug && (0, Ls.jsx)(Ux, {}), rs && (0, Ls.jsx)(Cx, {
                                kind: rs
                              }, rs), ds.hasParticlePlayground && (0, Ls.jsx)(qf, {
                                ref: Ns,
                                textures: ws
                              }), !Es && Bs.intro.length > 0 && (0, Ls.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: ds.gallery ? (0, Ls.jsx)(px.Provider, {
                                  value: ds.hasParticlePlayground ? Ks : null,
                                  children: (0, Ls.jsx)(Hx, {
                                    kind: ds.gallery,
                                    content: Bs,
                                    blocks: Bs.intro
                                  })
                                }) : (0, Ls.jsx)(wd, {
                                  blocks: Wd(Bs.intro)
                                })
                              }), ds.hasTextPlayground && (0, Ls.jsx)(Hf, {
                                fontAwesomeIcons: Vs
                              }), ds.hasVoicePlayground && (0, Ls.jsx)(xJ, {}), ds.childPageIds && (0, Ls.jsx)(Ux, {
                                cards: ds.childPageIds.map((ss => ({
                                  pageId: ss
                                }))),
                                label: ds.title
                              }), Xs && (0, Ls.jsx)(ud, {
                                className: "DocsFilterBar",
                                value: Gs,
                                placeholder: `Filter ${Bs.sections.length} ${SJ[ds.layout]}\u2026`,
                                label: `Filter ${SJ[ds.layout]}`,
                                onChange: Ys,
                                count: qs ? {
                                  visible: Fs.length,
                                  total: Bs.sections.length
                                } : null
                              }), !Es && (0, Ls.jsxs)("div", {
                                className: `DocsSections Layout-${ds.layout}`,
                                children: [Fs.map((ss => (0, Ls.jsx)(bJ, {
                                  page: ds,
                                  section: ss
                                }, ss.heading.anchor))), 0 === Fs.length && (0, Ls.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", SJ[ds.layout], " match \u201c", Gs, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const cJ = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function HJ(ss) {
                            let {
                              entry: ds,
                              isActive: xs,
                              onNavigate: fs,
                              label: Bs,
                              children: Ys
                            } = ss;
                            return (0, Ls.jsx)("a", {
                              href: `#${ds.anchor}`,
                              "aria-label": Bs,
                              className: Gs()(`Level${ds.level}`, {
                                Active: xs
                              }),
                              "aria-current": xs ? "location" : void 0,
                              onClick: ss => {
                                ss.preventDefault(), fs(ds.anchor)
                              },
                              children: Ys
                            })
                          }

                          function vJ(ss) {
                            let {
                              toc: ds,
                              activeAnchor: xs,
                              onNavigate: Bs
                            } = ss;
                            const Ys = Math.max(0, ds.findIndex((ss => ss.anchor === xs))),
                              Xs = (0, fs.useRef)(null),
                              rs = (0, fs.useRef)(!1);
                            (0, fs.useEffect)((() => {
                              var ss, xs;
                              const fs = null === (ss = Xs.current) || void 0 === ss ? void 0 : ss.closest(".DocsToc"),
                                Bs = null === (xs = Xs.current) || void 0 === xs ? void 0 : xs.querySelector(".DocsTimelineNotch.Active");
                              if (!fs || !Bs) return;
                              let Gs = 0;
                              if (Ys === ds.length - 1) Gs = fs.scrollHeight;
                              else if (Ys > 0) {
                                const ss = fs.getBoundingClientRect(),
                                  ds = Bs.getBoundingClientRect();
                                Gs = fs.scrollTop + ds.top + ds.height / 2 - (ss.top + fs.clientHeight / 2)
                              }
                              fs.scrollTo({
                                top: Gs,
                                behavior: rs.current ? "smooth" : "auto"
                              }), rs.current = !0
                            }), [Ys, ds.length]);
                            const Es = [];
                            return ds.forEach(((ss, ds) => {
                              var xs, fs, Bs;
                              const Gs = function(ss) {
                                  const ds = ss.trim().match(cJ);
                                  return ds ? {
                                    day: ds[1],
                                    month: `${ds[2]} ${ds[3]}`
                                  } : null
                                }(ss.text),
                                Ys = null !== (xs = null === Gs || void 0 === Gs ? void 0 : Gs.month) && void 0 !== xs ? xs : null;
                              null !== Ys && (null === (fs = Es.at(-1)) || void 0 === fs ? void 0 : fs.month) === Ys || Es.push({
                                month: Ys,
                                entries: []
                              }), Es.at(-1).entries.push({
                                entry: ss,
                                day: null !== (Bs = null === Gs || void 0 === Gs ? void 0 : Gs.day) && void 0 !== Bs ? Bs : null,
                                index: ds
                              })
                            })), (0, Ls.jsx)("ol", {
                              ref: Xs,
                              className: "DocsTimeline",
                              children: Es.map((ss => {
                                let {
                                  month: ds,
                                  entries: xs
                                } = ss;
                                return (0, Ls.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [ds && (0, Ls.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: ds
                                  }), (0, Ls.jsx)("ol", {
                                    children: xs.map((ss => {
                                      let {
                                        entry: ds,
                                        day: xs,
                                        index: fs
                                      } = ss;
                                      return (0, Ls.jsx)("li", {
                                        className: Gs()("DocsTimelineNotch", {
                                          Passed: fs < Ys,
                                          Active: fs === Ys
                                        }),
                                        children: (0, Ls.jsx)(HJ, {
                                          entry: ds,
                                          isActive: fs === Ys,
                                          onNavigate: Bs,
                                          label: ds.text,
                                          children: (0, Ls.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== xs && void 0 !== xs ? xs : ds.text
                                          })
                                        })
                                      }, ds.anchor)
                                    }))
                                  })]
                                }, xs[0].entry.anchor)
                              }))
                            })
                          }

                          function UJ(ss) {
                            let {
                              isChangelog: ds,
                              toc: xs,
                              activeAnchor: fs,
                              onNavigate: Bs
                            } = ss;
                            return 0 === xs.length ? null : (0, Ls.jsxs)(Ls.Fragment, {
                              children: [(0, Ls.jsx)("div", {
                                className: "DocsTocTitle",
                                children: ds ? "Updates" : "On this page"
                              }), ds ? (0, Ls.jsx)(vJ, {
                                toc: xs,
                                activeAnchor: fs,
                                onNavigate: Bs
                              }) : (0, Ls.jsx)("ul", {
                                children: xs.map((ss => (0, Ls.jsx)("li", {
                                  children: (0, Ls.jsx)(HJ, {
                                    entry: ss,
                                    isActive: ss.anchor === fs,
                                    onNavigate: Bs,
                                    children: ss.text.replace(/`/g, "")
                                  })
                                }, ss.anchor)))
                              })]
                            })
                          }
                          const TJ = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            yJ = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            ZJ = 20,
                            CJ = 10,
                            AJ = 40,
                            zJ = 120;
                          let aJ;

                          function lJ(ss) {
                            const ds = ss.gallery;
                            if (!ds) return [];
                            if (Fd(ds)) return function(ss) {
                              return pd(ss).entries.map((ss => ss.name))
                            }(ds).map((xs => ({
                              page: ss,
                              anchor: yd(ds, xs),
                              title: xs,
                              kind: yJ[ds],
                              text: "",
                              listedUnder: ss.title
                            })));
                            const xs = os(ss);
                            return (0, Ss.y)(xs).flatMap((fs => {
                              const Bs = fs.heading ? `${ss.title} \u203a ${fs.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : ss.title;
                              return Cd(ds, xs, fs.blocks).flatMap((xs => "names" !== xs.kind ? [] : xs.names.map((fs => {
                                const Gs = xs.isSongs ? "Song" : yJ[ds];
                                return {
                                  page: ss,
                                  anchor: fs.anchor,
                                  title: fs.name,
                                  kind: Gs,
                                  text: "",
                                  listedUnder: Bs
                                }
                              }))))
                            }))
                          }

                          function oJ(ss, ds, xs) {
                            const fs = ss.title.toLowerCase();
                            let Bs = 0;
                            if (fs === ds) Bs = 100;
                            else if (fs.startsWith(ds)) Bs = 80;
                            else if (fs.includes(ds)) Bs = 60;
                            else if (xs.every((ss => fs.includes(ss)))) Bs = 45;
                            else {
                              if (!ss.text.toLowerCase().includes(ds)) return 0;
                              Bs = 20
                            }
                            return Bs - Math.min(fs.length / 10, 9) + ("Page" === ss.kind ? 8 : "Method" === ss.kind ? 3 : 0) - (ss.listedUnder ? ZJ : 0)
                          }

                          function mJ(ss, ds) {
                            const xs = ss.toLowerCase().indexOf(ds),
                              fs = Math.max(0, xs - zJ / 3);
                            return `${fs>0?"\u2026":""}${ss.slice(fs,fs+zJ)}${fs+zJ<ss.length?"\u2026":""}`
                          }

                          function IJ(ss) {
                            let {
                              text: ds,
                              query: xs
                            } = ss;
                            const fs = xs ? ds.toLowerCase().indexOf(xs) : -1;
                            return -1 === fs ? (0, Ls.jsx)(Ls.Fragment, {
                              children: ds
                            }) : (0, Ls.jsxs)(Ls.Fragment, {
                              children: [ds.slice(0, fs), (0, Ls.jsx)("mark", {
                                children: ds.slice(fs, fs + xs.length)
                              }), ds.slice(fs + xs.length)]
                            })
                          }

                          function QJ(ss) {
                            let {
                              basePath: ds,
                              onClose: xs
                            } = ss;
                            const Bs = (0, Xs.z)(),
                              [Ys, rs] = (0, fs.useState)(""),
                              [Es, qs] = (0, fs.useState)(0),
                              Ns = (0, fs.useRef)(null),
                              Ks = (0, fs.useRef)(null),
                              ws = Ys.trim().toLowerCase(),
                              Vs = (0, fs.useMemo)((() => {
                                const ss = (aJ || (aJ = As.flatMap((ss => {
                                  const ds = os(ss);
                                  return [{
                                    page: ss,
                                    anchor: "",
                                    title: ss.title,
                                    kind: "Page",
                                    text: ss.summary
                                  }, ...ds.sections.flatMap((ds => {
                                    const xs = ds.blocks.filter((ss => "paragraph" === ss.kind)).map(Ss.i).join(" ").replace(/[`*]/g, ""),
                                      fs = {
                                        page: ss,
                                        anchor: ds.heading.anchor,
                                        title: ds.heading.text.replace(/`/g, ""),
                                        kind: TJ[ss.layout],
                                        text: xs
                                      },
                                      Bs = ds.blocks.flatMap((ds => "article" === ss.layout && "heading" === ds.kind && 3 === ds.level ? [{
                                        page: ss,
                                        anchor: ds.anchor,
                                        title: ds.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: fs.title
                                      }] : []));
                                    return [fs, ...Bs]
                                  })), ...lJ(ss)]
                                }))), aJ);
                                if (!ws) return ss.filter((ss => "Page" === ss.kind));
                                const ds = ws.split(/\s+/);
                                let xs = 0;
                                return ss.map((ss => ({
                                  entry: ss,
                                  score: oJ(ss, ws, ds)
                                }))).filter((ss => ss.score > 0)).sort(((ss, ds) => ds.score - ss.score)).filter((ss => !ss.entry.listedUnder || (xs++, xs <= CJ))).slice(0, AJ).map((ss => ss.entry))
                              }), [ws]);
                            (0, fs.useEffect)((() => {
                              qs(0)
                            }), [ws]), (0, fs.useEffect)((() => {
                              const ss = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === ss || void 0 === ss || ss.focus()
                              }
                            }), []), (0, fs.useEffect)((() => {
                              var ss, ds;
                              null === (ss = Ns.current) || void 0 === ss || null === (ds = ss.querySelector(".Active")) || void 0 === ds || ds.scrollIntoView({
                                block: "nearest"
                              })
                            }), [Es]);
                            const is = ss => {
                              Bs(ks(ds, ss.page, ss.anchor)), xs()
                            };
                            return (0, Ls.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: ss => {
                                ss.target === ss.currentTarget && xs()
                              },
                              children: (0, Ls.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: ss => {
                                  ss.target !== Ks.current && ss.preventDefault()
                                },
                                onKeyDown: ss => {
                                  if ("Escape" === ss.key) xs();
                                  else if ("Tab" === ss.key) {
                                    var ds;
                                    ss.preventDefault(), null === (ds = Ks.current) || void 0 === ds || ds.focus()
                                  }
                                },
                                children: [(0, Ls.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Ls.jsx)(Fs, {
                                    name: "magnifying-glass"
                                  }), (0, Ls.jsx)("input", {
                                    ref: Ks,
                                    autoFocus: !0,
                                    value: Ys,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": Vs.length > 0 ? `DocsSearchResult-${Es}` : void 0,
                                    onChange: ss => {
                                      rs(ss.target.value)
                                    },
                                    onKeyDown: ss => {
                                      if ("ArrowDown" === ss.key || "ArrowUp" === ss.key) {
                                        ss.preventDefault();
                                        const ds = "ArrowDown" === ss.key ? 1 : -1;
                                        qs((Es + ds + Vs.length) % Math.max(Vs.length, 1))
                                      } else "Enter" === ss.key && Vs[Es] && is(Vs[Es])
                                    }
                                  }), (0, Ls.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Ls.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: Ns,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!ws && (0, Ls.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), Vs.map(((ss, ds) => {
                                    var xs;
                                    return (0, Ls.jsxs)("li", {
                                      id: `DocsSearchResult-${ds}`,
                                      role: "option",
                                      "aria-selected": ds === Es,
                                      className: Gs()("DocsSearchResult", {
                                        Active: ds === Es
                                      }),
                                      onMouseMove: () => {
                                        qs(ds)
                                      },
                                      onClick: () => {
                                        is(ss)
                                      },
                                      children: [(0, Ls.jsx)(Fs, {
                                        name: ss.page.icon
                                      }), (0, Ls.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Ls.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, Ls.jsx)(IJ, {
                                            text: ss.title,
                                            query: ws
                                          })
                                        }), ss.text && (0, Ls.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Ls.jsx)(IJ, {
                                            text: mJ(ss.text, ws),
                                            query: ws
                                          })
                                        })]
                                      }), (0, Ls.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === ss.kind ? "Page" : null !== (xs = ss.listedUnder) && void 0 !== xs ? xs : `${ss.kind} \xb7 ${ss.page.title}`
                                      })]
                                    }, `${ss.page.id}#${ss.anchor}`)
                                  })), ws && 0 === Vs.length && (0, Ls.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Ys, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function kJ(ss, ds) {
                            if (ds < 10) return `${ss.toFixed(1)}s`;
                            const xs = Math.floor(ss);
                            return `${Math.floor(xs/60)}:${String(xs%60).padStart(2,"0")}`
                          }

                          function PJ() {
                            const ss = Kx((ss => ss.track)),
                              ds = Kx((ss => ss.volume)),
                              [xs, Bs] = (0, fs.useState)(0),
                              Ys = (0, fs.useRef)(Jx);
                            if ((0, fs.useEffect)((() => {
                                if (!ss) return;
                                if (Bs(Fx()), "playing" !== ss.status) return;
                                let ds = 0;
                                const xs = () => {
                                  Bs(Fx()), ds = requestAnimationFrame(xs)
                                };
                                return ds = requestAnimationFrame(xs), () => {
                                  cancelAnimationFrame(ds)
                                }
                              }), [ss]), !ss) return null;
                            const Xs = "paused" !== ss.status,
                              rs = Math.min(xs, ss.duration);
                            return (0, Ls.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Ls.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Ls.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": Xs ? `Pause ${ss.name}` : `Play ${ss.name}`,
                                  onClick: Vx,
                                  children: (0, Ls.jsx)(Fs, {
                                    name: Xs ? "pause" : "play"
                                  })
                                }), (0, Ls.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, Ls.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, Ls.jsx)("code", {
                                      children: ss.name
                                    }), (0, Ls.jsx)("span", {
                                      children: ss.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, Ls.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, Ls.jsx)("span", {
                                      children: kJ(rs, ss.duration)
                                    }), (0, Ls.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: ss.duration || 1,
                                      step: .01,
                                      value: rs,
                                      disabled: 0 === ss.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${kJ(rs,ss.duration)} of ${kJ(ss.duration,ss.duration)}`,
                                      onChange: ss => {
                                        const ds = Number(ss.target.value);
                                        ! function(ss) {
                                          var ds;
                                          rx = ss, null === (ds = Yx) || void 0 === ds || ds.seek(ss)
                                        }(ds), Bs(ds)
                                      }
                                    }), (0, Ls.jsx)("span", {
                                      children: ss.duration > 0 ? kJ(ss.duration, ss.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Ls.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Ls.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === ds ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === ds ? ix(Ys.current) : (Ys.current = ds, ix(0))
                                    },
                                    children: (0, Ls.jsx)(Fs, {
                                      name: "volume",
                                      className: Gs()({
                                        Muted: 0 === ds
                                      })
                                    })
                                  }), (0, Ls.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ds,
                                    "aria-label": "Volume",
                                    onChange: ss => {
                                      ix(Number(ss.target.value))
                                    }
                                  })]
                                }), (0, Ls.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var ds;
                                    null === (ds = document.querySelector(`[data-docs-track="${CSS.escape(Bx(ss.name,ss.isSong))}"]`)) || void 0 === ds || ds.focus(), Ox()
                                  },
                                  children: (0, Ls.jsx)(Fs, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var nJ = xs(31);
                          const MJ = "docsTheme",
                            tJ = window.matchMedia("(prefers-color-scheme: light)");

                          function hJ(ss) {
                            let {
                              theme: ds,
                              onChange: xs
                            } = ss;
                            const fs = "dark" === ds ? "light" : "dark";
                            return (0, Ls.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${fs} theme`,
                              title: `Switch to ${fs} theme`,
                              onClick: () => {
                                xs(fs)
                              },
                              children: (0, Ls.jsx)(Fs, {
                                name: "dark" === ds ? "moon" : "sun"
                              })
                            })
                          }
                          const DJ = "https://github.com/Bloxdy/code-api",
                            sB = "https://discord.gg/playbloxd",
                            jB = 180,
                            dB = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function xB(ss) {
                            let {
                              basePath: ds,
                              activePageId: xs,
                              onNavigate: fs
                            } = ss;
                            return (0, Ls.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: zs.map((ss => (0, Ls.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Ls.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: ss.title
                                }), ss.pageIds.map((ss => {
                                  var Bs;
                                  const Xs = as(ss);
                                  return (0, Ls.jsxs)(Ys.b, {
                                    to: ks(ds, Xs),
                                    className: Gs()("DocsNavLink", {
                                      Active: Xs.id === xs
                                    }),
                                    "aria-current": Xs.id === xs ? "page" : void 0,
                                    onClick: fs,
                                    children: [(0, Ls.jsx)(Fs, {
                                      name: Xs.icon
                                    }), (0, Ls.jsx)("span", {
                                      children: null !== (Bs = Xs.navTitle) && void 0 !== Bs ? Bs : Xs.title
                                    })]
                                  }, Xs.id)
                                }))]
                              }, ss.title)))
                            })
                          }

                          function fB(ss) {
                            let {
                              basePath: ds,
                              pageId: xs
                            } = ss;
                            const fs = zs.flatMap((ss => ss.pageIds)),
                              Bs = fs.indexOf(xs),
                              Gs = Bs > 0 ? as(fs[Bs - 1]) : null,
                              Xs = Bs < fs.length - 1 ? as(fs[Bs + 1]) : null;
                            return (0, Ls.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [Gs ? (0, Ls.jsxs)(Ys.b, {
                                className: "DocsPagerLink Previous",
                                to: ks(ds, Gs),
                                children: [(0, Ls.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Ls.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Gs.title
                                })]
                              }) : (0, Ls.jsx)("span", {}), Xs && (0, Ls.jsxs)(Ys.b, {
                                className: "DocsPagerLink Next",
                                to: ks(ds, Xs),
                                children: [(0, Ls.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Ls.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Xs.title
                                })]
                              })]
                            })
                          }

                          function JB(ss) {
                            let {
                              basePath: ds,
                              embedded: xs = !1
                            } = ss;
                            const {
                              pageSlug: Bs = ""
                            } = (0, Xs.G)(), Es = (0, Xs.v)(), qs = (0, Xs.z)(), Ns = (Ks = Bs, As.find((ss => ss.slug === Ks)));
                            var Ks;
                            const [ws, Vs] = function() {
                              const [ss, ds] = (0, fs.useState)((() => {
                                const ss = nJ.i.getItem(MJ);
                                return "dark" === ss || "light" === ss ? ss : null
                              })), [xs, Bs] = (0, fs.useState)(tJ.matches ? "light" : "dark");
                              return (0, fs.useEffect)((() => {
                                const ss = () => {
                                  Bs(tJ.matches ? "light" : "dark")
                                };
                                return tJ.addEventListener("change", ss), () => {
                                  tJ.removeEventListener("change", ss)
                                }
                              }), []), [null !== ss && void 0 !== ss ? ss : xs, ss => {
                                nJ.i.setItem(MJ, ss), ds(ss)
                              }]
                            }(), [is, Os] = (0, fs.useState)(null), [ps, us] = (0, fs.useState)(!1), [gs, es] = (0, fs.useState)(!1), [Rs, bs] = (0, fs.useState)([]), Ws = function(ss, ds) {
                              const [xs, Bs] = (0, fs.useState)("");
                              return (0, fs.useEffect)((() => {
                                if (!ds) return;
                                let xs = 0;
                                const fs = () => {
                                    var fs, Gs;
                                    xs = 0;
                                    const Ys = ds.getBoundingClientRect().top + jB;
                                    let Xs = null !== (fs = null === (Gs = ss[0]) || void 0 === Gs ? void 0 : Gs.anchor) && void 0 !== fs ? fs : "";
                                    for (const ds of ss) {
                                      const ss = document.getElementById(ds.anchor);
                                      ss && ss.getBoundingClientRect().top <= Ys && (Xs = ds.anchor)
                                    }
                                    ds.scrollTop + ds.clientHeight >= ds.scrollHeight - 2 && ds.scrollTop > 0 && ss.length > 0 && (Xs = ss[ss.length - 1].anchor), Bs(Xs)
                                  },
                                  Gs = () => {
                                    xs || (xs = requestAnimationFrame(fs))
                                  };
                                return fs(), ds.addEventListener("scroll", Gs, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(xs), ds.removeEventListener("scroll", Gs)
                                }
                              }), [ss, ds]), xs
                            }(Rs, is), cs = "" === Bs && Es.hash ? function(ss) {
                              const ds = (0, Ss.s)(ss);
                              if (ms(as("welcome"), ds)) return null;
                              const xs = Object.hasOwn(Qs, ds) ? Qs[ds] : null;
                              if (xs) return {
                                page: as(xs.pageId),
                                anchor: xs.anchor
                              };
                              const fs = as("readme");
                              return ms(fs, ds) ? {
                                page: fs,
                                anchor: ds
                              } : Is(`#${ds}`)
                            }(Es.hash) : null;
                            (0, fs.useEffect)((() => (rs.c.set({
                              musicOnFromPage: !1
                            }), () => {
                              rs.c.set({
                                musicOnFromPage: !0
                              }), Ox()
                            })), []), (0, fs.useEffect)((() => {
                              const ss = ss => {
                                const ds = ss.target;
                                if (ds.closest(".DocsTextDialog")) return;
                                const xs = ds.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(ds.tagName);
                                "k" === ss.key && (ss.metaKey || ss.ctrlKey) || "/" === ss.key && !xs ? (ss.preventDefault(), es(!0)) : "Escape" === ss.key && us(!1)
                              };
                              return window.addEventListener("keydown", ss), () => {
                                window.removeEventListener("keydown", ss)
                              }
                            }), []);
                            const Hs = (0, fs.useRef)(null);
                            (0, fs.useLayoutEffect)((() => {
                              var ss, ds;
                              if (!is) return;
                              const xs = Hs.current === Es.pathname;
                              Hs.current = Es.pathname;
                              const fs = (0, Ss.s)(Es.hash),
                                Bs = fs ? document.getElementById(fs) : null;
                              if (null === (ss = is.querySelector(".DocsTargeted")) || void 0 === ss || ss.classList.remove("DocsTargeted"), null === Bs || void 0 === Bs || null === (ds = Bs.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === ds || ds.classList.add("DocsTargeted"), Bs) {
                                var Gs;
                                const ss = Bs.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Gs = Bs.closest(".DocsChangelogEntry")) && void 0 !== Gs ? Gs : Bs).scrollIntoView({
                                  block: ss ? "center" : "start",
                                  behavior: xs ? "smooth" : "auto"
                                })
                              } else xs || is.scrollTo({
                                top: 0
                              })
                            }), [is, Es.pathname, Es.hash, Es.key]);
                            const vs = (0, fs.useCallback)((() => {
                                us(!1)
                              }), []),
                              Us = (0, fs.useCallback)((ss => {
                                qs({
                                  hash: ss
                                })
                              }), [qs]);
                            if (cs) return (0, Ls.jsx)(Xs.d, {
                              replace: !0,
                              to: ks(ds, cs.page, cs.anchor)
                            });
                            if (!Ns) return (0, Ls.jsx)(Xs.d, {
                              replace: !0,
                              to: ds
                            });
                            const Ts = xs ? "div" : "main";
                            return (0, Ls.jsx)(Lj.Provider, {
                              value: ds,
                              children: (0, Ls.jsx)(Vj.Provider, {
                                value: is,
                                children: (0, Ls.jsxs)("div", {
                                  ref: Os,
                                  className: Gs()("DocsSite", {
                                    Embedded: xs,
                                    NavOpen: ps
                                  }),
                                  "data-theme": ws,
                                  children: [(0, Ls.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Ls.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": ps ? "Close menu" : "Open menu",
                                      "aria-expanded": ps,
                                      onClick: () => {
                                        us(!ps)
                                      },
                                      children: (0, Ls.jsx)(Fs, {
                                        name: ps ? "cross" : "menu"
                                      })
                                    }), (0, Ls.jsxs)(Ys.b, {
                                      to: ds,
                                      className: "DocsBrand",
                                      children: [(0, Ls.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, Ls.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, Ls.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, Ls.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        es(!0)
                                      },
                                      children: [(0, Ls.jsx)(Fs, {
                                        name: "magnifying-glass"
                                      }), (0, Ls.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Ls.jsxs)("kbd", {
                                        children: [dB ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Ls.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Ls.jsxs)("a", {
                                        href: sB,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Ls.jsx)(Fs, {
                                          name: "discord"
                                        }), (0, Ls.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, Ls.jsxs)("a", {
                                        href: DJ,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Ls.jsx)(Fs, {
                                          name: "external-link"
                                        }), (0, Ls.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !xs && (0, Ls.jsxs)(Ys.b, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Ls.jsx)(Fs, {
                                          name: "play"
                                        }), (0, Ls.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Ls.jsx)(hJ, {
                                        theme: ws,
                                        onChange: Vs
                                      })]
                                    })]
                                  }), (0, Ls.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Ls.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Ls.jsx)(xB, {
                                        basePath: ds,
                                        activePageId: Ns.id,
                                        onNavigate: vs
                                      })
                                    }), (0, Ls.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: vs
                                    }), (0, Ls.jsxs)(Ts, {
                                      className: "DocsMain",
                                      children: [(0, Ls.jsx)(WJ, {
                                        page: Ns,
                                        onTocChange: bs
                                      }, Ns.id), (0, Ls.jsx)(fB, {
                                        basePath: ds,
                                        pageId: Ns.id
                                      })]
                                    }), (0, Ls.jsx)("aside", {
                                      className: Gs()("DocsToc", {
                                        Timeline: "changelog" === Ns.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Ls.jsx)(UJ, {
                                        isChangelog: "changelog" === Ns.layout,
                                        toc: Rs,
                                        activeAnchor: Ws,
                                        onNavigate: Us
                                      })
                                    })]
                                  }), (0, Ls.jsx)(PJ, {}), gs && (0, Ls.jsx)(QJ, {
                                    basePath: ds,
                                    onClose: () => {
                                      es(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 6648: (ss, ds, xs) => {
                          xs.d(ds, {
                            d: () => Xs
                          });
                          var fs = xs(66),
                            Bs = xs(447),
                            Gs = xs(2492),
                            Ys = xs(1518);

                          function Xs(ss) {
                            let {
                              text: ds
                            } = ss;
                            const xs = [];
                            let Xs = "";
                            return (0, Bs.Fc)(ds).forEach(((ss, ds) => {
                              if ("string" === typeof ss || !(0, Gs.f)(ss.icon)) return void(Xs += "string" === typeof ss ? ss : ss.icon);
                              const Bs = Math.max(0, Xs.trimEnd().search(/\S{1,12}$/));
                              xs.push((0, Ys.jsxs)(fs.Fragment, {
                                children: [Xs.slice(0, Bs), (0, Ys.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [Xs.slice(Bs), (0, Ys.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": ss.icon,
                                    children: (0, Ys.jsx)(Gs.d, {
                                      itemName: ss.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, ds)), Xs = ""
                            })), xs.push(Xs), (0, Ys.jsx)(Ys.Fragment, {
                              children: xs
                            })
                          }
                        }, 6577: (ss, ds, xs) => {
                          xs.d(ds, {
                            f: () => Os,
                            b: () => is
                          });
                          var fs = xs(66),
                            Bs = xs(1765),
                            Gs = xs(2307),
                            Ys = xs(6579),
                            Xs = xs(1518);
                          const rs = (0, fs.memo)((function(ss) {
                            let {
                              initialParameters: ds
                            } = ss;
                            const xs = (0, fs.useRef)(null),
                              Bs = (0, fs.useRef)(null),
                              rs = (0, fs.useRef)(0),
                              Es = (0, fs.useRef)(null),
                              qs = ds.description,
                              Ns = ds.lf,
                              {
                                scale: Ks,
                                rotation: ws
                              } = null !== ds && void 0 !== ds ? ds : {},
                              Ls = (0, Ys.g)();
                            return (0, fs.useEffect)((() => {
                              const ss = Ls.onFrame((() => {
                                const ss = Ls.getState();
                                if (!ss.isActive || !xs.current || !Bs.current) return;
                                const ds = ss.state;
                                if (xs.current.value = ds.progress, ds.clickCount > rs.current) {
                                  rs.current = ds.clickCount;
                                  const ss = Bs.current;
                                  ss.classList.add("pulse"), Es.current = setTimeout((() => {
                                    ss.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(Es.current), ss()
                              }
                            }), [Ls]), (0, Xs.jsx)(Xs.Fragment, {
                              children: (0, Xs.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== Ks && {
                                    "--scale": Ks
                                  },
                                  ...null !== ws && {
                                    "--rotation": `${ws}deg`
                                  }
                                },
                                children: [(0, Xs.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: xs
                                }), (0, Xs.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: Bs,
                                  children: (0, Xs.jsx)(Gs.e, {
                                    text: [{
                                      icon: Ns
                                    }]
                                  })
                                }), (0, Xs.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, Xs.jsx)(Gs.e, {
                                    text: qs
                                  })
                                })]
                              })
                            })
                          }));
                          var Es = xs(1311),
                            qs = xs.n(Es);
                          const Ns = 2 * Math.PI * 90,
                            Ks = (0, fs.memo)((function(ss) {
                              let {
                                initialParameters: ds
                              } = ss;
                              const xs = (0, fs.useRef)(null),
                                Bs = (0, fs.useRef)(null),
                                rs = (0, fs.useRef)(null),
                                Es = ds.label,
                                Ks = ds.icon,
                                ws = ds.kf,
                                {
                                  scale: Ls,
                                  rotation: Vs,
                                  Pf: Fs
                                } = null !== ds && void 0 !== ds ? ds : {},
                                is = (0, Ys.g)();
                              return (0, fs.useEffect)((() => {
                                const ss = is.onFrame((() => {
                                  var ss, ds;
                                  const fs = is.getState();
                                  if (!fs.isActive || !Bs.current) return;
                                  const Gs = fs.state,
                                    Ys = null !== (ss = Gs.timeRemaining) && void 0 !== ss ? ss : 0,
                                    Xs = null !== (ds = Gs.Qf) && void 0 !== ds ? ds : 1,
                                    Es = Ns * (1 - Ys / Xs);
                                  Bs.current.style.strokeDashoffset = `${Es}`, xs.current && (xs.current.style.opacity = Ys > 0 ? "1" : "0"), rs.current && ws && (rs.current.textContent = `${(Ys/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  ss()
                                }
                              }), [is, ws]), (0, Xs.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: xs,
                                style: {
                                  ...null !== Ls && {
                                    "--scale": Ls
                                  },
                                  ...null !== Vs && {
                                    "--rotation": `${Vs}deg`
                                  }
                                },
                                children: [(0, Xs.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, Xs.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, Xs.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, Xs.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: Ns,
                                      ref: Bs
                                    })]
                                  }), (0, Xs.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, Xs.jsx)(Gs.e, {
                                      text: [{
                                        icon: Ks
                                      }],
                                      className: qs()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: Fs
                                      })
                                    })
                                  })]
                                }), (0, Xs.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, Xs.jsx)(Gs.e, {
                                    text: Es,
                                    className: "QTETimedClickLabelText"
                                  }), ws && (0, Xs.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: rs
                                  })]
                                })]
                              })
                            })),
                            ws = (0, fs.memo)((function(ss) {
                              let {
                                initialParameters: ds
                              } = ss;
                              const xs = (0, fs.useRef)(null),
                                Bs = (0, fs.useRef)(null),
                                rs = (0, fs.useRef)(null),
                                Es = (0, fs.useRef)(!1),
                                qs = ds.description,
                                Ns = null === ds || void 0 === ds ? void 0 : ds.icon,
                                Ks = (0, Ys.g)();
                              return (0, fs.useEffect)((() => {
                                const ss = Ks.onFrame((() => {
                                  const ss = Ks.getState();
                                  if (!ss.isActive) return;
                                  const ds = ss.state;
                                  if (xs.current) {
                                    const ss = 100 * (ds.catchZonePosition - ds.Mf / 2);
                                    xs.current.style.left = `${ss}%`, xs.current.style.width = 100 * ds.Mf + "%", ds.isCatching !== Es.current && (Es.current = ds.isCatching, ds.isCatching ? xs.current.classList.add("catching") : xs.current.classList.remove("catching"))
                                  }
                                  Bs.current && (Bs.current.style.left = 100 * ds.moverPosition + "%"), rs.current && (rs.current.value = ds.progress)
                                }));
                                return () => {
                                  ss()
                                }
                              }), [Ks]), (0, Xs.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, Xs.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, Xs.jsx)(Gs.e, {
                                    text: qs
                                  })
                                }), (0, Xs.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: rs
                                }), (0, Xs.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, Xs.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: xs
                                  }), (0, Xs.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: Bs,
                                    children: (0, Xs.jsx)("span", {
                                      children: Ns && (0, Xs.jsx)(Gs.e, {
                                        text: [{
                                          icon: Ns,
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
                          var Ls = xs(744);
                          const Vs = (0, fs.memo)((function(ss) {
                              let {
                                initialParameters: ds
                              } = ss;
                              const xs = (0, fs.useRef)(null),
                                Bs = ds.label,
                                rs = ds.xJ,
                                {
                                  icon: Es,
                                  scale: qs,
                                  rotation: Ns
                                } = null !== ds && void 0 !== ds ? ds : {},
                                Ks = 100 * (.5 - rs / 2),
                                ws = 100 * rs,
                                Vs = (0, Ys.g)();
                              return (0, fs.useEffect)((() => {
                                const ss = Vs.onFrame((() => {
                                  const ss = Vs.getState();
                                  if (!ss.isActive || !xs.current) return;
                                  const ds = ss.state;
                                  xs.current.style.left = 100 * ds.markerPosition + "%"
                                }));
                                return () => {
                                  ss()
                                }
                              }), [Vs]), (0, Xs.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, Ls.P)(qs) && {
                                    "--scale": qs
                                  },
                                  ...!(0, Ls.P)(Ns) && {
                                    "--rotation": `${Ns}deg`
                                  }
                                },
                                children: [Es && (0, Xs.jsx)(Gs.e, {
                                  text: [{
                                    icon: Es
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, Xs.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, Xs.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${Ks}%`,
                                      width: `${ws}%`
                                    }
                                  }), (0, Xs.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: xs
                                  })]
                                }), (0, Xs.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, Xs.jsx)(Gs.e, {
                                    text: Bs
                                  })
                                })]
                              })
                            })),
                            Fs = (0, fs.memo)((function(ss) {
                              let {
                                initialParameters: ds
                              } = ss;
                              const xs = (0, fs.useRef)(null),
                                [Bs, rs] = (0, fs.useState)((() => new Array(ds.JJ).fill("pending"))),
                                [Es, qs] = (0, fs.useState)((() => {
                                  const ss = ds.YJ;
                                  return (0, Ls.P)(ss) || ss <= 0 ? [] : new Array(ss).fill("pending")
                                })),
                                Ns = ds.label,
                                {
                                  icon: Ks
                                } = ds,
                                ws = (0, fs.useRef)(0),
                                Vs = (0, fs.useRef)(0),
                                Fs = (0, fs.useRef)([]),
                                is = (0, Ys.g)();
                              return (0, fs.useEffect)((() => {
                                const ss = is.onFrame((() => {
                                  const ss = is.getState();
                                  if (!ss.isActive || !xs.current) return;
                                  const ds = ss.state,
                                    fs = 30 + 60 * ds.outerCircleProgress;
                                  if (xs.current.setAttribute("r", String(fs)), !0 === ds.lastClickResult && ds.successes > ws.current) {
                                    xs.current.classList.remove("QTERhythmClickOuterCircle--miss"), xs.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const ss = setTimeout((() => {
                                      var ss;
                                      null === (ss = xs.current) || void 0 === ss || ss.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    Fs.current.push(ss)
                                  } else if (!1 === ds.lastClickResult && ds.misses > Vs.current) {
                                    xs.current.classList.remove("QTERhythmClickOuterCircle--hit"), xs.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const ss = setTimeout((() => {
                                      var ss;
                                      null === (ss = xs.current) || void 0 === ss || ss.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    Fs.current.push(ss)
                                  }
                                  ds.successes === ws.current && ds.misses === Vs.current || (ws.current = ds.successes, Vs.current = ds.misses, rs((ss => {
                                    const xs = [...ss];
                                    for (let fs = 0; fs < ds.JJ; fs++) xs[fs] = fs < ds.successes ? "success" : "pending";
                                    return xs
                                  })), qs((ss => {
                                    if (0 === ss.length) return ss;
                                    const xs = [...ss];
                                    for (let fs = 0; fs < xs.length; fs++) xs[fs] = fs < ds.misses ? "miss" : "pending";
                                    return xs
                                  })))
                                }));
                                return () => {
                                  ss();
                                  for (const ss of Fs.current) clearTimeout(ss);
                                  Fs.current = []
                                }
                              }), [is]), (0, Xs.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, Xs.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: Bs.map(((ss, ds) => (0, Xs.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === ss ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, ds)))
                                }), (0, Xs.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, Xs.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, Xs.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, Xs.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: xs
                                    })]
                                  }), Ks && (0, Xs.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, Xs.jsx)(Gs.e, {
                                      text: [{
                                        icon: Ks
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), Es.length > 0 && (0, Xs.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: Es.map(((ss, ds) => (0, Xs.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === ss ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, ds)))
                                }), (0, Xs.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, Xs.jsx)(Gs.e, {
                                    text: Ns
                                  })
                                })]
                              })
                            }));

                          function is(ss) {
                            let {
                              qte: ds
                            } = ss;
                            switch (ds.type) {
                              case "progressBar":
                                return (0, Xs.jsx)(rs, {
                                  initialParameters: ds.parameters
                                });
                              case "timedClick":
                                return (0, Xs.jsx)(Ks, {
                                  initialParameters: ds.parameters
                                });
                              case "gravityBar":
                                return (0, Xs.jsx)(ws, {
                                  initialParameters: ds.parameters
                                });
                              case "precisionBar":
                                return (0, Xs.jsx)(Vs, {
                                  initialParameters: ds.parameters
                                });
                              case "rhythmClick":
                                return (0, Xs.jsx)(Fs, {
                                  initialParameters: ds.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const Os = (0, fs.memo)((function() {
                            const [ss, ds] = (0, fs.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, Bs.e)("qteStateUpdated", (ss => {
                              ds(ss)
                            })), ss.isActive && ss.type ? (0, Xs.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, Xs.jsx)(is, {
                                qte: ss
                              })
                            }) : null
                          }))
                        }, 6579: (ss, ds, xs) => {
                          xs.d(ds, {
                            c: () => Xs,
                            g: () => rs
                          });
                          var fs = xs(66),
                            Bs = xs(1536),
                            Gs = xs(6583);
                          const Ys = {
                              getState: () => Gs.d.getCurrentState(),
                              onFrame: Bs.O
                            },
                            Xs = (0, fs.createContext)(Ys);

                          function rs() {
                            return (0, fs.useContext)(Xs)
                          }
                        }, 6652: (ss, ds, xs) => {
                          xs.d(ds, {
                            b: () => Zs,
                            d: () => ys
                          });
                          var fs = xs(6657),
                            Bs = xs(447);
                          const Gs = 120,
                            Ys = 260,
                            Xs = 1.15,
                            rs = 1.2,
                            Es = 2,
                            qs = 1.08,
                            Ns = .8,
                            Ks = .95,
                            ws = 8,
                            Ls = "[\"')\\]\u300d\u300f\uff09]*",
                            Vs = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Ls}$`),
                            Fs = new RegExp(`[?\uff1f]${Ls}$`),
                            is = new RegExp(`[!\uff01]${Ls}$`),
                            Os = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            ps = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            us = new RegExp(`[${ps}]`),
                            gs = new RegExp(`[${ps}]|[^${ps}]+`, "g"),
                            es = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function Rs(ss) {
                            let ds = 2166136261;
                            for (let xs = 0; xs < ss.length; xs++) ds ^= ss.charCodeAt(xs), ds = Math.imul(ds, 16777619);
                            return (ds >>> 0) / 4294967295 * 2 - 1
                          }

                          function Ss(ss) {
                            var ds;
                            if (us.test(ss)) return 1;
                            const xs = ss.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              fs = xs.replace(/[^0-9]/g, "");
                            if (fs.length > 0 && !/\p{L}/u.test(xs)) return Math.min(fs.length, 4);
                            const Bs = null !== (ds = xs.match(es)) && void 0 !== ds ? ds : [];
                            if (0 === Bs.length) {
                              var Gs, Ys;
                              const ss = null !== (Gs = null === (Ys = xs.match(/\p{L}/gu)) || void 0 === Ys ? void 0 : Ys.length) && void 0 !== Gs ? Gs : 0;
                              return 0 === ss ? 0 : Math.min(Math.max(1, Math.round(ss / 2.5)), ws)
                            }
                            const Xs = xs.replace(/[^\p{L}]/gu, ""),
                              rs = Bs.length > 1 && "e" === Bs.at(-1) && Xs.endsWith("e") && !Xs.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ss.replace(/[^\p{L}]/gu, ""));
                            return Math.min(Bs.length - (rs ? 1 : 0), ws)
                          }

                          function bs(ss) {
                            return ss.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function Ws(ss) {
                            const ds = ss.replace(/[^\p{L}]/gu, "");
                            return ds.length >= 2 && ds === ds.toUpperCase() && ds !== ds.toLowerCase()
                          }

                          function cs(ss, ds) {
                            var xs;
                            const ws = ds && (0, fs.i)(ds),
                              Ls = null !== (xs = null === ws || void 0 === ws ? void 0 : ws.syllableMs) && void 0 !== xs ? xs : fs.b,
                              ps = function(ss) {
                                const ds = [];
                                for (const fs of (0, Bs.Fc)(ss))
                                  if ("string" === typeof fs)
                                    for (const ss of fs.split(/(\s+)/)) {
                                      if ("" === ss) continue;
                                      if (/^\s+$/.test(ss)) {
                                        ds.push({
                                          kind: "space",
                                          text: ss
                                        });
                                        continue
                                      }
                                      if (!us.test(ss)) {
                                        ds.push({
                                          kind: "word",
                                          text: ss,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let fs = !0;
                                      for (const Bs of null !== (xs = ss.match(gs)) && void 0 !== xs ? xs : []) {
                                        var xs;
                                        const ss = ds.at(-1);
                                        fs || "word" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || us.test(Bs) || /[\p{L}\p{N}]/u.test(Bs) ? (fs || ds.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), ds.push({
                                          kind: "word",
                                          text: Bs,
                                          delayMs: 0
                                        }), fs = !1) : ss.text += Bs
                                      }
                                    } else ds.push({
                                      kind: "icon",
                                      text: fs.icon,
                                      delayMs: 0
                                    });
                                return ds
                              }(ss),
                              es = [];
                            let cs = [];
                            for (const fs of ps) "space" !== fs.kind && (cs.push(fs), Vs.test(fs.text) && (es.push(cs), cs = []));
                            es.push(cs);
                            const Hs = [];
                            let vs = 0;
                            for (const fs of es) {
                              var Us, Ts;
                              const ss = null !== (Us = null === (Ts = fs.at(-1)) || void 0 === Ts ? void 0 : Ts.text) && void 0 !== Us ? Us : "",
                                ds = Fs.test(ss),
                                xs = is.test(ss),
                                Bs = fs.map((ss => "word" === ss.kind ? Ss(ss.text) : 1)),
                                ps = Bs.findLastIndex((ss => ss > 0));
                              for (const [Fs, is] of fs.entries()) {
                                const ss = "word" === is.kind,
                                  fs = Bs[Fs];
                                is.delayMs = vs;
                                for (let Bs = 0; ws && Bs < fs; Bs++) {
                                  const {
                                    intonation: Gs
                                  } = ws;
                                  let Ys = ps > 0 ? -Gs.declineSemitones * (Fs / ps) : 0;
                                  Ys += Rs(`${bs(is.text)}|${Bs}`) * Gs.variationSemitones;
                                  const Vs = Math.min(1, Gs.variationSemitones);
                                  let Os = ws.glideSemitones,
                                    us = 1;
                                  xs && (Ys += Gs.exclaimLiftSemitones, us *= Xs), ds && Fs === ps && (Ys += Gs.questionRiseSemitones * (fs > 1 ? .5 + .5 * Bs / (fs - 1) : 1), Bs === fs - 1 && (Os = Math.abs(Os) + Gs.questionRiseSemitones / 2)), ss && Ws(is.text) && (Ys += Es * Vs, us *= rs), fs > 1 && 0 === Bs && (Ys += Ns * Vs, us *= qs), Hs.push({
                                    atMs: vs + Bs * Ls,
                                    semitones: Ys,
                                    glideSemitones: Os,
                                    durationMs: Bs < fs - 1 ? Math.min(ws.durationMs, Ls * Ks) : ws.durationMs,
                                    level: us
                                  })
                                }
                                vs += fs * Ls + (Vs.test(is.text) ? Ys : Os.test(is.text) ? Gs : 0)
                              }
                            }
                            return {
                              pieces: ps.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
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
                          var Hs = xs(1418),
                            vs = xs(1477),
                            Us = xs(2371);

                          function Ts(ss) {
                            if ("string" === typeof ss) return ss;
                            const ds = vs.h.get().getCurrentLanguageCode();
                            return (0, Hs.w)(ds, ss.translationKey, (0, Hs.t)(ss.params, Us.e.shown))
                          }

                          function ys(ss) {
                            const ds = void 0 === ss.voice ? null : (0, fs.m)(ss.voice),
                              xs = ds && (0, fs.i)(ds);
                            return {
                              plan: cs(Ts(ss.line), xs),
                              synth: xs
                            }
                          }

                          function Zs(ss) {
                            const ds = [];
                            let xs = [];
                            for (const [Bs, Gs] of ss.entries()) {
                              var fs;
                              "space" === Gs.kind && (" " !== Gs.text || "icon" !== (null === (fs = ss[Bs + 1]) || void 0 === fs ? void 0 : fs.kind)) ? (xs.length > 0 && ds.push(xs), ds.push([Gs]), xs = []) : xs.push(Gs)
                            }
                            return xs.length > 0 && ds.push(xs), ds
                          }
                        }, 6666: (ss, ds, xs) => {
                          xs.d(ds, {
                            d: () => qs,
                            g: () => Ns
                          });
                          var fs = xs(6668),
                            Bs = xs(16);
                          const Gs = .25,
                            Ys = .85,
                            Xs = .02,
                            rs = .01;

                          function Es(ss, ds, xs, fs, Bs, Gs, Xs) {
                            const {
                              waveform: rs,
                              pitchHz: Es,
                              attackMs: qs,
                              releaseMs: Ns,
                              lowpassHz: Ks
                            } = xs, ws = Bs + fs.durationMs / 1e3, Ls = Es * 2 ** (fs.semitones / 12), Vs = ss.createOscillator();
                            Vs.type = rs, Vs.frequency.setValueAtTime(Ls, Bs), Vs.frequency.exponentialRampToValueAtTime(Ls * 2 ** (fs.glideSemitones / 12), ws);
                            const Fs = Bs + Math.min(qs, fs.durationMs) / 1e3,
                              is = ss.createGain();
                            is.gain.setValueAtTime(0, Bs), is.gain.linearRampToValueAtTime(Gs, Fs), is.gain.linearRampToValueAtTime(Gs * Ys, Math.max(Fs, ws - Ns / 1e3)), is.gain.linearRampToValueAtTime(0, ws);
                            const Os = [Vs];
                            if (null !== Ks) {
                              const ds = ss.createBiquadFilter();
                              ds.type = "lowpass", ds.frequency.value = Ks, Os.push(ds)
                            }
                            Os.push(is, ds);
                            for (let Ys = 1; Ys < Os.length; Ys++) Os[Ys - 1].connect(Os[Ys]);
                            return Vs.onended = () => {
                              for (const ss of Os.slice(0, -1)) ss.disconnect();
                              Xs()
                            }, Vs.start(Bs), Vs.stop(ws), Vs
                          }

                          function qs(ss, ds, xs, fs, Bs, Ys) {
                            if (0 === fs.length) return Ys(), () => {};
                            const qs = Gs * xs.volume * Bs,
                              Ns = ss.createGain();
                            Ns.connect(ds);
                            const Ks = ss.currentTime + Xs,
                              ws = new Set;
                            for (const Gs of fs) {
                              const ds = Es(ss, Ns, xs, Gs, Ks + Gs.atMs / 1e3, qs * Gs.level, (() => {
                                ws.delete(ds), 0 === ws.size && (Ns.disconnect(), Ys())
                              }));
                              ws.add(ds)
                            }
                            return () => {
                              const ds = ss.currentTime;
                              Ns.gain.setTargetAtTime(0, ds, rs);
                              for (const ss of ws) try {
                                ss.stop(ds + 5 * rs)
                              } catch {}
                            }
                          }

                          function Ns(ss, ds) {
                            var xs;
                            const Gs = fs.Howler.ctx,
                              Ys = fs.Howler.masterGain;
                            if (!Gs || !Ys || !Bs.c.get("soundOnFromAd")) return () => {};
                            const Xs = fs.Howler;
                            return null === (xs = Xs._autoResume) || void 0 === xs || xs.call(Xs), qs(Gs, Ys, ss, ds, Bs.c.get("soundVolume"), (() => {
                              var ss;
                              null === (ss = Xs._autoSuspend) || void 0 === ss || ss.call(Xs)
                            }))
                          }
                        }, 6642: (ss, ds, xs) => {
                          xs.d(ds, {
                            d: () => Xs,
                            h: () => Bs,
                            j: () => rs,
                            k: () => Ys,
                            l: () => Gs
                          });
                          var fs = xs(6634);
                          const Bs = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Gs = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            Ys = `${fs.l} lists every page of the Bloxd Code API docs.`;

                          function Xs(ss, ds) {
                            return `${ss.url}${encodeURIComponent(ds.toWellFormed())}`
                          }

                          function rs(ss) {
                            const ds = Xs(Bs, ss);
                            return ds.length <= 3e4 ? {
                              url: ds,
                              sendsPrompt: !0
                            } : {
                              url: new URL(Bs.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 6668: (ss, ds, xs) => {
                          xs.r(ds), xs.d(ds, {
                            Howl: () => Bs.Howl,
                            Howler: () => Bs.Howler,
                            howlerOutput: () => rs,
                            musicOutput: () => us,
                            readyAudioContext: () => gs,
                            whenAudioOutput: () => Fs
                          });
                          var fs, Bs = xs(6674),
                            Gs = xs(5313),
                            Ys = xs(6094);
                          const Xs = Bs.Howler,
                            rs = Xs;

                          function Es() {
                            var ss, ds;
                            if (Xs.ctx || !Xs.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ys.h)()) return;
                            const xs = navigator.audioSession;
                            let fs;
                            "auto" === (null === xs || void 0 === xs ? void 0 : xs.type) && (xs.type = "ambient");
                            try {
                              fs = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const Bs = fs.createGain();
                            Bs.gain.setValueAtTime(Xs._muted ? 0 : null !== (ss = Xs._volume) && void 0 !== ss ? ss : 1, fs.currentTime), Bs.connect(fs.destination), Xs.ctx = fs, Xs.masterGain = Bs, null === (ds = Xs._setup) || void 0 === ds || ds.call(Xs)
                          }
                          Xs._mobileUnloaded = !0;
                          const qs = Xs.volume.bind(Bs.Howler);
                          Xs.volume = function() {
                            return Es(), qs(...arguments)
                          };
                          const Ns = Xs.mute.bind(Bs.Howler);
                          Xs.mute = ss => (Es(), Ns(ss));
                          const Ks = Bs.Howl.prototype,
                            ws = Ks.init;
                          Ks.init = function(ss) {
                            return Es(), ws.call(this, ss)
                          };
                          let Ls = [];
                          const Vs = Xs._setup;

                          function Fs(ss) {
                            Xs.ctx && Xs.masterGain ? ss() : Ls.push(ss)
                          }

                          function is() {
                            for (; Xs._html5AudioPool.length < Xs.html5PoolSize;) {
                              const ss = new Audio;
                              ss._unlocked = !0, Xs._releaseHtml5Audio(ss)
                            }
                            for (const ds of Xs._howls)
                              if (!ds._webAudio)
                                for (const xs of ds._getSoundIds()) {
                                  var ss;
                                  const fs = null === (ss = ds._soundById(xs)) || void 0 === ss ? void 0 : ss._node;
                                  fs && !fs._unlocked && (fs._unlocked = !0, fs.load())
                                }
                          }
                          Xs._setup = function() {
                            if (null === Vs || void 0 === Vs || Vs.call(this), Xs.ctx && Xs.masterGain && Ls.length > 0) {
                              const ds = Ls;
                              Ls = [];
                              for (const xs of ds) try {
                                xs()
                              } catch (ss) {
                                console.error("Audio output waiter failed", ss)
                              }
                            }
                          }, (0, Ys.h)() && (Xs._unlockAudio = () => {
                            const ss = Xs.ctx;
                            if (Xs._audioUnlocked || !ss) return;
                            Xs.autoUnlock = !1;
                            const ds = ss.createBuffer(1, 1, 22050);
                            Xs._scratchBuffer = ds;
                            const xs = new AbortController;
                            let fs = "afterPaint";
                            const Bs = () => {
                                var fs;
                                if (Xs._audioUnlocked) return;
                                null === (fs = Xs._autoResume) || void 0 === fs || fs.call(Xs);
                                const Bs = ss.createBufferSource();
                                Bs.buffer = ds, Bs.connect(ss.destination), Bs.start(0), ss.resume().catch((() => {})), Bs.onended = () => {
                                  Bs.disconnect(0), Xs._audioUnlocked = !0, xs.abort();
                                  for (const ss of Xs._howls) ss._emit("unlock")
                                }
                              },
                              rs = () => {
                                is(), Bs()
                              },
                              Es = ds => {
                                if (is(), "inTap" === fs) {
                                  if ("running" === ss.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Bs()
                                } else "afterPaint" === fs && (fs = "queued", (0, Gs.c)(ds.timeStamp, (() => {
                                  fs = "inTap", Bs()
                                })))
                              };
                            for (const Gs of ["touchstart", "touchend"]) document.addEventListener(Gs, rs, {
                              capture: !0,
                              signal: xs.signal
                            });
                            for (const Gs of Ys.e) document.addEventListener(Gs, Es, {
                              capture: !0,
                              signal: xs.signal
                            })
                          });
                          let Os = 0;
                          const ps = null === (fs = Xs._autoSuspend) || void 0 === fs ? void 0 : fs.bind(Bs.Howler);

                          function us() {
                            gs();
                            const {
                              ctx: ss,
                              masterGain: ds
                            } = Xs;
                            return ss && ds ? {
                              ctx: ss,
                              destination: ds,
                              holdAwake: ss => {
                                var ds, xs;
                                (Os += ss ? 1 : -1, ss) ? null === (ds = Xs._autoResume) || void 0 === ds || ds.call(Xs): null === (xs = Xs._autoSuspend) || void 0 === xs || xs.call(Xs)
                              },
                              sleep: () => {
                                var ds;
                                if (Os > 0 || "suspending" === Xs.state || "running" !== ss.state) return;
                                Xs._suspendTimer && (clearTimeout(Xs._suspendTimer), Xs._suspendTimer = null), null === (ds = Xs._autoSuspend) || void 0 === ds || ds.call(Xs);
                                const xs = Xs._suspendTimer;
                                if (null === xs || void 0 === xs) return;
                                clearTimeout(xs), Xs._suspendTimer = null, Xs.state = "suspending";
                                const fs = () => {
                                  var ss, ds;
                                  (Xs.state = "suspended", Xs._resumeAfterSuspend) && (delete Xs._resumeAfterSuspend, null === (ss = Xs._autoResume) || void 0 === ss || ss.call(Xs), null === (ds = Xs._autoSuspend) || void 0 === ds || ds.call(Xs))
                                };
                                ss.suspend().then(fs, fs)
                              },
                              wake: () => {
                                var ds;
                                "running" !== ss.state && (null === (ds = Xs._autoResume) || void 0 === ds || ds.call(Xs), ss.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function gs() {
                            var ss;
                            (Xs.volume(), Xs.ctx && Xs.autoUnlock) && (null === (ss = Xs._unlockAudio) || void 0 === ss || ss.call(Xs))
                          }
                          ps && (Xs._autoSuspend = () => Os > 0 ? Bs.Howler : ps())
                        }, 6566: (ss, ds, xs) => {
                          xs.d(ds, {
                            C: () => ws,
                            E: () => Ks,
                            e: () => fs,
                            f: () => Ys,
                            i: () => Fs,
                            k: () => Vs,
                            o: () => Xs,
                            s: () => Bs,
                            v: () => Gs,
                            y: () => Ls
                          });
                          const fs = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function Bs(ss) {
                            try {
                              return decodeURIComponent(ss.slice(1))
                            } catch {
                              return ss.slice(1)
                            }
                          }

                          function Gs(ss) {
                            return ss.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const Ys = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${fs.source}`, "g");

                          function Xs(ss, ds) {
                            return 2 === ss.length ? ds.replace(/^ (.*) $/, "$1") : ds
                          }

                          function rs(ss) {
                            return "" === ss.trim()
                          }

                          function Es(ss) {
                            const ds = [];
                            for (const xs of ss.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) ds.length > 0 && ds[ds.length - 1].endsWith("\\") ? ds[ds.length - 1] += `|${xs}` : ds.push(xs);
                            return ds.map((ss => ss.trim().replaceAll("\\|", "|")))
                          }
                          const qs = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function Ns(ss) {
                            const ds = [],
                              xs = [{
                                indent: -1,
                                items: ds
                              }];
                            let fs = null;
                            for (const Bs of ss) {
                              const ss = Bs.match(qs);
                              if (!ss) {
                                fs && (fs.text += ` ${Bs.trim()}`);
                                continue
                              }
                              const ds = ss[1].replace(/\t/g, "  ").length;
                              for (; ds <= xs[xs.length - 1].indent;) xs.pop();
                              fs = {
                                text: ss[3].trim(),
                                children: []
                              }, xs[xs.length - 1].items.push(fs), xs.push({
                                indent: ds,
                                items: fs.children
                              })
                            }
                            return ds
                          }

                          function Ks(ss) {
                            const ds = ss.replace(/\r\n/g, "\n").split("\n"),
                              xs = [];
                            let fs = 0;
                            for (; fs < ds.length;) {
                              const ss = ds[fs];
                              if (rs(ss)) {
                                fs++;
                                continue
                              }
                              const Bs = ss.match(/^\s*```\s*(\w*)\s*$/);
                              if (Bs) {
                                const ss = [];
                                for (fs++; fs < ds.length && !/^\s*```\s*$/.test(ds[fs]);) ss.push(ds[fs]), fs++;
                                fs++, xs.push({
                                  kind: "code",
                                  lang: Bs[1] || "text",
                                  code: ss.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const Ys = ss.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (Ys) {
                                const ss = Ys[2].trim();
                                xs.push({
                                  kind: "heading",
                                  level: Ys[1].length,
                                  text: ss,
                                  anchor: Gs(ss)
                                }), fs++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(ss)) {
                                xs.push({
                                  kind: "rule"
                                }), fs++;
                                continue
                              }
                              if (ss.trim().startsWith("|") && fs + 1 < ds.length && /^\s*\|[\s:|-]+\|\s*$/.test(ds[fs + 1])) {
                                const Bs = Es(ss),
                                  Gs = [];
                                for (fs += 2; fs < ds.length && ds[fs].trim().startsWith("|");) Gs.push(Es(ds[fs])), fs++;
                                xs.push({
                                  kind: "table",
                                  header: Bs,
                                  rows: Gs
                                });
                                continue
                              }
                              if (ss.startsWith(">")) {
                                const ss = [];
                                for (; fs < ds.length && ds[fs].startsWith(">");) ss.push(ds[fs].replace(/^>\s?/, "")), fs++;
                                xs.push({
                                  kind: "quote",
                                  blocks: Ks(ss.join("\n"))
                                });
                                continue
                              }
                              if (qs.test(ss)) {
                                const Bs = [],
                                  Gs = /^\s*\d+\./.test(ss);
                                for (; fs < ds.length && !rs(ds[fs]) && (qs.test(ds[fs]) || /^\s+\S/.test(ds[fs]));) Bs.push(ds[fs]), fs++;
                                xs.push({
                                  kind: "list",
                                  ordered: Gs,
                                  items: Ns(Bs)
                                });
                                continue
                              }
                              const Xs = [];
                              for (; fs < ds.length && !rs(ds[fs]) && !/^\s*```/.test(ds[fs]) && !/^#{1,6}\s/.test(ds[fs]) && !ds[fs].startsWith(">") && !qs.test(ds[fs]) && (!ds[fs].trim().startsWith("|") || 0 !== Xs.length);) Xs.push(ds[fs].trim()), fs++;
                              0 === Xs.length && (Xs.push(ds[fs].trim()), fs++), xs.push({
                                kind: "paragraph",
                                text: Xs.join(" ")
                              })
                            }
                            return xs
                          }

                          function ws(ss) {
                            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const xs = Ks(ss);
                            let fs = "";
                            const Bs = [],
                              Gs = [],
                              Ys = new Map;
                            for (const Es of xs) {
                              if ("heading" === Es.kind) {
                                var Xs;
                                const ss = (null !== (Xs = Ys.get(Es.anchor)) && void 0 !== Xs ? Xs : 0) + 1;
                                Ys.set(Es.anchor, ss), ss > 1 && (Es.anchor = `${Es.anchor}-${ss}`)
                              }
                              if ("heading" === Es.kind && 1 === Es.level && !fs) {
                                fs = Es.text;
                                continue
                              }
                              if ("heading" === Es.kind && Es.level <= ds) {
                                Gs.push({
                                  heading: Es,
                                  blocks: []
                                });
                                continue
                              }
                              const ss = Gs.at(-1);
                              ss ? ss.blocks.push(Es) : Bs.push(Es)
                            }
                            const rs = ss => {
                              for (;
                                "rule" === (null === (ds = ss.at(-1)) || void 0 === ds ? void 0 : ds.kind);) {
                                var ds;
                                ss.pop()
                              }
                            };
                            rs(Bs);
                            for (const Es of Gs) rs(Es.blocks);
                            return {
                              title: fs,
                              intro: Bs,
                              sections: Gs
                            }
                          }

                          function Ls(ss) {
                            return [{
                              heading: null,
                              blocks: ss.intro
                            }, ...ss.sections.map((ss => ({
                              heading: ss.heading,
                              blocks: ss.blocks
                            })))]
                          }

                          function Vs(ss) {
                            return ss.flatMap((ss => "code" === ss.kind ? [ss] : "quote" === ss.kind ? Vs(ss.blocks) : []))
                          }

                          function Fs(ss) {
                            switch (ss.kind) {
                              case "heading":
                              case "paragraph":
                                return ss.text;
                              case "code":
                                return ss.code;
                              case "table":
                                return [ss.header, ...ss.rows].map((ss => ss.join(" "))).join(" ");
                              case "list": {
                                const ds = ss => ss.map((ss => `${ss.text} ${ds(ss.children)}`)).join(" ");
                                return ds(ss.items)
                              }
                              case "quote":
                                return ss.blocks.map(Fs).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 6634: (ss, ds, xs) => {
                          xs.d(ds, {
                            e: () => Bs,
                            g: () => rs,
                            h: () => Gs,
                            l: () => Ys,
                            n: () => Xs,
                            p: () => Fs,
                            r: () => qs,
                            s: () => Ns,
                            t: () => Vs,
                            x: () => ws
                          });
                          var fs = xs(784);
                          const Bs = 24e3,
                            Gs = "/docs/llms.txt",
                            Ys = `${fs.c}${Gs}`,
                            Xs = "/llms.txt",
                            rs = "/docs/llms-full.txt";

                          function Es(ss) {
                            return ss || "index"
                          }

                          function qs(ss) {
                            return `/docs/${Es(ss)}.md`
                          }

                          function Ns(ss, ds) {
                            return `/docs/${Es(ss)}/${ds+1}.md`
                          }
                          const Ks = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function ws(ss) {
                            const ds = Ks.exec(ss);
                            return null === ds ? null : {
                              name: ds[1],
                              part: void 0 === ds[2] ? null : Number(ds[2])
                            }
                          }
                          const Ls = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function Vs(ss) {
                            const ds = Ls.exec(ss);
                            if (null === ds) return null;
                            const [, xs = "", fs] = ds;
                            return void 0 === fs ? qs(xs) : Ns(xs, Number(fs) - 1)
                          }

                          function Fs(ss) {
                            return `/docsHtml/${Es(ss)}.html`
                          }
                        }, 6676: (ss, ds, xs) => {
                          function fs(ss) {
                            return {
                              notAfter: ss
                            }
                          }
                          xs.d(ds, {
                            d: () => rs,
                            g: () => Es,
                            h: () => Xs,
                            j: () => fs,
                            k: () => Bs,
                            o: () => Gs,
                            p: () => Ys,
                            r: () => qs,
                            t: () => Ns
                          });
                          const Bs = fs("\\w$."),
                            Gs = fs("\\w.,");

                          function Ys(ss) {
                            return ds => rs(ds, ss)
                          }

                          function Xs(ss) {
                            return ds => !ss.test(ds.input.slice(0, ds.index))
                          }

                          function rs(ss, ds) {
                            return ss.index > 0 && new RegExp(`[${ds}]`).test(ss.input[ss.index - 1])
                          }

                          function Es(ss, ds, xs) {
                            return function(ss) {
                              return void 0 !== ss && "function" !== typeof ss
                            }(xs) ? function(ss, ds, xs) {
                              const fs = ds.flags.replace(/[gy]/g, ""),
                                Bs = new RegExp(`[^${xs}](?:${ds.source})`, `${fs}g`),
                                Gs = [],
                                Ys = xs => {
                                  const fs = xs.index + xs[0].length;
                                  return ("" === xs[0] ? Ks(ss, ds, fs) : fs) - 1
                                },
                                Xs = new RegExp(`(?:${ds.source})`, `${fs}y`).exec(ss);
                              if (Xs) {
                                if (Gs.push(Xs), !ds.global) return Gs;
                                Bs.lastIndex = Ys(Xs)
                              }
                              for (let rs = Bs.exec(ss); rs; rs = Bs.exec(ss)) {
                                const xs = Ks(ss, ds, rs.index) - rs.index;
                                if (rs[0] = rs[0].slice(xs), rs.index += xs, Gs.push(rs), !ds.global) break;
                                Bs.lastIndex = Ys(rs)
                              }
                              return Gs
                            }(ss, ds, xs.notAfter) : function(ss, ds, xs) {
                              const fs = new RegExp(ds.source, `${ds.flags.replace(/[gy]/g,"")}g`),
                                Bs = [];
                              for (let Gs = fs.exec(ss); Gs; Gs = fs.exec(ss))
                                if (!xs || xs(Gs)) {
                                  if (Bs.push(Gs), !ds.global) break;
                                  "" === Gs[0] && (fs.lastIndex = Ks(ss, ds, fs.lastIndex))
                                } else fs.lastIndex = Ks(ss, ds, Gs.index);
                              return Bs
                            }(ss, ds, xs)
                          }

                          function qs(ss, ds, xs, fs) {
                            let Bs = "",
                              Gs = 0;
                            for (const Ys of Es(ss, ds, xs)) Bs += ss.slice(Gs, Ys.index) + fs(Ys), Gs = Ys.index + Ys[0].length;
                            return Bs + ss.slice(Gs)
                          }

                          function Ns(ss, ds, xs) {
                            const fs = [];
                            let Bs = 0;
                            for (const Gs of Es(ss, ds, xs)) fs.push(ss.slice(Bs, Gs.index)), Bs = Gs.index + Gs[0].length;
                            return [...fs, ss.slice(Bs)]
                          }

                          function Ks(ss, ds, xs) {
                            var fs;
                            return xs + (ds.unicode && (null !== (fs = ss.codePointAt(xs)) && void 0 !== fs ? fs : 0) > 65535 ? 2 : 1)
                          }
                        }, 6657: (ss, ds, xs) => {
                          xs.d(ds, {
                            b: () => Bs,
                            d: () => fs,
                            g: () => Gs,
                            i: () => rs,
                            m: () => Ys
                          });
                          const fs = ["sine", "triangle", "square", "sawtooth"],
                            Bs = 55,
                            Gs = {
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

                          function Ys(ss) {
                            return "string" !== typeof ss ? ss : Object.hasOwn(Gs, ss) ? Gs[ss] : null
                          }

                          function Xs(ss, ds, xs) {
                            return Math.min(xs, Math.max(ds, ss))
                          }

                          function rs(ss) {
                            const ds = Xs(ss.durationMs, 10, 500),
                              xs = Xs(ss.attackMs, 0, ds),
                              {
                                intonation: Bs
                              } = ss;
                            return {
                              waveform: fs.includes(ss.waveform) ? ss.waveform : "sine",
                              pitchHz: Xs(ss.pitchHz, 20, 4e3),
                              glideSemitones: Xs(ss.glideSemitones, -24, 24),
                              durationMs: ds,
                              attackMs: xs,
                              releaseMs: Xs(ss.releaseMs, 0, ds - xs),
                              lowpassHz: null === ss.lowpassHz ? null : Xs(ss.lowpassHz, 20, 2e4),
                              volume: Xs(ss.volume, 0, 2),
                              intonation: {
                                variationSemitones: Xs(Bs.variationSemitones, 0, 6),
                                declineSemitones: Xs(Bs.declineSemitones, 0, 12),
                                questionRiseSemitones: Xs(Bs.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: Xs(Bs.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: Xs(ss.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const ss in modules) Object.freeze(modules[ss]);