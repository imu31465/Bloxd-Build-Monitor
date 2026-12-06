export const id = 104;
export const ids = [104, 120];
export const modules = {
    6708: (ss, Cs, ts) => {
      ts.d(Cs, {
        e: () => Ts,
        h: () => Ms
      });
      var ks = ts(1325),
        os = ts.n(ks),
        Es = ts(49),
        Ps = ts(1428),
        Os = ts(6712),
        zs = ts(2295),
        hs = ts(3846),
        ps = ts(6714),
        xs = ts(1516);
      const Ds = new WeakMap;
      let qs = 0;

      function fs(ss) {
        let Cs = Ds.get(ss);
        return void 0 === Cs && (Cs = qs++, Ds.set(ss, Cs)), Cs
      }

      function Hs(ss) {
        let {
          piece: Cs
        } = ss;
        return "space" === Cs.kind ? (0, xs.jsx)(xs.Fragment, {
          children: Cs.text
        }) : (0, xs.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${Cs.delayMs}ms`
          },
          children: (0, xs.jsx)(Os.b, {
            text: "icon" === Cs.kind ? `[[${Cs.icon}]]` : Cs.text
          })
        })
      }

      function Ts(ss) {
        let {
          display: Cs
        } = ss;
        const {
          selectedLanguage: ts
        } = (0, Ps.F)(), ks = (0, Es.useMemo)((() => (0, ps.c)((0, ps.g)(Cs).plan.pieces)), [Cs, ts.code]);
        return (0, xs.jsxs)("div", {
          className: os()("Dialogue", {
            DialogueAnimateIn: !1 !== Cs.animateIn
          }),
          children: [Cs.speakerName && (0, xs.jsx)(zs.c, {
            text: Cs.speakerName,
            className: "DialogueSpeaker"
          }), (0, xs.jsx)("p", {
            className: "DialogueLine",
            children: ks.map(((ss, Cs) => 1 === ss.length && "space" === ss[0].kind ? ss[0].text : (0, xs.jsx)("span", {
              className: "DialogueGlue",
              children: ss.map(((ss, Cs) => (0, xs.jsx)(Hs, {
                piece: ss
              }, Cs)))
            }, Cs)))
          })]
        })
      }
      const Ms = (0, Es.memo)((function() {
        const ss = (0, hs.i)("dialogue");
        return (0, xs.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: ss && (0, xs.jsx)(Ts, {
            display: ss
          }, fs(ss))
        })
      }))
    },
    6571: (ss, Cs, ts) => {
        ts.r(Cs), ts.d(Cs, {
          default: () => EP
        });
        var ks = ts(49),
          os = ts(1325),
          Es = ts.n(os),
          Ps = ts(1848),
          Os = ts(1853),
          zs = ts(12),
          hs = ts(66),
          ps = ts(6575),
          xs = ts(6589),
          Ds = ts(6595),
          qs = ts(5742),
          fs = ts(1516);
        const Hs = "/textures/docs/icons";

        function Ts(ss) {
          let {
            name: Cs,
            isTinted: ts,
            className: ks,
            style: os
          } = ss;
          const Ps = `${Hs}/${Cs}.png`;
          return ts ? (0, fs.jsxs)("span", {
            className: Es()("DocsPixelIcon", "Tinted", ks),
            "aria-hidden": "true",
            style: os,
            children: [(0, fs.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${Ps}")`,
                WebkitMaskImage: `url("${Ps}")`
              }
            }), (0, fs.jsx)("img", {
              src: Ps,
              alt: ""
            })]
          }) : (0, fs.jsx)("img", {
            className: Es()("DocsPixelIcon", ks),
            src: Ps,
            alt: "",
            "aria-hidden": "true",
            style: os
          })
        }
        const Ms = 1500;

        function ws() {
          const [ss, Cs] = (0, ks.useState)(null);
          (0, ks.useEffect)((() => {
            if (null === ss) return;
            const ts = setTimeout((() => {
              Cs(null)
            }), Ms);
            return () => {
              clearTimeout(ts)
            }
          }), [ss]);
          return [ss, ss => {
            (0, qs.e)(ss).then((() => {
              Cs({
                text: ss,
                failed: !1
              })
            }), (ts => {
              console.error("Could not copy to the clipboard", ts), Cs({
                text: ss,
                failed: !0
              })
            }))
          }]
        }

        function Xs(ss) {
          let {
            text: Cs,
            label: ts,
            className: ks
          } = ss;
          const [os, Ps] = ws(), Os = !1 === (null === os || void 0 === os ? void 0 : os.failed);
          return (0, fs.jsxs)("button", {
            type: "button",
            className: Es()("DocsCopyButton", ks, {
              Copied: Os
            }),
            title: "Copy to clipboard",
            "aria-label": ts ? void 0 : `Copy ${Cs}`,
            onClick: ss => {
              ss.stopPropagation(), Ps(Cs)
            },
            children: [(0, fs.jsx)(Ts, {
              name: Os ? "check" : "copy"
            }), ts && (0, fs.jsx)("span", {
              children: Os ? "Copied" : null !== os && void 0 !== os && os.failed ? "Copy failed" : ts
            })]
          })
        }
        ps.d.registerLanguage("javascript", xs.d), ps.d.registerLanguage("typescript", Ds.b);
        const As = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          Ss = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          us = 24;

        function ns(ss) {
          let {
            code: Cs,
            lang: ts,
            compact: os = !1
          } = ss;
          const Ps = (0, ks.useMemo)((() => function(ss, Cs) {
              const ts = As[Cs];
              return ts ? ps.d.highlight(ss, {
                language: ts
              }).value : ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(Cs, ts)), [Cs, ts]),
            Os = Cs.split("\n").length,
            zs = !os && Os > us + 6,
            [hs, xs] = (0, ks.useState)(!1),
            Ds = As[ts];
          return (0, fs.jsxs)("div", {
            className: Es()("DocsCodeBlock", {
              Compact: os,
              Collapsed: zs && !hs
            }),
            children: [!os && (0, fs.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, fs.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: Ds ? Ss[Ds] : "Text"
              }), (0, fs.jsx)(Xs, {
                text: Cs,
                label: "Copy"
              })]
            }), (0, fs.jsx)("pre", {
              children: (0, fs.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: Ps
                }
              })
            }), zs && (0, fs.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": hs,
              onClick: () => {
                xs(!hs)
              },
              children: [(0, fs.jsx)(Ts, {
                name: hs ? "chevron-up" : "chevron-down"
              }), hs ? "Show less" : `Show all ${Os} lines`]
            })]
          })
        }
        var vs = ts(6614);
        var ls = ts(6601);
        const Vs = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function Gs(ss) {
          const Cs = new Map;
          let ts, ks = [],
            os = !1;
          const Es = () => {
            ts && Cs.set(ts.name, ts.lines.join("\n").trimEnd())
          };
          for (const Ps of ss.split("\n")) {
            const ss = Ps.match(Vs);
            os || Ps.startsWith("/*") ? (os || (Es(), ts = void 0), ks.push(Ps), os = !Ps.includes("*/")) : ss ? (Es(), ts = {
              name: ss[1],
              lines: [...ks, Ps]
            }, ks = []) : ts && (Ps.startsWith(" ") || Ps.startsWith("\t") || /^[}\])|]/.test(Ps)) ? ts.lines.push(Ps) : ts && "" !== Ps.trim() && (Es(), ts = void 0)
          }
          return Es(), Cs
        }

        function as(ss) {
          return "methods" === ss || "callbacks" === ss || "settings" === ss
        }
        const Fs = {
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
              setterSnippet: (ss, Cs) => `api.setClientOption(playerId, "${ss}", ${Cs})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (ss, Cs) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${ss}", ${Cs})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (ss, Cs) => `api.setMobSetting(mobId, "${ss}", ${Cs})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (ss, Cs) => `api.setVehicleSetting(vehicleId, "${ss}", ${Cs})`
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

        function bs(ss) {
          return ss.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function cs(ss) {
          let Cs = !1;
          return ss.split("\n").map((ss => (ss.startsWith("```") && (Cs = !Cs), !Cs && /^#{3,} /.test(ss) ? ss.slice(1) : ss))).join("\n")
        }

        function Ks(ss) {
          return "readme" === ss ? "getting-started" : bs(ss)
        }
        const Rs = "## Glossary of Referenced Types";
        const Ls = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...ls.d.flatMap((ss => {
            const Cs = {
              id: ss.id,
              slug: Ks(ss.id),
              title: ss.title,
              markdown: ss.content,
              ...Fs[ss.id]
            };
            if ("readme" === ss.id) return function(ss) {
              const Cs = ss.markdown.indexOf(Rs),
                ts = ss.markdown.indexOf("\n```", Cs),
                ks = ss.markdown.indexOf("\n```", ts + 1);
              if (-1 === Cs || -1 === ts || -1 === ks) throw new Error(`Getting started has no "${Rs}" section with a code block`);
              const os = ss.markdown.slice(Cs + 31, ts).trim(),
                Es = [...Gs(ss.markdown.slice(ss.markdown.indexOf("\n", ts + 1) + 1, ks))].map((ss => {
                  let [Cs, ts] = ss;
                  return `## ${Cs}\n\n\`\`\`ts\n${ts}\n\`\`\`\n`
                })),
                Ps = ss.markdown.slice(ss.markdown.indexOf("\n", ks + 1) + 1);
              return [{
                ...ss,
                markdown: `${ss.markdown.slice(0,Cs)}${Ps}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${os}\n\n${Es.join("\n")}`
              }]
            }(Cs);
            if ("howTo" === ss.id) {
              const {
                parent: ss,
                guides: ts
              } = function(ss) {
                const [Cs, ...ts] = ss.markdown.split(/^(?=## )/m), ks = [Cs], os = [];
                for (const Ps of ts) {
                  var Es;
                  const Cs = Ps.indexOf("\n"),
                    ts = Ps.slice(3, Cs).trim(),
                    Os = Ps.slice(Cs + 1);
                  if (!Os.includes("```")) {
                    ks.push(Ps);
                    continue
                  }
                  const zs = null !== (Es = Bs[ts]) && void 0 !== Es ? Es : {
                    icon: "lightbulb",
                    summary: `How to use ${ts.toLowerCase()} in World Code.`
                  };
                  os.push({
                    id: `${ss.id}${ts.split(/[^A-Za-z0-9]+/).map((ss=>ss.charAt(0).toUpperCase()+ss.slice(1))).join("")}`,
                    slug: `${ss.slug}-${bs(ts)}`,
                    title: ts,
                    layout: "article",
                    sourceAnchor: (0, vs.t)(ts),
                    markdown: `# ${ts}\n\n${cs(Os)}`,
                    ...zs
                  })
                }
                return {
                  parent: {
                    ...ss,
                    markdown: ks.join(""),
                    childPageIds: os.map((ss => ss.id))
                  },
                  guides: os
                }
              }(Cs);
              return [ss, ...ts]
            }
            return [Cs]
          }))],
          gs = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...Ls.filter((ss => void 0 !== ss.sourceAnchor)).map((ss => ss.id))]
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

        function Us(ss) {
          return Ls.find((Cs => Cs.id === ss))
        }
        const ys = new Map;

        function Ws(ss) {
          let Cs = ys.get(ss.id);
          return Cs || (Cs = (0, vs.y)(ss.markdown, "changelog" === ss.layout ? 3 : 2), ys.set(ss.id, Cs)), Cs
        }

        function is(ss, Cs) {
          return Ws(ss).sections.some((ss => ss.heading.anchor === Cs || ss.blocks.some((ss => "heading" === ss.kind && ss.anchor === Cs))))
        }

        function rs(ss) {
          const [Cs, ...ts] = ss.replace(/^#/, "").split("-"), ks = Ls.find((ss => ss.id === Cs));
          if (!ks) return null;
          const os = ts.length > 0 ? (0, vs.t)(ts.join("-")) : "";
          for (const Ps of null !== (Es = ks.childPageIds) && void 0 !== Es ? Es : []) {
            var Es;
            const ss = Us(Ps);
            if (ss.sourceAnchor === os) return {
              page: ss,
              anchor: ""
            };
            if (is(ss, os)) return {
              page: ss,
              anchor: os
            }
          }
          return {
            page: ks,
            anchor: os
          }
        }
        const Zs = {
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

        function Qs(ss, Cs) {
          let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const ks = Cs.slug ? `${ss}/${Cs.slug}` : ss;
          return ts ? `${ks}#${ts}` : ks
        }
        var Is = ts(6620);
        const Ys = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          ds = new Set(["GameApi", "Console", "_TypeOf"]),
          es = 4;

        function Ns(ss) {
          let Cs = ss.length;
          for (; Cs > 0 && "" === ss[Cs - 1].trim();) Cs--;
          return ss.slice(0, Cs)
        }

        function ms(ss) {
          var Cs;
          const ts = Ns(ss);
          if (null === (Cs = ts.at(-1)) || void 0 === Cs || !Cs.trimEnd().endsWith("*/")) return {
            lines: ts,
            doc: ""
          };
          const ks = ts.findLastIndex((ss => ss.startsWith("/**")));
          return -1 === ks ? {
            lines: ts,
            doc: ""
          } : {
            lines: Ns(ts.slice(0, ks)),
            doc: ts.slice(ks).join("\n")
          }
        }

        function sC(ss) {
          var Cs;
          const ts = ss.split("\n"),
            ks = ts.flatMap(((ss, Cs) => Ys.test(ss) ? [Cs] : []));
          let os = ms(ts.slice(0, null !== (Cs = ks[0]) && void 0 !== Cs ? Cs : ts.length)).doc;
          return ks.map(((ss, Cs) => {
            var Es;
            const Ps = ms(ts.slice(ss, null !== (Es = ks[Cs + 1]) && void 0 !== Es ? Es : ts.length)),
              Os = {
                name: ts[ss].match(Ys)[1],
                doc: os,
                lines: Ps.lines
              };
            return os = Ps.doc, Os
          }))
        }

        function CC(ss) {
          var Cs;
          const ts = ss.match(/^readonly \[([\s\S]*)\]$/);
          return ts ? null !== (Cs = ts[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== Cs ? Cs : [] : null
        }

        function tC(ss) {
          if (!ss.startsWith("{") || !ss.endsWith("}")) return null;
          const Cs = {
              keys: [],
              values: []
            },
            ts = ss => {
              const ts = ss.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              ts && (Cs.keys.push(ts[1].startsWith('"') ? ts[1] : `"${ts[1]}"`), Cs.values.push(ts[2].trim()))
            };
          let ks = 0,
            os = "";
          for (const Es of ss.slice(1, -1)) "{[(".includes(Es) ? ks++ : "}])".includes(Es) && ks--, ";" === Es && 0 === ks ? (ts(os), os = "") : os += Es;
          return ts(os), Cs
        }

        function kC(ss) {
          return ss.length > es ? `\n\t| ${ss.join("\n\t| ")}` : ss.join(" | ")
        }

        function oC(ss, Cs) {
          const ts = function(ss, Cs) {
            return ss.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((ss, ts) => {
              var ks;
              const os = null === (ks = Cs.get(ts)) || void 0 === ks ? void 0 : ks.object;
              return os ? kC(os.values) : ss
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((ss, ts) => {
              var ks, os;
              const Es = null === (ks = Cs.get(ts)) || void 0 === ks || null === (os = ks.object) || void 0 === os ? void 0 : os.values.map(CC);
              return null !== Es && void 0 !== Es && Es.every((ss => null !== ss)) ? kC([...new Set(Es.flat())]) : ss
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((ss, ts) => {
              var ks;
              const os = null === (ks = Cs.get(ts)) || void 0 === ks ? void 0 : ks.members;
              return os ? kC(os) : ss
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((ss, ts) => {
              var ks;
              const os = null === (ks = Cs.get(ts)) || void 0 === ks ? void 0 : ks.object;
              return os ? kC(os.keys) : ss
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((ss, ts) => {
              var ks, os;
              return null !== (ks = null === (os = Cs.get(ts)) || void 0 === os ? void 0 : os.text) && void 0 !== ks ? ks : ss
            }))
          }(ss.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), Cs);
          return [ss.doc, ts].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function EC(ss) {
          const Cs = sC(ss),
            ts = function(ss) {
              const Cs = new Map,
                ts = ss.find((ss => "_TypeOf" === ss.name));
              let ks = null;
              const os = () => {
                if (ks) {
                  const ss = ks.lines.join("\n");
                  Cs.set(ks.name, {
                    text: ss,
                    members: CC(ss),
                    object: tC(ss)
                  })
                }
              };
              for (const Es of ts.lines.slice(1, -1)) {
                const ss = Es.match(/^\t([\w$]+): (.+)$/);
                ss ? (os(), ks = {
                  name: ss[1],
                  lines: [ss[2]]
                }) : ks && ks.lines.push(Es.replace(/^\t/, ""))
              }
              return os(), Cs
            }(Cs),
            ks = new Map;
          for (const os of Cs) ds.has(os.name) || ks.has(os.name) || ks.set(os.name, oC(os, ts));
          return ks
        }
        let PC, OC, zC;

        function hC() {
          return OC ??= function(ss) {
            const Cs = sC(ss).find((ss => "GameApi" === ss.name)),
              ts = new Map,
              ks = Cs.lines;
            for (let Es = 0; Es < ks.length; Es++) {
              var os;
              if (!ks[Es].trimStart().startsWith("/**")) continue;
              const ss = Es;
              for (; Es < ks.length && !ks[Es].includes("*/");) Es++;
              const Cs = null === (os = ks[Es + 1]) || void 0 === os ? void 0 : os.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!Cs) continue;
              let Ps = null;
              const Os = [];
              let zs = "description",
                hs = !1;
              for (const ts of ks.slice(ss, Es + 1).join("\n").split("\n").map((ss => ss.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const ss = ts.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                ss ? (Ps = ss[1].trim(), zs = "deprecation") : ts.startsWith("@") ? (zs = "otherTag", hs = !0) : "" === ts.trim() ? hs || (zs = "description", Os.push(ts)) : "deprecation" !== zs || /^[A-Z]/.test(ts.trim()) ? "otherTag" !== zs && (zs = "description", Os.push(ts)) : Ps = `${Ps} ${ts.trim()}`.trim()
              }
              ts.set(Cs[1], {
                deprecation: Ps,
                description: Os.join("\n").trim()
              })
            }
            return ts
          }(Is.default), OC
        }

        function pC() {
          if (!zC) {
            zC = new Map;
            for (const ss of Ls) {
              const Cs = (0, vs.w)(Ws(ss)).flatMap((ss => ss.blocks));
              for (const ss of (0, vs.n)(Cs))
                if ("ts" === ss.lang || "typescript" === ss.lang)
                  for (const [Cs, ts] of Gs(ss.code)) zC.set(Cs, ts)
            }
            for (const [ss, Cs] of(PC ??= EC(Is.default), PC)) zC.has(ss) || zC.set(ss, Cs)
          }
          return zC
        }
        const xC = {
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
        let DC;

        function qC() {
          if (!DC) {
            DC = new Map;
            for (const ss of Ls)
              if (as(ss.layout))
                for (const Cs of Ws(ss).sections) DC.has(Cs.heading.text) || DC.set(Cs.heading.text, {
                  pageId: ss.id,
                  anchor: Cs.heading.anchor
                })
          }
          return DC
        }

        function fC(ss) {
          const Cs = ss.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return Cs ? qC().get(Cs[1]) : void 0
        }
        var HC = ts(1507);
        const TC = (0, ks.createContext)("/docs"),
          MC = (0, ks.createContext)(null),
          wC = (0, ks.createContext)(!1),
          XC = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function AC(ss) {
          const Cs = ss.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return Cs ? Cs[1] : null
        }

        function SC(ss) {
          let {
            colour: Cs
          } = ss;
          return (0, fs.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: Cs
            },
            "aria-hidden": "true"
          })
        }

        function uC(ss) {
          const Cs = [];
          let ts = 0;
          for (const ks of ss.matchAll(XC)) Cs.push(ss.slice(ts, ks.index), (0, fs.jsx)(SC, {
            colour: ks[0]
          }), ks[0]), ts = ks.index + ks[0].length;
          return Cs.push(ss.slice(ts)), Cs
        }

        function nC(ss) {
          let {
            href: Cs,
            children: ts
          } = ss;
          const os = (0, ks.useContext)(TC);
          if (Cs.startsWith("#")) {
            const ss = rs(Cs);
            if (ss) return (0, fs.jsx)(Ps.d, {
              to: Qs(os, ss.page, ss.anchor),
              children: (0, fs.jsx)(wC.Provider, {
                value: !0,
                children: ts
              })
            })
          }
          return (0, fs.jsx)("a", {
            href: Cs,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, fs.jsx)(wC.Provider, {
              value: !0,
              children: ts
            })
          })
        }

        function vC(ss) {
          let {
            code: Cs
          } = ss;
          const ts = (0, ks.useContext)(TC);
          if ((0, ks.useContext)(wC)) return (0, fs.jsx)("code", {
            className: "DocsInlineCode",
            children: Cs
          });
          if (pC().has(Cs)) return (0, fs.jsx)(aC, {
            type: Cs
          });
          const os = fC(Cs);
          if (os) return (0, fs.jsx)(Ps.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: Qs(ts, Us(os.pageId), os.anchor),
            children: Cs
          });
          const Es = AC(Cs);
          return (0, fs.jsxs)("code", {
            className: "DocsInlineCode",
            children: [Es && (0, fs.jsx)(SC, {
              colour: Es
            }), Cs]
          })
        }

        function lC(ss) {
          let {
            text: Cs
          } = ss;
          const ts = [];
          let os = 0;
          for (const ks of Cs.matchAll(vs.g)) {
            ks.index > os && ts.push(...uC(Cs.slice(os, ks.index)));
            const [, ss, Es, Ps, Os, zs] = ks;
            ss ? ts.push((0, fs.jsx)(vC, {
              code: (0, vs.q)(ss, Es)
            })) : Ps ? ts.push((0, fs.jsx)("strong", {
              children: (0, fs.jsx)(lC, {
                text: Ps
              })
            })) : ts.push((0, fs.jsx)(nC, {
              href: zs,
              children: (0, fs.jsx)(lC, {
                text: Os
              })
            })), os = ks.index + ks[0].length
          }
          return os < Cs.length && ts.push(...uC(Cs.slice(os))), (0, fs.jsx)(fs.Fragment, {
            children: ts.map(((ss, Cs) => (0, fs.jsx)(ks.Fragment, {
              children: ss
            }, Cs)))
          })
        }
        const VC = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          GC = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function aC(ss) {
          let {
            type: Cs
          } = ss;
          const ts = pC(),
            os = [];
          for (const ks of Cs.trim().matchAll(VC)) {
            const [ss, Cs, Es, Ps, Os] = ks;
            Cs ? os.push((0, fs.jsx)("span", {
              className: "DocsTypeString",
              children: ss
            })) : Es && ts.has(Es) ? os.push((0, fs.jsx)(cC, {
              name: Es,
              definition: ts.get(Es)
            })) : Es ? os.push((0, fs.jsx)("span", {
              className: GC.has(Es) ? "DocsTypeKeyword" : "DocsTypeName",
              children: ss
            })) : Ps ? os.push((0, fs.jsx)("span", {
              className: "DocsTypeNumber",
              children: ss
            })) : Os ? os.push(" ") : os.push((0, fs.jsx)("span", {
              className: "DocsTypePunctuation",
              children: ss
            }))
          }
          return (0, fs.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: os.map(((ss, Cs) => (0, fs.jsx)(ks.Fragment, {
              children: ss
            }, Cs)))
          })
        }
        const FC = 480,
          BC = 6;
        let bC = 0;

        function cC(ss) {
          let {
            name: Cs,
            definition: ts
          } = ss;
          const os = (0, ks.useContext)(TC),
            Es = xC[Cs],
            Os = (0, ks.useRef)(null),
            zs = (0, ks.useRef)(null),
            ps = (0, ks.useRef)(null),
            [xs, Ds] = (0, ks.useState)(!1),
            [qs, Hs] = (0, ks.useState)(null),
            Ms = (0, ks.useRef)(),
            ws = (0, ks.useContext)(MC),
            [Xs] = (0, ks.useState)((() => "DocsTypePopover-" + bC++)),
            As = () => {
              clearTimeout(Ms.current), Ds(!0)
            },
            Ss = () => {
              clearTimeout(Ms.current), Ms.current = setTimeout((() => {
                Ds(!1)
              }), 120)
            };
          return (0, ks.useEffect)((() => {
            if (!xs) return;
            const ss = ss => {
              if ("Escape" === ss.key) {
                var Cs, ts;
                if (null !== (Cs = zs.current) && void 0 !== Cs && Cs.contains(document.activeElement)) null === (ts = Os.current) || void 0 === ts || ts.focus();
                Ds(!1)
              }
            };
            return document.addEventListener("keydown", ss), () => {
              document.removeEventListener("keydown", ss)
            }
          }), [xs]), (0, ks.useEffect)((() => () => {
            clearTimeout(Ms.current)
          }), []), (0, ks.useLayoutEffect)((() => {
            if (!xs || !Os.current || !zs.current) return void Hs(null);
            const ss = Os.current.getBoundingClientRect(),
              Cs = zs.current.offsetHeight,
              ts = Math.min(FC, window.innerWidth - 32),
              ks = Math.min(Math.max(16, ss.left), window.innerWidth - ts - 16),
              os = ss.bottom + BC + Cs < window.innerHeight;
            Hs({
              left: ks,
              top: os ? ss.bottom + BC : Math.max(16, ss.top - BC - Cs)
            })
          }), [xs]), (0, fs.jsxs)(fs.Fragment, {
            children: [(0, fs.jsx)("button", {
              type: "button",
              ref: Os,
              className: "DocsTypeLink",
              "aria-expanded": xs,
              "aria-describedby": xs ? Xs : void 0,
              onMouseEnter: As,
              onMouseLeave: Ss,
              onFocus: As,
              onBlur: Ss,
              onKeyDown: ss => {
                "Tab" === ss.key && !ss.shiftKey && ps.current && (ss.preventDefault(), ps.current.focus())
              },
              onClick: As,
              children: Cs
            }), xs && (0, hs.createPortal)((0, fs.jsxs)("span", {
              ref: zs,
              id: Xs,
              className: "DocsTypePopover",
              role: "tooltip",
              style: qs ? {
                left: qs.left,
                top: qs.top,
                maxWidth: FC
              } : {
                visibility: "hidden"
              },
              onMouseEnter: As,
              onMouseLeave: Ss,
              onFocus: As,
              onBlur: Ss,
              children: [(0, fs.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, fs.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: Cs
                }), Es && (0, fs.jsxs)(Ps.d, {
                  ref: ps,
                  className: "DocsTypePopoverLink",
                  to: Qs(os, Us(Es)),
                  onClick: () => {
                    Ds(!1)
                  },
                  onKeyDown: ss => {
                    if ("Tab" === ss.key) {
                      var Cs;
                      if (ss.preventDefault(), ss.shiftKey || !Os.current || ! function(ss, Cs) {
                          const ts = [...document.querySelectorAll(HC.b)],
                            ks = ts.slice(ts.indexOf(ss) + 1).find((ss => ss.getClientRects().length > 0 && !(null !== Cs && void 0 !== Cs && Cs.contains(ss))));
                          return null === ks || void 0 === ks || ks.focus(), void 0 !== ks
                        }(Os.current, zs.current)) null === (Cs = Os.current) || void 0 === Cs || Cs.focus();
                      ss.shiftKey || Ds(!1)
                    }
                  },
                  children: [Us(Es).title, (0, fs.jsx)(Ts, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, fs.jsx)(ns, {
                lang: "ts",
                code: ts,
                compact: !0
              })]
            }), null !== ws && void 0 !== ws ? ws : document.body)]
          })
        }
        var KC = ts(831),
          RC = ts(6627),
          LC = ts(6630),
          gC = ts(6638);
        const UC = {
          progressBar: {
            vt: 30,
            lt: .075,
            Vt: 5,
            Gt: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            Ft: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            bt: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            ct: !0,
            scale: 3,
            rotation: 15,
            Kt: !1
          },
          gravityBar: {
            vt: 30,
            Lt: .25,
            gt: 3,
            Ut: .8,
            gravity: 1,
            yt: 1.5,
            Wt: 8,
            rt: 4,
            Gt: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Qt: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Yt: 5,
            dt: 1200,
            et: .15,
            Nt: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var yC = ts(392),
          WC = ts(2324);

        function iC(ss) {
          return ss.startsWith("fa-")
        }
        const rC = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          ZC = {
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

        function QC(ss) {
          return "string" === typeof ss ? "text" : "entityName" in ss || "translationKey" in ss ? "other" : (0, yC.Bb)(ss) ? "progressBar" : (0, yC.yb)(ss) ? "keyBinding" : "icon" in ss ? "icon" : "str" in ss && "string" === typeof ss.str ? "text" : "other"
        }
        const JC = [{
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
          IC = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...JC],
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
                options: WC.j
              },
              isRequired: !0
            }, ...JC],
            other: []
          };

        function YC(ss) {
          return "string" === typeof ss ? {
            str: ss
          } : ss
        }

        function dC(ss, Cs) {
          let ts = YC(ss);
          for (const ks of Cs) ts = ts && "object" === typeof ts ? ts[ks] : void 0;
          return ts
        }

        function eC(ss, Cs, ts) {
          const ks = (ss, os) => {
            var Es;
            const Ps = Cs[os],
              Os = {
                ...ss
              };
            if (os === Cs.length - 1) return void 0 === ts ? delete Os[Ps] : Os[Ps] = ts, Os;
            const zs = ks(null !== (Es = ss[Ps]) && void 0 !== Es ? Es : {}, os + 1);
            return 0 === Object.keys(zs).length ? delete Os[Ps] : Os[Ps] = zs, Os
          };
          return function(ss) {
            const Cs = Object.keys(ss);
            return "string" === typeof ss.str && 1 === Cs.length ? ss.str : ss
          }(ks(YC(ss), 0))
        }

        function NC(ss, Cs) {
          const ts = QC(ss),
            ks = IC[ts].find((ss => ss.path.join(".") === Cs.join("."))),
            os = null !== ks && void 0 !== ks && ks.isRequired && "other" !== ts ? dC(ZC[ts], Cs) : void 0;
          return eC(ss, Cs, os)
        }

        function mC(ss) {
          switch (QC(ss)) {
            case "text":
              return String(dC(ss, ["str"]));
            case "icon":
              return String(dC(ss, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(dC(ss,["progress"])))}%`;
            case "keyBinding":
              return String(dC(ss, ["action"]));
            case "other":
              return JSON.stringify(ss)
          }
        }
        const jC = /^[A-Za-z_$][\w$]*$/;

        function st(ss) {
          if (Array.isArray(ss)) return `[${ss.map(st).join(", ")}]`;
          if (ss && "object" === typeof ss) {
            const Cs = Object.entries(ss).map((ss => {
              let [Cs, ts] = ss;
              return `${jC.test(Cs)?Cs:JSON.stringify(Cs)}: ${st(ts)}`
            }));
            return 0 === Cs.length ? "{}" : `{ ${Cs.join(", ")} }`
          }
          return JSON.stringify(ss)
        }

        function Ct(ss) {
          const Cs = ss.map(st),
            ts = `[${Cs.join(", ")}]`;
          return ts.length <= 60 ? ts : `[\n${Cs.map((ss=>`    ${ss},`)).join("\n")}\n]`
        }
        const tt = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function kt(ss) {
          let Cs = "";
          for (let os = 0; os < ss.length; os++) {
            const Es = ss[os];
            if ("\\" === Es) {
              var ts;
              const ks = null !== (ts = ss[os + 1]) && void 0 !== ts ? ts : "";
              Cs += "'" === ks ? "'" : Es + ks, os++
            } else if ('"' === Es) Cs += '\\"';
            else {
              var ks;
              Cs += null !== (ks = tt[Es]) && void 0 !== ks ? ks : Es
            }
          }
          return `"${Cs}"`
        }

        function ot(ss) {
          if ("string" === typeof ss) return !0;
          if (!ss || "object" !== typeof ss || Array.isArray(ss)) return !1;
          const Cs = ss;
          return "ProgressBar" === Cs.type ? "number" === typeof Cs.progress : "StyledKeyBinding" === Cs.type ? WC.j.includes(Cs.action) : "string" === typeof Cs.icon || "string" === typeof Cs.str || "string" === typeof Cs.entityName || "string" === typeof Cs.translationKey
        }

        function Et(ss) {
          let Cs;
          try {
            Cs = function(ss) {
              let Cs = "",
                ts = "",
                ks = 0;
              const os = () => {
                Cs += ts.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), ts = ""
              };
              for (; ks < ss.length;) {
                const Es = ss.slice(ks).search(/["'`]|\/\//);
                if (-1 === Es) {
                  ts += ss.slice(ks);
                  break
                }
                ts += ss.slice(ks, ks + Es);
                const Ps = ks + Es,
                  Os = ss[Ps];
                if ("/" === Os) {
                  const Cs = ss.indexOf("\n", Ps);
                  ks = -1 === Cs ? ss.length : Cs;
                  continue
                }
                if (os(), "`" === Os) throw new Error("Use quotes rather than template strings.");
                let zs = Ps + 1;
                for (; zs < ss.length && ss[zs] !== Os;) zs += "\\" === ss[zs] ? 2 : 1;
                if (zs >= ss.length) throw new Error("A string is missing its closing quote.");
                const hs = ss.slice(Ps + 1, zs);
                Cs += kt(hs), ks = zs + 1
              }
              return os(), JSON.parse(Cs)
            }(ss.trim())
          } catch (ks) {
            return {
              parts: null,
              error: ks instanceof SyntaxError ? "This isn't a valid array yet." : ks.message
            }
          }
          if (!Array.isArray(Cs)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const ts = Cs.findIndex((ss => !ot(ss)));
          return -1 !== ts ? {
            parts: null,
            error: `Part ${ts+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: Cs,
            error: null
          }
        }
        const Pt = 1 / KC.f.clientTicksPerSecond,
          Ot = 700,
          zt = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          ht = {
            progressBar: UC.progressBar.Ft,
            timedClick: UC.timedClick.icon,
            gravityBar: UC.gravityBar.icon,
            precisionBar: UC.precisionBar.icon,
            rhythmClick: UC.rhythmClick.icon
          };

        function pt(ss) {
          let {
            type: Cs
          } = ss;
          const [ts, os] = (0, ks.useState)("ready"), [Ps, Os] = (0, ks.useState)(1), [zs, hs] = (0, ks.useState)(!0), ps = (0, ks.useRef)(null), xs = (0, ks.useRef)(null), Ds = (0, ks.useRef)(null), qs = (0, ks.useRef)(new Set), Hs = (0, ks.useRef)(!1), Ms = ht[Cs], ws = (0, ks.useMemo)((() => ({
            getState: () => {
              var ss, Cs;
              return null !== (ss = null === (Cs = Ds.current) || void 0 === Cs ? void 0 : Cs.getState()) && void 0 !== ss ? ss : zt
            },
            onFrame: ss => (qs.current.add(ss), () => {
              qs.current.delete(ss)
            })
          })), []);
          (0, ks.useEffect)((() => {
            const ss = ps.current,
              Cs = xs.current;
            if (!ss || !Cs) return;
            const ts = new ResizeObserver((() => {
              Os(ss.clientWidth / Math.max(1, Cs.offsetWidth))
            }));
            return ts.observe(ss), () => {
              ts.disconnect()
            }
          }), []), (0, ks.useEffect)((() => {
            var ss;
            if ("playing" !== ts) return;
            let ks = !1;
            const Es = new gC.d[Cs](UC[Cs], (ss => {
              ks = !0, hs(!1), os(ss ? "succeeded" : "failed")
            }), (() => {}));
            Ds.current = Es;
            let Ps = 0,
              Os = performance.now(),
              zs = requestAnimationFrame((function ss(Cs) {
                for (Ps += Math.min(.25, (Cs - Os) / 1e3), Os = Cs; Ps >= Pt && !ks;) Ps -= Pt, Es.handleTick(Pt);
                for (const ts of qs.current) ts();
                ks || (zs = requestAnimationFrame(ss))
              }));
            return null === (ss = ps.current) || void 0 === ss || ss.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(zs), Es.tearDown(), Ds.current = null, Hs.current = !1
            }
          }), [ts, Cs]), (0, ks.useEffect)((() => {
            if (zs) return;
            const ss = setTimeout((() => {
              hs(!0)
            }), Ot);
            return () => {
              clearTimeout(ss)
            }
          }), [zs]);
          const Xs = ss => {
            var Cs;
            "playing" === ts && Hs.current !== ss && (Hs.current = ss, null === (Cs = Ds.current) || void 0 === Cs || Cs.handleMouseInput(ss))
          };
          return (0, fs.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, fs.jsxs)("div", {
              ref: ps,
              className: Es()("DocsQteStage", {
                Playing: "playing" === ts
              }),
              tabIndex: "playing" === ts ? 0 : -1,
              role: "playing" === ts ? "button" : void 0,
              "aria-label": "playing" === ts ? `${Cs} quick time event: click or press Space` : void 0,
              onPointerDown: ss => {
                0 === ss.button && Xs(!0)
              },
              onPointerUp: () => {
                Xs(!1)
              },
              onPointerLeave: () => {
                Xs(!1)
              },
              onPointerCancel: () => {
                Xs(!1)
              },
              onKeyDown: ss => {
                "playing" !== ts || " " !== ss.key && "Enter" !== ss.key || (ss.preventDefault(), Xs(!0))
              },
              onKeyUp: ss => {
                "playing" !== ts || " " !== ss.key && "Enter" !== ss.key || Xs(!1)
              },
              children: [(0, fs.jsx)("div", {
                ref: xs,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${Ps})`
                },
                children: "playing" === ts && (0, fs.jsx)(LC.b.Provider, {
                  value: ws,
                  children: (0, fs.jsx)(RC.d, {
                    qte: {
                      type: Cs,
                      parameters: UC[Cs]
                    }
                  })
                })
              }), "playing" !== ts && (0, fs.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== ts && (0, fs.jsxs)("div", {
                  className: Es()("DocsQteResult", "succeeded" === ts ? "Succeeded" : "Failed"),
                  children: [(0, fs.jsx)(Ts, {
                    name: "succeeded" === ts ? "check" : "cross",
                    isTinted: !0
                  }), (0, fs.jsx)("span", {
                    children: "succeeded" === ts ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, fs.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !zs,
                  onClick: () => {
                    os("playing")
                  },
                  children: [(0, fs.jsx)(Ts, {
                    name: "ready" === ts ? "play" : "replay"
                  }), (0, fs.jsx)("span", {
                    children: "ready" === ts ? `Try ${Cs}` : "Play again"
                  })]
                })]
              })]
            }), Ms && !iC(Ms) && (0, fs.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, fs.jsx)("code", {
                children: Ms
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function xt(ss) {
          let {
            level: Cs,
            text: ts,
            anchor: ks,
            className: os
          } = ss;
          const Ps = `h${Math.min(Cs,6)}`;
          return (0, fs.jsxs)(Ps, {
                id: ks,
                className: Es()("DocsHeading", os),
                children: [(0, fs.jsx)(lC, {
                      text: ts
                    }), (0, fs.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${ks}`,
                        "aria-label": `Link to ${ts.replace(/`/g,"")}`,children:"#"})]})}function Dt(ss){let{items:Cs,ordered:ts}=ss;const ks=ts?"ol":"ul";return(0,fs.jsx)(ks,{className:"DocsList",children:Cs.map(((ss,Cs)=>(0,fs.jsxs)("li",{children:[(0,fs.jsx)(lC,{text:ss.text}),ss.children.length>0&&(0,fs.jsx)(Dt,{items:ss.children,ordered:ts})]},Cs)))})}function qt(ss){const Cs=ss[0],ts="paragraph"===(null===Cs||void 0===Cs?void 0:Cs.kind)?Cs.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(ts)?"warning":/^\*\*(tip|prefer)/.test(ts)?"tip":"note"}function ft(ss){let{block:Cs}=ss;switch(Cs.kind){case"heading":return(0,fs.jsx)(xt,{level:Cs.level,text:Cs.text,anchor:Cs.anchor});case"paragraph":return(0,fs.jsx)("p",{children:(0,fs.jsx)(lC,{text:Cs.text})});case"code":{const ss="ts"===Cs.lang?function(ss){const Cs=ss.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return Cs&&Object.hasOwn(UC,Cs[1])?Cs[1]:null}(Cs.code):null;return(0,fs.jsxs)(fs.Fragment,{children:[(0,fs.jsx)(ns,{code:Cs.code,lang:Cs.lang}),ss&&(0,fs.jsx)(pt,{type:ss})]})}case"table":return(0,fs.jsx)("div",{className:"DocsTableScroll",children:(0,fs.jsxs)("table",{className:"DocsTable",children:[(0,fs.jsx)("thead",{children:(0,fs.jsx)("tr",{children:Cs.header.map(((ss,Cs)=>(0,fs.jsx)("th",{children:(0,fs.jsx)(lC,{text:ss})},Cs)))})}),(0,fs.jsx)("tbody",{children:Cs.rows.map(((ss,Cs)=>(0,fs.jsx)("tr",{children:ss.map(((ss,Cs)=>(0,fs.jsx)("td",{children:(0,fs.jsx)(lC,{text:ss})},Cs)))},Cs)))})]})});case"list":return(0,fs.jsx)(Dt,{items:Cs.items,ordered:Cs.ordered});case"quote":return(0,fs.jsx)("aside",{className:Es()("DocsCallout",qt(Cs.blocks)),children:(0,fs.jsx)(Ht,{blocks:Cs.blocks})});case"rule":return(0,fs.jsx)("hr",{className:"DocsRule"})}}function Ht(ss){let{blocks:Cs}=ss;return(0,fs.jsx)(fs.Fragment,{children:Cs.map(((ss,Cs)=>(0,fs.jsx)(ft,{block:ss},Cs)))})}var Tt=ts(6604),Mt=ts(6612);function wt(ss){return"blocks"===ss||"items"===ss}const Xt=new Map;function At(ss){let Cs=Xt.get(ss);return Cs||(Cs=function(ss){const Cs={entries:[],legend:[],notes:[],examples:[]};let ts=!1;for(const Es of ss.split(/\r?\n/).slice(1)){if(Es.startsWith("#")){const ss=Es.replace(/^# ?/,""),ks=ss.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);ks?Cs.legend.push({code:ks[1],meaning:ks[2],usage:ks[3].trim()}):/^Examples:/.test(ss.trim())?ts=!0:ts&&ss.trim()?Cs.examples.push(ss.trim()):ss.trim()&&!/^\s/.test(ss)&&Cs.notes.push(ss.trim());continue}const ss=Es.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var ks,os;ss&&Cs.entries.push({name:ss[1],variants:null!==(ks=null===(os=ss[2])||void 0===os?void 0:os.split(","))&&void 0!==ks?ks:[]})}return Cs}("blocks"===ss?Tt:Mt),Xt.set(ss,Cs)),Cs}function St(ss){let{className:Cs,value:ts,placeholder:ks,label:os,onChange:Es,count:Ps,children:Os}=ss;return(0,fs.jsxs)("div",{className:Cs,children:[(0,fs.jsx)(Ts,{name:"magnifying-glass"}),(0,fs.jsx)("input",{type:"search",value:ts,placeholder:ks,"aria-label":os,onChange:ss=>{Es(ss.target.value)}}),Os,Ps&&(0,fs.jsxs)("span",{className:"DocsFilterCount",children:[Ps.visible," of ",Ps.total]})]})}var ut=ts(1679);function nt(ss){const Cs=ss.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return Cs?Cs[2]:null}function vt(ss){return"paragraph"===ss.kind&&""===ss.text.trim()}function lt(ss){const Cs={name:ss.heading.text,description:[],params:[],returns:null};let ts="description";for(const os of ss.blocks)if(!vt(os))if("heading"===os.kind&&/^Parameters:?$/.test(os.text))ts="params";else if("heading"===os.kind&&/^Returns:?$/.test(os.text))ts="returns",Cs.returns={type:"",description:[]};else if("params"!==ts||"table"!==os.kind){if("returns"===ts&&"paragraph"===os.kind&&""===Cs.returns.type){const ss=nt(os.text);if(null!==ss){Cs.returns.type=ss.replaceAll("\\|","|");continue}}"returns"===ts?Cs.returns.description.push(os):Cs.description.push(os)}else for(const[ss,ts,Es]of os.rows){var ks;Cs.params.push({name:ss,type:null!==(ks=nt(ts))&&void 0!==ks?ks:ts,description:null!==Es&&void 0!==Es?Es:""})}return Cs}const Vt=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Gt(ss){return ss.filter((ss=>!vt(ss)))}const Ft=/^[\w][\w .'&!:()-]*$/,Bt=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function bt(ss){var Cs;if("code"===ss.kind&&"text"===ss.lang){const Cs=ss.code.split("\n").map((ss=>ss.trim())).filter(Boolean);return Cs.length>0&&Cs.every((ss=>Ft.test(ss)))?Cs.map((ss=>({name:ss}))):null}return"paragraph"===ss.kind&&Bt.test(ss.text.trim())?[...ss.text.matchAll(/`([ ^ `]+)` / g)].flatMap((ss => ss[1].split(/,\s*/).map((ss => ({
                              name: ss.trim()
                            }))))): "table" === ss.kind && null !== (Cs = ss.header[0]) && void 0 !== Cs && Cs.startsWith("Song") ? ss.rows.map((ss => {
                              let [Cs, ts] = ss;
                              return {
                                name: Cs.replace(/`/g, ""),
                                caption: ts
                              }
                            })) : null
                          }

                          function ct(ss) {
                            const Cs = [];
                            for (const ts of ss) {
                              const ss = bt(ts),
                                ks = Cs.at(-1),
                                os = "table" === ts.kind;
                              ss ? "names" === (null === ks || void 0 === ks ? void 0 : ks.kind) && ks.isSongs === os ? ks.names.push(...ss) : Cs.push({
                                kind: "names",
                                names: ss,
                                isSongs: os
                              }) : Cs.push({
                                kind: "block",
                                block: ts
                              })
                            }
                            return Cs
                          }
                          const Kt = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function Rt(ss, Cs) {
                            return `${Kt[ss]}-${(0,vs.t)(Cs)}`
                          }
                          const Lt = new WeakMap;

                          function gt(ss, Cs, ts) {
                            let ks = Lt.get(Cs);
                            if (!ks) {
                              ks = new Map;
                              const ts = new Set;
                              for (const os of (0, vs.w)(Cs)) {
                                const Cs = ct(Gt(os.blocks)).map((Cs => {
                                  if ("block" === Cs.kind) return Cs;
                                  return {
                                    kind: "names",
                                    names: Cs.names.map((Cs => {
                                      var ks, Es;
                                      const Ps = Rt(ss, Cs.name);
                                      let Os = Ps;
                                      for (let ss = 2; ts.has(Os); ss++) Os = `${Ps}-${ss}`;
                                      return ts.add(Os), {
                                        ...Cs,
                                        anchor: Os,
                                        heading: null !== (ks = null === (Es = os.heading) || void 0 === Es ? void 0 : Es.text) && void 0 !== ks ? ks : ""
                                      }
                                    })),
                                    isSongs: Cs.isSongs
                                  }
                                }));
                                ks.set(os.blocks, Cs)
                              }
                              Lt.set(Cs, ks)
                            }
                            const os = ks.get(ts);
                            if (!os) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return os
                          }
                          const Ut = "/textures/docs/skinPreviews",
                            yt = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Wt = ts(3383),
                            it = ts(3402);

                          function rt(ss) {
                            return Object.hasOwn(Wt.d, ss) ? Wt.d[ss] : null
                          }
                          const Zt = {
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
                            blendMode: it.g.Standard
                          };

                          function Qt(ss, Cs, ts) {
                            return Cs + (ts - Cs) * ss()
                          }

                          function Jt(ss, Cs, ts) {
                            return ss + (Cs - ss) * ts
                          }

                          function It(ss) {
                            return ss.length > 0 && "timeFraction" in ss[0]
                          }

                          function Yt(ss, Cs) {
                            if (0 === ss.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!It(ss.colorGradients)) {
                              const ts = ss.colorGradients,
                                {
                                  color: ks
                                } = ts[Math.floor(Cs() * ts.length) % ts.length];
                              return [{
                                at: 0,
                                colour: [ks[0] / 255, ks[1] / 255, ks[2] / 255, 1]
                              }]
                            }
                            return [...ss.colorGradients].sort(((ss, Cs) => ss.timeFraction - Cs.timeFraction)).map((ss => {
                              var ts, ks, os;
                              const Es = ss.minColor,
                                Ps = null !== (ts = ss.maxColor) && void 0 !== ts ? ts : Es,
                                Os = Cs(),
                                zs = [Jt(Es[0], Ps[0], Os) / 255, Jt(Es[1], Ps[1], Os) / 255, Jt(Es[2], Ps[2], Os) / 255, Jt(null !== (ks = Es[3]) && void 0 !== ks ? ks : 1, null !== (os = Ps[3]) && void 0 !== os ? os : 1, Os)];
                              return {
                                at: ss.timeFraction,
                                colour: zs
                              }
                            }))
                          }

                          function dt(ss, Cs, ts, ks) {
                            const os = Qt(ks, ss.minEmitPower, ss.maxEmitPower),
                              Es = Cs => Qt(ks, Math.min(ss.dir1[Cs], ss.dir2[Cs]), Math.max(ss.dir1[Cs], ss.dir2[Cs])) * os,
                              Ps = [...ss.velocityGradients].sort(((ss, Cs) => ss.timeFraction - Cs.timeFraction)).map((ss => ({
                                at: ss.timeFraction,
                                factor: Qt(ks, ss.factor, ss.factor2)
                              })));
                            return {
                              pos: [Qt(ks, Cs[0], ts[0]), Qt(ks, Cs[1], ts[1]), Qt(ks, Cs[2], ts[2])],
                              dir: [Es(0), Es(1), Es(2)],
                              age: 0,
                              life: Qt(ks, ss.minLifeTime, ss.maxLifeTime),
                              size: Qt(ks, ss.minSize, ss.maxSize),
                              colours: Yt(ss, ks),
                              velocityFactors: Ps
                            }
                          }

                          function et(ss, Cs, ts, ks) {
                            if (Cs < ss[0].at) return ts(Math.min(1, ss.length - 1));
                            for (let os = 0; os < ss.length - 1; os++)
                              if (Cs <= ss[os + 1].at) {
                                const Es = ss[os + 1].at - ss[os].at;
                                return ks(ts(os), ts(os + 1), Es > 0 ? (Cs - ss[os].at) / Es : 1)
                              } return ts(ss.length - 1)
                          }

                          function Nt(ss) {
                            return et(ss.colours, ss.age / ss.life, (Cs => ss.colours[Cs].colour), ((ss, Cs, ts) => [Jt(ss[0], Cs[0], ts), Jt(ss[1], Cs[1], ts), Jt(ss[2], Cs[2], ts), Jt(ss[3], Cs[3], ts)]))
                          }

                          function mt(ss, Cs, ts) {
                            if (ss.age += ts, ss.age >= ss.life) return !1;
                            const ks = function(ss) {
                              return 0 === ss.velocityFactors.length ? 1 : et(ss.velocityFactors, ss.age / ss.life, (Cs => ss.velocityFactors[Cs].factor), Jt)
                            }(ss) * ts;
                            for (let Es = 0; Es < 3; Es++) {
                              var os;
                              ss.pos[Es] += ss.dir[Es] * ks, ss.dir[Es] += (null !== (os = Cs[Es]) && void 0 !== os ? os : 0) * ts
                            }
                            return !0
                          }

                          function jt(ss) {
                            return String(Math.round(1e6 * ss) / 1e6)
                          }

                          function sk(ss) {
                            return `[${ss.map(jt).join(", ")}]`
                          }

                          function Ck(ss, Cs) {
                            const ts = `${Cs}    `;
                            return `[\n${(It(ss)?ss.map((ss=>{const Cs=[`${ts}    timeFraction: ${jt(ss.timeFraction)},`,`${ts}    minColor: ${sk(ss.minColor)},`];return ss.maxColor&&Cs.push(`${ts}    maxColor: ${sk(ss.maxColor)},`),`${ts}{\n${Cs.join("\n")}\n${ts}},`})):ss.map((ss=>`
                            $ {
                              ts
                            } {
                              color: $ {
                                sk(ss.color)
                              }
                            }, `))).join("\n")}\n${Cs}]`
                          }
                          const tk = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            kk = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const Ek = .6;

                          function Pk(ss, Cs) {
                            return `${Cs?"song":"sound"}:${ss}`
                          }
                          let Ok = {
                              track: null,
                              volume: Ek
                            },
                            zk = null,
                            hk = 0,
                            pk = 0;
                          const xk = new Set;

                          function Dk(ss) {
                            Ok = {
                              ...Ok,
                              ...ss
                            }, xk.forEach((ss => {
                              ss()
                            }))
                          }

                          function qk(ss) {
                            Ok.track && Dk({
                              track: {
                                ...Ok.track,
                                ...ss
                              }
                            })
                          }

                          function fk(ss) {
                            const [Cs, ts] = (0, ks.useState)((() => ss(Ok))), os = (0, ks.useRef)(ss);
                            return os.current = ss, (0, ks.useEffect)((() => {
                              const ss = () => {
                                ts((() => os.current(Ok)))
                              };
                              return xk.add(ss), ss(), () => {
                                xk.delete(ss)
                              }
                            }), []), Cs
                          }

                          function Hk() {
                            hk++;
                            const ss = zk;
                            zk = null, null === ss || void 0 === ss || ss.stop()
                          }

                          function Tk(ss, Cs) {
                            let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Hk();
                            const os = hk,
                              {
                                track: Es
                              } = Ok,
                              Ps = Es && Es.name === ss && Es.isSong === Cs ? Es.duration : 0;
                            pk = ks, Dk({
                              track: {
                                name: ss,
                                isSong: Cs,
                                status: "loading",
                                duration: Ps
                              }
                            }), Promise.all([ts.e(280), ts.e(310)]).then((() => ts(43391))).then((ts => {
                              let {
                                playDocsSound: Es
                              } = ts;
                              os === hk && (zk = Es(ss, Cs, Ok.volume, ks, {
                                onPlay: ss => {
                                  os === hk && qk({
                                    status: "playing",
                                    duration: ss
                                  })
                                },
                                onEnd: ss => {
                                  var Cs, ts;
                                  os === hk && (zk = null, ss ? Dk({
                                    track: null
                                  }) : (pk = null !== (Cs = null === (ts = Ok.track) || void 0 === ts ? void 0 : ts.duration) && void 0 !== Cs ? Cs : 0, qk({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((Cs => {
                              console.error(`Could not play docs sound ${ss}`, Cs), os === hk && Dk({
                                track: null
                              })
                            }))
                          }

                          function Mk() {
                            const {
                              track: ss
                            } = Ok;
                            if (!ss) return;
                            if ("playing" === ss.status && zk) return pk = zk.cV(), zk.pause(), void qk({
                              status: "paused"
                            });
                            if ("loading" === ss.status) return Hk(), void qk({
                              status: "paused"
                            });
                            if (zk) return void zk.resume();
                            const Cs = ss.duration > 0 && pk >= ss.duration - .05;
                            Tk(ss.name, ss.isSong, Cs ? 0 : pk)
                          }

                          function wk() {
                            var ss;
                            return zk && "playing" === (null === (ss = Ok.track) || void 0 === ss ? void 0 : ss.status) ? zk.cV() : pk
                          }

                          function Xk(ss) {
                            var Cs;
                            null === (Cs = zk) || void 0 === Cs || Cs.setVolume(ss), Dk({
                              volume: ss
                            })
                          }

                          function Ak() {
                            Hk(), pk = 0, Dk({
                              track: null
                            })
                          }
                          const Sk = (0, ks.createContext)(null);
                          let uk = null;

                          function nk() {
                            const [ss, Cs] = (0, ks.useState)(null);
                            return (0, ks.useEffect)((() => {
                              let ss = !1;
                              return uk ??= Promise.all([ts.e(92), ts.e(96), ts.e(93), ts.e(97), ts.e(94), ts.e(95), ts.e(224), ts.e(39), ts.e(285)]).then((() => ts(43382))), uk.then((ts => {
                                ss || Cs(ts)
                              }), (ss => {
                                console.error("Could not load the docs gallery's textures", ss), uk = null
                              })), () => {
                                ss = !0
                              }
                            }), []), ss
                          }
                          const vk = 24,
                            lk = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Vk(ss, Cs) {
                            const ts = "skins" === ss ? function(ss, Cs) {
                              const ts = yt.find((Cs => ss.startsWith(Cs.heading)));
                              return ts ? function(ss, Cs) {
                                return `${ss}-${Cs}`
                              }(ts.prefix, Cs) : null
                            }(Cs.heading, Cs.name) : null;
                            return null === ts ? null : `${Ut}/${ts}.webp`
                          }

                          function Gk(ss) {
                            let {
                              kind: Cs,
                              entry: ts,
                              assets: os,
                              renderedUrl: Ps
                            } = ss;
                            const {
                              name: Os
                            } = ts, [zs, hs] = (0, ks.useState)(!1);
                            if ("icons" === Cs && iC(Os)) return (0, fs.jsx)(ut.c, {
                              className: "DocsTileIcon",
                              name: Os
                            });
                            let ps = null;
                            var xs;
                            if ("icons" === Cs) ps = null !== (xs = null === os || void 0 === os ? void 0 : os.getIngameIconUrl(Os)) && void 0 !== xs ? xs : null;
                            else if ("particles" === Cs) {
                              var Ds, qs, Hs;
                              ps = null !== (Ds = null === os || void 0 === os ? void 0 : os.getParticleTextureUrl(null !== (qs = null === (Hs = rt(Os)) || void 0 === Hs ? void 0 : Hs.texture) && void 0 !== qs ? qs : Os)) && void 0 !== Ds ? Ds : null
                            } else "skins" === Cs && (ps = null !== Ps && void 0 !== Ps ? Ps : lk.test(Os) ? `/textures/charSkins/previews/${Os}_preview.png` : null);
                            return !ps || zs ? (0, fs.jsx)(Ts, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === Cs ? "person" : "image"
                            }) : (0, fs.jsx)("img", {
                              className: Es()("DocsTileImage", {
                                Pixelated: "skins" !== Cs
                              }),
                              src: ps,
                              srcSet: ps === Ps ? `${ps} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${ps}`), hs(!0)
                              }
                            })
                          }

                          function ak(ss) {
                            let {
                              entry: Cs,
                              isSong: ts
                            } = ss;
                            const ks = fk((ss => {
                                let {
                                  track: ks
                                } = ss;
                                return (null === ks || void 0 === ks ? void 0 : ks.name) === Cs.name && ks.isSong === ts ? ks.status : null
                              })),
                              os = null !== ks && "paused" !== ks;
                            return (0, fs.jsxs)("button", {
                              type: "button",
                              id: Cs.anchor,
                              className: Es()("DocsSoundTile", {
                                Playing: os
                              }),
                              "data-docs-track": Pk(Cs.name, ts),
                              "aria-label": os ? `Pause ${Cs.name}` : `Play ${Cs.name}`,
                              onClick: () => {
                                null !== ks ? Mk() : Tk(Cs.name, ts)
                              },
                              children: [(0, fs.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, fs.jsx)(Ts, {
                                  name: os ? "pause" : "play"
                                })
                              }), (0, fs.jsx)("code", {
                                className: "DocsSoundName",
                                children: Cs.name
                              }), Cs.caption && (0, fs.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: Cs.caption
                              })]
                            })
                          }

                          function Fk(ss) {
                            let {
                              kind: Cs,
                              names: ts,
                              isSongs: os
                            } = ss;
                            const Ps = nk(),
                              [Os, zs] = ws(),
                              hs = !1 === (null === Os || void 0 === Os ? void 0 : Os.failed) ? Os.text : null,
                              ps = (0, ks.useContext)(Sk),
                              [xs, Ds] = (0, ks.useState)(""),
                              qs = xs.trim().toLowerCase(),
                              Hs = qs ? ts.filter((ss => ss.name.toLowerCase().includes(qs))) : ts;
                            return (0, fs.jsxs)("div", {
                              className: "DocsGallery",
                              children: [ts.length > vk && (0, fs.jsx)(St, {
                                className: "DocsGalleryFilter",
                                value: xs,
                                placeholder: `Filter ${ts.length} names\u2026`,
                                label: "Filter names",
                                onChange: Ds,
                                count: qs ? {
                                  visible: Hs.length,
                                  total: ts.length
                                } : null
                              }), (0, fs.jsx)("div", {
                                className: Es()("DocsGalleryGrid", `Kind-${Cs}`, {
                                  Songs: os
                                }),
                                children: Hs.map((ss => {
                                  if ("sounds" === Cs) return (0, fs.jsx)(ak, {
                                    entry: ss,
                                    isSong: os
                                  }, ss.anchor);
                                  if (ps && "particles" === Cs && rt(ss.name)) return (0, fs.jsxs)("button", {
                                    type: "button",
                                    id: ss.anchor,
                                    className: Es()("DocsTile Previewable", {
                                      Copied: hs === ss.name
                                    }),
                                    title: `Play "${ss.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      ps(ss.name), zs(ss.name)
                                    },
                                    children: [(0, fs.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, fs.jsx)(Gk, {
                                        kind: Cs,
                                        entry: ss,
                                        assets: Ps,
                                        renderedUrl: null
                                      }), (0, fs.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, fs.jsx)(Ts, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, fs.jsx)("span", {
                                      className: "DocsTileName",
                                      children: hs === ss.name ? "Copied!" : ss.name
                                    })]
                                  }, ss.anchor);
                                  const ts = Vk(Cs, ss);
                                  return (0, fs.jsxs)("button", {
                                    type: "button",
                                    id: ss.anchor,
                                    className: Es()("DocsTile", {
                                      Copied: hs === ss.name
                                    }),
                                    title: `Copy "${ss.name}"`,
                                    onClick: () => {
                                      zs(ss.name)
                                    },
                                    children: [(0, fs.jsx)("span", {
                                      className: Es()("DocsTilePreview", {
                                        Rendered: null !== ts
                                      }),
                                      children: (0, fs.jsx)(Gk, {
                                        kind: Cs,
                                        entry: ss,
                                        assets: Ps,
                                        renderedUrl: ts
                                      })
                                    }), (0, fs.jsx)("span", {
                                      className: "DocsTileName",
                                      children: hs === ss.name ? "Copied!" : ss.name
                                    })]
                                  }, ss.anchor)
                                }))
                              })]
                            })
                          }

                          function Bk(ss) {
                            let {
                              kind: Cs,
                              content: ts,
                              blocks: ks
                            } = ss;
                            return (0, fs.jsx)(fs.Fragment, {
                              children: gt(Cs, ts, ks).map(((ss, ts) => "block" === ss.kind ? (0, fs.jsx)(ft, {
                                block: ss.block
                              }, ts) : (0, fs.jsx)(Fk, {
                                kind: Cs,
                                names: ss.names,
                                isSongs: ss.isSongs
                              }, ts)))
                            })
                          }
                          const bk = [{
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

                          function ck(ss) {
                            let {
                              cards: Cs = bk,
                              label: ts = "Start here"
                            } = ss;
                            const os = (0, ks.useContext)(TC);
                            return (0, fs.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": ts,
                              children: Cs.map((ss => {
                                let {
                                  pageId: Cs,
                                  countNoun: ts
                                } = ss;
                                const ks = Us(Cs);
                                return (0, fs.jsxs)(Ps.d, {
                                  to: Qs(os, ks),
                                  className: "DocsLandingCard",
                                  children: [(0, fs.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, fs.jsx)(Ts, {
                                      name: ks.icon
                                    })
                                  }), (0, fs.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: ks.title
                                  }), (0, fs.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: ks.summary
                                  }), ts && (0, fs.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Ws(ks).sections.length, " ", ts]
                                  })]
                                }, Cs)
                              }))
                            })
                          }
                          const Kk = 240;

                          function Rk(ss) {
                            let {
                              faces: Cs
                            } = ss;
                            return (0, fs.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, fs.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${Cs.top}")`
                                }
                              }), (0, fs.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${Cs.left}")`
                                }
                              }), (0, fs.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${Cs.right}")`
                                }
                              })]
                            })
                          }

                          function Lk(ss) {
                            let {
                              src: Cs
                            } = ss;
                            const [ts, os] = (0, ks.useState)(!1);
                            return ts ? null : (0, fs.jsx)("img", {
                              src: Cs,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${Cs}`), os(!0)
                              }
                            })
                          }

                          function gk(ss) {
                            let {
                              kind: Cs
                            } = ss;
                            const ts = At(Cs),
                              os = nk(),
                              Ps = (0, Os.r)(),
                              [zs, hs] = (0, ks.useState)(""),
                              [ps, xs] = (0, ks.useState)(null),
                              [Ds, qs] = (0, ks.useState)(Kk),
                              [Hs, Ms] = (0, ks.useState)(null),
                              ws = (0, ks.useRef)(null),
                              As = zs.trim().toLowerCase();
                            (0, ks.useEffect)((() => {
                              const ss = (0, vs.s)(Ps.hash),
                                ks = ts.entries.find((ts => Rt(Cs, ts.name) === ss));
                              if (ks) ws.current = ks.name, hs(ks.name), xs(null), Ms(ks.name);
                              else if (null !== ws.current) {
                                const ss = ws.current;
                                ws.current = null, hs((Cs => Cs === ss ? "" : Cs)), Ms(null)
                              }
                            }), [ts, Cs, Ps.hash, Ps.key]), (0, ks.useEffect)((() => {
                              var ss;
                              null !== Hs && (null === (ss = document.getElementById(Rt(Cs, Hs))) || void 0 === ss || ss.scrollIntoView({
                                block: "center"
                              }))
                            }), [Cs, Hs]);
                            const Ss = ts.entries.filter((ss => (!As || ss.name.toLowerCase().includes(As)) && (!ps || ss.variants.includes(ps))));
                            return (0, fs.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [ts.notes.length > 0 && (0, fs.jsx)("div", {
                                className: "DocsProse",
                                children: ts.notes.map((ss => (0, fs.jsx)("p", {
                                  children: ss
                                }, ss)))
                              }), ts.legend.length > 0 && (0, fs.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, fs.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, fs.jsx)("thead", {
                                    children: (0, fs.jsxs)("tr", {
                                      children: [(0, fs.jsx)("th", {
                                        children: "Code"
                                      }), (0, fs.jsx)("th", {
                                        children: "Variant"
                                      }), (0, fs.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, fs.jsx)("tbody", {
                                    children: ts.legend.map((ss => (0, fs.jsxs)("tr", {
                                      children: [(0, fs.jsx)("td", {
                                        children: (0, fs.jsx)("button", {
                                          type: "button",
                                          className: Es()("DocsVariantChip", {
                                            Active: ps === ss.code
                                          }),
                                          "aria-pressed": ps === ss.code,
                                          title: `Show only ${Cs} with ${ss.meaning} variants`,
                                          onClick: () => {
                                            xs(ps === ss.code ? null : ss.code)
                                          },
                                          children: ss.code
                                        })
                                      }), (0, fs.jsx)("td", {
                                        children: ss.meaning
                                      }), (0, fs.jsx)("td", {
                                        children: (0, fs.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: ss.usage
                                        })
                                      })]
                                    }, ss.code)))
                                  })]
                                })
                              }), ts.examples.length > 0 && (0, fs.jsx)(ns, {
                                lang: "text",
                                code: ts.examples.join("\n")
                              }), (0, fs.jsx)(St, {
                                className: "DocsFilterBar",
                                value: zs,
                                placeholder: `Search ${ts.entries.length} ${Cs}\u2026`,
                                label: `Search ${Cs}`,
                                onChange: ss => {
                                  hs(ss), qs(Kk)
                                },
                                count: As || ps ? {
                                  visible: Ss.length,
                                  total: ts.entries.length
                                } : null,
                                children: ps && (0, fs.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    xs(null)
                                  },
                                  children: [ps, " ", (0, fs.jsx)(Ts, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, fs.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: Ss.slice(0, Ds).map((ss => {
                                  const ts = "blocks" === Cs ? null === os || void 0 === os ? void 0 : os.getBlockFaces(ss.name) : null,
                                    ks = os && !ts ? os.getItemTextureUrl(ss.name) : null;
                                  return (0, fs.jsxs)("div", {
                                    id: Rt(Cs, ss.name),
                                    className: Es()("DocsCatalogueTile", {
                                      Linked: ss.name === Hs
                                    }),
                                    children: [(0, fs.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [ts && (0, fs.jsx)(Rk, {
                                        faces: ts
                                      }), ks && (0, fs.jsx)(Lk, {
                                        src: ks
                                      })]
                                    }), (0, fs.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: ss.name
                                    }), ss.variants.length > 0 && (0, fs.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: ss.variants.map((ss => (0, fs.jsx)("span", {
                                        children: ss
                                      }, ss)))
                                    }), (0, fs.jsx)(Xs, {
                                      text: ss.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ss.name)
                                }))
                              }), Ss.length > Ds && (0, fs.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  qs(Ss.length)
                                },
                                children: ["Show all ", Ss.length]
                              }), 0 === Ss.length && (0, fs.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", Cs, " match."]
                              })]
                            })
                          }
                          var Uk = ts(6698),
                            yk = ts(733);
                          const Wk = .95 * Uk.c;

                          function ik(ss) {
                            return /^\s*```/.test(ss)
                          }

                          function rk(ss, Cs) {
                            const ts = [
                              []
                            ];
                            let ks = !1;
                            for (const os of ss.split("\n")) !ks && Cs(os) && ts.at(-1).length > 0 && ts.push([]), ik(os) && (ks = !ks), ts.at(-1).push(os);
                            return ts.map((ss => ss.join("\n").trim())).filter(Boolean)
                          }

                          function Zk(ss, Cs) {
                            const ts = `${"#".repeat(Cs)} `,
                              ks = [];
                            let os = !1;
                            for (const Es of ss.split("\n")) ik(Es) ? os = !os : !os && Es.startsWith(ts) && ks.push(Es.slice(ts.length).trim());
                            return ks
                          }

                          function Qk(ss) {
                            return ss.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class Jk {
                            constructor(ss, Cs) {
                              this.origin = Cs, this.pages = void 0, this.partPaths = new Map;
                              const ts = ss.map((ss => {
                                const Cs = Cs => this.resolveLinks(ss, Cs).length,
                                  ts = function(ss, Cs) {
                                    const ts = ss.map((ss => Cs(ss.markdown) + 2)),
                                      ks = ts.reduce(((ss, Cs) => ss + Cs), 0),
                                      os = ks / Math.ceil(ks / Wk),
                                      Es = [];
                                    let Ps = 0;
                                    return ss.forEach(((ss, Cs) => {
                                      const ks = ts[Cs];
                                      (0 === Es.length || Ps + ks > Wk || Ps + ks / 2 > os) && (Es.push([]), Ps = 0), Es.at(-1).push(ss), Ps += ks
                                    })), Es
                                  }(function(ss, Cs) {
                                    return rk(ss, (ss => ss.startsWith("## "))).flatMap((ss => {
                                      var ts;
                                      const ks = null !== (ts = Zk(ss, 2)[0]) && void 0 !== ts ? ts : "";
                                      if (Cs(ss) <= Wk) return [{
                                        markdown: ss,
                                        section: ks
                                      }];
                                      let os = !1,
                                        Es = "";
                                      return rk(ss, (ss => {
                                        const Cs = os && "" !== ss.trim();
                                        return os = "" === ss.trim(), Cs
                                      })).map((ss => {
                                        var Cs;
                                        const ts = Zk(ss, 3),
                                          os = ss.startsWith("### ") ? ts[0] : Es;
                                        return Es = null !== (Cs = ts.at(-1)) && void 0 !== Cs ? Cs : Es, {
                                          markdown: ss,
                                          section: ks || os
                                        }
                                      }))
                                    }))
                                  }(Qk(ss), Cs), Cs);
                                return {
                                  page: ss,
                                  groups: ts.length > 1 ? ts : []
                                }
                              }));
                              for (const {
                                  page: ks,
                                  groups: os
                                }
                                of ts) os.forEach(((ss, Cs) => {
                                const ts = (0, Uk.s)(ks.slug, Cs);
                                for (const os of ss.flatMap((ss => [...Zk(ss.markdown, 2), ...Zk(ss.markdown, 3)]))) {
                                  const ss = `${ks.id}#${(0,vs.t)(os)}`;
                                  this.partPaths.has(ss) || this.partPaths.set(ss, ts)
                                }
                              }));
                              this.pages = ts.map((ss => {
                                let {
                                  page: Cs,
                                  groups: ts
                                } = ss;
                                return {
                                  page: Cs,
                                  path: (0, Uk.r)(Cs.slug),
                                  markdown: `# ${Cs.title}\n\n${this.resolveLinks(Cs,Qk(Cs))}\n`,
                                  parts: ts.map(((ss, ks) => this.renderPart(Cs, ss, ks, ts.length)))
                                }
                              }))
                            }
                            url(ss) {
                              return `${this.origin}${ss}`
                            }
                            getPage(ss) {
                              return this.pages.find((Cs => Cs.page.id === ss))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((ss => (ss.parts.length > 0 ? ss.parts : [{
                                path: ss.path,
                                label: "",
                                markdown: ss.markdown
                              }]).filter((ss => ss.markdown.length > Uk.c))))
                            }
                            markdownUrl(ss, Cs) {
                              const ts = Cs && this.partPaths.get(`${ss.id}#${Cs}`) || (0, Uk.r)(ss.slug);
                              return this.url(Cs ? `${ts}#${Cs}` : ts)
                            }
                            resolveLinks(ss, Cs) {
                              return Cs.replace(/\]\((#[^)]+)\)/g, ((Cs, ts) => {
                                var ks;
                                const os = null !== (ks = rs(ts)) && void 0 !== ks ? ks : this.samePageTarget(ss, ts);
                                return os ? `](${this.markdownUrl(os.page,os.anchor)})` : Cs
                              }))
                            }
                            samePageTarget(ss, Cs) {
                              const ts = (0, vs.t)(Cs.slice(1));
                              return is(ss, ts) ? {
                                page: ss,
                                anchor: ts
                              } : null
                            }
                            renderPart(ss, Cs, ts, ks) {
                              const os = function(ss) {
                                  const Cs = ss.map((ss => ss.section)).filter(Boolean);
                                  if (0 === Cs.length) return "";
                                  const ts = Cs[0],
                                    ks = Cs.at(-1);
                                  return ts === ks ? ts : `${ts} to ${ks}`
                                }(Cs),
                                Es = Cs.map((ss => ss.markdown)).join("\n\n"),
                                Ps = os ? `It covers ${os}. ` : "",
                                Os = `Part ${ts+1} of ${ks} of [${ss.title}](${this.url((0,Uk.r)(ss.slug))}). ${Ps}[llms.txt](${this.url(Uk.i)}) lists every part.`;
                              return {
                                path: (0, Uk.s)(ss.slug, ts),
                                label: os,
                                markdown: `# ${ss.title}, part ${ts+1} of ${ks}\n\n${Os}\n\n${this.resolveLinks(ss,Es)}\n`
                              }
                            }
                            llmsTxt(ss) {
                              const Cs = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Ik(Uk.c)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const ts of gs) {
                                Cs.push("", `## ${ts.title}`, "");
                                for (const ss of ts.pageIds) {
                                  const ts = this.getPage(ss),
                                    {
                                      page: ks,
                                      parts: os
                                    } = ts,
                                    Es = `About ${Ik(ts.markdown.length)} tokens${os.length>0?`, in ${os.length} parts:`:"."}`;
                                  Cs.push(`- [${ks.title}](${this.url(ts.path)}): ${ks.summary} ${Es}`), os.forEach(((ss, ts) => {
                                    Cs.push(`  - [Part ${ts+1}${ss.label?`: ${ss.label}`:""}](${this.url(ss.path)})`)
                                  }))
                                }
                              }
                              return Cs.push("", "## Optional", "", `- [Every page in one file](${this.url(Uk.f)}): About ${Ik(ss.length)} tokens, for a model with a large context window.`, ""), Cs.join("\n")
                            }
                            llmsFullTxt() {
                              return gs.flatMap((ss => ss.pageIds.map((ss => this.getPage(ss).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const ss = this.llmsFullTxt(),
                                Cs = this.llmsTxt(ss),
                                ts = new Map([
                                  [Uk.l, Cs],
                                  [Uk.i, Cs],
                                  [Uk.f, ss]
                                ]);
                              for (const ks of this.pages) {
                                ts.set(ks.path, ks.markdown);
                                for (const ss of ks.parts) ts.set(ss.path, ss.markdown)
                              }
                              return ts
                            }
                          }

                          function Ik(ss) {
                            return `${Math.max(1,Math.round(ss/4e3))}K`
                          }
                          let Yk = null;

                          function dk() {
                            return Yk ??= new Jk(Ls, yk.c), Yk
                          }
                          var ek = ts(6702);
                          const Nk = [ek.c, ek.m];

                          function mk(ss) {
                            return dk().getPage(ss.id).parts.length > 0 ? `Read ${Uk.j}, then the parts of the Bloxd Code API's ${ss.title} page it lists, so I can ask questions about it.` : `Read ${yk.c}${(0,Uk.r)(ss.slug)} so I can ask questions about it. ${ek.j}`
                          }

                          function jk(ss) {
                            let {
                              page: Cs
                            } = ss;
                            const [ts, ks] = ws();
                            return (0, fs.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, fs.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  ks(dk().getPage(Cs.id).markdown)
                                },
                                children: [(0, fs.jsx)(Ts, {
                                  name: !1 === (null === ts || void 0 === ts ? void 0 : ts.failed) ? "check" : "copy"
                                }), (0, fs.jsx)("span", {
                                  children: ts ? ts.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), Nk.map((ss => (0, fs.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, ek.b)(ss, mk(Cs)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, fs.jsx)(Ts, {
                                  name: "external-link"
                                }), (0, fs.jsxs)("span", {
                                  children: ["Open in ", ss.name]
                                })]
                              }, ss.name)))]
                            })
                          }

                          function so(ss) {
                            return `#${[0,1,2].map((Cs=>Math.round(Math.min(255,Math.max(0,ss[Cs]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function Co(ss) {
                            return [parseInt(ss.slice(1, 3), 16), parseInt(ss.slice(3, 5), 16), parseInt(ss.slice(5, 7), 16)]
                          }

                          function to(ss) {
                            let {
                              label: Cs,
                              min: ts,
                              max: ks,
                              step: os,
                              low: Es,
                              high: Ps,
                              onChange: Os
                            } = ss;
                            return (0, fs.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, fs.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, fs.jsx)("span", {
                                  children: Cs
                                }), (0, fs.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Es === Ps ? Es : `${Es}\u2013${Ps}`
                                })]
                              }), (0, fs.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, fs.jsx)("input", {
                                  type: "range",
                                  min: ts,
                                  max: ks,
                                  step: os,
                                  value: Math.min(ks, Es),
                                  "aria-label": `Minimum ${Cs.toLowerCase()}`,
                                  onChange: ss => {
                                    const Cs = Number(ss.target.value);
                                    Os(Cs, Math.max(Cs, Ps))
                                  }
                                }), (0, fs.jsx)("input", {
                                  type: "range",
                                  min: ts,
                                  max: ks,
                                  step: os,
                                  value: Math.min(ks, Ps),
                                  "aria-label": `Maximum ${Cs.toLowerCase()}`,
                                  onChange: ss => {
                                    const Cs = Number(ss.target.value);
                                    Os(Math.min(Cs, Es), Cs)
                                  }
                                })]
                              })]
                            })
                          }

                          function ko(ss) {
                            let {
                              label: Cs,
                              min: ts,
                              max: ks,
                              step: os,
                              value: Es,
                              onChange: Ps,
                              format: Os = String
                            } = ss;
                            return (0, fs.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, fs.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, fs.jsx)("span", {
                                  children: Cs
                                }), (0, fs.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Os(Es)
                                })]
                              }), (0, fs.jsx)("input", {
                                type: "range",
                                min: ts,
                                max: ks,
                                step: os,
                                value: Math.min(ks, Math.max(ts, Es)),
                                "aria-label": Cs,
                                onChange: ss => {
                                  Ps(Number(ss.target.value))
                                }
                              })]
                            })
                          }

                          function oo(ss) {
                            let {
                              opts: Cs,
                              onChange: ts
                            } = ss;
                            const ks = Cs.colorGradients;
                            if (!It(ks)) return (0, fs.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, fs.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, fs.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, fs.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: ks.map(((ss, Cs) => (0, fs.jsx)("input", {
                                  type: "color",
                                  value: so(ss.color),
                                  "aria-label": `Colour ${Cs+1}`,
                                  onChange: ss => {
                                    const os = [...ks];
                                    os[Cs] = {
                                      color: Co(ss.target.value)
                                    }, ts(os)
                                  }
                                }, Cs)))
                              })]
                            });
                            const os = (ss, Cs) => {
                              const os = [...ks];
                              os[ss] = Cs, ts(os)
                            };
                            return (0, fs.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, fs.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, fs.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, fs.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), ks.map(((ss, Cs) => {
                                var ts;
                                const ks = null !== (ts = ss.maxColor) && void 0 !== ts ? ts : ss.minColor;
                                return (0, fs.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, fs.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * ss.timeFraction), "%"]
                                  }), (0, fs.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${so(ss.minColor)}, ${so(ks)})`
                                    }
                                  }), (0, fs.jsx)("input", {
                                    type: "color",
                                    value: so(ss.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*ss.timeFraction)}%`,
                                    onChange: ts => {
                                      os(Cs, {
                                        ...ss,
                                        minColor: [...Co(ts.target.value), ss.minColor[3]]
                                      })
                                    }
                                  }), (0, fs.jsx)("input", {
                                    type: "color",
                                    value: so(ks),
                                    "aria-label": `Maximum colour at ${Math.round(100*ss.timeFraction)}%`,
                                    onChange: ts => {
                                      os(Cs, {
                                        ...ss,
                                        maxColor: [...Co(ts.target.value), ks[3]]
                                      })
                                    }
                                  })]
                                }, Cs)
                              }))]
                            })
                          }
                          const Eo = [-.5, -.5, -.5],
                            Po = [.5, .5, .5],
                            Oo = [0, 1, 2, 3, 4, 5, 6, 7].map((ss => [1 & ss ? Po[0] : Eo[0], 2 & ss ? Po[1] : Eo[1], 4 & ss ? Po[2] : Eo[2]]));class zo {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(ss, Cs, ts, ks) {
                              const os = Math.round(31 * Cs),
                                Es = Math.round(31 * ts),
                                Ps = Math.round(31 * ks),
                                Os = `${os}|${Es}|${Ps}`;
                              let zs = this.tints.get(ss);
                              (!zs || zs.size > 2e3) && (zs = new Map, this.tints.set(ss, zs));
                              let hs = zs.get(Os);
                              if (hs) return hs;
                              hs = document.createElement("canvas"), hs.width = ss.naturalWidth || 16, hs.height = ss.naturalHeight || 16;
                              const ps = hs.getContext("2d");
                              return ps ? (ps.imageSmoothingEnabled = !1, ps.drawImage(ss, 0, 0, hs.width, hs.height), ps.globalCompositeOperation = "multiply", ps.fillStyle = `rgb(${os/31*255}, ${Es/31*255}, ${Ps/31*255})`, ps.fillRect(0, 0, hs.width, hs.height), ps.globalCompositeOperation = "destination-in", ps.drawImage(ss, 0, 0, hs.width, hs.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), zs.set(Os, hs), hs
                            }
                          }

                          function ho(ss) {
                            let {
                              opts: Cs,
                              textureUrl: ts,
                              burst: os,
                              paused: Es
                            } = ss;
                            const Ps = (0, ks.useRef)(null),
                              Os = (0, ks.useRef)(Cs);
                            Os.current = Cs;
                            const zs = (0, ks.useRef)(Es);
                            zs.current = Es;
                            const hs = (0, ks.useRef)(null),
                              ps = (0, ks.useRef)(null),
                              xs = (0, ks.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(ss) {
                                let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const ts = [-.5, -.5, -.5],
                                  ks = [.5, .5, .5];
                                let os = .5;
                                for (let Es = 0; Es < 40; Es++) {
                                  const Es = dt(ss, ts, ks, Cs),
                                    Ps = Math.max(Es.life / 30, .001);
                                  for (; mt(Es, ss.gravity, Ps);) os = Math.max(os, Math.hypot(Es.pos[0], Es.pos[1], Es.pos[2]) + Es.size / 2)
                                }
                                return os
                              }(Cs)))), [Cs]),
                              Ds = (0, ks.useRef)(xs);
                            return Ds.current = xs, (0, ks.useEffect)((() => {
                              if (hs.current = null, !ts) return;
                              const ss = new Image;
                              let Cs = !1;
                              return ss.onload = () => {
                                Cs || (hs.current = ss)
                              }, ss.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${ts}`)
                              }, ss.src = ts, () => {
                                Cs = !0
                              }
                            }), [ts]), (0, ks.useEffect)((() => {
                              var ss;
                              null === (ss = ps.current) || void 0 === ss || ss.call(ps)
                            }), [Cs, os]), (0, ks.useEffect)((() => {
                              const ss = Ps.current,
                                Cs = null === ss || void 0 === ss ? void 0 : ss.getContext("2d");
                              if (!ss || !Cs) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const ts = new zo;
                              let ks = [],
                                os = 0,
                                Es = -.7,
                                xs = Ds.current,
                                qs = performance.now(),
                                fs = 0,
                                Hs = !0,
                                Ts = null;
                              const Ms = () => {
                                const ss = Os.current,
                                  Cs = Math.min(400, Math.max(0, Math.ceil(ss.manualEmitCount)));
                                ks = [];
                                for (let ts = 0; ts < Cs; ts++) ks.push(dt(ss, Eo, Po, Math.random));
                                os = 0
                              };
                              ps.current = Ms, Ms();
                              const ws = Ps => {
                                fs = requestAnimationFrame(ws);
                                const ps = Math.min(.05, (Ps - qs) / 1e3);
                                if (qs = Ps, !Hs) return;
                                const Xs = window.devicePixelRatio || 1,
                                  As = Math.round(ss.clientWidth * Xs),
                                  Ss = Math.round(ss.clientHeight * Xs);
                                if (0 === As || 0 === Ss) return;
                                ss.width === As && ss.height === Ss || (ss.width = As, ss.height = Ss);
                                const us = Os.current;
                                null === Ts && (Es += .18 * ps), xs += (Ds.current - xs) * Math.min(1, 4 * ps);
                                const ns = .6 * ps;
                                ks = ks.filter((ss => mt(ss, us.gravity, ns))), 0 !== ks.length || zs.current || (os += ps, os > .6 && Ms());
                                const vs = function(ss, Cs, ts, ks) {
                                  const os = 3.2 * ks,
                                    Es = .44 * Math.min(ss, Cs) * os / ks,
                                    Ps = Math.cos(ts),
                                    Os = Math.sin(ts),
                                    zs = Math.cos(.42),
                                    hs = Math.sin(.42);
                                  return (ts, ks, ps) => {
                                    const xs = ts * Os + ps * Ps,
                                      Ds = os - (ks * hs + xs * zs);
                                    if (Ds < .05) return null;
                                    const qs = Es / Ds;
                                    return {
                                      x: ss / 2 + (ts * Ps - ps * Os) * qs,
                                      y: Cs / 2 - (ks * zs - xs * hs) * qs,
                                      scale: qs,
                                      depth: Ds
                                    }
                                  }
                                }(As, Ss, Es, xs);
                                ! function(ss, Cs, ts, ks, os) {
                                  const Es = ss.createLinearGradient(0, 0, 0, ts);
                                  Es.addColorStop(0, "#23262d"), Es.addColorStop(1, "#16181c"), ss.globalCompositeOperation = "source-over", ss.globalAlpha = 1, ss.fillStyle = Es, ss.fillRect(0, 0, Cs, ts);
                                  const Ps = (Cs, ts) => {
                                      const os = ks(Cs[0], Cs[1], Cs[2]),
                                        Es = ks(ts[0], ts[1], ts[2]);
                                      os && Es && (ss.beginPath(), ss.moveTo(os.x, os.y), ss.lineTo(Es.x, Es.y), ss.stroke())
                                    },
                                    Os = Math.ceil(os) + 1,
                                    zs = Eo[1];
                                  ss.lineWidth = 1, ss.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let hs = -Os; hs <= Os; hs++) Ps([hs + .5, zs, .5 - Os], [hs + .5, zs, Os + .5]), Ps([.5 - Os, zs, hs + .5], [Os + .5, zs, hs + .5]);
                                  ss.strokeStyle = "rgba(255, 255, 255, 0.28)", ss.setLineDash([4, 4]);
                                  for (const hs of Oo)
                                    for (const ss of Oo) {
                                      const Cs = [0, 1, 2].filter((Cs => hs[Cs] !== ss[Cs]));
                                      1 === Cs.length && hs[Cs[0]] < ss[Cs[0]] && Ps(hs, ss)
                                    }
                                  ss.setLineDash([])
                                }(Cs, As, Ss, vs, xs);
                                const ls = hs.current,
                                  Vs = ks.map((ss => ({
                                    particle: ss,
                                    at: vs(ss.pos[0], ss.pos[1], ss.pos[2])
                                  }))).filter((ss => null !== ss.at)).sort(((ss, Cs) => Cs.at.depth - ss.at.depth));
                                Cs.imageSmoothingEnabled = !1;
                                for (const ss of function(ss) {
                                    switch (ss) {
                                      case it.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case it.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case it.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case it.g.MultiplyAdd:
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
                                  }(us.blendMode)) {
                                  Cs.globalCompositeOperation = ss.operation;
                                  for (const {
                                      particle: ks,
                                      at: os
                                    }
                                    of Vs) {
                                    const [Es, Ps, Os, zs] = Nt(ks), hs = Math.max(1, ks.size * os.scale);
                                    Cs.globalAlpha = ss.usesAlpha ? Math.min(1, Math.max(0, zs)) : 1, ls ? Cs.drawImage(ts.get(ls, Es, Ps, Os), os.x - hs / 2, os.y - hs / 2, hs, hs) : (Cs.fillStyle = `rgb(${255*Es}, ${255*Ps}, ${255*Os})`, Cs.fillRect(os.x - hs / 2, os.y - hs / 2, hs, hs))
                                  }
                                }
                                Cs.globalCompositeOperation = "source-over", Cs.globalAlpha = 1
                              };
                              fs = requestAnimationFrame(ws);
                              const Xs = new IntersectionObserver((ss => {
                                let [Cs] = ss;
                                Hs = Cs.isIntersecting
                              }));
                              Xs.observe(ss);
                              const As = Cs => {
                                  Ts = Cs.clientX, ss.setPointerCapture(Cs.pointerId)
                                },
                                Ss = ss => {
                                  null !== Ts && (Es += .01 * (ss.clientX - Ts), Ts = ss.clientX)
                                },
                                us = () => {
                                  Ts = null
                                };
                              return ss.addEventListener("pointerdown", As), ss.addEventListener("pointermove", Ss), ss.addEventListener("pointerup", us), ss.addEventListener("pointercancel", us), () => {
                                cancelAnimationFrame(fs), Xs.disconnect(), ps.current = null, ss.removeEventListener("pointerdown", As), ss.removeEventListener("pointermove", Ss), ss.removeEventListener("pointerup", us), ss.removeEventListener("pointercancel", us)
                              }
                            }), []), (0, fs.jsx)("canvas", {
                              ref: Ps,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${Cs.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const po = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            xo = [{
                              mode: it.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: it.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: it.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: it.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: it.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            Do = (0, ks.forwardRef)((function(ss, Cs) {
                              var ts, os;
                              let {
                                textures: Ps
                              } = ss;
                              const Os = nk(),
                                zs = (0, ks.useRef)(null),
                                [hs, ps] = (0, ks.useState)(Zt),
                                [xs, Ds] = (0, ks.useState)("example"),
                                [qs, Hs] = (0, ks.useState)(0),
                                [Ms, ws] = (0, ks.useState)(!1),
                                As = ss => {
                                  const Cs = "example" === ss ? Zt : rt(ss);
                                  Cs && (ps(Cs), Ds(ss))
                                };
                              (0, ks.useImperativeHandle)(Cs, (() => ({
                                preview: ss => {
                                  var Cs;
                                  As(ss), null === (Cs = zs.current) || void 0 === Cs || Cs.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const Ss = ss => {
                                  ps({
                                    ...hs,
                                    ...ss
                                  }), Ds(null)
                                },
                                us = function(ss, Cs) {
                                  if (null !== Cs) return `${tk}    presetId: "${Cs}",\n${kk}\n})`;
                                  const ts = ss.velocityGradients.map((ss => `        {\n            timeFraction: ${jt(ss.timeFraction)},\n            factor: ${jt(ss.factor)},\n            factor2: ${jt(ss.factor2)},\n        },`)),
                                    ks = [`    dir1: ${sk(ss.dir1)},`, `    dir2: ${sk(ss.dir2)},`, kk, `    texture: "${ss.texture}",`, `    minLifeTime: ${jt(ss.minLifeTime)},`, `    maxLifeTime: ${jt(ss.maxLifeTime)},`, `    minEmitPower: ${jt(ss.minEmitPower)},`, `    maxEmitPower: ${jt(ss.maxEmitPower)},`, `    minSize: ${jt(ss.minSize)},`, `    maxSize: ${jt(ss.maxSize)},`, `    manualEmitCount: ${jt(ss.manualEmitCount)},`, `    gravity: ${sk(ss.gravity)},`, `    colorGradients: ${Ck(ss.colorGradients,"    ")},`, `    velocityGradients: ${ts.length>0?`[\n${ts.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${jt(ss.blendMode)},`];
                                  return void 0 !== ss.hideDist && ks.push(`    hideDist: ${jt(ss.hideDist)},`), `${tk}${ks.join("\n")}\n})`
                                }(hs, null === xs || "example" === xs ? null : xs),
                                vs = Ps.includes(hs.texture) ? Ps : [...Ps, hs.texture];
                              return (0, fs.jsxs)("section", {
                                ref: zs,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, fs.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, fs.jsxs)("div", {
                                    children: [(0, fs.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, fs.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, fs.jsx)(Xs, {
                                    text: us,
                                    label: "Copy code"
                                  })]
                                }), (0, fs.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, fs.jsx)("button", {
                                    type: "button",
                                    className: Es()("DocsVariantChip", {
                                      Active: "example" === xs
                                    }),
                                    onClick: () => {
                                      As("example")
                                    },
                                    children: "Example"
                                  }), po.filter((ss => null !== rt(ss))).map((ss => (0, fs.jsx)("button", {
                                    type: "button",
                                    className: Es()("DocsVariantChip", {
                                      Active: xs === ss
                                    }),
                                    onClick: () => {
                                      As(ss)
                                    },
                                    children: ss
                                  }, ss))), (0, fs.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== xs && void 0 !== xs ? xs : "custom",
                                    "aria-label": "Preset",
                                    onChange: ss => {
                                      As(ss.target.value)
                                    },
                                    children: [(0, fs.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === xs && (0, fs.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Wt.c.map((ss => (0, fs.jsx)("option", {
                                      value: ss,
                                      children: ss
                                    }, ss)))]
                                  })]
                                }), (0, fs.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, fs.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, fs.jsx)(ho, {
                                      opts: hs,
                                      textureUrl: null !== (ts = null === Os || void 0 === Os ? void 0 : Os.getParticleTextureUrl(hs.texture)) && void 0 !== ts ? ts : null,
                                      burst: qs,
                                      paused: Ms
                                    }), (0, fs.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, fs.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          Hs(qs + 1)
                                        },
                                        children: [(0, fs.jsx)(Ts, {
                                          name: "replay"
                                        }), (0, fs.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, fs.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": Ms,
                                        onClick: () => {
                                          ws(!Ms)
                                        },
                                        children: [(0, fs.jsx)(Ts, {
                                          name: Ms ? "play" : "pause"
                                        }), (0, fs.jsx)("span", {
                                          children: Ms ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, fs.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, fs.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, fs.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, fs.jsx)("span", {
                                          children: "Texture"
                                        }), (0, fs.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: hs.texture
                                        })]
                                      }), (0, fs.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: vs.map((ss => {
                                          var Cs;
                                          const ts = null !== (Cs = null === Os || void 0 === Os ? void 0 : Os.getParticleTextureUrl(ss)) && void 0 !== Cs ? Cs : null;
                                          return (0, fs.jsx)("button", {
                                            type: "button",
                                            className: Es()("DocsParticleTexture", {
                                              Active: hs.texture === ss
                                            }),
                                            title: ss,
                                            "aria-label": ss,
                                            "aria-pressed": hs.texture === ss,
                                            onClick: () => {
                                              Ss({
                                                texture: ss
                                              })
                                            },
                                            children: ts ? (0, fs.jsx)("img", {
                                              src: ts,
                                              alt: ""
                                            }) : (0, fs.jsx)(Ts, {
                                              name: "image"
                                            })
                                          }, ss)
                                        }))
                                      })]
                                    }), (0, fs.jsx)(ko, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: hs.manualEmitCount,
                                      onChange: ss => {
                                        Ss({
                                          manualEmitCount: ss
                                        })
                                      }
                                    }), (0, fs.jsx)(to, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: hs.minLifeTime,
                                      high: hs.maxLifeTime,
                                      onChange: (ss, Cs) => {
                                        Ss({
                                          minLifeTime: ss,
                                          maxLifeTime: Cs
                                        })
                                      }
                                    }), (0, fs.jsx)(to, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: hs.minEmitPower,
                                      high: hs.maxEmitPower,
                                      onChange: (ss, Cs) => {
                                        Ss({
                                          minEmitPower: ss,
                                          maxEmitPower: Cs
                                        })
                                      }
                                    }), (0, fs.jsx)(to, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: hs.minSize,
                                      high: hs.maxSize,
                                      onChange: (ss, Cs) => {
                                        Ss({
                                          minSize: ss,
                                          maxSize: Cs
                                        })
                                      }
                                    }), (0, fs.jsx)(ko, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (os = hs.gravity[1]) && void 0 !== os ? os : 0,
                                      onChange: ss => {
                                        var Cs, ts;
                                        Ss({
                                          gravity: [null !== (Cs = hs.gravity[0]) && void 0 !== Cs ? Cs : 0, ss, null !== (ts = hs.gravity[2]) && void 0 !== ts ? ts : 0]
                                        })
                                      }
                                    }), (0, fs.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, fs.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, fs.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, fs.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: hs.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: ss => {
                                          Ss({
                                            blendMode: Number(ss.target.value)
                                          })
                                        },
                                        children: xo.map((ss => {
                                          let {
                                            mode: Cs,
                                            label: ts
                                          } = ss;
                                          return (0, fs.jsx)("option", {
                                            value: Cs,
                                            children: ts
                                          }, Cs)
                                        }))
                                      })]
                                    }), (0, fs.jsx)(oo, {
                                      opts: hs,
                                      onChange: ss => {
                                        Ss({
                                          colorGradients: ss
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, fs.jsx)(ns, {
                                  code: us,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var qo = ts(5910),
                            fo = ts(2295);

                          function Ho(ss, Cs) {
                            return ss ? qo.b.includes(Cs) ? ss.getIngameIconUrl(Cs) : ss.getItemIconUrl(Cs) : null
                          }

                          function To(ss) {
                            var Cs, ts, ks;
                            let {
                              part: os,
                              assets: Ps
                            } = ss;
                            const Os = Ho(Ps, os.icon),
                              zs = null !== (Cs = null === (ts = os.style) || void 0 === ts ? void 0 : ts.fontSize) && void 0 !== Cs ? Cs : "1.8em",
                              hs = (0, yC.jc)(os.style);
                            return (0, fs.jsxs)("span", {
                              className: Es()("DocsBloxdTextIcon", {
                                Missing: !Os
                              }),
                              style: {
                                width: zs,
                                height: zs,
                                opacity: null === (ks = os.style) || void 0 === ks ? void 0 : ks.opacity
                              },
                              title: Os ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [Os && hs && (0, fs.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: hs,
                                  maskImage: `url("${Os}")`,
                                  WebkitMaskImage: `url("${Os}")`
                                }
                              }), Os ? (0, fs.jsx)("img", {
                                src: Os,
                                alt: "",
                                className: Es()({
                                  Tinted: hs
                                })
                              }) : (0, fs.jsx)(Ts, {
                                name: "image"
                              })]
                            })
                          }

                          function Mo(ss) {
                            let {
                              parts: Cs,
                              className: ts
                            } = ss;
                            const ks = nk(),
                              os = [];
                            let Ps = [];
                            const Os = ss => {
                              Ps.length > 0 && (os.push((0, fs.jsx)(fo.c, {
                                text: Ps
                              }, `run-${ss}`)), Ps = [])
                            };
                            return Cs.forEach(((ss, Cs) => {
                              "icon" !== QC(ss) || iC(ss.icon) ? Ps.push(ss) : (Os(Cs), os.push((0, fs.jsx)(To, {
                                part: ss,
                                assets: ks
                              }, `icon-${Cs}`)))
                            })), Os(Cs.length), (0, fs.jsx)("div", {
                              className: Es()("DocsStyledTextPreview", ts),
                              children: os
                            })
                          }
                          const wo = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let Xo = null;

                          function Ao(ss) {
                            if (Xo ??= document.createElement("canvas").getContext("2d"), !Xo) return "#000000";
                            Xo.fillStyle = "#000000", Xo.fillStyle = ss;
                            const Cs = Xo.fillStyle;
                            return Cs.startsWith("#") ? Cs : "#000000"
                          }

                          function So(ss) {
                            let {
                              value: Cs,
                              label: ts,
                              onChange: ks
                            } = ss;
                            return (0, fs.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, fs.jsx)("input", {
                                type: "color",
                                value: Ao(Cs),
                                "aria-label": `${ts} picker`,
                                onChange: ss => {
                                  ks(ss.target.value)
                                }
                              }), (0, fs.jsx)("input", {
                                type: "text",
                                value: Cs,
                                placeholder: "#ffb914 or gold",
                                "aria-label": ts,
                                spellCheck: !1,
                                onChange: ss => {
                                  ks(ss.target.value)
                                }
                              })]
                            })
                          }

                          function uo(ss) {
                            let {
                              value: Cs,
                              fontAwesomeIcons: ts,
                              onChange: os
                            } = ss;
                            const Ps = nk(),
                              [Os, zs] = (0, ks.useState)(iC(Cs) ? "fontAwesome" : "bloxd"),
                              [hs, ps] = (0, ks.useState)(""),
                              xs = hs.trim().toLowerCase(),
                              Ds = "bloxd" === Os ? qo.b : ts,
                              qs = xs ? Ds.filter((ss => ss.toLowerCase().includes(xs))) : Ds;
                            return (0, fs.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, fs.jsx)("input", {
                                type: "text",
                                value: Cs,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: ss => {
                                  os(ss.target.value)
                                }
                              }), (0, fs.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, fs.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((ss => (0, fs.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": Os === ss,
                                    className: Es()("DocsVariantChip", {
                                      Active: Os === ss
                                    }),
                                    onClick: () => {
                                      zs(ss)
                                    },
                                    children: "bloxd" === ss ? `Bloxd icons (${qo.b.length})` : `Font Awesome (${ts.length})`
                                  }, ss))), (0, fs.jsx)("input", {
                                    type: "search",
                                    value: hs,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: ss => {
                                      ps(ss.target.value)
                                    }
                                  })
                                ]
                              }), (0, fs.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [qs.map((ss => {
                                  const ts = "bloxd" === Os ? Ho(Ps, ss) : null;
                                  return (0, fs.jsx)("button", {
                                    type: "button",
                                    title: ss,
                                    "aria-label": ss,
                                    "aria-pressed": ss === Cs,
                                    className: Es()("DocsIconPickerOption", {
                                      Active: ss === Cs
                                    }),
                                    onClick: () => {
                                      os(ss)
                                    },
                                    children: "fontAwesome" === Os ? (0, fs.jsx)(ut.c, {
                                      name: ss
                                    }) : ts ? (0, fs.jsx)("img", {
                                      src: ts,
                                      alt: ""
                                    }) : (0, fs.jsx)(Ts, {
                                      name: "image"
                                    })
                                  }, ss)
                                })), 0 === qs.length && (0, fs.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", hs, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function no(ss) {
                            let {
                              property: Cs,
                              value: ts,
                              fontAwesomeIcons: ks,
                              onChange: os
                            } = ss;
                            const {
                              field: Es,
                              label: Ps
                            } = Cs, Os = ss => "" !== ss || Cs.isRequired ? ss : void 0;
                            switch (Es.kind) {
                              case "text":
                                return Es.multiline ? (0, fs.jsx)("textarea", {
                                  value: String(null !== ts && void 0 !== ts ? ts : ""),
                                  rows: 2,
                                  "aria-label": Ps,
                                  onChange: ss => {
                                    os(ss.target.value)
                                  }
                                }) : (0, fs.jsx)("input", {
                                  type: "text",
                                  value: String(null !== ts && void 0 !== ts ? ts : ""),
                                  "aria-label": Ps,
                                  onChange: ss => {
                                    os(Os(ss.target.value))
                                  }
                                });
                              case "size":
                                return (0, fs.jsx)("input", {
                                  type: "text",
                                  value: String(null !== ts && void 0 !== ts ? ts : ""),
                                  placeholder: Cs.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": Ps,
                                  spellCheck: !1,
                                  onChange: ss => {
                                    os(Os(ss.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, fs.jsx)(So, {
                                  value: String(null !== ts && void 0 !== ts ? ts : ""),
                                  label: Ps,
                                  onChange: ss => {
                                    os(Os(ss))
                                  }
                                });
                              case "colours": {
                                const ss = Array.isArray(ts) ? ts : [],
                                  Cs = ss => {
                                    os(ss.length > 0 ? ss : void 0)
                                  };
                                return (0, fs.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [ss.map(((ts, ks) => (0, fs.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, fs.jsx)(So, {
                                      value: ts,
                                      label: `${Ps} ${ks+1}`,
                                      onChange: ts => {
                                        Cs(ss.map(((ss, Cs) => Cs === ks ? ts : ss)))
                                      }
                                    }), (0, fs.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${ks+1}`,
                                      onClick: () => {
                                        Cs(ss.filter(((ss, Cs) => Cs !== ks)))
                                      },
                                      children: (0, fs.jsx)(Ts, {
                                        name: "cross"
                                      })
                                    })]
                                  }, ks))), (0, fs.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var ts;
                                      Cs([...ss, null !== (ts = ss.at(-1)) && void 0 !== ts ? ts : "#ffffff"])
                                    },
                                    children: [(0, fs.jsx)(Ts, {
                                      name: "plus"
                                    }), 0 === ss.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var zs;
                                const ss = "number" === typeof ts ? ts : Number(null !== (zs = Cs.defaultText) && void 0 !== zs ? zs : 0);
                                return (0, fs.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, fs.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ss,
                                    "aria-label": Ps,
                                    onChange: ss => {
                                      os(Number(ss.target.value))
                                    }
                                  }), (0, fs.jsx)("output", {
                                    children: ss.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, fs.jsxs)("select", {
                                  value: String(null !== ts && void 0 !== ts ? ts : ""),
                                  "aria-label": Ps,
                                  onChange: ss => {
                                    os(Os(ss.target.value))
                                  },
                                  children: [!Cs.isRequired && (0, fs.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", Cs.defaultText, ")"]
                                  }), Es.options.map((ss => (0, fs.jsx)("option", {
                                    value: ss,
                                    children: ss
                                  }, ss)))]
                                });
                              case "icon":
                                return (0, fs.jsx)(uo, {
                                  value: String(null !== ts && void 0 !== ts ? ts : ""),
                                  fontAwesomeIcons: ks,
                                  onChange: os
                                })
                            }
                          }

                          function vo(ss) {
                            let Cs;
                            try {
                              Cs = JSON.parse(ss)
                            } catch (ts) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${ts.message}`
                              }
                            }
                            return ot(Cs) ? {
                              part: Cs,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function Vo(ss) {
                            let {
                              parts: Cs,
                              index: ts,
                              fontAwesomeIcons: os,
                              onChange: Es,
                              bJ: Ps,
                              onClose: Os
                            } = ss;
                            const zs = (0, ks.useContext)(MC),
                              ps = (0, ks.useRef)(null),
                              xs = Cs[ts],
                              Ds = QC(xs),
                              [qs, Hs] = (0, ks.useState)((() => JSON.stringify(xs, null, 2))),
                              Ms = (0, ks.useMemo)((() => "other" === Ds ? vo(qs).error : null), [Ds, qs]);
                            (0, ks.useEffect)((() => {
                              var ss;
                              null === (ss = ps.current) || void 0 === ss || ss.focus()
                            }), []);
                            const ws = (0, fs.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: ss => {
                                ss.target === ss.currentTarget && Os()
                              },
                              children: (0, fs.jsxs)("div", {
                                ref: ps,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${ts+1}: ${rC[Ds]}`,
                                tabIndex: -1,
                                onKeyDown: ss => {
                                  "Escape" === ss.key ? (ss.stopPropagation(), Os()) : "Tab" === ss.key && ps.current && function(ss, Cs) {
                                    const ts = Array.from(ss.querySelectorAll(HC.b)),
                                      ks = ts[0],
                                      os = ts.at(-1);
                                    if (!ks || !os) return;
                                    const Es = document.activeElement;
                                    !Cs.shiftKey || Es !== ks && Es !== ss ? Cs.shiftKey || Es !== os || (Cs.preventDefault(), ks.focus()) : (Cs.preventDefault(), os.focus())
                                  }(ps.current, ss)
                                },
                                children: [(0, fs.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, fs.jsxs)("div", {
                                    children: [(0, fs.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", ts + 1]
                                    }), (0, fs.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: rC[Ds]
                                    })]
                                  }), (0, fs.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: Os,
                                    children: (0, fs.jsx)(Ts, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, fs.jsx)(Mo, {
                                  parts: Cs,
                                  className: "DocsTextDialogPreview"
                                }), (0, fs.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === Ds ? (0, fs.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, fs.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, fs.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: qs,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: ss => {
                                        Hs(ss.target.value);
                                        const Cs = vo(ss.target.value);
                                        null !== Cs.part && Es(Cs.part)
                                      }
                                    }), Ms && (0, fs.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: Ms
                                    })]
                                  }) : IC[Ds].map((ss => {
                                    const Cs = dC(xs, ss.path),
                                      ts = ss.isRequired ? JSON.stringify(NC(xs, ss.path)) === JSON.stringify(xs) : void 0 === Cs;
                                    return (0, fs.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, fs.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, fs.jsx)("span", {
                                          children: ss.label
                                        }), (0, fs.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: ts,
                                          "aria-label": `Reset ${ss.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Es(NC(xs, ss.path))
                                          },
                                          children: [(0, fs.jsx)(Ts, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, fs.jsx)(no, {
                                        property: ss,
                                        value: Cs,
                                        fontAwesomeIcons: os,
                                        onChange: Cs => {
                                          Es(eC(xs, ss.path, Cs))
                                        }
                                      }), !ss.isRequired && (0, fs.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", ss.defaultText]
                                      })]
                                    }, ss.path.join("."))
                                  }))
                                }), (0, fs.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, fs.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: Ps,
                                    children: [(0, fs.jsx)(Ts, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, fs.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: Os,
                                    children: "Done"
                                  })]
                                }), (0, fs.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: wo.map((ss => (0, fs.jsx)("option", {
                                    value: ss
                                  }, ss)))
                                })]
                              })
                            });
                            return zs ? (0, hs.createPortal)(ws, zs) : ws
                          }
                          const Go = [{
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
                            ao = Object.keys(ZC);

                          function Fo(ss) {
                            let {
                              fontAwesomeIcons: Cs
                            } = ss;
                            const [ts, os] = (0, ks.useState)(Go[0].parts), [Ps, Os] = (0, ks.useState)((() => Ct(Go[0].parts))), [zs, hs] = (0, ks.useState)(null), [ps, xs] = (0, ks.useState)(!1), [Ds, qs] = (0, ks.useState)(null), [Hs, Ms] = (0, ks.useState)(!1), [ws, Xs] = (0, ks.useState)(null), As = (0, ks.useRef)(null), Ss = Ct(ts);
                            (0, ks.useLayoutEffect)((() => {
                              var ss;
                              if (!ws) return;
                              const Cs = ss => {
                                  var Cs;
                                  return null === (Cs = As.current) || void 0 === Cs ? void 0 : Cs.querySelector(`[data-focus-key="${ss}"]`)
                                },
                                ts = Cs(ws.key);
                              null === (ss = ts && !ts.disabled ? ts : Cs(ws.fallback)) || void 0 === ss || ss.focus(), Xs(null)
                            }), [ws]);
                            const us = ss => {
                                os(ss), Os(Ct(ss)), hs(null)
                              },
                              vs = ss => {
                                us(ts.filter(((Cs, ts) => ts !== ss))), Xs({
                                  key: `edit-${Math.min(ss,ts.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              ls = (ss, Cs) => {
                                const ks = [...ts],
                                  [os] = ks.splice(ss, 1);
                                ks.splice(ss + Cs, 0, os), us(ks);
                                Xs({
                                  key: `${Cs<0?"up":"down"}-${ss+Cs}`,
                                  fallback: `edit-${ss+Cs}`
                                })
                              };
                            return (0, fs.jsxs)("section", {
                              ref: As,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, fs.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, fs.jsxs)("div", {
                                  children: [(0, fs.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, fs.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, fs.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Go.map((ss => (0, fs.jsx)("button", {
                                  type: "button",
                                  className: Es()("DocsVariantChip", {
                                    Active: Ss === Ct(ss.parts)
                                  }),
                                  onClick: () => {
                                    us(ss.parts)
                                  },
                                  children: ss.label
                                }, ss.label)))
                              }), (0, fs.jsx)(Mo, {
                                parts: ts,
                                className: "DocsTextEditorPreview"
                              }), (0, fs.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, fs.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, fs.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, fs.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [ts.map(((ss, Cs) => {
                                      const ks = QC(ss);
                                      return (0, fs.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, fs.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${Cs}`,
                                          "aria-label": `Edit part ${Cs+1}, ${rC[ks]}`,
                                          onClick: () => {
                                            qs(Cs)
                                          },
                                          children: [(0, fs.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: rC[ks]
                                          }), (0, fs.jsx)(Mo, {
                                            parts: [ss],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== ks && (0, fs.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: mC(ss)
                                          })]
                                        }), (0, fs.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, fs.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Cs+1} up`,
                                            "data-focus-key": `up-${Cs}`,
                                            disabled: 0 === Cs,
                                            onClick: () => {
                                              ls(Cs, -1)
                                            },
                                            children: (0, fs.jsx)(Ts, {
                                              name: "chevron-up"
                                            })
                                          }), (0, fs.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Cs+1} down`,
                                            "data-focus-key": `down-${Cs}`,
                                            disabled: Cs === ts.length - 1,
                                            onClick: () => {
                                              ls(Cs, 1)
                                            },
                                            children: (0, fs.jsx)(Ts, {
                                              name: "chevron-down"
                                            })
                                          }), (0, fs.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${Cs+1}`,
                                            onClick: () => {
                                              vs(Cs)
                                            },
                                            children: (0, fs.jsx)(Ts, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, Cs)
                                    })), 0 === ts.length && (0, fs.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, fs.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: ss => {
                                      "Escape" === ss.key && Hs && (ss.stopPropagation(), Ms(!1), Xs({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, fs.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": Hs,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        Ms(!Hs)
                                      },
                                      children: [(0, fs.jsx)(Ts, {
                                        name: "plus"
                                      }), "Add a part", (0, fs.jsx)(Ts, {
                                        name: Hs ? "chevron-up" : "chevron-down"
                                      })]
                                    }), Hs && (0, fs.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: ao.map((ss => (0, fs.jsx)("li", {
                                        children: (0, fs.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (ss => {
                                              us([...ts, ZC[ss]]), Ms(!1), qs(ts.length)
                                            })(ss)
                                          },
                                          children: rC[ss]
                                        })
                                      }, ss)))
                                    })]
                                  })]
                                }), (0, fs.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, fs.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, fs.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": ps,
                                      onClick: () => {
                                        xs(!ps)
                                      },
                                      children: [(0, fs.jsx)(Ts, {
                                        name: ps ? "check" : "pencil"
                                      }), ps ? "Done" : "Edit"]
                                    })]
                                  }), ps ? (0, fs.jsxs)(fs.Fragment, {
                                    children: [(0, fs.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: Ps,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: ss => {
                                        Os(ss.target.value);
                                        const Cs = Et(ss.target.value);
                                        hs(Cs.error), Cs.parts && os(Cs.parts)
                                      }
                                    }), zs && (0, fs.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: zs
                                    })]
                                  }) : (0, fs.jsx)(ns, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${Ss})`
                                  })]
                                })]
                              }), null !== Ds && Ds < ts.length && (0, fs.jsx)(Vo, {
                                parts: ts,
                                index: Ds,
                                fontAwesomeIcons: Cs,
                                onChange: ss => {
                                  ((ss, Cs) => {
                                    us(ts.map(((ts, ks) => ks === ss ? Cs : ts)))
                                  })(Ds, ss)
                                },
                                bJ: () => {
                                  vs(Ds), qs(null)
                                },
                                onClose: () => {
                                  qs(null), Xs({
                                    key: `edit-${Ds}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Bo = ts(6716),
                            bo = ts(6708),
                            co = ts(6714),
                            Ko = ts(6722);
                          const Ro = 40,
                            Lo = 800,
                            go = 150,
                            Uo = 8e3,
                            yo = 2e3;

                          function Wo(ss, Cs) {
                            return 12 * Math.log2(Cs / ss)
                          }

                          function io(ss, Cs) {
                            return Math.round(ss * 2 ** (Cs / 12) * 10) / 10
                          }

                          function ro(ss) {
                            return `${ss} ms`
                          }

                          function Zo(ss) {
                            return `${ss} st`
                          }
                          const Qo = [{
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

                          function Jo(ss) {
                            let {
                              synth: Cs,
                              onChange: ts
                            } = ss;
                            const ks = (0, Bo.h)(Cs);
                            return (0, fs.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, fs.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, fs.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, fs.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, fs.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, fs.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, fs.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Bo.f.map((ss => (0, fs.jsx)("button", {
                                      type: "button",
                                      className: Es()("DocsVariantChip", {
                                        Active: Cs.waveform === ss
                                      }),
                                      "aria-pressed": Cs.waveform === ss,
                                      onClick: () => {
                                        ts({
                                          waveform: ss
                                        })
                                      },
                                      children: ss
                                    }, ss)))
                                  })]
                                }), (0, fs.jsx)(ko, {
                                  label: "Pitch",
                                  min: 0,
                                  max: Wo(Ro, Lo),
                                  step: .1,
                                  value: Wo(Ro, Cs.pitchHz),
                                  format: () => `${Cs.pitchHz} Hz`,
                                  onChange: ss => {
                                    ts({
                                      pitchHz: io(Ro, ss)
                                    })
                                  }
                                }), (0, fs.jsx)(ko, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: Cs.syllableMs,
                                  format: ro,
                                  onChange: ss => {
                                    ts({
                                      syllableMs: ss
                                    })
                                  }
                                }), (0, fs.jsx)(ko, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: Cs.volume,
                                  onChange: ss => {
                                    ts({
                                      volume: ss
                                    })
                                  }
                                })]
                              }), (0, fs.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, fs.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, fs.jsx)(ko, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: Cs.durationMs,
                                  format: ro,
                                  onChange: ss => {
                                    ts({
                                      durationMs: ss
                                    })
                                  }
                                }), (0, fs.jsx)(ko, {
                                  label: "Fade in",
                                  min: 0,
                                  max: ks.durationMs,
                                  step: 1,
                                  value: ks.attackMs,
                                  format: ro,
                                  onChange: ss => {
                                    ts({
                                      attackMs: ss
                                    })
                                  }
                                }), (0, fs.jsx)(ko, {
                                  label: "Fade out",
                                  min: 0,
                                  max: ks.durationMs - ks.attackMs,
                                  step: 1,
                                  value: ks.releaseMs,
                                  format: ro,
                                  onChange: ss => {
                                    ts({
                                      releaseMs: ss
                                    })
                                  }
                                }), (0, fs.jsx)(ko, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: Cs.glideSemitones,
                                  format: Zo,
                                  onChange: ss => {
                                    ts({
                                      glideSemitones: ss
                                    })
                                  }
                                }), (0, fs.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, fs.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== Cs.lowpassHz,
                                    onChange: ss => {
                                      ts({
                                        lowpassHz: ss.target.checked ? yo : null
                                      })
                                    }
                                  }), (0, fs.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== Cs.lowpassHz && (0, fs.jsx)(ko, {
                                  label: "Filter",
                                  min: 0,
                                  max: Wo(go, Uo),
                                  step: .1,
                                  value: Wo(go, Cs.lowpassHz),
                                  format: () => `${Cs.lowpassHz} Hz`,
                                  onChange: ss => {
                                    ts({
                                      lowpassHz: io(go, ss)
                                    })
                                  }
                                })]
                              }), (0, fs.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, fs.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Qo.map((ss => {
                                  let {
                                    key: ks,
                                    label: os,
                                    max: Es
                                  } = ss;
                                  return (0, fs.jsx)(ko, {
                                    label: os,
                                    min: 0,
                                    max: Es,
                                    step: .1,
                                    value: Cs.intonation[ks],
                                    format: Zo,
                                    onChange: ss => {
                                      ts({
                                        intonation: {
                                          ...Cs.intonation,
                                          [ks]: ss
                                        }
                                      })
                                    }
                                  }, ks)
                                }))]
                              })]
                            })
                          }
                          const Io = Object.keys(Bo.g),
                            Yo = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function eo(ss) {
                            var Cs;
                            const ts = JSON.stringify((0, Bo.h)(ss));
                            return null !== (Cs = Io.find((ss => JSON.stringify((0, Bo.h)(Bo.g[ss])) === ts))) && void 0 !== Cs ? Cs : null
                          }

                          function No(ss) {
                            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof ss || null === ss) return JSON.stringify(ss);
                            return `{\n${Object.entries(ss).map((ss=>{let[ts,ks]=ss;return`${Cs}    ${ts}: ${No(ks,`${Cs}    `)},`})).join("\n")}\n${Cs}}`
                          }

                          function mo(ss, Cs, ts) {
                            const ks = eo(ss),
                              os = [`    line: ${JSON.stringify(Cs)},`];
                            return ts && os.push(`    speakerName: ${JSON.stringify(ts)},`), os.push("    voice,"), `const voice = ${ks?JSON.stringify(ks):No((0,Bo.h)(ss))}\n\napi.setClientOption(playerId, "dialogue", {\n${os.join("\n")}\n})`
                          }
                          const jo = 400,
                            sE = 90;
                          let CE = null;

                          function tE(ss, Cs, ts) {
                            return CE ??= new AudioContext, CE.resume(), (0, Ko.e)(CE, CE.destination, ss, Cs, ts, (() => {}))
                          }

                          function kE() {
                            const [ss, Cs] = (0, ks.useState)(Bo.g.regular), [ts, os] = (0, ks.useState)(Yo[0]), [Ps, Os] = (0, ks.useState)("Innkeeper"), [zs, hs] = (0, ks.useState)(0), ps = fk((ss => ss.volume)), xs = (0, ks.useRef)(null), Ds = (0, ks.useRef)(0), qs = (0, ks.useRef)(0), Hs = () => {
                              var ss;
                              null === (ss = xs.current) || void 0 === ss || ss.call(xs), xs.current = null
                            };
                            (0, ks.useEffect)((() => () => {
                              var ss;
                              null === (ss = xs.current) || void 0 === ss || ss.call(xs), window.clearTimeout(Ds.current)
                            }), []);
                            const Ms = (0, ks.useMemo)((() => ({
                                line: ts,
                                speakerName: Ps || void 0,
                                voice: ss
                              })), [ts, Ps, ss]),
                              ws = (0, ks.useRef)(Ms);
                            ws.current = Ms;
                            const As = eo(ss),
                              Ss = ss => {
                                window.clearTimeout(Ds.current), Hs();
                                const {
                                  plan: Cs,
                                  synth: ts
                                } = (0, co.g)(ss);
                                ts && (xs.current = tE(ts, Cs.blips, ps)), hs((ss => ss + 1))
                              },
                              us = mo(ss, ts, Ps);
                            return (0, fs.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, fs.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, fs.jsxs)("div", {
                                  children: [(0, fs.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, fs.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, fs.jsx)(Xs, {
                                  text: us,
                                  label: "Copy code"
                                })]
                              }), (0, fs.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Io.map((ss => (0, fs.jsx)("button", {
                                  type: "button",
                                  className: Es()("DocsVariantChip", {
                                    Active: As === ss
                                  }),
                                  "aria-pressed": As === ss,
                                  onClick: () => {
                                    (ss => {
                                      const ts = Bo.g[ss];
                                      Cs(ts), Ss({
                                        ...Ms,
                                        voice: ts
                                      })
                                    })(ss)
                                  },
                                  children: ss
                                }, ss))), !As && (0, fs.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, fs.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, fs.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, fs.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, fs.jsx)(bo.e, {
                                      display: Ms
                                    }, zs)
                                  }), (0, fs.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: ss => {
                                      ss.preventDefault(), Ss(Ms)
                                    },
                                    children: [(0, fs.jsx)("input", {
                                      value: ts,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: ss => {
                                        os(ss.target.value)
                                      }
                                    }), (0, fs.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, fs.jsx)(Ts, {
                                        name: "play"
                                      }), (0, fs.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, fs.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Yo.map((ss => (0, fs.jsx)("button", {
                                      type: "button",
                                      className: Es()("DocsVariantChip", {
                                        Active: ts === ss
                                      }),
                                      onClick: () => {
                                        var Cs;
                                        os(Cs = ss), Ss({
                                          ...Ms,
                                          line: Cs
                                        })
                                      },
                                      children: ss
                                    }, ss)))
                                  }), (0, fs.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, fs.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, fs.jsx)("input", {
                                      value: Ps,
                                      placeholder: "No name",
                                      onChange: ss => {
                                        Os(ss.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, fs.jsx)(Jo, {
                                  synth: ss,
                                  onChange: ts => {
                                    const ks = {
                                      ...ss,
                                      ...ts
                                    };
                                    Cs(ks);
                                    const os = {
                                        ...Ms,
                                        voice: ks
                                      },
                                      Es = performance.now();
                                    if (Es - qs.current >= sE) {
                                      qs.current = Es, Hs();
                                      const ss = (0, co.g)(os).plan.blips[0];
                                      ss && (xs.current = tE((0, Bo.h)(ks), [{
                                        ...ss,
                                        atMs: 0
                                      }], ps))
                                    }
                                    window.clearTimeout(Ds.current), Ds.current = window.setTimeout((() => {
                                      Ss(ws.current)
                                    }), jo)
                                  }
                                })]
                              }), (0, fs.jsx)(ns, {
                                code: us,
                                lang: "ts"
                              })]
                            })
                          }
                          var oE = ts(6740);
                          const EE = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            PE = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            OE = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${PE}`, "g"), oE.n],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, oE.n]
                            ];

                          function zE(ss) {
                            return `${ss.pageId}#${ss.anchor}`
                          }
                          let hE, pE, xE;

                          function DE(ss) {
                            const Cs = (0, vs.k)(ss),
                              ts = new Set;
                            for (const [, , ks] of Cs.matchAll(vs.e)) {
                              const ss = ks.startsWith("#") ? rs(ks) : null,
                                Cs = ss ? zE({
                                  pageId: ss.page.id,
                                  anchor: ss.anchor
                                }) : null;
                              null !== Cs && (hE || (hE = new Set(Ls.flatMap((ss => as(ss.layout) ? Ws(ss).sections.map((Cs => zE({
                                pageId: ss.id,
                                anchor: Cs.heading.anchor
                              }))) : [])))), hE).has(Cs) && ts.add(Cs)
                            }
                            for (const [, , ks] of Cs.matchAll(EE)) {
                              const ss = fC(ks);
                              ss && ts.add(zE(ss))
                            }
                            return ts
                          }

                          function qE(ss, Cs) {
                            const ts = new Set,
                              ks = function(ss) {
                                return ss.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(ss);
                            for (const [, os] of ks.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) ts.add(os);
                            for (const [os, Es] of OE)
                              for (const [, ss] of(0, oE.f)(ks, os, Es)) Cs.has(ss) && ts.add(ss);
                            return ts
                          }

                          function fE(ss, Cs, ts, ks) {
                            const os = ss.get(Cs);
                            os ? !ks && os.some((ss => ss.pageId === ts.pageId)) || os.push(ts) : ss.set(Cs, [ts])
                          }
                          const HE = /^[A-Za-z_$][\w$]*$/;

                          function TE(ss) {
                            return HE.test(ss.name) ? ss.name : "options"
                          }

                          function ME(ss, Cs) {
                            const ts = ss.params.map(TE).join(", ");
                            return Cs ? `${ss.name} = (${ts}) => {\n\t\n}` : `api.${ss.name}(${ts})`
                          }

                          function wE(ss) {
                            let {
                              method: Cs,
                              isCallback: ts
                            } = ss;
                            return (0, fs.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, fs.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [ts ? (0, fs.jsxs)(fs.Fragment, {
                                  children: [(0, fs.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Cs.name
                                  }), (0, fs.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, fs.jsxs)(fs.Fragment, {
                                  children: [(0, fs.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, fs.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Cs.name
                                  }), (0, fs.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), Cs.params.map(((ss, ts) => (0, fs.jsxs)(ks.Fragment, {
                                  children: [ts > 0 && (0, fs.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, fs.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${Cs.name}-${TE(ss)}`,
                                    children: ss.name
                                  })]
                                }, ss.name))), (0, fs.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: ts ? ") => " : ")"
                                }), ts && !Cs.returns && (0, fs.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), Cs.returns && Cs.returns.type && (0, fs.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!ts && (0, fs.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, fs.jsx)(aC, {
                                  type: Cs.returns.type
                                })]
                              })]
                            })
                          }

                          function XE(ss) {
                            let {
                              title: Cs,
                              references: ts
                            } = ss;
                            const os = (0, ks.useContext)(TC);
                            return (0, fs.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, fs.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: Cs
                              }), ts.map((ss => (0, fs.jsx)(Ps.d, {
                                to: Qs(os, Us(ss.pageId), ss.anchor),
                                children: ss.label
                              }, `${ss.pageId}#${ss.anchor}`)))]
                            })
                          }

                          function AE(ss) {
                            var Cs, ts;
                            let {
                              pageId: ks,
                              anchor: os
                            } = ss;
                            const Es = zE({
                                pageId: ks,
                                anchor: os
                              }),
                              Ps = null !== (Cs = function() {
                                if (!xE) {
                                  xE = new Map;
                                  const ks = new Set(Ls.filter((ss => "callbacks" === ss.layout)).flatMap((ss => Ws(ss).sections.map((ss => ss.heading.text)))));
                                  for (const os of Ls)
                                    if ("article" === os.layout || "snippets" === os.layout)
                                      for (const Es of (0, vs.w)(Ws(os)))
                                        for (const {
                                            code: Ps
                                          }
                                          of(0, vs.n)(Es.blocks))
                                          for (const Os of qE(Ps, ks)) {
                                            const ks = qC().get(Os);
                                            if (ks) {
                                              var ss, Cs, ts;
                                              const Ps = {
                                                pageId: os.id,
                                                anchor: null !== (ss = null === (Cs = Es.heading) || void 0 === Cs ? void 0 : Cs.anchor) && void 0 !== ss ? ss : "",
                                                label: null !== (ts = os.navTitle) && void 0 !== ts ? ts : os.title
                                              };
                                              fE(xE, zE(ks), Ps, !1)
                                            }
                                          }
                                }
                                return xE
                              }().get(Es)) && void 0 !== Cs ? Cs : [],
                              Os = null !== (ts = function() {
                                if (!pE) {
                                  pE = new Map;
                                  const ss = Us("changelog");
                                  for (const Cs of Ws(ss).sections) {
                                    const ts = new Set(Cs.blocks.flatMap((ss => [...DE(ss)])));
                                    for (const ks of ts) {
                                      const ts = {
                                        pageId: ss.id,
                                        anchor: Cs.heading.anchor,
                                        label: Cs.heading.text
                                      };
                                      fE(pE, ks, ts, !0)
                                    }
                                  }
                                }
                                return pE
                              }().get(Es)) && void 0 !== ts ? ts : [];
                            return 0 === Ps.length && 0 === Os.length ? null : (0, fs.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [Ps.length > 0 && (0, fs.jsx)(XE, {
                                title: "Used in",
                                references: Ps
                              }), Os.length > 0 && (0, fs.jsx)(XE, {
                                title: "Changelog",
                                references: Os
                              })]
                            })
                          }

                          function SE(ss) {
                            let {
                              method: Cs,
                              pageId: ts,
                              anchor: ks,
                              isCallback: os
                            } = ss;
                            const Es = os ? void 0 : hC().get(Cs.name),
                              Ps = Cs.description.length > 0 || null === Es || void 0 === Es || !Es.description ? Cs.description : (0, vs.A)(Es.description);
                            return (0, fs.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, fs.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, fs.jsx)(xt, {
                                  level: 2,
                                  text: Cs.name,
                                  anchor: ks,
                                  className: "DocsCardTitle"
                                }), (0, fs.jsx)(Xs, {
                                  text: ME(Cs, os),
                                  label: os ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, fs.jsx)(wE, {
                                method: Cs,
                                isCallback: os
                              }), Es && null !== Es.deprecation && (0, fs.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, fs.jsx)("strong", {
                                  children: "Deprecated"
                                }), Es.deprecation && (0, fs.jsxs)(fs.Fragment, {
                                  children: [": ", (0, fs.jsx)(lC, {
                                    text: (Os = Es.deprecation, (0, oE.v)(Os, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, oE.k)("`\\w"), (ss => {
                                      let [Cs] = ss;
                                      return qC().has(Cs) ? `\`${Cs}\`` : Cs
                                    })))
                                  })]
                                })]
                              }), Ps.length > 0 && (0, fs.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, fs.jsx)(Ht, {
                                  blocks: Ps
                                })
                              }), Cs.params.length > 0 && (0, fs.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, fs.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, fs.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: Cs.params.map((ss => (0, fs.jsxs)("div", {
                                    id: `${Cs.name}-${TE(ss)}`,
                                    className: "DocsParam",
                                    children: [(0, fs.jsxs)("dt", {
                                      children: [(0, fs.jsx)("code", {
                                        className: "DocsParamName",
                                        children: ss.name
                                      }), (0, fs.jsx)(aC, {
                                        type: ss.type
                                      })]
                                    }), ss.description && (0, fs.jsx)("dd", {
                                      children: (0, fs.jsx)(lC, {
                                        text: ss.description
                                      })
                                    })]
                                  }, ss.name)))
                                })]
                              }), Cs.returns && (Cs.returns.type || Cs.returns.description.length > 0) && (0, fs.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, fs.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, fs.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [Cs.returns.type && (0, fs.jsx)(aC, {
                                    type: Cs.returns.type
                                  }), Cs.returns.description.length > 0 && (0, fs.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, fs.jsx)(Ht, {
                                      blocks: Cs.returns.description
                                    })
                                  })]
                                })]
                              }), (0, fs.jsx)(AE, {
                                pageId: ts,
                                anchor: ks
                              })]
                            });
                            var Os
                          }

                          function uE(ss) {
                            var Cs;
                            return null !== ss.defaultValue && "undefined" !== ss.defaultValue ? ss.defaultValue : null !== (Cs = ss.example) && void 0 !== Cs ? Cs : "value"
                          }

                          function nE(ss) {
                            let {
                              setting: Cs,
                              pageId: ts,
                              anchor: ks,
                              setterSnippet: os
                            } = ss;
                            const Es = null === Cs.defaultValue ? null : AC(Cs.defaultValue);
                            return (0, fs.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, fs.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, fs.jsx)(xt, {
                                  level: 2,
                                  text: Cs.name,
                                  anchor: ks,
                                  className: "DocsCardTitle"
                                }), (0, fs.jsx)(Xs, {
                                  text: os(Cs.name, uE(Cs)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, fs.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, fs.jsxs)("div", {
                                  children: [(0, fs.jsx)("dt", {
                                    children: "Type"
                                  }), (0, fs.jsx)("dd", {
                                    children: (0, fs.jsx)(aC, {
                                      type: Cs.type
                                    })
                                  })]
                                }), null !== Cs.defaultValue && (0, fs.jsxs)("div", {
                                  children: [(0, fs.jsx)("dt", {
                                    children: "Default"
                                  }), (0, fs.jsx)("dd", {
                                    children: (0, fs.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Es && (0, fs.jsx)(SC, {
                                        colour: Es
                                      }), Cs.defaultValue]
                                    })
                                  })]
                                }), null !== Cs.example && (0, fs.jsxs)("div", {
                                  children: [(0, fs.jsx)("dt", {
                                    children: "Example"
                                  }), (0, fs.jsx)("dd", {
                                    children: (0, fs.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: Cs.example
                                    })
                                  })]
                                })]
                              }), Cs.description.length > 0 && (0, fs.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, fs.jsx)(Ht, {
                                  blocks: Cs.description
                                })
                              }), (0, fs.jsx)(AE, {
                                pageId: ts,
                                anchor: ks
                              })]
                            })
                          }

                          function vE(ss) {
                            let {
                              section: Cs
                            } = ss;
                            return (0, fs.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, fs.jsx)(xt, {
                                level: 2,
                                text: Cs.heading.text,
                                anchor: Cs.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, fs.jsx)("div", {
                                className: "DocsProse",
                                children: (0, fs.jsx)(Ht, {
                                  blocks: Cs.blocks
                                })
                              })]
                            })
                          }

                          function lE(ss) {
                            let {
                              section: Cs
                            } = ss;
                            return (0, fs.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, fs.jsx)(xt, {
                                level: Cs.heading.level,
                                text: Cs.heading.text,
                                anchor: Cs.heading.anchor
                              }), (0, fs.jsx)(Ht, {
                                blocks: Cs.blocks
                              })]
                            })
                          }
                          const VE = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function GE(ss) {
                            let {
                              page: Cs,
                              section: ts
                            } = ss;
                            if ("methods" === Cs.layout || "callbacks" === Cs.layout) return (0, fs.jsx)(SE, {
                              method: lt(ts),
                              pageId: Cs.id,
                              anchor: ts.heading.anchor,
                              isCallback: "callbacks" === Cs.layout
                            });
                            if ("settings" === Cs.layout) {
                              const ss = function(ss) {
                                const Cs = {
                                  name: ss.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const ks of ss.blocks) {
                                  var ts;
                                  if (vt(ks)) continue;
                                  const ss = "paragraph" === ks.kind ? ks.text.match(Vt) : null;
                                  if (!ss) {
                                    Cs.description.push(ks);
                                    continue
                                  }
                                  const os = null !== (ts = nt(ss[2])) && void 0 !== ts ? ts : ss[2];
                                  "Type" === ss[1] ? Cs.type = os : "Default" === ss[1] ? Cs.defaultValue = os : "" !== os && (Cs.example = os)
                                }
                                return Cs.type ? Cs : null
                              }(ts);
                              if (ss) return (0, fs.jsx)(nE, {
                                setting: ss,
                                pageId: Cs.id,
                                anchor: ts.heading.anchor,
                                setterSnippet: Cs.setterSnippet
                              })
                            }
                            return "snippets" === Cs.layout ? (0, fs.jsx)(vE, {
                              section: ts
                            }) : "changelog" === Cs.layout ? (0, fs.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, fs.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, fs.jsx)(xt, {
                                  level: 2,
                                  text: ts.heading.text,
                                  anchor: ts.heading.anchor
                                })
                              }), (0, fs.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, fs.jsx)(Ht, {
                                  blocks: Gt(ts.blocks)
                                })
                              })]
                            }) : Cs.gallery ? (0, fs.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, fs.jsx)(xt, {
                                level: ts.heading.level,
                                text: ts.heading.text,
                                anchor: ts.heading.anchor
                              }), (0, fs.jsx)(Bk, {
                                kind: Cs.gallery,
                                content: Ws(Cs),
                                blocks: ts.blocks
                              })]
                            }) : (0, fs.jsx)(lE, {
                              section: ts
                            })
                          }

                          function aE(ss) {
                            let {
                              page: Cs,
                              onTocChange: ts
                            } = ss;
                            const os = Ws(Cs),
                              [Es, Ps] = (0, ks.useState)(""),
                              Os = "article" !== Cs.layout,
                              zs = wt(Cs.gallery) ? Cs.gallery : null,
                              hs = null !== zs,
                              ps = Es.trim().toLowerCase(),
                              xs = (0, ks.useRef)(null),
                              Ds = (0, ks.useCallback)((ss => {
                                var Cs;
                                null === (Cs = xs.current) || void 0 === Cs || Cs.preview(ss)
                              }), []),
                              qs = (0, ks.useMemo)((() => {
                                if (!Cs.hasParticlePlayground) return [];
                                const ss = ct(os.intro).find((ss => "names" === ss.kind && !ss.names.some((ss => null !== rt(ss.name)))));
                                return "names" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.names.map((ss => ss.name)) : []
                              }), [Cs, os]),
                              Hs = (0, ks.useMemo)((() => {
                                if (!Cs.hasTextPlayground) return [];
                                const ss = os.sections.flatMap((ss => ss.blocks.flatMap((ss => {
                                  var Cs;
                                  return (null !== (Cs = bt(ss)) && void 0 !== Cs ? Cs : []).flatMap((ss => iC(ss.name) ? [ss.name] : []))
                                }))));
                                return [...new Set(ss)]
                              }), [Cs, os]),
                              Ts = (0, ks.useMemo)((() => ps ? os.sections.filter((ss => function(ss, Cs) {
                                return !!ss.heading.text.toLowerCase().includes(Cs) || ss.blocks.some((ss => (0, vs.k)(ss).toLowerCase().includes(Cs)))
                              }(ss, ps))) : os.sections), [os, ps]),
                              Ms = (0, ks.useMemo)((() => function(ss, Cs) {
                                return "article" !== ss.layout ? Cs.map((ss => ({
                                  anchor: ss.heading.anchor,
                                  text: ss.heading.text,
                                  level: 2
                                }))) : Cs.flatMap((ss => {
                                  const Cs = ss.blocks.flatMap((ss => "heading" === ss.kind && 3 === ss.level ? [{
                                    anchor: ss.anchor,
                                    text: ss.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: ss.heading.anchor,
                                    text: ss.heading.text,
                                    level: 2
                                  }, ...Cs]
                                }))
                              }(Cs, Ts)), [Cs, Ts]);
                            return (0, ks.useEffect)((() => {
                              ts(Ms)
                            }), [Ms, ts]), (0, fs.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, fs.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, fs.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: os.title || Cs.title
                                }), (0, fs.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: Cs.summary
                                }), (0, fs.jsx)(jk, {
                                  page: Cs
                                }), Os && (0, fs.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, fs.jsxs)("span", {
                                    children: [(0, fs.jsx)("strong", {
                                      children: os.sections.length
                                    }), " ", VE[Cs.layout]]
                                  })
                                })]
                              }), "" === Cs.slug && (0, fs.jsx)(ck, {}), zs && (0, fs.jsx)(gk, {
                                kind: zs
                              }, zs), Cs.hasParticlePlayground && (0, fs.jsx)(Do, {
                                ref: xs,
                                textures: qs
                              }), !hs && os.intro.length > 0 && (0, fs.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Cs.gallery ? (0, fs.jsx)(Sk.Provider, {
                                  value: Cs.hasParticlePlayground ? Ds : null,
                                  children: (0, fs.jsx)(Bk, {
                                    kind: Cs.gallery,
                                    content: os,
                                    blocks: os.intro
                                  })
                                }) : (0, fs.jsx)(Ht, {
                                  blocks: Gt(os.intro)
                                })
                              }), Cs.hasTextPlayground && (0, fs.jsx)(Fo, {
                                fontAwesomeIcons: Hs
                              }), Cs.hasVoicePlayground && (0, fs.jsx)(kE, {}), Cs.childPageIds && (0, fs.jsx)(ck, {
                                cards: Cs.childPageIds.map((ss => ({
                                  pageId: ss
                                }))),
                                label: Cs.title
                              }), Os && (0, fs.jsx)(St, {
                                className: "DocsFilterBar",
                                value: Es,
                                placeholder: `Filter ${os.sections.length} ${VE[Cs.layout]}\u2026`,
                                label: `Filter ${VE[Cs.layout]}`,
                                onChange: Ps,
                                count: ps ? {
                                  visible: Ts.length,
                                  total: os.sections.length
                                } : null
                              }), !hs && (0, fs.jsxs)("div", {
                                className: `DocsSections Layout-${Cs.layout}`,
                                children: [Ts.map((ss => (0, fs.jsx)(GE, {
                                  page: Cs,
                                  section: ss
                                }, ss.heading.anchor))), 0 === Ts.length && (0, fs.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", VE[Cs.layout], " match \u201c", Es, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const FE = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function BE(ss) {
                            let {
                              entry: Cs,
                              isActive: ts,
                              onNavigate: ks,
                              label: os,
                              children: Ps
                            } = ss;
                            return (0, fs.jsx)("a", {
                              href: `#${Cs.anchor}`,
                              "aria-label": os,
                              className: Es()(`Level${Cs.level}`, {
                                Active: ts
                              }),
                              "aria-current": ts ? "location" : void 0,
                              onClick: ss => {
                                ss.preventDefault(), ks(Cs.anchor)
                              },
                              children: Ps
                            })
                          }

                          function bE(ss) {
                            let {
                              toc: Cs,
                              activeAnchor: ts,
                              onNavigate: os
                            } = ss;
                            const Ps = Math.max(0, Cs.findIndex((ss => ss.anchor === ts))),
                              Os = (0, ks.useRef)(null),
                              zs = (0, ks.useRef)(!1);
                            (0, ks.useEffect)((() => {
                              var ss, ts;
                              const ks = null === (ss = Os.current) || void 0 === ss ? void 0 : ss.closest(".DocsToc"),
                                os = null === (ts = Os.current) || void 0 === ts ? void 0 : ts.querySelector(".DocsTimelineNotch.Active");
                              if (!ks || !os) return;
                              let Es = 0;
                              if (Ps === Cs.length - 1) Es = ks.scrollHeight;
                              else if (Ps > 0) {
                                const ss = ks.getBoundingClientRect(),
                                  Cs = os.getBoundingClientRect();
                                Es = ks.scrollTop + Cs.top + Cs.height / 2 - (ss.top + ks.clientHeight / 2)
                              }
                              ks.scrollTo({
                                top: Es,
                                behavior: zs.current ? "smooth" : "auto"
                              }), zs.current = !0
                            }), [Ps, Cs.length]);
                            const hs = [];
                            return Cs.forEach(((ss, Cs) => {
                              var ts, ks, os;
                              const Es = function(ss) {
                                  const Cs = ss.trim().match(FE);
                                  return Cs ? {
                                    day: Cs[1],
                                    month: `${Cs[2]} ${Cs[3]}`
                                  } : null
                                }(ss.text),
                                Ps = null !== (ts = null === Es || void 0 === Es ? void 0 : Es.month) && void 0 !== ts ? ts : null;
                              null !== Ps && (null === (ks = hs.at(-1)) || void 0 === ks ? void 0 : ks.month) === Ps || hs.push({
                                month: Ps,
                                entries: []
                              }), hs.at(-1).entries.push({
                                entry: ss,
                                day: null !== (os = null === Es || void 0 === Es ? void 0 : Es.day) && void 0 !== os ? os : null,
                                index: Cs
                              })
                            })), (0, fs.jsx)("ol", {
                              ref: Os,
                              className: "DocsTimeline",
                              children: hs.map((ss => {
                                let {
                                  month: Cs,
                                  entries: ts
                                } = ss;
                                return (0, fs.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [Cs && (0, fs.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: Cs
                                  }), (0, fs.jsx)("ol", {
                                    children: ts.map((ss => {
                                      let {
                                        entry: Cs,
                                        day: ts,
                                        index: ks
                                      } = ss;
                                      return (0, fs.jsx)("li", {
                                        className: Es()("DocsTimelineNotch", {
                                          Passed: ks < Ps,
                                          Active: ks === Ps
                                        }),
                                        children: (0, fs.jsx)(BE, {
                                          entry: Cs,
                                          isActive: ks === Ps,
                                          onNavigate: os,
                                          label: Cs.text,
                                          children: (0, fs.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== ts && void 0 !== ts ? ts : Cs.text
                                          })
                                        })
                                      }, Cs.anchor)
                                    }))
                                  })]
                                }, ts[0].entry.anchor)
                              }))
                            })
                          }

                          function cE(ss) {
                            let {
                              isChangelog: Cs,
                              toc: ts,
                              activeAnchor: ks,
                              onNavigate: os
                            } = ss;
                            return 0 === ts.length ? null : (0, fs.jsxs)(fs.Fragment, {
                              children: [(0, fs.jsx)("div", {
                                className: "DocsTocTitle",
                                children: Cs ? "Updates" : "On this page"
                              }), Cs ? (0, fs.jsx)(bE, {
                                toc: ts,
                                activeAnchor: ks,
                                onNavigate: os
                              }) : (0, fs.jsx)("ul", {
                                children: ts.map((ss => (0, fs.jsx)("li", {
                                  children: (0, fs.jsx)(BE, {
                                    entry: ss,
                                    isActive: ss.anchor === ks,
                                    onNavigate: os,
                                    children: ss.text.replace(/`/g, "")
                                  })
                                }, ss.anchor)))
                              })]
                            })
                          }
                          const KE = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            RE = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            LE = 20,
                            gE = 10,
                            UE = 40,
                            yE = 120;
                          let WE;

                          function iE(ss) {
                            const Cs = ss.gallery;
                            if (!Cs) return [];
                            if (wt(Cs)) return function(ss) {
                              return At(ss).entries.map((ss => ss.name))
                            }(Cs).map((ts => ({
                              page: ss,
                              anchor: Rt(Cs, ts),
                              title: ts,
                              kind: RE[Cs],
                              text: "",
                              listedUnder: ss.title
                            })));
                            const ts = Ws(ss);
                            return (0, vs.w)(ts).flatMap((ks => {
                              const os = ks.heading ? `${ss.title} \u203a ${ks.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : ss.title;
                              return gt(Cs, ts, ks.blocks).flatMap((ts => "names" !== ts.kind ? [] : ts.names.map((ks => {
                                const Es = ts.isSongs ? "Song" : RE[Cs];
                                return {
                                  page: ss,
                                  anchor: ks.anchor,
                                  title: ks.name,
                                  kind: Es,
                                  text: "",
                                  listedUnder: os
                                }
                              }))))
                            }))
                          }

                          function rE(ss, Cs, ts) {
                            const ks = ss.title.toLowerCase();
                            let os = 0;
                            if (ks === Cs) os = 100;
                            else if (ks.startsWith(Cs)) os = 80;
                            else if (ks.includes(Cs)) os = 60;
                            else if (ts.every((ss => ks.includes(ss)))) os = 45;
                            else {
                              if (!ss.text.toLowerCase().includes(Cs)) return 0;
                              os = 20
                            }
                            return os - Math.min(ks.length / 10, 9) + ("Page" === ss.kind ? 8 : "Method" === ss.kind ? 3 : 0) - (ss.listedUnder ? LE : 0)
                          }

                          function ZE(ss, Cs) {
                            const ts = ss.toLowerCase().indexOf(Cs),
                              ks = Math.max(0, ts - yE / 3);
                            return `${ks>0?"\u2026":""}${ss.slice(ks,ks+yE)}${ks+yE<ss.length?"\u2026":""}`
                          }

                          function QE(ss) {
                            let {
                              text: Cs,
                              query: ts
                            } = ss;
                            const ks = ts ? Cs.toLowerCase().indexOf(ts) : -1;
                            return -1 === ks ? (0, fs.jsx)(fs.Fragment, {
                              children: Cs
                            }) : (0, fs.jsxs)(fs.Fragment, {
                              children: [Cs.slice(0, ks), (0, fs.jsx)("mark", {
                                children: Cs.slice(ks, ks + ts.length)
                              }), Cs.slice(ks + ts.length)]
                            })
                          }

                          function JE(ss) {
                            let {
                              basePath: Cs,
                              onClose: ts
                            } = ss;
                            const os = (0, Os.s)(),
                              [Ps, zs] = (0, ks.useState)(""),
                              [hs, ps] = (0, ks.useState)(0),
                              xs = (0, ks.useRef)(null),
                              Ds = (0, ks.useRef)(null),
                              qs = Ps.trim().toLowerCase(),
                              Hs = (0, ks.useMemo)((() => {
                                const ss = (WE || (WE = Ls.flatMap((ss => {
                                  const Cs = Ws(ss);
                                  return [{
                                    page: ss,
                                    anchor: "",
                                    title: ss.title,
                                    kind: "Page",
                                    text: ss.summary
                                  }, ...Cs.sections.flatMap((Cs => {
                                    const ts = Cs.blocks.filter((ss => "paragraph" === ss.kind)).map(vs.k).join(" ").replace(/[`*]/g, ""),
                                      ks = {
                                        page: ss,
                                        anchor: Cs.heading.anchor,
                                        title: Cs.heading.text.replace(/`/g, ""),
                                        kind: KE[ss.layout],
                                        text: ts
                                      },
                                      os = Cs.blocks.flatMap((Cs => "article" === ss.layout && "heading" === Cs.kind && 3 === Cs.level ? [{
                                        page: ss,
                                        anchor: Cs.anchor,
                                        title: Cs.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: ks.title
                                      }] : []));
                                    return [ks, ...os]
                                  })), ...iE(ss)]
                                }))), WE);
                                if (!qs) return ss.filter((ss => "Page" === ss.kind));
                                const Cs = qs.split(/\s+/);
                                let ts = 0;
                                return ss.map((ss => ({
                                  entry: ss,
                                  score: rE(ss, qs, Cs)
                                }))).filter((ss => ss.score > 0)).sort(((ss, Cs) => Cs.score - ss.score)).filter((ss => !ss.entry.listedUnder || (ts++, ts <= gE))).slice(0, UE).map((ss => ss.entry))
                              }), [qs]);
                            (0, ks.useEffect)((() => {
                              ps(0)
                            }), [qs]), (0, ks.useEffect)((() => {
                              const ss = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === ss || void 0 === ss || ss.focus()
                              }
                            }), []), (0, ks.useEffect)((() => {
                              var ss, Cs;
                              null === (ss = xs.current) || void 0 === ss || null === (Cs = ss.querySelector(".Active")) || void 0 === Cs || Cs.scrollIntoView({
                                block: "nearest"
                              })
                            }), [hs]);
                            const Ms = ss => {
                              os(Qs(Cs, ss.page, ss.anchor)), ts()
                            };
                            return (0, fs.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: ss => {
                                ss.target === ss.currentTarget && ts()
                              },
                              children: (0, fs.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: ss => {
                                  ss.target !== Ds.current && ss.preventDefault()
                                },
                                onKeyDown: ss => {
                                  if ("Escape" === ss.key) ts();
                                  else if ("Tab" === ss.key) {
                                    var Cs;
                                    ss.preventDefault(), null === (Cs = Ds.current) || void 0 === Cs || Cs.focus()
                                  }
                                },
                                children: [(0, fs.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, fs.jsx)(Ts, {
                                    name: "magnifying-glass"
                                  }), (0, fs.jsx)("input", {
                                    ref: Ds,
                                    autoFocus: !0,
                                    value: Ps,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": Hs.length > 0 ? `DocsSearchResult-${hs}` : void 0,
                                    onChange: ss => {
                                      zs(ss.target.value)
                                    },
                                    onKeyDown: ss => {
                                      if ("ArrowDown" === ss.key || "ArrowUp" === ss.key) {
                                        ss.preventDefault();
                                        const Cs = "ArrowDown" === ss.key ? 1 : -1;
                                        ps((hs + Cs + Hs.length) % Math.max(Hs.length, 1))
                                      } else "Enter" === ss.key && Hs[hs] && Ms(Hs[hs])
                                    }
                                  }), (0, fs.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, fs.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: xs,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!qs && (0, fs.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), Hs.map(((ss, Cs) => {
                                    var ts;
                                    return (0, fs.jsxs)("li", {
                                      id: `DocsSearchResult-${Cs}`,
                                      role: "option",
                                      "aria-selected": Cs === hs,
                                      className: Es()("DocsSearchResult", {
                                        Active: Cs === hs
                                      }),
                                      onMouseMove: () => {
                                        ps(Cs)
                                      },
                                      onClick: () => {
                                        Ms(ss)
                                      },
                                      children: [(0, fs.jsx)(Ts, {
                                        name: ss.page.icon
                                      }), (0, fs.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, fs.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, fs.jsx)(QE, {
                                            text: ss.title,
                                            query: qs
                                          })
                                        }), ss.text && (0, fs.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, fs.jsx)(QE, {
                                            text: ZE(ss.text, qs),
                                            query: qs
                                          })
                                        })]
                                      }), (0, fs.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === ss.kind ? "Page" : null !== (ts = ss.listedUnder) && void 0 !== ts ? ts : `${ss.kind} \xb7 ${ss.page.title}`
                                      })]
                                    }, `${ss.page.id}#${ss.anchor}`)
                                  })), qs && 0 === Hs.length && (0, fs.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Ps, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function IE(ss, Cs) {
                            if (Cs < 10) return `${ss.toFixed(1)}s`;
                            const ts = Math.floor(ss);
                            return `${Math.floor(ts/60)}:${String(ts%60).padStart(2,"0")}`
                          }

                          function YE() {
                            const ss = fk((ss => ss.track)),
                              Cs = fk((ss => ss.volume)),
                              [ts, os] = (0, ks.useState)(0),
                              Ps = (0, ks.useRef)(Ek);
                            if ((0, ks.useEffect)((() => {
                                if (!ss) return;
                                if (os(wk()), "playing" !== ss.status) return;
                                let Cs = 0;
                                const ts = () => {
                                  os(wk()), Cs = requestAnimationFrame(ts)
                                };
                                return Cs = requestAnimationFrame(ts), () => {
                                  cancelAnimationFrame(Cs)
                                }
                              }), [ss]), !ss) return null;
                            const Os = "paused" !== ss.status,
                              zs = Math.min(ts, ss.duration);
                            return (0, fs.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, fs.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, fs.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": Os ? `Pause ${ss.name}` : `Play ${ss.name}`,
                                  onClick: Mk,
                                  children: (0, fs.jsx)(Ts, {
                                    name: Os ? "pause" : "play"
                                  })
                                }), (0, fs.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, fs.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, fs.jsx)("code", {
                                      children: ss.name
                                    }), (0, fs.jsx)("span", {
                                      children: ss.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, fs.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, fs.jsx)("span", {
                                      children: IE(zs, ss.duration)
                                    }), (0, fs.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: ss.duration || 1,
                                      step: .01,
                                      value: zs,
                                      disabled: 0 === ss.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${IE(zs,ss.duration)} of ${IE(ss.duration,ss.duration)}`,
                                      onChange: ss => {
                                        const Cs = Number(ss.target.value);
                                        ! function(ss) {
                                          var Cs;
                                          pk = ss, null === (Cs = zk) || void 0 === Cs || Cs.seek(ss)
                                        }(Cs), os(Cs)
                                      }
                                    }), (0, fs.jsx)("span", {
                                      children: ss.duration > 0 ? IE(ss.duration, ss.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, fs.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, fs.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === Cs ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === Cs ? Xk(Ps.current) : (Ps.current = Cs, Xk(0))
                                    },
                                    children: (0, fs.jsx)(Ts, {
                                      name: "volume",
                                      className: Es()({
                                        Muted: 0 === Cs
                                      })
                                    })
                                  }), (0, fs.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: Cs,
                                    "aria-label": "Volume",
                                    onChange: ss => {
                                      Xk(Number(ss.target.value))
                                    }
                                  })]
                                }), (0, fs.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var Cs;
                                    null === (Cs = document.querySelector(`[data-docs-track="${CSS.escape(Pk(ss.name,ss.isSong))}"]`)) || void 0 === Cs || Cs.focus(), Ak()
                                  },
                                  children: (0, fs.jsx)(Ts, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var dE = ts(21);
                          const eE = "docsTheme",
                            NE = window.matchMedia("(prefers-color-scheme: light)");

                          function mE(ss) {
                            let {
                              theme: Cs,
                              onChange: ts
                            } = ss;
                            const ks = "dark" === Cs ? "light" : "dark";
                            return (0, fs.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${ks} theme`,
                              title: `Switch to ${ks} theme`,
                              onClick: () => {
                                ts(ks)
                              },
                              children: (0, fs.jsx)(Ts, {
                                name: "dark" === Cs ? "moon" : "sun"
                              })
                            })
                          }
                          const jE = "https://github.com/Bloxdy/code-api",
                            sP = "https://discord.gg/playbloxd",
                            CP = 180,
                            tP = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function kP(ss) {
                            let {
                              basePath: Cs,
                              activePageId: ts,
                              onNavigate: ks
                            } = ss;
                            return (0, fs.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: gs.map((ss => (0, fs.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, fs.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: ss.title
                                }), ss.pageIds.map((ss => {
                                  var os;
                                  const Os = Us(ss);
                                  return (0, fs.jsxs)(Ps.d, {
                                    to: Qs(Cs, Os),
                                    className: Es()("DocsNavLink", {
                                      Active: Os.id === ts
                                    }),
                                    "aria-current": Os.id === ts ? "page" : void 0,
                                    onClick: ks,
                                    children: [(0, fs.jsx)(Ts, {
                                      name: Os.icon
                                    }), (0, fs.jsx)("span", {
                                      children: null !== (os = Os.navTitle) && void 0 !== os ? os : Os.title
                                    })]
                                  }, Os.id)
                                }))]
                              }, ss.title)))
                            })
                          }

                          function oP(ss) {
                            let {
                              basePath: Cs,
                              pageId: ts
                            } = ss;
                            const ks = gs.flatMap((ss => ss.pageIds)),
                              os = ks.indexOf(ts),
                              Es = os > 0 ? Us(ks[os - 1]) : null,
                              Os = os < ks.length - 1 ? Us(ks[os + 1]) : null;
                            return (0, fs.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [Es ? (0, fs.jsxs)(Ps.d, {
                                className: "DocsPagerLink Previous",
                                to: Qs(Cs, Es),
                                children: [(0, fs.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, fs.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Es.title
                                })]
                              }) : (0, fs.jsx)("span", {}), Os && (0, fs.jsxs)(Ps.d, {
                                className: "DocsPagerLink Next",
                                to: Qs(Cs, Os),
                                children: [(0, fs.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, fs.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Os.title
                                })]
                              })]
                            })
                          }

                          function EP(ss) {
                            let {
                              basePath: Cs,
                              embedded: ts = !1
                            } = ss;
                            const {
                              pageSlug: os = ""
                            } = (0, Os.z)(), hs = (0, Os.r)(), ps = (0, Os.s)(), xs = (Ds = os, Ls.find((ss => ss.slug === Ds)));
                            var Ds;
                            const [qs, Hs] = function() {
                              const [ss, Cs] = (0, ks.useState)((() => {
                                const ss = dE.i.getItem(eE);
                                return "dark" === ss || "light" === ss ? ss : null
                              })), [ts, os] = (0, ks.useState)(NE.matches ? "light" : "dark");
                              return (0, ks.useEffect)((() => {
                                const ss = () => {
                                  os(NE.matches ? "light" : "dark")
                                };
                                return NE.addEventListener("change", ss), () => {
                                  NE.removeEventListener("change", ss)
                                }
                              }), []), [null !== ss && void 0 !== ss ? ss : ts, ss => {
                                dE.i.setItem(eE, ss), Cs(ss)
                              }]
                            }(), [Ms, ws] = (0, ks.useState)(null), [Xs, As] = (0, ks.useState)(!1), [Ss, us] = (0, ks.useState)(!1), [ns, ls] = (0, ks.useState)([]), Vs = function(ss, Cs) {
                              const [ts, os] = (0, ks.useState)("");
                              return (0, ks.useEffect)((() => {
                                if (!Cs) return;
                                let ts = 0;
                                const ks = () => {
                                    var ks, Es;
                                    ts = 0;
                                    const Ps = Cs.getBoundingClientRect().top + CP;
                                    let Os = null !== (ks = null === (Es = ss[0]) || void 0 === Es ? void 0 : Es.anchor) && void 0 !== ks ? ks : "";
                                    for (const Cs of ss) {
                                      const ss = document.getElementById(Cs.anchor);
                                      ss && ss.getBoundingClientRect().top <= Ps && (Os = Cs.anchor)
                                    }
                                    Cs.scrollTop + Cs.clientHeight >= Cs.scrollHeight - 2 && Cs.scrollTop > 0 && ss.length > 0 && (Os = ss[ss.length - 1].anchor), os(Os)
                                  },
                                  Es = () => {
                                    ts || (ts = requestAnimationFrame(ks))
                                  };
                                return ks(), Cs.addEventListener("scroll", Es, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(ts), Cs.removeEventListener("scroll", Es)
                                }
                              }), [ss, Cs]), ts
                            }(ns, Ms), Gs = "" === os && hs.hash ? function(ss) {
                              const Cs = (0, vs.s)(ss);
                              if (is(Us("welcome"), Cs)) return null;
                              const ts = Object.hasOwn(Zs, Cs) ? Zs[Cs] : null;
                              if (ts) return {
                                page: Us(ts.pageId),
                                anchor: ts.anchor
                              };
                              const ks = Us("readme");
                              return is(ks, Cs) ? {
                                page: ks,
                                anchor: Cs
                              } : rs(`#${Cs}`)
                            }(hs.hash) : null;
                            (0, ks.useEffect)((() => (zs.c.set({
                              musicOnFromPage: !1
                            }), () => {
                              zs.c.set({
                                musicOnFromPage: !0
                              }), Ak()
                            })), []), (0, ks.useEffect)((() => {
                              const ss = ss => {
                                const Cs = ss.target;
                                if (Cs.closest(".DocsTextDialog")) return;
                                const ts = Cs.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(Cs.tagName);
                                "k" === ss.key && (ss.metaKey || ss.ctrlKey) || "/" === ss.key && !ts ? (ss.preventDefault(), us(!0)) : "Escape" === ss.key && As(!1)
                              };
                              return window.addEventListener("keydown", ss), () => {
                                window.removeEventListener("keydown", ss)
                              }
                            }), []);
                            const as = (0, ks.useRef)(null);
                            (0, ks.useLayoutEffect)((() => {
                              var ss, Cs;
                              if (!Ms) return;
                              const ts = as.current === hs.pathname;
                              as.current = hs.pathname;
                              const ks = (0, vs.s)(hs.hash),
                                os = ks ? document.getElementById(ks) : null;
                              if (null === (ss = Ms.querySelector(".DocsTargeted")) || void 0 === ss || ss.classList.remove("DocsTargeted"), null === os || void 0 === os || null === (Cs = os.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === Cs || Cs.classList.add("DocsTargeted"), os) {
                                var Es;
                                const ss = os.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Es = os.closest(".DocsChangelogEntry")) && void 0 !== Es ? Es : os).scrollIntoView({
                                  block: ss ? "center" : "start",
                                  behavior: ts ? "smooth" : "auto"
                                })
                              } else ts || Ms.scrollTo({
                                top: 0
                              })
                            }), [Ms, hs.pathname, hs.hash, hs.key]);
                            const Fs = (0, ks.useCallback)((() => {
                                As(!1)
                              }), []),
                              Bs = (0, ks.useCallback)((ss => {
                                ps({
                                  hash: ss
                                })
                              }), [ps]);
                            if (Gs) return (0, fs.jsx)(Os.c, {
                              replace: !0,
                              to: Qs(Cs, Gs.page, Gs.anchor)
                            });
                            if (!xs) return (0, fs.jsx)(Os.c, {
                              replace: !0,
                              to: Cs
                            });
                            const bs = ts ? "div" : "main";
                            return (0, fs.jsx)(TC.Provider, {
                              value: Cs,
                              children: (0, fs.jsx)(MC.Provider, {
                                value: Ms,
                                children: (0, fs.jsxs)("div", {
                                  ref: ws,
                                  className: Es()("DocsSite", {
                                    Embedded: ts,
                                    NavOpen: Xs
                                  }),
                                  "data-theme": qs,
                                  children: [(0, fs.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, fs.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": Xs ? "Close menu" : "Open menu",
                                      "aria-expanded": Xs,
                                      onClick: () => {
                                        As(!Xs)
                                      },
                                      children: (0, fs.jsx)(Ts, {
                                        name: Xs ? "cross" : "menu"
                                      })
                                    }), (0, fs.jsxs)(Ps.d, {
                                      to: Cs,
                                      className: "DocsBrand",
                                      children: [(0, fs.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, fs.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, fs.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, fs.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        us(!0)
                                      },
                                      children: [(0, fs.jsx)(Ts, {
                                        name: "magnifying-glass"
                                      }), (0, fs.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, fs.jsxs)("kbd", {
                                        children: [tP ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, fs.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, fs.jsxs)("a", {
                                        href: sP,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, fs.jsx)(Ts, {
                                          name: "discord"
                                        }), (0, fs.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, fs.jsxs)("a", {
                                        href: jE,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, fs.jsx)(Ts, {
                                          name: "external-link"
                                        }), (0, fs.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !ts && (0, fs.jsxs)(Ps.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, fs.jsx)(Ts, {
                                          name: "play"
                                        }), (0, fs.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, fs.jsx)(mE, {
                                        theme: qs,
                                        onChange: Hs
                                      })]
                                    })]
                                  }), (0, fs.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, fs.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, fs.jsx)(kP, {
                                        basePath: Cs,
                                        activePageId: xs.id,
                                        onNavigate: Fs
                                      })
                                    }), (0, fs.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: Fs
                                    }), (0, fs.jsxs)(bs, {
                                      className: "DocsMain",
                                      children: [(0, fs.jsx)(aE, {
                                        page: xs,
                                        onTocChange: ls
                                      }, xs.id), (0, fs.jsx)(oP, {
                                        basePath: Cs,
                                        pageId: xs.id
                                      })]
                                    }), (0, fs.jsx)("aside", {
                                      className: Es()("DocsToc", {
                                        Timeline: "changelog" === xs.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, fs.jsx)(cE, {
                                        isChangelog: "changelog" === xs.layout,
                                        toc: ns,
                                        activeAnchor: Vs,
                                        onNavigate: Bs
                                      })
                                    })]
                                  }), (0, fs.jsx)(YE, {}), Ss && (0, fs.jsx)(JE, {
                                    basePath: Cs,
                                    onClose: () => {
                                      us(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 6712: (ss, Cs, ts) => {
                          ts.d(Cs, {
                            b: () => Os
                          });
                          var ks = ts(49),
                            os = ts(392),
                            Es = ts(2477),
                            Ps = ts(1516);

                          function Os(ss) {
                            let {
                              text: Cs
                            } = ss;
                            const ts = [];
                            let Os = "";
                            return (0, os.pc)(Cs).forEach(((ss, Cs) => {
                              if ("string" === typeof ss || !(0, Es.g)(ss.icon)) return void(Os += "string" === typeof ss ? ss : ss.icon);
                              const os = Math.max(0, Os.trimEnd().search(/\S{1,12}$/));
                              ts.push((0, Ps.jsxs)(ks.Fragment, {
                                children: [Os.slice(0, os), (0, Ps.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [Os.slice(os), (0, Ps.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": ss.icon,
                                    children: (0, Ps.jsx)(Es.c, {
                                      itemName: ss.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, Cs)), Os = ""
                            })), ts.push(Os), (0, Ps.jsx)(Ps.Fragment, {
                              children: ts
                            })
                          }
                        }, 6627: (ss, Cs, ts) => {
                          ts.d(Cs, {
                            f: () => ws,
                            d: () => Ms
                          });
                          var ks = ts(49),
                            os = ts(1762),
                            Es = ts(2295),
                            Ps = ts(6630),
                            Os = ts(1516);
                          const zs = (0, ks.memo)((function(ss) {
                            let {
                              initialParameters: Cs
                            } = ss;
                            const ts = (0, ks.useRef)(null),
                              os = (0, ks.useRef)(null),
                              zs = (0, ks.useRef)(0),
                              hs = (0, ks.useRef)(null),
                              ps = Cs.description,
                              xs = Cs.Ft,
                              {
                                scale: Ds,
                                rotation: qs
                              } = null !== Cs && void 0 !== Cs ? Cs : {},
                              fs = (0, Ps.d)();
                            return (0, ks.useEffect)((() => {
                              const ss = fs.onFrame((() => {
                                const ss = fs.getState();
                                if (!ss.isActive || !ts.current || !os.current) return;
                                const Cs = ss.state;
                                if (ts.current.value = Cs.progress, Cs.clickCount > zs.current) {
                                  zs.current = Cs.clickCount;
                                  const ss = os.current;
                                  ss.classList.add("pulse"), hs.current = setTimeout((() => {
                                    ss.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(hs.current), ss()
                              }
                            }), [fs]), (0, Os.jsx)(Os.Fragment, {
                              children: (0, Os.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== Ds && {
                                    "--scale": Ds
                                  },
                                  ...null !== qs && {
                                    "--rotation": `${qs}deg`
                                  }
                                },
                                children: [(0, Os.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: ts
                                }), (0, Os.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: os,
                                  children: (0, Os.jsx)(Es.c, {
                                    text: [{
                                      icon: xs
                                    }]
                                  })
                                }), (0, Os.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, Os.jsx)(Es.c, {
                                    text: ps
                                  })
                                })]
                              })
                            })
                          }));
                          var hs = ts(1325),
                            ps = ts.n(hs);
                          const xs = 2 * Math.PI * 90,
                            Ds = (0, ks.memo)((function(ss) {
                              let {
                                initialParameters: Cs
                              } = ss;
                              const ts = (0, ks.useRef)(null),
                                os = (0, ks.useRef)(null),
                                zs = (0, ks.useRef)(null),
                                hs = Cs.label,
                                Ds = Cs.icon,
                                qs = Cs.ct,
                                {
                                  scale: fs,
                                  rotation: Hs,
                                  Kt: Ts
                                } = null !== Cs && void 0 !== Cs ? Cs : {},
                                Ms = (0, Ps.d)();
                              return (0, ks.useEffect)((() => {
                                const ss = Ms.onFrame((() => {
                                  var ss, Cs;
                                  const ks = Ms.getState();
                                  if (!ks.isActive || !os.current) return;
                                  const Es = ks.state,
                                    Ps = null !== (ss = Es.timeRemaining) && void 0 !== ss ? ss : 0,
                                    Os = null !== (Cs = Es.bt) && void 0 !== Cs ? Cs : 1,
                                    hs = xs * (1 - Ps / Os);
                                  os.current.style.strokeDashoffset = `${hs}`, ts.current && (ts.current.style.opacity = Ps > 0 ? "1" : "0"), zs.current && qs && (zs.current.textContent = `${(Ps/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  ss()
                                }
                              }), [Ms, qs]), (0, Os.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: ts,
                                style: {
                                  ...null !== fs && {
                                    "--scale": fs
                                  },
                                  ...null !== Hs && {
                                    "--rotation": `${Hs}deg`
                                  }
                                },
                                children: [(0, Os.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, Os.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, Os.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, Os.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: xs,
                                      ref: os
                                    })]
                                  }), (0, Os.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, Os.jsx)(Es.c, {
                                      text: [{
                                        icon: Ds
                                      }],
                                      className: ps()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: Ts
                                      })
                                    })
                                  })]
                                }), (0, Os.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, Os.jsx)(Es.c, {
                                    text: hs,
                                    className: "QTETimedClickLabelText"
                                  }), qs && (0, Os.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: zs
                                  })]
                                })]
                              })
                            })),
                            qs = (0, ks.memo)((function(ss) {
                              let {
                                initialParameters: Cs
                              } = ss;
                              const ts = (0, ks.useRef)(null),
                                os = (0, ks.useRef)(null),
                                zs = (0, ks.useRef)(null),
                                hs = (0, ks.useRef)(!1),
                                ps = Cs.description,
                                xs = null === Cs || void 0 === Cs ? void 0 : Cs.icon,
                                Ds = (0, Ps.d)();
                              return (0, ks.useEffect)((() => {
                                const ss = Ds.onFrame((() => {
                                  const ss = Ds.getState();
                                  if (!ss.isActive) return;
                                  const Cs = ss.state;
                                  if (ts.current) {
                                    const ss = 100 * (Cs.catchZonePosition - Cs.Lt / 2);
                                    ts.current.style.left = `${ss}%`, ts.current.style.width = 100 * Cs.Lt + "%", Cs.isCatching !== hs.current && (hs.current = Cs.isCatching, Cs.isCatching ? ts.current.classList.add("catching") : ts.current.classList.remove("catching"))
                                  }
                                  os.current && (os.current.style.left = 100 * Cs.moverPosition + "%"), zs.current && (zs.current.value = Cs.progress)
                                }));
                                return () => {
                                  ss()
                                }
                              }), [Ds]), (0, Os.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, Os.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, Os.jsx)(Es.c, {
                                    text: ps
                                  })
                                }), (0, Os.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: zs
                                }), (0, Os.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, Os.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: ts
                                  }), (0, Os.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: os,
                                    children: (0, Os.jsx)("span", {
                                      children: xs && (0, Os.jsx)(Es.c, {
                                        text: [{
                                          icon: xs,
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
                          var fs = ts(707);
                          const Hs = (0, ks.memo)((function(ss) {
                              let {
                                initialParameters: Cs
                              } = ss;
                              const ts = (0, ks.useRef)(null),
                                os = Cs.label,
                                zs = Cs.Qt,
                                {
                                  icon: hs,
                                  scale: ps,
                                  rotation: xs
                                } = null !== Cs && void 0 !== Cs ? Cs : {},
                                Ds = 100 * (.5 - zs / 2),
                                qs = 100 * zs,
                                Hs = (0, Ps.d)();
                              return (0, ks.useEffect)((() => {
                                const ss = Hs.onFrame((() => {
                                  const ss = Hs.getState();
                                  if (!ss.isActive || !ts.current) return;
                                  const Cs = ss.state;
                                  ts.current.style.left = 100 * Cs.markerPosition + "%"
                                }));
                                return () => {
                                  ss()
                                }
                              }), [Hs]), (0, Os.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, fs.N)(ps) && {
                                    "--scale": ps
                                  },
                                  ...!(0, fs.N)(xs) && {
                                    "--rotation": `${xs}deg`
                                  }
                                },
                                children: [hs && (0, Os.jsx)(Es.c, {
                                  text: [{
                                    icon: hs
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, Os.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, Os.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${Ds}%`,
                                      width: `${qs}%`
                                    }
                                  }), (0, Os.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: ts
                                  })]
                                }), (0, Os.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, Os.jsx)(Es.c, {
                                    text: os
                                  })
                                })]
                              })
                            })),
                            Ts = (0, ks.memo)((function(ss) {
                              let {
                                initialParameters: Cs
                              } = ss;
                              const ts = (0, ks.useRef)(null),
                                [os, zs] = (0, ks.useState)((() => new Array(Cs.Yt).fill("pending"))),
                                [hs, ps] = (0, ks.useState)((() => {
                                  const ss = Cs.Nt;
                                  return (0, fs.N)(ss) || ss <= 0 ? [] : new Array(ss).fill("pending")
                                })),
                                xs = Cs.label,
                                {
                                  icon: Ds
                                } = Cs,
                                qs = (0, ks.useRef)(0),
                                Hs = (0, ks.useRef)(0),
                                Ts = (0, ks.useRef)([]),
                                Ms = (0, Ps.d)();
                              return (0, ks.useEffect)((() => {
                                const ss = Ms.onFrame((() => {
                                  const ss = Ms.getState();
                                  if (!ss.isActive || !ts.current) return;
                                  const Cs = ss.state,
                                    ks = 30 + 60 * Cs.outerCircleProgress;
                                  if (ts.current.setAttribute("r", String(ks)), !0 === Cs.lastClickResult && Cs.successes > qs.current) {
                                    ts.current.classList.remove("QTERhythmClickOuterCircle--miss"), ts.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const ss = setTimeout((() => {
                                      var ss;
                                      null === (ss = ts.current) || void 0 === ss || ss.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    Ts.current.push(ss)
                                  } else if (!1 === Cs.lastClickResult && Cs.misses > Hs.current) {
                                    ts.current.classList.remove("QTERhythmClickOuterCircle--hit"), ts.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const ss = setTimeout((() => {
                                      var ss;
                                      null === (ss = ts.current) || void 0 === ss || ss.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    Ts.current.push(ss)
                                  }
                                  Cs.successes === qs.current && Cs.misses === Hs.current || (qs.current = Cs.successes, Hs.current = Cs.misses, zs((ss => {
                                    const ts = [...ss];
                                    for (let ks = 0; ks < Cs.Yt; ks++) ts[ks] = ks < Cs.successes ? "success" : "pending";
                                    return ts
                                  })), ps((ss => {
                                    if (0 === ss.length) return ss;
                                    const ts = [...ss];
                                    for (let ks = 0; ks < ts.length; ks++) ts[ks] = ks < Cs.misses ? "miss" : "pending";
                                    return ts
                                  })))
                                }));
                                return () => {
                                  ss();
                                  for (const ss of Ts.current) clearTimeout(ss);
                                  Ts.current = []
                                }
                              }), [Ms]), (0, Os.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, Os.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: os.map(((ss, Cs) => (0, Os.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === ss ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, Cs)))
                                }), (0, Os.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, Os.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, Os.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, Os.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: ts
                                    })]
                                  }), Ds && (0, Os.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, Os.jsx)(Es.c, {
                                      text: [{
                                        icon: Ds
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), hs.length > 0 && (0, Os.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: hs.map(((ss, Cs) => (0, Os.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === ss ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, Cs)))
                                }), (0, Os.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, Os.jsx)(Es.c, {
                                    text: xs
                                  })
                                })]
                              })
                            }));

                          function Ms(ss) {
                            let {
                              qte: Cs
                            } = ss;
                            switch (Cs.type) {
                              case "progressBar":
                                return (0, Os.jsx)(zs, {
                                  initialParameters: Cs.parameters
                                });
                              case "timedClick":
                                return (0, Os.jsx)(Ds, {
                                  initialParameters: Cs.parameters
                                });
                              case "gravityBar":
                                return (0, Os.jsx)(qs, {
                                  initialParameters: Cs.parameters
                                });
                              case "precisionBar":
                                return (0, Os.jsx)(Hs, {
                                  initialParameters: Cs.parameters
                                });
                              case "rhythmClick":
                                return (0, Os.jsx)(Ts, {
                                  initialParameters: Cs.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const ws = (0, ks.memo)((function() {
                            const [ss, Cs] = (0, ks.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, os.e)("qteStateUpdated", (ss => {
                              Cs(ss)
                            })), ss.isActive && ss.type ? (0, Os.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, Os.jsx)(Ms, {
                                qte: ss
                              })
                            }) : null
                          }))
                        }, 6630: (ss, Cs, ts) => {
                          ts.d(Cs, {
                            b: () => Os,
                            d: () => zs
                          });
                          var ks = ts(49),
                            os = ts(1540),
                            Es = ts(6638);
                          const Ps = {
                              getState: () => Es.c.getCurrentState(),
                              onFrame: os.J
                            },
                            Os = (0, ks.createContext)(Ps);

                          function zs() {
                            return (0, ks.useContext)(Os)
                          }
                        }, 6714: (ss, Cs, ts) => {
                          ts.d(Cs, {
                            c: () => Ks,
                            g: () => cs
                          });
                          var ks = ts(6716),
                            os = ts(392);
                          const Es = 120,
                            Ps = 260,
                            Os = 1.15,
                            zs = 1.2,
                            hs = 2,
                            ps = 1.08,
                            xs = .8,
                            Ds = .95,
                            qs = 8,
                            fs = "[\"')\\]\u300d\u300f\uff09]*",
                            Hs = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${fs}$`),
                            Ts = new RegExp(`[?\uff1f]${fs}$`),
                            Ms = new RegExp(`[!\uff01]${fs}$`),
                            ws = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            Xs = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            As = new RegExp(`[${Xs}]`),
                            Ss = new RegExp(`[${Xs}]|[^${Xs}]+`, "g"),
                            us = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function ns(ss) {
                            let Cs = 2166136261;
                            for (let ts = 0; ts < ss.length; ts++) Cs ^= ss.charCodeAt(ts), Cs = Math.imul(Cs, 16777619);
                            return (Cs >>> 0) / 4294967295 * 2 - 1
                          }

                          function vs(ss) {
                            var Cs;
                            if (As.test(ss)) return 1;
                            const ts = ss.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              ks = ts.replace(/[^0-9]/g, "");
                            if (ks.length > 0 && !/\p{L}/u.test(ts)) return Math.min(ks.length, 4);
                            const os = null !== (Cs = ts.match(us)) && void 0 !== Cs ? Cs : [];
                            if (0 === os.length) {
                              var Es, Ps;
                              const ss = null !== (Es = null === (Ps = ts.match(/\p{L}/gu)) || void 0 === Ps ? void 0 : Ps.length) && void 0 !== Es ? Es : 0;
                              return 0 === ss ? 0 : Math.min(Math.max(1, Math.round(ss / 2.5)), qs)
                            }
                            const Os = ts.replace(/[^\p{L}]/gu, ""),
                              zs = os.length > 1 && "e" === os.at(-1) && Os.endsWith("e") && !Os.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ss.replace(/[^\p{L}]/gu, ""));
                            return Math.min(os.length - (zs ? 1 : 0), qs)
                          }

                          function ls(ss) {
                            return ss.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function Vs(ss) {
                            const Cs = ss.replace(/[^\p{L}]/gu, "");
                            return Cs.length >= 2 && Cs === Cs.toUpperCase() && Cs !== Cs.toLowerCase()
                          }

                          function Gs(ss, Cs) {
                            var ts;
                            const qs = Cs && (0, ks.h)(Cs),
                              fs = null !== (ts = null === qs || void 0 === qs ? void 0 : qs.syllableMs) && void 0 !== ts ? ts : ks.e,
                              Xs = function(ss) {
                                const Cs = [];
                                for (const ks of (0, os.pc)(ss))
                                  if ("string" === typeof ks)
                                    for (const ss of ks.split(/(\s+)/)) {
                                      if ("" === ss) continue;
                                      if (/^\s+$/.test(ss)) {
                                        Cs.push({
                                          kind: "space",
                                          text: ss
                                        });
                                        continue
                                      }
                                      if (!As.test(ss)) {
                                        Cs.push({
                                          kind: "word",
                                          text: ss,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let ks = !0;
                                      for (const os of null !== (ts = ss.match(Ss)) && void 0 !== ts ? ts : []) {
                                        var ts;
                                        const ss = Cs.at(-1);
                                        ks || "word" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || As.test(os) || /[\p{L}\p{N}]/u.test(os) ? (ks || Cs.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), Cs.push({
                                          kind: "word",
                                          text: os,
                                          delayMs: 0
                                        }), ks = !1) : ss.text += os
                                      }
                                    } else Cs.push({
                                      kind: "icon",
                                      text: ks.icon,
                                      delayMs: 0
                                    });
                                return Cs
                              }(ss),
                              us = [];
                            let Gs = [];
                            for (const ks of Xs) "space" !== ks.kind && (Gs.push(ks), Hs.test(ks.text) && (us.push(Gs), Gs = []));
                            us.push(Gs);
                            const as = [];
                            let Fs = 0;
                            for (const ks of us) {
                              var Bs, bs;
                              const ss = null !== (Bs = null === (bs = ks.at(-1)) || void 0 === bs ? void 0 : bs.text) && void 0 !== Bs ? Bs : "",
                                Cs = Ts.test(ss),
                                ts = Ms.test(ss),
                                os = ks.map((ss => "word" === ss.kind ? vs(ss.text) : 1)),
                                Xs = os.findLastIndex((ss => ss > 0));
                              for (const [Ts, Ms] of ks.entries()) {
                                const ss = "word" === Ms.kind,
                                  ks = os[Ts];
                                Ms.delayMs = Fs;
                                for (let os = 0; qs && os < ks; os++) {
                                  const {
                                    intonation: Es
                                  } = qs;
                                  let Ps = Xs > 0 ? -Es.declineSemitones * (Ts / Xs) : 0;
                                  Ps += ns(`${ls(Ms.text)}|${os}`) * Es.variationSemitones;
                                  const Hs = Math.min(1, Es.variationSemitones);
                                  let ws = qs.glideSemitones,
                                    As = 1;
                                  ts && (Ps += Es.exclaimLiftSemitones, As *= Os), Cs && Ts === Xs && (Ps += Es.questionRiseSemitones * (ks > 1 ? .5 + .5 * os / (ks - 1) : 1), os === ks - 1 && (ws = Math.abs(ws) + Es.questionRiseSemitones / 2)), ss && Vs(Ms.text) && (Ps += hs * Hs, As *= zs), ks > 1 && 0 === os && (Ps += xs * Hs, As *= ps), as.push({
                                    atMs: Fs + os * fs,
                                    semitones: Ps,
                                    glideSemitones: ws,
                                    durationMs: os < ks - 1 ? Math.min(qs.durationMs, fs * Ds) : qs.durationMs,
                                    level: As
                                  })
                                }
                                Fs += ks * fs + (Hs.test(Ms.text) ? Ps : ws.test(Ms.text) ? Es : 0)
                              }
                            }
                            return {
                              pieces: Xs.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
                                kind: "icon",
                                icon: ss.text,
                                delayMs: ss.delayMs
                              } : {
                                kind: "word",
                                text: ss.text,
                                delayMs: ss.delayMs
                              })),
                              blips: as
                            }
                          }
                          var as = ts(1428),
                            Fs = ts(1464),
                            Bs = ts(2354);

                          function bs(ss) {
                            if ("string" === typeof ss) return ss;
                            const Cs = Fs.g.get().getCurrentLanguageCode();
                            return (0, as.v)(Cs, ss.translationKey, (0, as.s)(ss.params, Bs.c.shown))
                          }

                          function cs(ss) {
                            const Cs = void 0 === ss.voice ? null : (0, ks.l)(ss.voice),
                              ts = Cs && (0, ks.h)(Cs);
                            return {
                              plan: Gs(bs(ss.line), ts),
                              synth: ts
                            }
                          }

                          function Ks(ss) {
                            const Cs = [];
                            let ts = [];
                            for (const [os, Es] of ss.entries()) {
                              var ks;
                              "space" === Es.kind && (" " !== Es.text || "icon" !== (null === (ks = ss[os + 1]) || void 0 === ks ? void 0 : ks.kind)) ? (ts.length > 0 && Cs.push(ts), Cs.push([Es]), ts = []) : ts.push(Es)
                            }
                            return ts.length > 0 && Cs.push(ts), Cs
                          }
                        }, 6722: (ss, Cs, ts) => {
                          ts.d(Cs, {
                            e: () => ps,
                            i: () => xs
                          });
                          var ks = ts(6727),
                            os = ts(12);
                          const Es = .25,
                            Ps = .85,
                            Os = .02,
                            zs = .01;

                          function hs(ss, Cs, ts, ks, os, Es, Os) {
                            const {
                              waveform: zs,
                              pitchHz: hs,
                              attackMs: ps,
                              releaseMs: xs,
                              lowpassHz: Ds
                            } = ts, qs = os + ks.durationMs / 1e3, fs = hs * 2 ** (ks.semitones / 12), Hs = ss.createOscillator();
                            Hs.type = zs, Hs.frequency.setValueAtTime(fs, os), Hs.frequency.exponentialRampToValueAtTime(fs * 2 ** (ks.glideSemitones / 12), qs);
                            const Ts = os + Math.min(ps, ks.durationMs) / 1e3,
                              Ms = ss.createGain();
                            Ms.gain.setValueAtTime(0, os), Ms.gain.linearRampToValueAtTime(Es, Ts), Ms.gain.linearRampToValueAtTime(Es * Ps, Math.max(Ts, qs - xs / 1e3)), Ms.gain.linearRampToValueAtTime(0, qs);
                            const ws = [Hs];
                            if (null !== Ds) {
                              const Cs = ss.createBiquadFilter();
                              Cs.type = "lowpass", Cs.frequency.value = Ds, ws.push(Cs)
                            }
                            ws.push(Ms, Cs);
                            for (let Ps = 1; Ps < ws.length; Ps++) ws[Ps - 1].connect(ws[Ps]);
                            return Hs.onended = () => {
                              for (const ss of ws.slice(0, -1)) ss.disconnect();
                              Os()
                            }, Hs.start(os), Hs.stop(qs), Hs
                          }

                          function ps(ss, Cs, ts, ks, os, Ps) {
                            if (0 === ks.length) return Ps(), () => {};
                            const ps = Es * ts.volume * os,
                              xs = ss.createGain();
                            xs.connect(Cs);
                            const Ds = ss.currentTime + Os,
                              qs = new Set;
                            for (const Es of ks) {
                              const Cs = hs(ss, xs, ts, Es, Ds + Es.atMs / 1e3, ps * Es.level, (() => {
                                qs.delete(Cs), 0 === qs.size && (xs.disconnect(), Ps())
                              }));
                              qs.add(Cs)
                            }
                            return () => {
                              const Cs = ss.currentTime;
                              xs.gain.setTargetAtTime(0, Cs, zs);
                              for (const ss of qs) try {
                                ss.stop(Cs + 5 * zs)
                              } catch {}
                            }
                          }

                          function xs(ss, Cs) {
                            var ts;
                            const Es = ks.Howler.ctx,
                              Ps = ks.Howler.masterGain;
                            if (!Es || !Ps || !os.c.get("soundOnFromAd")) return () => {};
                            const Os = ks.Howler;
                            return null === (ts = Os._autoResume) || void 0 === ts || ts.call(Os), ps(Es, Ps, ss, Cs, os.c.get("soundVolume"), (() => {
                              var ss;
                              null === (ss = Os._autoSuspend) || void 0 === ss || ss.call(Os)
                            }))
                          }
                        }, 6702: (ss, Cs, ts) => {
                          ts.d(Cs, {
                            b: () => Os,
                            c: () => os,
                            f: () => zs,
                            j: () => Ps,
                            m: () => Es
                          });
                          var ks = ts(6698);
                          const os = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Es = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            Ps = `${ks.j} lists every page of the Bloxd Code API docs.`;

                          function Os(ss, Cs) {
                            return `${ss.url}${encodeURIComponent(Cs.toWellFormed())}`
                          }

                          function zs(ss) {
                            const Cs = Os(os, ss);
                            return Cs.length <= 3e4 ? {
                              url: Cs,
                              sendsPrompt: !0
                            } : {
                              url: new URL(os.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 6727: (ss, Cs, ts) => {
                          ts.r(Cs), ts.d(Cs, {
                            Howl: () => os.Howl,
                            Howler: () => os.Howler,
                            howlerOutput: () => zs,
                            musicOutput: () => As,
                            readyAudioContext: () => Ss,
                            whenAudioOutput: () => Ts
                          });
                          var ks, os = ts(6731),
                            Es = ts(5368),
                            Ps = ts(6144);
                          const Os = os.Howler,
                            zs = Os;

                          function hs() {
                            var ss, Cs;
                            if (Os.ctx || !Os.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ps.k)()) return;
                            const ts = navigator.audioSession;
                            let ks;
                            "auto" === (null === ts || void 0 === ts ? void 0 : ts.type) && (ts.type = "ambient");
                            try {
                              ks = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const os = ks.createGain();
                            os.gain.setValueAtTime(Os._muted ? 0 : null !== (ss = Os._volume) && void 0 !== ss ? ss : 1, ks.currentTime), os.connect(ks.destination), Os.ctx = ks, Os.masterGain = os, null === (Cs = Os._setup) || void 0 === Cs || Cs.call(Os)
                          }
                          Os._mobileUnloaded = !0;
                          const ps = Os.volume.bind(os.Howler);
                          Os.volume = function() {
                            return hs(), ps(...arguments)
                          };
                          const xs = Os.mute.bind(os.Howler);
                          Os.mute = ss => (hs(), xs(ss));
                          const Ds = os.Howl.prototype,
                            qs = Ds.init;
                          Ds.init = function(ss) {
                            return hs(), qs.call(this, ss)
                          };
                          let fs = [];
                          const Hs = Os._setup;

                          function Ts(ss) {
                            Os.ctx && Os.masterGain ? ss() : fs.push(ss)
                          }

                          function Ms() {
                            for (; Os._html5AudioPool.length < Os.html5PoolSize;) {
                              const ss = new Audio;
                              ss._unlocked = !0, Os._releaseHtml5Audio(ss)
                            }
                            for (const Cs of Os._howls)
                              if (!Cs._webAudio)
                                for (const ts of Cs._getSoundIds()) {
                                  var ss;
                                  const ks = null === (ss = Cs._soundById(ts)) || void 0 === ss ? void 0 : ss._node;
                                  ks && !ks._unlocked && (ks._unlocked = !0, ks.load())
                                }
                          }
                          Os._setup = function() {
                            if (null === Hs || void 0 === Hs || Hs.call(this), Os.ctx && Os.masterGain && fs.length > 0) {
                              const Cs = fs;
                              fs = [];
                              for (const ts of Cs) try {
                                ts()
                              } catch (ss) {
                                console.error("Audio output waiter failed", ss)
                              }
                            }
                          }, (0, Ps.k)() && (Os._unlockAudio = () => {
                            const ss = Os.ctx;
                            if (Os._audioUnlocked || !ss) return;
                            Os.autoUnlock = !1;
                            const Cs = ss.createBuffer(1, 1, 22050);
                            Os._scratchBuffer = Cs;
                            const ts = new AbortController;
                            let ks = "afterPaint";
                            const os = () => {
                                var ks;
                                if (Os._audioUnlocked) return;
                                null === (ks = Os._autoResume) || void 0 === ks || ks.call(Os);
                                const os = ss.createBufferSource();
                                os.buffer = Cs, os.connect(ss.destination), os.start(0), ss.resume().catch((() => {})), os.onended = () => {
                                  os.disconnect(0), Os._audioUnlocked = !0, ts.abort();
                                  for (const ss of Os._howls) ss._emit("unlock")
                                }
                              },
                              zs = () => {
                                Ms(), os()
                              },
                              hs = Cs => {
                                if (Ms(), "inTap" === ks) {
                                  if ("running" === ss.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), os()
                                } else "afterPaint" === ks && (ks = "queued", (0, Es.b)(Cs.timeStamp, (() => {
                                  ks = "inTap", os()
                                })))
                              };
                            for (const Es of ["touchstart", "touchend"]) document.addEventListener(Es, zs, {
                              capture: !0,
                              signal: ts.signal
                            });
                            for (const Es of Ps.c) document.addEventListener(Es, hs, {
                              capture: !0,
                              signal: ts.signal
                            })
                          });
                          let ws = 0;
                          const Xs = null === (ks = Os._autoSuspend) || void 0 === ks ? void 0 : ks.bind(os.Howler);

                          function As() {
                            Ss();
                            const {
                              ctx: ss,
                              masterGain: Cs
                            } = Os;
                            return ss && Cs ? {
                              ctx: ss,
                              destination: Cs,
                              holdAwake: ss => {
                                var Cs, ts;
                                (ws += ss ? 1 : -1, ss) ? null === (Cs = Os._autoResume) || void 0 === Cs || Cs.call(Os): null === (ts = Os._autoSuspend) || void 0 === ts || ts.call(Os)
                              },
                              sleep: () => {
                                var Cs;
                                if (ws > 0 || "suspending" === Os.state || "running" !== ss.state) return;
                                Os._suspendTimer && (clearTimeout(Os._suspendTimer), Os._suspendTimer = null), null === (Cs = Os._autoSuspend) || void 0 === Cs || Cs.call(Os);
                                const ts = Os._suspendTimer;
                                if (null === ts || void 0 === ts) return;
                                clearTimeout(ts), Os._suspendTimer = null, Os.state = "suspending";
                                const ks = () => {
                                  var ss, Cs;
                                  (Os.state = "suspended", Os._resumeAfterSuspend) && (delete Os._resumeAfterSuspend, null === (ss = Os._autoResume) || void 0 === ss || ss.call(Os), null === (Cs = Os._autoSuspend) || void 0 === Cs || Cs.call(Os))
                                };
                                ss.suspend().then(ks, ks)
                              },
                              wake: () => {
                                var Cs;
                                "running" !== ss.state && (null === (Cs = Os._autoResume) || void 0 === Cs || Cs.call(Os), ss.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function Ss() {
                            var ss;
                            (Os.volume(), Os.ctx && Os.autoUnlock) && (null === (ss = Os._unlockAudio) || void 0 === ss || ss.call(Os))
                          }
                          Xs && (Os._autoSuspend = () => ws > 0 ? os.Howler : Xs())
                        }, 6614: (ss, Cs, ts) => {
                          ts.d(Cs, {
                            A: () => Ds,
                            e: () => ks,
                            g: () => Ps,
                            k: () => Ts,
                            n: () => Hs,
                            q: () => Os,
                            s: () => os,
                            t: () => Es,
                            w: () => fs,
                            y: () => qs
                          });
                          const ks = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function os(ss) {
                            try {
                              return decodeURIComponent(ss.slice(1))
                            } catch {
                              return ss.slice(1)
                            }
                          }

                          function Es(ss) {
                            return ss.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const Ps = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${ks.source}`, "g");

                          function Os(ss, Cs) {
                            return 2 === ss.length ? Cs.replace(/^ (.*) $/, "$1") : Cs
                          }

                          function zs(ss) {
                            return "" === ss.trim()
                          }

                          function hs(ss) {
                            const Cs = [];
                            for (const ts of ss.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Cs.length > 0 && Cs[Cs.length - 1].endsWith("\\") ? Cs[Cs.length - 1] += `|${ts}` : Cs.push(ts);
                            return Cs.map((ss => ss.trim().replaceAll("\\|", "|")))
                          }
                          const ps = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function xs(ss) {
                            const Cs = [],
                              ts = [{
                                indent: -1,
                                items: Cs
                              }];
                            let ks = null;
                            for (const os of ss) {
                              const ss = os.match(ps);
                              if (!ss) {
                                ks && (ks.text += ` ${os.trim()}`);
                                continue
                              }
                              const Cs = ss[1].replace(/\t/g, "  ").length;
                              for (; Cs <= ts[ts.length - 1].indent;) ts.pop();
                              ks = {
                                text: ss[3].trim(),
                                children: []
                              }, ts[ts.length - 1].items.push(ks), ts.push({
                                indent: Cs,
                                items: ks.children
                              })
                            }
                            return Cs
                          }

                          function Ds(ss) {
                            const Cs = ss.replace(/\r\n/g, "\n").split("\n"),
                              ts = [];
                            let ks = 0;
                            for (; ks < Cs.length;) {
                              const ss = Cs[ks];
                              if (zs(ss)) {
                                ks++;
                                continue
                              }
                              const os = ss.match(/^\s*```\s*(\w*)\s*$/);
                              if (os) {
                                const ss = [];
                                for (ks++; ks < Cs.length && !/^\s*```\s*$/.test(Cs[ks]);) ss.push(Cs[ks]), ks++;
                                ks++, ts.push({
                                  kind: "code",
                                  lang: os[1] || "text",
                                  code: ss.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const Ps = ss.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (Ps) {
                                const ss = Ps[2].trim();
                                ts.push({
                                  kind: "heading",
                                  level: Ps[1].length,
                                  text: ss,
                                  anchor: Es(ss)
                                }), ks++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(ss)) {
                                ts.push({
                                  kind: "rule"
                                }), ks++;
                                continue
                              }
                              if (ss.trim().startsWith("|") && ks + 1 < Cs.length && /^\s*\|[\s:|-]+\|\s*$/.test(Cs[ks + 1])) {
                                const os = hs(ss),
                                  Es = [];
                                for (ks += 2; ks < Cs.length && Cs[ks].trim().startsWith("|");) Es.push(hs(Cs[ks])), ks++;
                                ts.push({
                                  kind: "table",
                                  header: os,
                                  rows: Es
                                });
                                continue
                              }
                              if (ss.startsWith(">")) {
                                const ss = [];
                                for (; ks < Cs.length && Cs[ks].startsWith(">");) ss.push(Cs[ks].replace(/^>\s?/, "")), ks++;
                                ts.push({
                                  kind: "quote",
                                  blocks: Ds(ss.join("\n"))
                                });
                                continue
                              }
                              if (ps.test(ss)) {
                                const os = [],
                                  Es = /^\s*\d+\./.test(ss);
                                for (; ks < Cs.length && !zs(Cs[ks]) && (ps.test(Cs[ks]) || /^\s+\S/.test(Cs[ks]));) os.push(Cs[ks]), ks++;
                                ts.push({
                                  kind: "list",
                                  ordered: Es,
                                  items: xs(os)
                                });
                                continue
                              }
                              const Os = [];
                              for (; ks < Cs.length && !zs(Cs[ks]) && !/^\s*```/.test(Cs[ks]) && !/^#{1,6}\s/.test(Cs[ks]) && !Cs[ks].startsWith(">") && !ps.test(Cs[ks]) && (!Cs[ks].trim().startsWith("|") || 0 !== Os.length);) Os.push(Cs[ks].trim()), ks++;
                              0 === Os.length && (Os.push(Cs[ks].trim()), ks++), ts.push({
                                kind: "paragraph",
                                text: Os.join(" ")
                              })
                            }
                            return ts
                          }

                          function qs(ss) {
                            let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const ts = Ds(ss);
                            let ks = "";
                            const os = [],
                              Es = [],
                              Ps = new Map;
                            for (const hs of ts) {
                              if ("heading" === hs.kind) {
                                var Os;
                                const ss = (null !== (Os = Ps.get(hs.anchor)) && void 0 !== Os ? Os : 0) + 1;
                                Ps.set(hs.anchor, ss), ss > 1 && (hs.anchor = `${hs.anchor}-${ss}`)
                              }
                              if ("heading" === hs.kind && 1 === hs.level && !ks) {
                                ks = hs.text;
                                continue
                              }
                              if ("heading" === hs.kind && hs.level <= Cs) {
                                Es.push({
                                  heading: hs,
                                  blocks: []
                                });
                                continue
                              }
                              const ss = Es.at(-1);
                              ss ? ss.blocks.push(hs) : os.push(hs)
                            }
                            const zs = ss => {
                              for (;
                                "rule" === (null === (Cs = ss.at(-1)) || void 0 === Cs ? void 0 : Cs.kind);) {
                                var Cs;
                                ss.pop()
                              }
                            };
                            zs(os);
                            for (const hs of Es) zs(hs.blocks);
                            return {
                              title: ks,
                              intro: os,
                              sections: Es
                            }
                          }

                          function fs(ss) {
                            return [{
                              heading: null,
                              blocks: ss.intro
                            }, ...ss.sections.map((ss => ({
                              heading: ss.heading,
                              blocks: ss.blocks
                            })))]
                          }

                          function Hs(ss) {
                            return ss.flatMap((ss => "code" === ss.kind ? [ss] : "quote" === ss.kind ? Hs(ss.blocks) : []))
                          }

                          function Ts(ss) {
                            switch (ss.kind) {
                              case "heading":
                              case "paragraph":
                                return ss.text;
                              case "code":
                                return ss.code;
                              case "table":
                                return [ss.header, ...ss.rows].map((ss => ss.join(" "))).join(" ");
                              case "list": {
                                const Cs = ss => ss.map((ss => `${ss.text} ${Cs(ss.children)}`)).join(" ");
                                return Cs(ss.items)
                              }
                              case "quote":
                                return ss.blocks.map(Ts).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 6698: (ss, Cs, ts) => {
                          ts.d(Cs, {
                            c: () => os,
                            f: () => zs,
                            i: () => Es,
                            j: () => Ps,
                            l: () => Os,
                            n: () => Ts,
                            r: () => ps,
                            s: () => xs,
                            w: () => Hs,
                            x: () => qs
                          });
                          var ks = ts(733);
                          const os = 24e3,
                            Es = "/docs/llms.txt",
                            Ps = `${ks.c}${Es}`,
                            Os = "/llms.txt",
                            zs = "/docs/llms-full.txt";

                          function hs(ss) {
                            return ss || "index"
                          }

                          function ps(ss) {
                            return `/docs/${hs(ss)}.md`
                          }

                          function xs(ss, Cs) {
                            return `/docs/${hs(ss)}/${Cs+1}.md`
                          }
                          const Ds = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function qs(ss) {
                            const Cs = Ds.exec(ss);
                            return null === Cs ? null : {
                              name: Cs[1],
                              part: void 0 === Cs[2] ? null : Number(Cs[2])
                            }
                          }
                          const fs = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function Hs(ss) {
                            const Cs = fs.exec(ss);
                            if (null === Cs) return null;
                            const [, ts = "", ks] = Cs;
                            return void 0 === ks ? ps(ts) : xs(ts, Number(ks) - 1)
                          }

                          function Ts(ss) {
                            return `/docsHtml/${hs(ss)}.html`
                          }
                        }, 6740: (ss, Cs, ts) => {
                          function ks(ss) {
                            return {
                              notAfter: ss
                            }
                          }
                          ts.d(Cs, {
                            c: () => zs,
                            f: () => hs,
                            j: () => Os,
                            k: () => ks,
                            n: () => os,
                            o: () => Es,
                            s: () => Ps,
                            v: () => ps,
                            x: () => xs
                          });
                          const os = ks("\\w$."),
                            Es = ks("\\w.,");

                          function Ps(ss) {
                            return Cs => zs(Cs, ss)
                          }

                          function Os(ss) {
                            return Cs => !ss.test(Cs.input.slice(0, Cs.index))
                          }

                          function zs(ss, Cs) {
                            return ss.index > 0 && new RegExp(`[${Cs}]`).test(ss.input[ss.index - 1])
                          }

                          function hs(ss, Cs, ts) {
                            return function(ss) {
                              return void 0 !== ss && "function" !== typeof ss
                            }(ts) ? function(ss, Cs, ts) {
                              const ks = Cs.flags.replace(/[gy]/g, ""),
                                os = new RegExp(`[^${ts}](?:${Cs.source})`, `${ks}g`),
                                Es = [],
                                Ps = ts => {
                                  const ks = ts.index + ts[0].length;
                                  return ("" === ts[0] ? Ds(ss, Cs, ks) : ks) - 1
                                },
                                Os = new RegExp(`(?:${Cs.source})`, `${ks}y`).exec(ss);
                              if (Os) {
                                if (Es.push(Os), !Cs.global) return Es;
                                os.lastIndex = Ps(Os)
                              }
                              for (let zs = os.exec(ss); zs; zs = os.exec(ss)) {
                                const ts = Ds(ss, Cs, zs.index) - zs.index;
                                if (zs[0] = zs[0].slice(ts), zs.index += ts, Es.push(zs), !Cs.global) break;
                                os.lastIndex = Ps(zs)
                              }
                              return Es
                            }(ss, Cs, ts.notAfter) : function(ss, Cs, ts) {
                              const ks = new RegExp(Cs.source, `${Cs.flags.replace(/[gy]/g,"")}g`),
                                os = [];
                              for (let Es = ks.exec(ss); Es; Es = ks.exec(ss))
                                if (!ts || ts(Es)) {
                                  if (os.push(Es), !Cs.global) break;
                                  "" === Es[0] && (ks.lastIndex = Ds(ss, Cs, ks.lastIndex))
                                } else ks.lastIndex = Ds(ss, Cs, Es.index);
                              return os
                            }(ss, Cs, ts)
                          }

                          function ps(ss, Cs, ts, ks) {
                            let os = "",
                              Es = 0;
                            for (const Ps of hs(ss, Cs, ts)) os += ss.slice(Es, Ps.index) + ks(Ps), Es = Ps.index + Ps[0].length;
                            return os + ss.slice(Es)
                          }

                          function xs(ss, Cs, ts) {
                            const ks = [];
                            let os = 0;
                            for (const Es of hs(ss, Cs, ts)) ks.push(ss.slice(os, Es.index)), os = Es.index + Es[0].length;
                            return [...ks, ss.slice(os)]
                          }

                          function Ds(ss, Cs, ts) {
                            var ks;
                            return ts + (Cs.unicode && (null !== (ks = ss.codePointAt(ts)) && void 0 !== ks ? ks : 0) > 65535 ? 2 : 1)
                          }
                        }, 6716: (ss, Cs, ts) => {
                          ts.d(Cs, {
                            e: () => os,
                            f: () => ks,
                            g: () => Es,
                            h: () => zs,
                            l: () => Ps
                          });
                          const ks = ["sine", "triangle", "square", "sawtooth"],
                            os = 55,
                            Es = {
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

                          function Ps(ss) {
                            return "string" !== typeof ss ? ss : Object.hasOwn(Es, ss) ? Es[ss] : null
                          }

                          function Os(ss, Cs, ts) {
                            return Math.min(ts, Math.max(Cs, ss))
                          }

                          function zs(ss) {
                            const Cs = Os(ss.durationMs, 10, 500),
                              ts = Os(ss.attackMs, 0, Cs),
                              {
                                intonation: os
                              } = ss;
                            return {
                              waveform: ks.includes(ss.waveform) ? ss.waveform : "sine",
                              pitchHz: Os(ss.pitchHz, 20, 4e3),
                              glideSemitones: Os(ss.glideSemitones, -24, 24),
                              durationMs: Cs,
                              attackMs: ts,
                              releaseMs: Os(ss.releaseMs, 0, Cs - ts),
                              lowpassHz: null === ss.lowpassHz ? null : Os(ss.lowpassHz, 20, 2e4),
                              volume: Os(ss.volume, 0, 2),
                              intonation: {
                                variationSemitones: Os(os.variationSemitones, 0, 6),
                                declineSemitones: Os(os.declineSemitones, 0, 12),
                                questionRiseSemitones: Os(os.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: Os(os.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: Os(ss.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const ss in modules) Object.freeze(modules[ss]);