export const id = 95;
export const ids = [95, 111];
export const modules = {
    5958: (ss, Qs, fs) => {
      fs.d(Qs, {
        c: () => Ms,
        f: () => ys
      });
      var Ts = fs(1165),
        ws = fs.n(Ts),
        Ds = fs(53),
        Ks = fs(1260),
        ls = fs(5967),
        Fs = fs(2118),
        vs = fs(3519),
        Us = fs(5969),
        Hs = fs(1357);
      const as = new WeakMap;
      let Bs = 0;

      function Os(ss) {
        let Qs = as.get(ss);
        return void 0 === Qs && (Qs = Bs++, as.set(ss, Qs)), Qs
      }

      function As(ss) {
        let {
          piece: Qs
        } = ss;
        return "space" === Qs.kind ? (0, Hs.jsx)(Hs.Fragment, {
          children: Qs.text
        }) : (0, Hs.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${Qs.delayMs}ms`
          },
          children: (0, Hs.jsx)(ls.d, {
            text: "icon" === Qs.kind ? `[[${Qs.icon}]]` : Qs.text
          })
        })
      }

      function Ms(ss) {
        let {
          display: Qs
        } = ss;
        const {
          selectedLanguage: fs
        } = (0, Ks.D)(), Ts = (0, Ds.useMemo)((() => (0, Us.e)((0, Us.g)(Qs).plan.pieces)), [Qs, fs.code]);
        return (0, Hs.jsxs)("div", {
          className: ws()("Dialogue", {
            DialogueAnimateIn: !1 !== Qs.animateIn
          }),
          children: [Qs.speakerName && (0, Hs.jsx)(Fs.e, {
            text: Qs.speakerName,
            className: "DialogueSpeaker"
          }), (0, Hs.jsx)("p", {
            className: "DialogueLine",
            children: Ts.map(((ss, Qs) => 1 === ss.length && "space" === ss[0].kind ? ss[0].text : (0, Hs.jsx)("span", {
              className: "DialogueGlue",
              children: ss.map(((ss, Qs) => (0, Hs.jsx)(As, {
                piece: ss
              }, Qs)))
            }, Qs)))
          })]
        })
      }
      const ys = (0, Ds.memo)((function() {
        const ss = (0, vs.i)("dialogue");
        return (0, Hs.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: ss && (0, Hs.jsx)(Ms, {
            display: ss
          }, Os(ss))
        })
      }))
    },
    5838: (ss, Qs, fs) => {
        fs.r(Qs), fs.d(Qs, {
          default: () => wK
        });
        var Ts = fs(53),
          ws = fs(1165),
          Ds = fs.n(ws),
          Ks = fs(1678),
          ls = fs(1685),
          Fs = fs(20),
          vs = fs(73),
          Us = fs(5845),
          Hs = fs(5859),
          as = fs(5863),
          Bs = fs(5364),
          Os = fs(1357);
        const As = "/textures/docs/icons";

        function Ms(ss) {
          let {
            name: Qs,
            isTinted: fs,
            className: Ts,
            style: ws
          } = ss;
          const Ks = `${As}/${Qs}.png`;
          return fs ? (0, Os.jsxs)("span", {
            className: Ds()("DocsPixelIcon", "Tinted", Ts),
            "aria-hidden": "true",
            style: ws,
            children: [(0, Os.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${Ks}")`,
                WebkitMaskImage: `url("${Ks}")`
              }
            }), (0, Os.jsx)("img", {
              src: Ks,
              alt: ""
            })]
          }) : (0, Os.jsx)("img", {
            className: Ds()("DocsPixelIcon", Ts),
            src: Ks,
            alt: "",
            "aria-hidden": "true",
            style: ws
          })
        }
        const ys = 1500;

        function es() {
          const [ss, Qs] = (0, Ts.useState)(null);
          (0, Ts.useEffect)((() => {
            if (null === ss) return;
            const fs = setTimeout((() => {
              Qs(null)
            }), ys);
            return () => {
              clearTimeout(fs)
            }
          }), [ss]);
          return [ss, ss => {
            (0, Bs.d)(ss).then((() => {
              Qs({
                text: ss,
                failed: !1
              })
            }), (fs => {
              console.error("Could not copy to the clipboard", fs), Qs({
                text: ss,
                failed: !0
              })
            }))
          }]
        }

        function ns(ss) {
          let {
            text: Qs,
            label: fs,
            className: Ts
          } = ss;
          const [ws, Ks] = es(), ls = !1 === (null === ws || void 0 === ws ? void 0 : ws.failed);
          return (0, Os.jsxs)("button", {
            type: "button",
            className: Ds()("DocsCopyButton", Ts, {
              Copied: ls
            }),
            title: "Copy to clipboard",
            "aria-label": fs ? void 0 : `Copy ${Qs}`,
            onClick: ss => {
              ss.stopPropagation(), Ks(Qs)
            },
            children: [(0, Os.jsx)(Ms, {
              name: ls ? "check" : "copy"
            }), fs && (0, Os.jsx)("span", {
              children: ls ? "Copied" : null !== ws && void 0 !== ws && ws.failed ? "Copy failed" : fs
            })]
          })
        }
        Us.c.registerLanguage("javascript", Hs.e), Us.c.registerLanguage("typescript", as.c);
        const Ns = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          cs = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          Gs = 24;

        function Cs(ss) {
          let {
            code: Qs,
            lang: fs,
            compact: ws = !1
          } = ss;
          const Ks = (0, Ts.useMemo)((() => function(ss, Qs) {
              const fs = Ns[Qs];
              return fs ? Us.c.highlight(ss, {
                language: fs
              }).value : ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(Qs, fs)), [Qs, fs]),
            ls = Qs.split("\n").length,
            Fs = !ws && ls > Gs + 6,
            [vs, Hs] = (0, Ts.useState)(!1),
            as = Ns[fs];
          return (0, Os.jsxs)("div", {
            className: Ds()("DocsCodeBlock", {
              Compact: ws,
              Collapsed: Fs && !vs
            }),
            children: [!ws && (0, Os.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Os.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: as ? cs[as] : "Text"
              }), (0, Os.jsx)(ns, {
                text: Qs,
                label: "Copy"
              })]
            }), (0, Os.jsx)("pre", {
              children: (0, Os.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: Ks
                }
              })
            }), Fs && (0, Os.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": vs,
              onClick: () => {
                Hs(!vs)
              },
              children: [(0, Os.jsx)(Ms, {
                name: vs ? "chevron-up" : "chevron-down"
              }), vs ? "Show less" : `Show all ${ls} lines`]
            })]
          })
        }
        var ks = fs(5867);
        var hs = fs(5871);
        const Zs = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function Ls(ss) {
          const Qs = new Map;
          let fs, Ts = [],
            ws = !1;
          const Ds = () => {
            fs && Qs.set(fs.name, fs.lines.join("\n").trimEnd())
          };
          for (const Ks of ss.split("\n")) {
            const ss = Ks.match(Zs);
            ws || Ks.startsWith("/*") ? (ws || (Ds(), fs = void 0), Ts.push(Ks), ws = !Ks.includes("*/")) : ss ? (Ds(), fs = {
              name: ss[1],
              lines: [...Ts, Ks]
            }, Ts = []) : fs && (Ks.startsWith(" ") || Ks.startsWith("\t") || /^[}\])|]/.test(Ks)) ? fs.lines.push(Ks) : fs && "" !== Ks.trim() && (Ds(), fs = void 0)
          }
          return Ds(), Qs
        }

        function ds(ss) {
          return "methods" === ss || "callbacks" === ss || "settings" === ss
        }
        const ts = {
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
              setterSnippet: (ss, Qs) => `api.setClientOption(playerId, "${ss}", ${Qs})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (ss, Qs) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${ss}", ${Qs})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (ss, Qs) => `api.setMobSetting(mobId, "${ss}", ${Qs})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (ss, Qs) => `api.setVehicleSetting(vehicleId, "${ss}", ${Qs})`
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
          rs = {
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

        function us(ss) {
          return ss.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function Is(ss) {
          let Qs = !1;
          return ss.split("\n").map((ss => (ss.startsWith("```") && (Qs = !Qs), !Qs && /^#{3,} /.test(ss) ? ss.slice(1) : ss))).join("\n")
        }

        function ps(ss) {
          return "readme" === ss ? "getting-started" : us(ss)
        }
        const xs = "## Glossary of Referenced Types";
        const qs = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...hs.b.flatMap((ss => {
            const Qs = {
              id: ss.id,
              slug: ps(ss.id),
              title: ss.title,
              markdown: ss.content,
              ...ts[ss.id]
            };
            if ("readme" === ss.id) return function(ss) {
              const Qs = ss.markdown.indexOf(xs),
                fs = ss.markdown.indexOf("\n```", Qs),
                Ts = ss.markdown.indexOf("\n```", fs + 1);
              if (-1 === Qs || -1 === fs || -1 === Ts) throw new Error(`Getting started has no "${xs}" section with a code block`);
              const ws = ss.markdown.slice(Qs + 31, fs).trim(),
                Ds = [...Ls(ss.markdown.slice(ss.markdown.indexOf("\n", fs + 1) + 1, Ts))].map((ss => {
                  let [Qs, fs] = ss;
                  return `## ${Qs}\n\n\`\`\`ts\n${fs}\n\`\`\`\n`
                })),
                Ks = ss.markdown.slice(ss.markdown.indexOf("\n", Ts + 1) + 1);
              return [{
                ...ss,
                markdown: `${ss.markdown.slice(0,Qs)}${Ks}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${ws}\n\n${Ds.join("\n")}`
              }]
            }(Qs);
            if ("howTo" === ss.id) {
              const {
                parent: ss,
                guides: fs
              } = function(ss) {
                const [Qs, ...fs] = ss.markdown.split(/^(?=## )/m), Ts = [Qs], ws = [];
                for (const Ks of fs) {
                  var Ds;
                  const Qs = Ks.indexOf("\n"),
                    fs = Ks.slice(3, Qs).trim(),
                    ls = Ks.slice(Qs + 1);
                  if (!ls.includes("```")) {
                    Ts.push(Ks);
                    continue
                  }
                  const Fs = null !== (Ds = rs[fs]) && void 0 !== Ds ? Ds : {
                    icon: "lightbulb",
                    summary: `How to use ${fs.toLowerCase()} in World Code.`
                  };
                  ws.push({
                    id: `${ss.id}${fs.split(/[^A-Za-z0-9]+/).map((ss=>ss.charAt(0).toUpperCase()+ss.slice(1))).join("")}`,
                    slug: `${ss.slug}-${us(fs)}`,
                    title: fs,
                    layout: "article",
                    sourceAnchor: (0, ks.w)(fs),
                    markdown: `# ${fs}\n\n${Is(ls)}`,
                    ...Fs
                  })
                }
                return {
                  parent: {
                    ...ss,
                    markdown: Ts.join(""),
                    childPageIds: ws.map((ss => ss.id))
                  },
                  guides: ws
                }
              }(Qs);
              return [ss, ...fs]
            }
            return [Qs]
          }))],
          ms = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...qs.filter((ss => void 0 !== ss.sourceAnchor)).map((ss => ss.id))]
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

        function is(ss) {
          return qs.find((Qs => Qs.id === ss))
        }
        const Vs = new Map;

        function Es(ss) {
          let Qs = Vs.get(ss.id);
          return Qs || (Qs = (0, ks.z)(ss.markdown, "changelog" === ss.layout ? 3 : 2), Vs.set(ss.id, Qs)), Qs
        }

        function zs(ss, Qs) {
          return Es(ss).sections.some((ss => ss.heading.anchor === Qs || ss.blocks.some((ss => "heading" === ss.kind && ss.anchor === Qs))))
        }

        function Ys(ss) {
          const [Qs, ...fs] = ss.replace(/^#/, "").split("-"), Ts = qs.find((ss => ss.id === Qs));
          if (!Ts) return null;
          const ws = fs.length > 0 ? (0, ks.w)(fs.join("-")) : "";
          for (const Ks of null !== (Ds = Ts.childPageIds) && void 0 !== Ds ? Ds : []) {
            var Ds;
            const ss = is(Ks);
            if (ss.sourceAnchor === ws) return {
              page: ss,
              anchor: ""
            };
            if (zs(ss, ws)) return {
              page: ss,
              anchor: ws
            }
          }
          return {
            page: Ts,
            anchor: ws
          }
        }
        const gs = {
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

        function bs(ss, Qs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Ts = Qs.slug ? `${ss}/${Qs.slug}` : ss;
          return fs ? `${Ts}#${fs}` : Ts
        }
        var Ws = fs(5888);
        const Xs = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          Rs = new Set(["GameApi", "Console", "_TypeOf"]),
          Ps = 4;

        function os(ss) {
          let Qs = ss.length;
          for (; Qs > 0 && "" === ss[Qs - 1].trim();) Qs--;
          return ss.slice(0, Qs)
        }

        function Ss(ss) {
          var Qs;
          const fs = os(ss);
          if (null === (Qs = fs.at(-1)) || void 0 === Qs || !Qs.trimEnd().endsWith("*/")) return {
            lines: fs,
            doc: ""
          };
          const Ts = fs.findLastIndex((ss => ss.startsWith("/**")));
          return -1 === Ts ? {
            lines: fs,
            doc: ""
          } : {
            lines: os(fs.slice(0, Ts)),
            doc: fs.slice(Ts).join("\n")
          }
        }

        function sQ(ss) {
          var Qs;
          const fs = ss.split("\n"),
            Ts = fs.flatMap(((ss, Qs) => Xs.test(ss) ? [Qs] : []));
          let ws = Ss(fs.slice(0, null !== (Qs = Ts[0]) && void 0 !== Qs ? Qs : fs.length)).doc;
          return Ts.map(((ss, Qs) => {
            var Ds;
            const Ks = Ss(fs.slice(ss, null !== (Ds = Ts[Qs + 1]) && void 0 !== Ds ? Ds : fs.length)),
              ls = {
                name: fs[ss].match(Xs)[1],
                doc: ws,
                lines: Ks.lines
              };
            return ws = Ks.doc, ls
          }))
        }

        function QQ(ss) {
          var Qs;
          const fs = ss.match(/^readonly \[([\s\S]*)\]$/);
          return fs ? null !== (Qs = fs[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== Qs ? Qs : [] : null
        }

        function fQ(ss) {
          if (!ss.startsWith("{") || !ss.endsWith("}")) return null;
          const Qs = {
              keys: [],
              values: []
            },
            fs = ss => {
              const fs = ss.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              fs && (Qs.keys.push(fs[1].startsWith('"') ? fs[1] : `"${fs[1]}"`), Qs.values.push(fs[2].trim()))
            };
          let Ts = 0,
            ws = "";
          for (const Ds of ss.slice(1, -1)) "{[(".includes(Ds) ? Ts++ : "}])".includes(Ds) && Ts--, ";" === Ds && 0 === Ts ? (fs(ws), ws = "") : ws += Ds;
          return fs(ws), Qs
        }

        function TQ(ss) {
          return ss.length > Ps ? `\n\t| ${ss.join("\n\t| ")}` : ss.join(" | ")
        }

        function wQ(ss, Qs) {
          const fs = function(ss, Qs) {
            return ss.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((ss, fs) => {
              var Ts;
              const ws = null === (Ts = Qs.get(fs)) || void 0 === Ts ? void 0 : Ts.object;
              return ws ? TQ(ws.values) : ss
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((ss, fs) => {
              var Ts, ws;
              const Ds = null === (Ts = Qs.get(fs)) || void 0 === Ts || null === (ws = Ts.object) || void 0 === ws ? void 0 : ws.values.map(QQ);
              return null !== Ds && void 0 !== Ds && Ds.every((ss => null !== ss)) ? TQ([...new Set(Ds.flat())]) : ss
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((ss, fs) => {
              var Ts;
              const ws = null === (Ts = Qs.get(fs)) || void 0 === Ts ? void 0 : Ts.members;
              return ws ? TQ(ws) : ss
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((ss, fs) => {
              var Ts;
              const ws = null === (Ts = Qs.get(fs)) || void 0 === Ts ? void 0 : Ts.object;
              return ws ? TQ(ws.keys) : ss
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((ss, fs) => {
              var Ts, ws;
              return null !== (Ts = null === (ws = Qs.get(fs)) || void 0 === ws ? void 0 : ws.text) && void 0 !== Ts ? Ts : ss
            }))
          }(ss.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), Qs);
          return [ss.doc, fs].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function DQ(ss) {
          const Qs = sQ(ss),
            fs = function(ss) {
              const Qs = new Map,
                fs = ss.find((ss => "_TypeOf" === ss.name));
              let Ts = null;
              const ws = () => {
                if (Ts) {
                  const ss = Ts.lines.join("\n");
                  Qs.set(Ts.name, {
                    text: ss,
                    members: QQ(ss),
                    object: fQ(ss)
                  })
                }
              };
              for (const Ds of fs.lines.slice(1, -1)) {
                const ss = Ds.match(/^\t([\w$]+): (.+)$/);
                ss ? (ws(), Ts = {
                  name: ss[1],
                  lines: [ss[2]]
                }) : Ts && Ts.lines.push(Ds.replace(/^\t/, ""))
              }
              return ws(), Qs
            }(Qs),
            Ts = new Map;
          for (const ws of Qs) Rs.has(ws.name) || Ts.has(ws.name) || Ts.set(ws.name, wQ(ws, fs));
          return Ts
        }
        let KQ, lQ, FQ;

        function vQ() {
          return lQ ??= function(ss) {
            const Qs = sQ(ss).find((ss => "GameApi" === ss.name)),
              fs = new Map,
              Ts = Qs.lines;
            for (let Ds = 0; Ds < Ts.length; Ds++) {
              var ws;
              if (!Ts[Ds].trimStart().startsWith("/**")) continue;
              const ss = Ds;
              for (; Ds < Ts.length && !Ts[Ds].includes("*/");) Ds++;
              const Qs = null === (ws = Ts[Ds + 1]) || void 0 === ws ? void 0 : ws.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!Qs) continue;
              let Ks = null;
              const ls = [];
              let Fs = "description",
                vs = !1;
              for (const fs of Ts.slice(ss, Ds + 1).join("\n").split("\n").map((ss => ss.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const ss = fs.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                ss ? (Ks = ss[1].trim(), Fs = "deprecation") : fs.startsWith("@") ? (Fs = "otherTag", vs = !0) : "" === fs.trim() ? vs || (Fs = "description", ls.push(fs)) : "deprecation" !== Fs || /^[A-Z]/.test(fs.trim()) ? "otherTag" !== Fs && (Fs = "description", ls.push(fs)) : Ks = `${Ks} ${fs.trim()}`.trim()
              }
              fs.set(Qs[1], {
                deprecation: Ks,
                description: ls.join("\n").trim()
              })
            }
            return fs
          }(Ws.default), lQ
        }

        function UQ() {
          if (!FQ) {
            FQ = new Map;
            for (const ss of qs) {
              const Qs = (0, ks.x)(Es(ss)).flatMap((ss => ss.blocks));
              for (const ss of (0, ks.p)(Qs))
                if ("ts" === ss.lang || "typescript" === ss.lang)
                  for (const [Qs, fs] of Ls(ss.code)) FQ.set(Qs, fs)
            }
            for (const [ss, Qs] of(KQ ??= DQ(Ws.default), KQ)) FQ.has(ss) || FQ.set(ss, Qs)
          }
          return FQ
        }
        const HQ = {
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
        let aQ;

        function BQ() {
          if (!aQ) {
            aQ = new Map;
            for (const ss of qs)
              if (ds(ss.layout))
                for (const Qs of Es(ss).sections) aQ.has(Qs.heading.text) || aQ.set(Qs.heading.text, {
                  pageId: ss.id,
                  anchor: Qs.heading.anchor
                })
          }
          return aQ
        }

        function OQ(ss) {
          const Qs = ss.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return Qs ? BQ().get(Qs[1]) : void 0
        }
        var AQ = fs(1355);
        const MQ = (0, Ts.createContext)("/docs"),
          yQ = (0, Ts.createContext)(null),
          eQ = (0, Ts.createContext)(!1),
          nQ = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function NQ(ss) {
          const Qs = ss.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return Qs ? Qs[1] : null
        }

        function cQ(ss) {
          let {
            colour: Qs
          } = ss;
          return (0, Os.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: Qs
            },
            "aria-hidden": "true"
          })
        }

        function GQ(ss) {
          const Qs = [];
          let fs = 0;
          for (const Ts of ss.matchAll(nQ)) Qs.push(ss.slice(fs, Ts.index), (0, Os.jsx)(cQ, {
            colour: Ts[0]
          }), Ts[0]), fs = Ts.index + Ts[0].length;
          return Qs.push(ss.slice(fs)), Qs
        }

        function jQ(ss) {
          let {
            href: Qs,
            children: fs
          } = ss;
          const ws = (0, Ts.useContext)(MQ);
          if (Qs.startsWith("#")) {
            const ss = Ys(Qs);
            if (ss) return (0, Os.jsx)(Ks.b, {
              to: bs(ws, ss.page, ss.anchor),
              children: (0, Os.jsx)(eQ.Provider, {
                value: !0,
                children: fs
              })
            })
          }
          return (0, Os.jsx)("a", {
            href: Qs,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Os.jsx)(eQ.Provider, {
              value: !0,
              children: fs
            })
          })
        }

        function CQ(ss) {
          let {
            code: Qs
          } = ss;
          const fs = (0, Ts.useContext)(MQ);
          if ((0, Ts.useContext)(eQ)) return (0, Os.jsx)("code", {
            className: "DocsInlineCode",
            children: Qs
          });
          if (UQ().has(Qs)) return (0, Os.jsx)(LQ, {
            type: Qs
          });
          const ws = OQ(Qs);
          if (ws) return (0, Os.jsx)(Ks.b, {
            className: "DocsInlineCode DocsSymbolLink",
            to: bs(fs, is(ws.pageId), ws.anchor),
            children: Qs
          });
          const Ds = NQ(Qs);
          return (0, Os.jsxs)("code", {
            className: "DocsInlineCode",
            children: [Ds && (0, Os.jsx)(cQ, {
              colour: Ds
            }), Qs]
          })
        }

        function kQ(ss) {
          let {
            text: Qs
          } = ss;
          const fs = [];
          let ws = 0;
          for (const Ts of Qs.matchAll(ks.i)) {
            Ts.index > ws && fs.push(...GQ(Qs.slice(ws, Ts.index)));
            const [, ss, Ds, Ks, ls, Fs] = Ts;
            ss ? fs.push((0, Os.jsx)(CQ, {
              code: (0, ks.r)(ss, Ds)
            })) : Ks ? fs.push((0, Os.jsx)("strong", {
              children: (0, Os.jsx)(kQ, {
                text: Ks
              })
            })) : fs.push((0, Os.jsx)(jQ, {
              href: Fs,
              children: (0, Os.jsx)(kQ, {
                text: ls
              })
            })), ws = Ts.index + Ts[0].length
          }
          return ws < Qs.length && fs.push(...GQ(Qs.slice(ws))), (0, Os.jsx)(Os.Fragment, {
            children: fs.map(((ss, Qs) => (0, Os.jsx)(Ts.Fragment, {
              children: ss
            }, Qs)))
          })
        }
        const hQ = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          ZQ = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function LQ(ss) {
          let {
            type: Qs
          } = ss;
          const fs = UQ(),
            ws = [];
          for (const Ts of Qs.trim().matchAll(hQ)) {
            const [ss, Qs, Ds, Ks, ls] = Ts;
            Qs ? ws.push((0, Os.jsx)("span", {
              className: "DocsTypeString",
              children: ss
            })) : Ds && fs.has(Ds) ? ws.push((0, Os.jsx)(rQ, {
              name: Ds,
              definition: fs.get(Ds)
            })) : Ds ? ws.push((0, Os.jsx)("span", {
              className: ZQ.has(Ds) ? "DocsTypeKeyword" : "DocsTypeName",
              children: ss
            })) : Ks ? ws.push((0, Os.jsx)("span", {
              className: "DocsTypeNumber",
              children: ss
            })) : ls ? ws.push(" ") : ws.push((0, Os.jsx)("span", {
              className: "DocsTypePunctuation",
              children: ss
            }))
          }
          return (0, Os.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: ws.map(((ss, Qs) => (0, Os.jsx)(Ts.Fragment, {
              children: ss
            }, Qs)))
          })
        }
        const dQ = 480,
          tQ = 6;
        let JQ = 0;

        function rQ(ss) {
          let {
            name: Qs,
            definition: fs
          } = ss;
          const ws = (0, Ts.useContext)(MQ),
            Ds = HQ[Qs],
            ls = (0, Ts.useRef)(null),
            Fs = (0, Ts.useRef)(null),
            Us = (0, Ts.useRef)(null),
            [Hs, as] = (0, Ts.useState)(!1),
            [Bs, As] = (0, Ts.useState)(null),
            ys = (0, Ts.useRef)(),
            es = (0, Ts.useContext)(yQ),
            [ns] = (0, Ts.useState)((() => "DocsTypePopover-" + JQ++)),
            Ns = () => {
              clearTimeout(ys.current), as(!0)
            },
            cs = () => {
              clearTimeout(ys.current), ys.current = setTimeout((() => {
                as(!1)
              }), 120)
            };
          return (0, Ts.useEffect)((() => {
            if (!Hs) return;
            const ss = ss => {
              if ("Escape" === ss.key) {
                var Qs, fs;
                if (null !== (Qs = Fs.current) && void 0 !== Qs && Qs.contains(document.activeElement)) null === (fs = ls.current) || void 0 === fs || fs.focus();
                as(!1)
              }
            };
            return document.addEventListener("keydown", ss), () => {
              document.removeEventListener("keydown", ss)
            }
          }), [Hs]), (0, Ts.useEffect)((() => () => {
            clearTimeout(ys.current)
          }), []), (0, Ts.useLayoutEffect)((() => {
            if (!Hs || !ls.current || !Fs.current) return void As(null);
            const ss = ls.current.getBoundingClientRect(),
              Qs = Fs.current.offsetHeight,
              fs = Math.min(dQ, window.innerWidth - 32),
              Ts = Math.min(Math.max(16, ss.left), window.innerWidth - fs - 16),
              ws = ss.bottom + tQ + Qs < window.innerHeight;
            As({
              left: Ts,
              top: ws ? ss.bottom + tQ : Math.max(16, ss.top - tQ - Qs)
            })
          }), [Hs]), (0, Os.jsxs)(Os.Fragment, {
            children: [(0, Os.jsx)("button", {
              type: "button",
              ref: ls,
              className: "DocsTypeLink",
              "aria-expanded": Hs,
              "aria-describedby": Hs ? ns : void 0,
              onMouseEnter: Ns,
              onMouseLeave: cs,
              onFocus: Ns,
              onBlur: cs,
              onKeyDown: ss => {
                "Tab" === ss.key && !ss.shiftKey && Us.current && (ss.preventDefault(), Us.current.focus())
              },
              onClick: Ns,
              children: Qs
            }), Hs && (0, vs.createPortal)((0, Os.jsxs)("span", {
              ref: Fs,
              id: ns,
              className: "DocsTypePopover",
              role: "tooltip",
              style: Bs ? {
                left: Bs.left,
                top: Bs.top,
                maxWidth: dQ
              } : {
                visibility: "hidden"
              },
              onMouseEnter: Ns,
              onMouseLeave: cs,
              onFocus: Ns,
              onBlur: cs,
              children: [(0, Os.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Os.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: Qs
                }), Ds && (0, Os.jsxs)(Ks.b, {
                  ref: Us,
                  className: "DocsTypePopoverLink",
                  to: bs(ws, is(Ds)),
                  onClick: () => {
                    as(!1)
                  },
                  onKeyDown: ss => {
                    if ("Tab" === ss.key) {
                      var Qs;
                      if (ss.preventDefault(), ss.shiftKey || !ls.current || ! function(ss, Qs) {
                          const fs = [...document.querySelectorAll(AQ.b)],
                            Ts = fs.slice(fs.indexOf(ss) + 1).find((ss => ss.getClientRects().length > 0 && !(null !== Qs && void 0 !== Qs && Qs.contains(ss))));
                          return null === Ts || void 0 === Ts || Ts.focus(), void 0 !== Ts
                        }(ls.current, Fs.current)) null === (Qs = ls.current) || void 0 === Qs || Qs.focus();
                      ss.shiftKey || as(!1)
                    }
                  },
                  children: [is(Ds).title, (0, Os.jsx)(Ms, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Os.jsx)(Cs, {
                lang: "ts",
                code: fs,
                compact: !0
              })]
            }), null !== es && void 0 !== es ? es : document.body)]
          })
        }
        var uQ = fs(192),
          IQ = fs(5897),
          pQ = fs(5899),
          xQ = fs(5905);
        const qQ = {
          progressBar: {
            Wf: 30,
            Xf: .075,
            Rf: 5,
            Pf: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            Sf: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            QT: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            fT: !0,
            scale: 3,
            rotation: 15,
            TT: !1
          },
          gravityBar: {
            Wf: 30,
            DT: .25,
            KT: 3,
            lT: .8,
            gravity: 1,
            FT: 1.5,
            vT: 8,
            UT: 4,
            Pf: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            aT: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            AT: 5,
            MT: 1200,
            yT: .15,
            eT: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var mQ = fs(340),
          iQ = fs(2216);

        function VQ(ss) {
          return ss.startsWith("fa-")
        }
        const EQ = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          zQ = {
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

        function YQ(ss) {
          return "string" === typeof ss ? "text" : "entityName" in ss || "translationKey" in ss ? "other" : (0, mQ.Pb)(ss) ? "progressBar" : (0, mQ.Nb)(ss) ? "keyBinding" : "icon" in ss ? "icon" : "str" in ss && "string" === typeof ss.str ? "text" : "other"
        }
        const gQ = [{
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
          bQ = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...gQ],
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
                options: iQ.l
              },
              isRequired: !0
            }, ...gQ],
            other: []
          };

        function WQ(ss) {
          return "string" === typeof ss ? {
            str: ss
          } : ss
        }

        function XQ(ss, Qs) {
          let fs = WQ(ss);
          for (const Ts of Qs) fs = fs && "object" === typeof fs ? fs[Ts] : void 0;
          return fs
        }

        function RQ(ss, Qs, fs) {
          const Ts = (ss, ws) => {
            var Ds;
            const Ks = Qs[ws],
              ls = {
                ...ss
              };
            if (ws === Qs.length - 1) return void 0 === fs ? delete ls[Ks] : ls[Ks] = fs, ls;
            const Fs = Ts(null !== (Ds = ss[Ks]) && void 0 !== Ds ? Ds : {}, ws + 1);
            return 0 === Object.keys(Fs).length ? delete ls[Ks] : ls[Ks] = Fs, ls
          };
          return function(ss) {
            const Qs = Object.keys(ss);
            return "string" === typeof ss.str && 1 === Qs.length ? ss.str : ss
          }(Ts(WQ(ss), 0))
        }

        function PQ(ss, Qs) {
          const fs = YQ(ss),
            Ts = bQ[fs].find((ss => ss.path.join(".") === Qs.join("."))),
            ws = null !== Ts && void 0 !== Ts && Ts.isRequired && "other" !== fs ? XQ(zQ[fs], Qs) : void 0;
          return RQ(ss, Qs, ws)
        }

        function oQ(ss) {
          switch (YQ(ss)) {
            case "text":
              return String(XQ(ss, ["str"]));
            case "icon":
              return String(XQ(ss, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(XQ(ss,["progress"])))}%`;
            case "keyBinding":
              return String(XQ(ss, ["action"]));
            case "other":
              return JSON.stringify(ss)
          }
        }
        const SQ = /^[A-Za-z_$][\w$]*$/;

        function sf(ss) {
          if (Array.isArray(ss)) return `[${ss.map(sf).join(", ")}]`;
          if (ss && "object" === typeof ss) {
            const Qs = Object.entries(ss).map((ss => {
              let [Qs, fs] = ss;
              return `${SQ.test(Qs)?Qs:JSON.stringify(Qs)}: ${sf(fs)}`
            }));
            return 0 === Qs.length ? "{}" : `{ ${Qs.join(", ")} }`
          }
          return JSON.stringify(ss)
        }

        function Qf(ss) {
          const Qs = ss.map(sf),
            fs = `[${Qs.join(", ")}]`;
          return fs.length <= 60 ? fs : `[\n${Qs.map((ss=>`    ${ss},`)).join("\n")}\n]`
        }
        const ff = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Tf(ss) {
          let Qs = "";
          for (let ws = 0; ws < ss.length; ws++) {
            const Ds = ss[ws];
            if ("\\" === Ds) {
              var fs;
              const Ts = null !== (fs = ss[ws + 1]) && void 0 !== fs ? fs : "";
              Qs += "'" === Ts ? "'" : Ds + Ts, ws++
            } else if ('"' === Ds) Qs += '\\"';
            else {
              var Ts;
              Qs += null !== (Ts = ff[Ds]) && void 0 !== Ts ? Ts : Ds
            }
          }
          return `"${Qs}"`
        }

        function wf(ss) {
          if ("string" === typeof ss) return !0;
          if (!ss || "object" !== typeof ss || Array.isArray(ss)) return !1;
          const Qs = ss;
          return "ProgressBar" === Qs.type ? "number" === typeof Qs.progress : "StyledKeyBinding" === Qs.type ? iQ.l.includes(Qs.action) : "string" === typeof Qs.icon || "string" === typeof Qs.str || "string" === typeof Qs.entityName || "string" === typeof Qs.translationKey
        }

        function Df(ss) {
          let Qs;
          try {
            Qs = function(ss) {
              let Qs = "",
                fs = "",
                Ts = 0;
              const ws = () => {
                Qs += fs.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), fs = ""
              };
              for (; Ts < ss.length;) {
                const Ds = ss.slice(Ts).search(/["'`]|\/\//);
                if (-1 === Ds) {
                  fs += ss.slice(Ts);
                  break
                }
                fs += ss.slice(Ts, Ts + Ds);
                const Ks = Ts + Ds,
                  ls = ss[Ks];
                if ("/" === ls) {
                  const Qs = ss.indexOf("\n", Ks);
                  Ts = -1 === Qs ? ss.length : Qs;
                  continue
                }
                if (ws(), "`" === ls) throw new Error("Use quotes rather than template strings.");
                let Fs = Ks + 1;
                for (; Fs < ss.length && ss[Fs] !== ls;) Fs += "\\" === ss[Fs] ? 2 : 1;
                if (Fs >= ss.length) throw new Error("A string is missing its closing quote.");
                const vs = ss.slice(Ks + 1, Fs);
                Qs += Tf(vs), Ts = Fs + 1
              }
              return ws(), JSON.parse(Qs)
            }(ss.trim())
          } catch (Ts) {
            return {
              parts: null,
              error: Ts instanceof SyntaxError ? "This isn't a valid array yet." : Ts.message
            }
          }
          if (!Array.isArray(Qs)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const fs = Qs.findIndex((ss => !wf(ss)));
          return -1 !== fs ? {
            parts: null,
            error: `Part ${fs+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: Qs,
            error: null
          }
        }
        const Kf = 1 / uQ.i.clientTicksPerSecond,
          lf = 700,
          Ff = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          vf = {
            progressBar: qQ.progressBar.Sf,
            timedClick: qQ.timedClick.icon,
            gravityBar: qQ.gravityBar.icon,
            precisionBar: qQ.precisionBar.icon,
            rhythmClick: qQ.rhythmClick.icon
          };

        function Uf(ss) {
          let {
            type: Qs
          } = ss;
          const [fs, ws] = (0, Ts.useState)("ready"), [Ks, ls] = (0, Ts.useState)(1), [Fs, vs] = (0, Ts.useState)(!0), Us = (0, Ts.useRef)(null), Hs = (0, Ts.useRef)(null), as = (0, Ts.useRef)(null), Bs = (0, Ts.useRef)(new Set), As = (0, Ts.useRef)(!1), ys = vf[Qs], es = (0, Ts.useMemo)((() => ({
            getState: () => {
              var ss, Qs;
              return null !== (ss = null === (Qs = as.current) || void 0 === Qs ? void 0 : Qs.getState()) && void 0 !== ss ? ss : Ff
            },
            onFrame: ss => (Bs.current.add(ss), () => {
              Bs.current.delete(ss)
            })
          })), []);
          (0, Ts.useEffect)((() => {
            const ss = Us.current,
              Qs = Hs.current;
            if (!ss || !Qs) return;
            const fs = new ResizeObserver((() => {
              ls(ss.clientWidth / Math.max(1, Qs.offsetWidth))
            }));
            return fs.observe(ss), () => {
              fs.disconnect()
            }
          }), []), (0, Ts.useEffect)((() => {
            var ss;
            if ("playing" !== fs) return;
            let Ts = !1;
            const Ds = new xQ.d[Qs](qQ[Qs], (ss => {
              Ts = !0, vs(!1), ws(ss ? "succeeded" : "failed")
            }), (() => {}));
            as.current = Ds;
            let Ks = 0,
              ls = performance.now(),
              Fs = requestAnimationFrame((function ss(Qs) {
                for (Ks += Math.min(.25, (Qs - ls) / 1e3), ls = Qs; Ks >= Kf && !Ts;) Ks -= Kf, Ds.handleTick(Kf);
                for (const fs of Bs.current) fs();
                Ts || (Fs = requestAnimationFrame(ss))
              }));
            return null === (ss = Us.current) || void 0 === ss || ss.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(Fs), Ds.tearDown(), as.current = null, As.current = !1
            }
          }), [fs, Qs]), (0, Ts.useEffect)((() => {
            if (Fs) return;
            const ss = setTimeout((() => {
              vs(!0)
            }), lf);
            return () => {
              clearTimeout(ss)
            }
          }), [Fs]);
          const ns = ss => {
            var Qs;
            "playing" === fs && As.current !== ss && (As.current = ss, null === (Qs = as.current) || void 0 === Qs || Qs.handleMouseInput(ss))
          };
          return (0, Os.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Os.jsxs)("div", {
              ref: Us,
              className: Ds()("DocsQteStage", {
                Playing: "playing" === fs
              }),
              tabIndex: "playing" === fs ? 0 : -1,
              role: "playing" === fs ? "button" : void 0,
              "aria-label": "playing" === fs ? `${Qs} quick time event: click or press Space` : void 0,
              onPointerDown: ss => {
                0 === ss.button && ns(!0)
              },
              onPointerUp: () => {
                ns(!1)
              },
              onPointerLeave: () => {
                ns(!1)
              },
              onPointerCancel: () => {
                ns(!1)
              },
              onKeyDown: ss => {
                "playing" !== fs || " " !== ss.key && "Enter" !== ss.key || (ss.preventDefault(), ns(!0))
              },
              onKeyUp: ss => {
                "playing" !== fs || " " !== ss.key && "Enter" !== ss.key || ns(!1)
              },
              children: [(0, Os.jsx)("div", {
                ref: Hs,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${Ks})`
                },
                children: "playing" === fs && (0, Os.jsx)(pQ.d.Provider, {
                  value: es,
                  children: (0, Os.jsx)(IQ.d, {
                    qte: {
                      type: Qs,
                      parameters: qQ[Qs]
                    }
                  })
                })
              }), "playing" !== fs && (0, Os.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== fs && (0, Os.jsxs)("div", {
                  className: Ds()("DocsQteResult", "succeeded" === fs ? "Succeeded" : "Failed"),
                  children: [(0, Os.jsx)(Ms, {
                    name: "succeeded" === fs ? "check" : "cross",
                    isTinted: !0
                  }), (0, Os.jsx)("span", {
                    children: "succeeded" === fs ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Os.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !Fs,
                  onClick: () => {
                    ws("playing")
                  },
                  children: [(0, Os.jsx)(Ms, {
                    name: "ready" === fs ? "play" : "replay"
                  }), (0, Os.jsx)("span", {
                    children: "ready" === fs ? `Try ${Qs}` : "Play again"
                  })]
                })]
              })]
            }), ys && !VQ(ys) && (0, Os.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Os.jsx)("code", {
                children: ys
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function Hf(ss) {
          let {
            level: Qs,
            text: fs,
            anchor: Ts,
            className: ws
          } = ss;
          const Ks = `h${Math.min(Qs,6)}`;
          return (0, Os.jsxs)(Ks, {
                id: Ts,
                className: Ds()("DocsHeading", ws),
                children: [(0, Os.jsx)(kQ, {
                      text: fs
                    }), (0, Os.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${Ts}`,
                        "aria-label": `Link to ${fs.replace(/`/g,"")}`,children:"#"})]})}function af(ss){let{items:Qs,ordered:fs}=ss;const Ts=fs?"ol":"ul";return(0,Os.jsx)(Ts,{className:"DocsList",children:Qs.map(((ss,Qs)=>(0,Os.jsxs)("li",{children:[(0,Os.jsx)(kQ,{text:ss.text}),ss.children.length>0&&(0,Os.jsx)(af,{items:ss.children,ordered:fs})]},Qs)))})}function Bf(ss){const Qs=ss[0],fs="paragraph"===(null===Qs||void 0===Qs?void 0:Qs.kind)?Qs.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(fs)?"warning":/^\*\*(tip|prefer)/.test(fs)?"tip":"note"}function Of(ss){let{block:Qs}=ss;switch(Qs.kind){case"heading":return(0,Os.jsx)(Hf,{level:Qs.level,text:Qs.text,anchor:Qs.anchor});case"paragraph":return(0,Os.jsx)("p",{children:(0,Os.jsx)(kQ,{text:Qs.text})});case"code":{const ss="ts"===Qs.lang?function(ss){const Qs=ss.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return Qs&&Object.hasOwn(qQ,Qs[1])?Qs[1]:null}(Qs.code):null;return(0,Os.jsxs)(Os.Fragment,{children:[(0,Os.jsx)(Cs,{code:Qs.code,lang:Qs.lang}),ss&&(0,Os.jsx)(Uf,{type:ss})]})}case"table":return(0,Os.jsx)("div",{className:"DocsTableScroll",children:(0,Os.jsxs)("table",{className:"DocsTable",children:[(0,Os.jsx)("thead",{children:(0,Os.jsx)("tr",{children:Qs.header.map(((ss,Qs)=>(0,Os.jsx)("th",{children:(0,Os.jsx)(kQ,{text:ss})},Qs)))})}),(0,Os.jsx)("tbody",{children:Qs.rows.map(((ss,Qs)=>(0,Os.jsx)("tr",{children:ss.map(((ss,Qs)=>(0,Os.jsx)("td",{children:(0,Os.jsx)(kQ,{text:ss})},Qs)))},Qs)))})]})});case"list":return(0,Os.jsx)(af,{items:Qs.items,ordered:Qs.ordered});case"quote":return(0,Os.jsx)("aside",{className:Ds()("DocsCallout",Bf(Qs.blocks)),children:(0,Os.jsx)(Af,{blocks:Qs.blocks})});case"rule":return(0,Os.jsx)("hr",{className:"DocsRule"})}}function Af(ss){let{blocks:Qs}=ss;return(0,Os.jsx)(Os.Fragment,{children:Qs.map(((ss,Qs)=>(0,Os.jsx)(Of,{block:ss},Qs)))})}var Mf=fs(5874),yf=fs(5882);function ef(ss){return"blocks"===ss||"items"===ss}const nf=new Map;function Nf(ss){let Qs=nf.get(ss);return Qs||(Qs=function(ss){const Qs={entries:[],legend:[],notes:[],examples:[]};let fs=!1;for(const Ds of ss.split(/\r?\n/).slice(1)){if(Ds.startsWith("#")){const ss=Ds.replace(/^# ?/,""),Ts=ss.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);Ts?Qs.legend.push({code:Ts[1],meaning:Ts[2],usage:Ts[3].trim()}):/^Examples:/.test(ss.trim())?fs=!0:fs&&ss.trim()?Qs.examples.push(ss.trim()):ss.trim()&&!/^\s/.test(ss)&&Qs.notes.push(ss.trim());continue}const ss=Ds.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var Ts,ws;ss&&Qs.entries.push({name:ss[1],variants:null!==(Ts=null===(ws=ss[2])||void 0===ws?void 0:ws.split(","))&&void 0!==Ts?Ts:[]})}return Qs}("blocks"===ss?Mf:yf),nf.set(ss,Qs)),Qs}function Gf(ss){let{className:Qs,value:fs,placeholder:Ts,label:ws,onChange:Ds,count:Ks,children:ls}=ss;return(0,Os.jsxs)("div",{className:Qs,children:[(0,Os.jsx)(Ms,{name:"magnifying-glass"}),(0,Os.jsx)("input",{type:"search",value:fs,placeholder:Ts,"aria-label":ws,onChange:ss=>{Ds(ss.target.value)}}),ls,Ks&&(0,Os.jsxs)("span",{className:"DocsFilterCount",children:[Ks.visible," of ",Ks.total]})]})}var jf=fs(1500);function Cf(ss){const Qs=ss.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return Qs?Qs[2]:null}function kf(ss){return"paragraph"===ss.kind&&""===ss.text.trim()}function hf(ss){const Qs={name:ss.heading.text,description:[],params:[],returns:null};let fs="description";for(const ws of ss.blocks)if(!kf(ws))if("heading"===ws.kind&&/^Parameters:?$/.test(ws.text))fs="params";else if("heading"===ws.kind&&/^Returns:?$/.test(ws.text))fs="returns",Qs.returns={type:"",description:[]};else if("params"!==fs||"table"!==ws.kind){if("returns"===fs&&"paragraph"===ws.kind&&""===Qs.returns.type){const ss=Cf(ws.text);if(null!==ss){Qs.returns.type=ss.replaceAll("\\|","|");continue}}"returns"===fs?Qs.returns.description.push(ws):Qs.description.push(ws)}else for(const[ss,fs,Ds]of ws.rows){var Ts;Qs.params.push({name:ss,type:null!==(Ts=Cf(fs))&&void 0!==Ts?Ts:fs,description:null!==Ds&&void 0!==Ds?Ds:""})}return Qs}const Zf=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Lf(ss){return ss.filter((ss=>!kf(ss)))}const df=/^[\w][\w .'&!:()-]*$/,tf=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Jf(ss){var Qs;if("code"===ss.kind&&"text"===ss.lang){const Qs=ss.code.split("\n").map((ss=>ss.trim())).filter(Boolean);return Qs.length>0&&Qs.every((ss=>df.test(ss)))?Qs.map((ss=>({name:ss}))):null}return"paragraph"===ss.kind&&tf.test(ss.text.trim())?[...ss.text.matchAll(/`([ ^ `]+)` / g)].flatMap((ss => ss[1].split(/,\s*/).map((ss => ({
                              name: ss.trim()
                            }))))): "table" === ss.kind && null !== (Qs = ss.header[0]) && void 0 !== Qs && Qs.startsWith("Song") ? ss.rows.map((ss => {
                              let [Qs, fs] = ss;
                              return {
                                name: Qs.replace(/`/g, ""),
                                caption: fs
                              }
                            })) : null
                          }

                          function rf(ss) {
                            const Qs = [];
                            for (const fs of ss) {
                              const ss = Jf(fs),
                                Ts = Qs.at(-1),
                                ws = "table" === fs.kind;
                              ss ? "names" === (null === Ts || void 0 === Ts ? void 0 : Ts.kind) && Ts.isSongs === ws ? Ts.names.push(...ss) : Qs.push({
                                kind: "names",
                                names: ss,
                                isSongs: ws
                              }) : Qs.push({
                                kind: "block",
                                block: fs
                              })
                            }
                            return Qs
                          }
                          const uf = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function If(ss, Qs) {
                            return `${uf[ss]}-${(0,ks.w)(Qs)}`
                          }
                          const pf = new WeakMap;

                          function xf(ss, Qs, fs) {
                            let Ts = pf.get(Qs);
                            if (!Ts) {
                              Ts = new Map;
                              const fs = new Set;
                              for (const ws of (0, ks.x)(Qs)) {
                                const Qs = rf(Lf(ws.blocks)).map((Qs => {
                                  if ("block" === Qs.kind) return Qs;
                                  return {
                                    kind: "names",
                                    names: Qs.names.map((Qs => {
                                      var Ts, Ds;
                                      const Ks = If(ss, Qs.name);
                                      let ls = Ks;
                                      for (let ss = 2; fs.has(ls); ss++) ls = `${Ks}-${ss}`;
                                      return fs.add(ls), {
                                        ...Qs,
                                        anchor: ls,
                                        heading: null !== (Ts = null === (Ds = ws.heading) || void 0 === Ds ? void 0 : Ds.text) && void 0 !== Ts ? Ts : ""
                                      }
                                    })),
                                    isSongs: Qs.isSongs
                                  }
                                }));
                                Ts.set(ws.blocks, Qs)
                              }
                              pf.set(Qs, Ts)
                            }
                            const ws = Ts.get(fs);
                            if (!ws) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return ws
                          }
                          const qf = "/textures/docs/skinPreviews",
                            mf = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Vf = fs(3035),
                            Ef = fs(3052);

                          function zf(ss) {
                            return Object.hasOwn(Vf.h, ss) ? Vf.h[ss] : null
                          }
                          const Yf = {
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
                            blendMode: Ef.g.Standard
                          };

                          function gf(ss, Qs, fs) {
                            return Qs + (fs - Qs) * ss()
                          }

                          function bf(ss, Qs, fs) {
                            return ss + (Qs - ss) * fs
                          }

                          function Wf(ss) {
                            return ss.length > 0 && "timeFraction" in ss[0]
                          }

                          function Xf(ss, Qs) {
                            if (0 === ss.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Wf(ss.colorGradients)) {
                              const fs = ss.colorGradients,
                                {
                                  color: Ts
                                } = fs[Math.floor(Qs() * fs.length) % fs.length];
                              return [{
                                at: 0,
                                colour: [Ts[0] / 255, Ts[1] / 255, Ts[2] / 255, 1]
                              }]
                            }
                            return [...ss.colorGradients].sort(((ss, Qs) => ss.timeFraction - Qs.timeFraction)).map((ss => {
                              var fs, Ts, ws;
                              const Ds = ss.minColor,
                                Ks = null !== (fs = ss.maxColor) && void 0 !== fs ? fs : Ds,
                                ls = Qs(),
                                Fs = [bf(Ds[0], Ks[0], ls) / 255, bf(Ds[1], Ks[1], ls) / 255, bf(Ds[2], Ks[2], ls) / 255, bf(null !== (Ts = Ds[3]) && void 0 !== Ts ? Ts : 1, null !== (ws = Ks[3]) && void 0 !== ws ? ws : 1, ls)];
                              return {
                                at: ss.timeFraction,
                                colour: Fs
                              }
                            }))
                          }

                          function Rf(ss, Qs, fs, Ts) {
                            const ws = gf(Ts, ss.minEmitPower, ss.maxEmitPower),
                              Ds = Qs => gf(Ts, Math.min(ss.dir1[Qs], ss.dir2[Qs]), Math.max(ss.dir1[Qs], ss.dir2[Qs])) * ws,
                              Ks = [...ss.velocityGradients].sort(((ss, Qs) => ss.timeFraction - Qs.timeFraction)).map((ss => ({
                                at: ss.timeFraction,
                                factor: gf(Ts, ss.factor, ss.factor2)
                              })));
                            return {
                              pos: [gf(Ts, Qs[0], fs[0]), gf(Ts, Qs[1], fs[1]), gf(Ts, Qs[2], fs[2])],
                              dir: [Ds(0), Ds(1), Ds(2)],
                              age: 0,
                              life: gf(Ts, ss.minLifeTime, ss.maxLifeTime),
                              size: gf(Ts, ss.minSize, ss.maxSize),
                              colours: Xf(ss, Ts),
                              velocityFactors: Ks
                            }
                          }

                          function Pf(ss, Qs, fs, Ts) {
                            if (Qs < ss[0].at) return fs(Math.min(1, ss.length - 1));
                            for (let ws = 0; ws < ss.length - 1; ws++)
                              if (Qs <= ss[ws + 1].at) {
                                const Ds = ss[ws + 1].at - ss[ws].at;
                                return Ts(fs(ws), fs(ws + 1), Ds > 0 ? (Qs - ss[ws].at) / Ds : 1)
                              } return fs(ss.length - 1)
                          }

                          function of(ss) {
                            return Pf(ss.colours, ss.age / ss.life, (Qs => ss.colours[Qs].colour), ((ss, Qs, fs) => [bf(ss[0], Qs[0], fs), bf(ss[1], Qs[1], fs), bf(ss[2], Qs[2], fs), bf(ss[3], Qs[3], fs)]))
                          }

                          function Sf(ss, Qs, fs) {
                            if (ss.age += fs, ss.age >= ss.life) return !1;
                            const Ts = function(ss) {
                              return 0 === ss.velocityFactors.length ? 1 : Pf(ss.velocityFactors, ss.age / ss.life, (Qs => ss.velocityFactors[Qs].factor), bf)
                            }(ss) * fs;
                            for (let Ds = 0; Ds < 3; Ds++) {
                              var ws;
                              ss.pos[Ds] += ss.dir[Ds] * Ts, ss.dir[Ds] += (null !== (ws = Qs[Ds]) && void 0 !== ws ? ws : 0) * fs
                            }
                            return !0
                          }

                          function sT(ss) {
                            return String(Math.round(1e6 * ss) / 1e6)
                          }

                          function QT(ss) {
                            return `[${ss.map(sT).join(", ")}]`
                          }

                          function fT(ss, Qs) {
                            const fs = `${Qs}    `;
                            return `[\n${(Wf(ss)?ss.map((ss=>{const Qs=[`${fs}    timeFraction: ${sT(ss.timeFraction)},`,`${fs}    minColor: ${QT(ss.minColor)},`];return ss.maxColor&&Qs.push(`${fs}    maxColor: ${QT(ss.maxColor)},`),`${fs}{\n${Qs.join("\n")}\n${fs}},`})):ss.map((ss=>`
                            $ {
                              fs
                            } {
                              color: $ {
                                QT(ss.color)
                              }
                            }, `))).join("\n")}\n${Qs}]`
                          }
                          const TT = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            wT = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const DT = .6;

                          function KT(ss, Qs) {
                            return `${Qs?"song":"sound"}:${ss}`
                          }
                          let lT = {
                              track: null,
                              volume: DT
                            },
                            FT = null,
                            vT = 0,
                            UT = 0;
                          const HT = new Set;

                          function aT(ss) {
                            lT = {
                              ...lT,
                              ...ss
                            }, HT.forEach((ss => {
                              ss()
                            }))
                          }

                          function BT(ss) {
                            lT.track && aT({
                              track: {
                                ...lT.track,
                                ...ss
                              }
                            })
                          }

                          function OT(ss) {
                            const [Qs, fs] = (0, Ts.useState)((() => ss(lT))), ws = (0, Ts.useRef)(ss);
                            return ws.current = ss, (0, Ts.useEffect)((() => {
                              const ss = () => {
                                fs((() => ws.current(lT)))
                              };
                              return HT.add(ss), ss(), () => {
                                HT.delete(ss)
                              }
                            }), []), Qs
                          }

                          function AT() {
                            vT++;
                            const ss = FT;
                            FT = null, null === ss || void 0 === ss || ss.stop()
                          }

                          function MT(ss, Qs) {
                            let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            AT();
                            const ws = vT,
                              {
                                track: Ds
                              } = lT,
                              Ks = Ds && Ds.name === ss && Ds.isSong === Qs ? Ds.duration : 0;
                            UT = Ts, aT({
                              track: {
                                name: ss,
                                isSong: Qs,
                                status: "loading",
                                duration: Ks
                              }
                            }), Promise.all([fs.e(261), fs.e(291)]).then((() => fs(42203))).then((fs => {
                              let {
                                playDocsSound: Ds
                              } = fs;
                              ws === vT && (FT = Ds(ss, Qs, lT.volume, Ts, {
                                onPlay: ss => {
                                  ws === vT && BT({
                                    status: "playing",
                                    duration: ss
                                  })
                                },
                                onEnd: ss => {
                                  var Qs, fs;
                                  ws === vT && (FT = null, ss ? aT({
                                    track: null
                                  }) : (UT = null !== (Qs = null === (fs = lT.track) || void 0 === fs ? void 0 : fs.duration) && void 0 !== Qs ? Qs : 0, BT({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((Qs => {
                              console.error(`Could not play docs sound ${ss}`, Qs), ws === vT && aT({
                                track: null
                              })
                            }))
                          }

                          function yT() {
                            const {
                              track: ss
                            } = lT;
                            if (!ss) return;
                            if ("playing" === ss.status && FT) return UT = FT.oN(), FT.pause(), void BT({
                              status: "paused"
                            });
                            if ("loading" === ss.status) return AT(), void BT({
                              status: "paused"
                            });
                            if (FT) return void FT.resume();
                            const Qs = ss.duration > 0 && UT >= ss.duration - .05;
                            MT(ss.name, ss.isSong, Qs ? 0 : UT)
                          }

                          function eT() {
                            var ss;
                            return FT && "playing" === (null === (ss = lT.track) || void 0 === ss ? void 0 : ss.status) ? FT.oN() : UT
                          }

                          function nT(ss) {
                            var Qs;
                            null === (Qs = FT) || void 0 === Qs || Qs.setVolume(ss), aT({
                              volume: ss
                            })
                          }

                          function NT() {
                            AT(), UT = 0, aT({
                              track: null
                            })
                          }
                          const cT = (0, Ts.createContext)(null);
                          let GT = null;

                          function jT() {
                            const [ss, Qs] = (0, Ts.useState)(null);
                            return (0, Ts.useEffect)((() => {
                              let ss = !1;
                              return GT ??= Promise.all([fs.e(86), fs.e(90), fs.e(87), fs.e(88), fs.e(89), fs.e(213), fs.e(36), fs.e(266)]).then((() => fs(42196))), GT.then((fs => {
                                ss || Qs(fs)
                              }), (ss => {
                                console.error("Could not load the docs gallery's textures", ss), GT = null
                              })), () => {
                                ss = !0
                              }
                            }), []), ss
                          }
                          const CT = 24,
                            kT = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function hT(ss, Qs) {
                            const fs = "skins" === ss ? function(ss, Qs) {
                              const fs = mf.find((Qs => ss.startsWith(Qs.heading)));
                              return fs ? function(ss, Qs) {
                                return `${ss}-${Qs}`
                              }(fs.prefix, Qs) : null
                            }(Qs.heading, Qs.name) : null;
                            return null === fs ? null : `${qf}/${fs}.webp`
                          }

                          function ZT(ss) {
                            let {
                              kind: Qs,
                              entry: fs,
                              assets: ws,
                              renderedUrl: Ks
                            } = ss;
                            const {
                              name: ls
                            } = fs, [Fs, vs] = (0, Ts.useState)(!1);
                            if ("icons" === Qs && VQ(ls)) return (0, Os.jsx)(jf.e, {
                              className: "DocsTileIcon",
                              name: ls
                            });
                            let Us = null;
                            var Hs;
                            if ("icons" === Qs) Us = null !== (Hs = null === ws || void 0 === ws ? void 0 : ws.getIngameIconUrl(ls)) && void 0 !== Hs ? Hs : null;
                            else if ("particles" === Qs) {
                              var as, Bs, As;
                              Us = null !== (as = null === ws || void 0 === ws ? void 0 : ws.getParticleTextureUrl(null !== (Bs = null === (As = zf(ls)) || void 0 === As ? void 0 : As.texture) && void 0 !== Bs ? Bs : ls)) && void 0 !== as ? as : null
                            } else "skins" === Qs && (Us = null !== Ks && void 0 !== Ks ? Ks : kT.test(ls) ? `/textures/charSkins/previews/${ls}_preview.png` : null);
                            return !Us || Fs ? (0, Os.jsx)(Ms, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === Qs ? "person" : "image"
                            }) : (0, Os.jsx)("img", {
                              className: Ds()("DocsTileImage", {
                                Pixelated: "skins" !== Qs
                              }),
                              src: Us,
                              srcSet: Us === Ks ? `${Us} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Us}`), vs(!0)
                              }
                            })
                          }

                          function LT(ss) {
                            let {
                              entry: Qs,
                              isSong: fs
                            } = ss;
                            const Ts = OT((ss => {
                                let {
                                  track: Ts
                                } = ss;
                                return (null === Ts || void 0 === Ts ? void 0 : Ts.name) === Qs.name && Ts.isSong === fs ? Ts.status : null
                              })),
                              ws = null !== Ts && "paused" !== Ts;
                            return (0, Os.jsxs)("button", {
                              type: "button",
                              id: Qs.anchor,
                              className: Ds()("DocsSoundTile", {
                                Playing: ws
                              }),
                              "data-docs-track": KT(Qs.name, fs),
                              "aria-label": ws ? `Pause ${Qs.name}` : `Play ${Qs.name}`,
                              onClick: () => {
                                null !== Ts ? yT() : MT(Qs.name, fs)
                              },
                              children: [(0, Os.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Os.jsx)(Ms, {
                                  name: ws ? "pause" : "play"
                                })
                              }), (0, Os.jsx)("code", {
                                className: "DocsSoundName",
                                children: Qs.name
                              }), Qs.caption && (0, Os.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: Qs.caption
                              })]
                            })
                          }

                          function dT(ss) {
                            let {
                              kind: Qs,
                              names: fs,
                              isSongs: ws
                            } = ss;
                            const Ks = jT(),
                              [ls, Fs] = es(),
                              vs = !1 === (null === ls || void 0 === ls ? void 0 : ls.failed) ? ls.text : null,
                              Us = (0, Ts.useContext)(cT),
                              [Hs, as] = (0, Ts.useState)(""),
                              Bs = Hs.trim().toLowerCase(),
                              As = Bs ? fs.filter((ss => ss.name.toLowerCase().includes(Bs))) : fs;
                            return (0, Os.jsxs)("div", {
                              className: "DocsGallery",
                              children: [fs.length > CT && (0, Os.jsx)(Gf, {
                                className: "DocsGalleryFilter",
                                value: Hs,
                                placeholder: `Filter ${fs.length} names\u2026`,
                                label: "Filter names",
                                onChange: as,
                                count: Bs ? {
                                  visible: As.length,
                                  total: fs.length
                                } : null
                              }), (0, Os.jsx)("div", {
                                className: Ds()("DocsGalleryGrid", `Kind-${Qs}`, {
                                  Songs: ws
                                }),
                                children: As.map((ss => {
                                  if ("sounds" === Qs) return (0, Os.jsx)(LT, {
                                    entry: ss,
                                    isSong: ws
                                  }, ss.anchor);
                                  if (Us && "particles" === Qs && zf(ss.name)) return (0, Os.jsxs)("button", {
                                    type: "button",
                                    id: ss.anchor,
                                    className: Ds()("DocsTile Previewable", {
                                      Copied: vs === ss.name
                                    }),
                                    title: `Play "${ss.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Us(ss.name), Fs(ss.name)
                                    },
                                    children: [(0, Os.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Os.jsx)(ZT, {
                                        kind: Qs,
                                        entry: ss,
                                        assets: Ks,
                                        renderedUrl: null
                                      }), (0, Os.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Os.jsx)(Ms, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Os.jsx)("span", {
                                      className: "DocsTileName",
                                      children: vs === ss.name ? "Copied!" : ss.name
                                    })]
                                  }, ss.anchor);
                                  const fs = hT(Qs, ss);
                                  return (0, Os.jsxs)("button", {
                                    type: "button",
                                    id: ss.anchor,
                                    className: Ds()("DocsTile", {
                                      Copied: vs === ss.name
                                    }),
                                    title: `Copy "${ss.name}"`,
                                    onClick: () => {
                                      Fs(ss.name)
                                    },
                                    children: [(0, Os.jsx)("span", {
                                      className: Ds()("DocsTilePreview", {
                                        Rendered: null !== fs
                                      }),
                                      children: (0, Os.jsx)(ZT, {
                                        kind: Qs,
                                        entry: ss,
                                        assets: Ks,
                                        renderedUrl: fs
                                      })
                                    }), (0, Os.jsx)("span", {
                                      className: "DocsTileName",
                                      children: vs === ss.name ? "Copied!" : ss.name
                                    })]
                                  }, ss.anchor)
                                }))
                              })]
                            })
                          }

                          function tT(ss) {
                            let {
                              kind: Qs,
                              content: fs,
                              blocks: Ts
                            } = ss;
                            return (0, Os.jsx)(Os.Fragment, {
                              children: xf(Qs, fs, Ts).map(((ss, fs) => "block" === ss.kind ? (0, Os.jsx)(Of, {
                                block: ss.block
                              }, fs) : (0, Os.jsx)(dT, {
                                kind: Qs,
                                names: ss.names,
                                isSongs: ss.isSongs
                              }, fs)))
                            })
                          }
                          const JT = [{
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

                          function rT(ss) {
                            let {
                              cards: Qs = JT,
                              label: fs = "Start here"
                            } = ss;
                            const ws = (0, Ts.useContext)(MQ);
                            return (0, Os.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": fs,
                              children: Qs.map((ss => {
                                let {
                                  pageId: Qs,
                                  countNoun: fs
                                } = ss;
                                const Ts = is(Qs);
                                return (0, Os.jsxs)(Ks.b, {
                                  to: bs(ws, Ts),
                                  className: "DocsLandingCard",
                                  children: [(0, Os.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Os.jsx)(Ms, {
                                      name: Ts.icon
                                    })
                                  }), (0, Os.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: Ts.title
                                  }), (0, Os.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: Ts.summary
                                  }), fs && (0, Os.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Es(Ts).sections.length, " ", fs]
                                  })]
                                }, Qs)
                              }))
                            })
                          }
                          const uT = 240;

                          function IT(ss) {
                            let {
                              faces: Qs
                            } = ss;
                            return (0, Os.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Os.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${Qs.top}")`
                                }
                              }), (0, Os.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${Qs.left}")`
                                }
                              }), (0, Os.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${Qs.right}")`
                                }
                              })]
                            })
                          }

                          function pT(ss) {
                            let {
                              src: Qs
                            } = ss;
                            const [fs, ws] = (0, Ts.useState)(!1);
                            return fs ? null : (0, Os.jsx)("img", {
                              src: Qs,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${Qs}`), ws(!0)
                              }
                            })
                          }

                          function xT(ss) {
                            let {
                              kind: Qs
                            } = ss;
                            const fs = Nf(Qs),
                              ws = jT(),
                              Ks = (0, ls.s)(),
                              [Fs, vs] = (0, Ts.useState)(""),
                              [Us, Hs] = (0, Ts.useState)(null),
                              [as, Bs] = (0, Ts.useState)(uT),
                              [As, ys] = (0, Ts.useState)(null),
                              es = (0, Ts.useRef)(null),
                              Ns = Fs.trim().toLowerCase();
                            (0, Ts.useEffect)((() => {
                              const ss = (0, ks.v)(Ks.hash),
                                Ts = fs.entries.find((fs => If(Qs, fs.name) === ss));
                              if (Ts) es.current = Ts.name, vs(Ts.name), Hs(null), ys(Ts.name);
                              else if (null !== es.current) {
                                const ss = es.current;
                                es.current = null, vs((Qs => Qs === ss ? "" : Qs)), ys(null)
                              }
                            }), [fs, Qs, Ks.hash, Ks.key]), (0, Ts.useEffect)((() => {
                              var ss;
                              null !== As && (null === (ss = document.getElementById(If(Qs, As))) || void 0 === ss || ss.scrollIntoView({
                                block: "center"
                              }))
                            }), [Qs, As]);
                            const cs = fs.entries.filter((ss => (!Ns || ss.name.toLowerCase().includes(Ns)) && (!Us || ss.variants.includes(Us))));
                            return (0, Os.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [fs.notes.length > 0 && (0, Os.jsx)("div", {
                                className: "DocsProse",
                                children: fs.notes.map((ss => (0, Os.jsx)("p", {
                                  children: ss
                                }, ss)))
                              }), fs.legend.length > 0 && (0, Os.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, Os.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, Os.jsx)("thead", {
                                    children: (0, Os.jsxs)("tr", {
                                      children: [(0, Os.jsx)("th", {
                                        children: "Code"
                                      }), (0, Os.jsx)("th", {
                                        children: "Variant"
                                      }), (0, Os.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, Os.jsx)("tbody", {
                                    children: fs.legend.map((ss => (0, Os.jsxs)("tr", {
                                      children: [(0, Os.jsx)("td", {
                                        children: (0, Os.jsx)("button", {
                                          type: "button",
                                          className: Ds()("DocsVariantChip", {
                                            Active: Us === ss.code
                                          }),
                                          "aria-pressed": Us === ss.code,
                                          title: `Show only ${Qs} with ${ss.meaning} variants`,
                                          onClick: () => {
                                            Hs(Us === ss.code ? null : ss.code)
                                          },
                                          children: ss.code
                                        })
                                      }), (0, Os.jsx)("td", {
                                        children: ss.meaning
                                      }), (0, Os.jsx)("td", {
                                        children: (0, Os.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: ss.usage
                                        })
                                      })]
                                    }, ss.code)))
                                  })]
                                })
                              }), fs.examples.length > 0 && (0, Os.jsx)(Cs, {
                                lang: "text",
                                code: fs.examples.join("\n")
                              }), (0, Os.jsx)(Gf, {
                                className: "DocsFilterBar",
                                value: Fs,
                                placeholder: `Search ${fs.entries.length} ${Qs}\u2026`,
                                label: `Search ${Qs}`,
                                onChange: ss => {
                                  vs(ss), Bs(uT)
                                },
                                count: Ns || Us ? {
                                  visible: cs.length,
                                  total: fs.entries.length
                                } : null,
                                children: Us && (0, Os.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    Hs(null)
                                  },
                                  children: [Us, " ", (0, Os.jsx)(Ms, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Os.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: cs.slice(0, as).map((ss => {
                                  const fs = "blocks" === Qs ? null === ws || void 0 === ws ? void 0 : ws.getBlockFaces(ss.name) : null,
                                    Ts = ws && !fs ? ws.getItemTextureUrl(ss.name) : null;
                                  return (0, Os.jsxs)("div", {
                                    id: If(Qs, ss.name),
                                    className: Ds()("DocsCatalogueTile", {
                                      Linked: ss.name === As
                                    }),
                                    children: [(0, Os.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [fs && (0, Os.jsx)(IT, {
                                        faces: fs
                                      }), Ts && (0, Os.jsx)(pT, {
                                        src: Ts
                                      })]
                                    }), (0, Os.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: ss.name
                                    }), ss.variants.length > 0 && (0, Os.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: ss.variants.map((ss => (0, Os.jsx)("span", {
                                        children: ss
                                      }, ss)))
                                    }), (0, Os.jsx)(ns, {
                                      text: ss.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ss.name)
                                }))
                              }), cs.length > as && (0, Os.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Bs(cs.length)
                                },
                                children: ["Show all ", cs.length]
                              }), 0 === cs.length && (0, Os.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", Qs, " match."]
                              })]
                            })
                          }
                          var qT = fs(5954),
                            mT = fs(1754);
                          const iT = .95 * qT.d;

                          function VT(ss) {
                            return /^\s*```/.test(ss)
                          }

                          function ET(ss, Qs) {
                            const fs = [
                              []
                            ];
                            let Ts = !1;
                            for (const ws of ss.split("\n")) !Ts && Qs(ws) && fs.at(-1).length > 0 && fs.push([]), VT(ws) && (Ts = !Ts), fs.at(-1).push(ws);
                            return fs.map((ss => ss.join("\n").trim())).filter(Boolean)
                          }

                          function zT(ss, Qs) {
                            const fs = `${"#".repeat(Qs)} `,
                              Ts = [];
                            let ws = !1;
                            for (const Ds of ss.split("\n")) VT(Ds) ? ws = !ws : !ws && Ds.startsWith(fs) && Ts.push(Ds.slice(fs.length).trim());
                            return Ts
                          }

                          function YT(ss) {
                            return ss.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class gT {
                            constructor(ss, Qs) {
                              this.origin = Qs, this.pages = void 0, this.partPaths = new Map;
                              const fs = ss.map((ss => {
                                const Qs = Qs => this.resolveLinks(ss, Qs).length,
                                  fs = function(ss, Qs) {
                                    const fs = ss.map((ss => Qs(ss.markdown) + 2)),
                                      Ts = fs.reduce(((ss, Qs) => ss + Qs), 0),
                                      ws = Ts / Math.ceil(Ts / iT),
                                      Ds = [];
                                    let Ks = 0;
                                    return ss.forEach(((ss, Qs) => {
                                      const Ts = fs[Qs];
                                      (0 === Ds.length || Ks + Ts > iT || Ks + Ts / 2 > ws) && (Ds.push([]), Ks = 0), Ds.at(-1).push(ss), Ks += Ts
                                    })), Ds
                                  }(function(ss, Qs) {
                                    return ET(ss, (ss => ss.startsWith("## "))).flatMap((ss => {
                                      var fs;
                                      const Ts = null !== (fs = zT(ss, 2)[0]) && void 0 !== fs ? fs : "";
                                      if (Qs(ss) <= iT) return [{
                                        markdown: ss,
                                        section: Ts
                                      }];
                                      let ws = !1,
                                        Ds = "";
                                      return ET(ss, (ss => {
                                        const Qs = ws && "" !== ss.trim();
                                        return ws = "" === ss.trim(), Qs
                                      })).map((ss => {
                                        var Qs;
                                        const fs = zT(ss, 3),
                                          ws = ss.startsWith("### ") ? fs[0] : Ds;
                                        return Ds = null !== (Qs = fs.at(-1)) && void 0 !== Qs ? Qs : Ds, {
                                          markdown: ss,
                                          section: Ts || ws
                                        }
                                      }))
                                    }))
                                  }(YT(ss), Qs), Qs);
                                return {
                                  page: ss,
                                  groups: fs.length > 1 ? fs : []
                                }
                              }));
                              for (const {
                                  page: Ts,
                                  groups: ws
                                }
                                of fs) ws.forEach(((ss, Qs) => {
                                const fs = (0, qT.v)(Ts.slug, Qs);
                                for (const ws of ss.flatMap((ss => [...zT(ss.markdown, 2), ...zT(ss.markdown, 3)]))) {
                                  const ss = `${Ts.id}#${(0,ks.w)(ws)}`;
                                  this.partPaths.has(ss) || this.partPaths.set(ss, fs)
                                }
                              }));
                              this.pages = fs.map((ss => {
                                let {
                                  page: Qs,
                                  groups: fs
                                } = ss;
                                return {
                                  page: Qs,
                                  path: (0, qT.t)(Qs.slug),
                                  markdown: `# ${Qs.title}\n\n${this.resolveLinks(Qs,YT(Qs))}\n`,
                                  parts: fs.map(((ss, Ts) => this.renderPart(Qs, ss, Ts, fs.length)))
                                }
                              }))
                            }
                            url(ss) {
                              return `${this.origin}${ss}`
                            }
                            getPage(ss) {
                              return this.pages.find((Qs => Qs.page.id === ss))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((ss => (ss.parts.length > 0 ? ss.parts : [{
                                path: ss.path,
                                label: "",
                                markdown: ss.markdown
                              }]).filter((ss => ss.markdown.length > qT.d))))
                            }
                            markdownUrl(ss, Qs) {
                              const fs = Qs && this.partPaths.get(`${ss.id}#${Qs}`) || (0, qT.t)(ss.slug);
                              return this.url(Qs ? `${fs}#${Qs}` : fs)
                            }
                            resolveLinks(ss, Qs) {
                              return Qs.replace(/\]\((#[^)]+)\)/g, ((Qs, fs) => {
                                var Ts;
                                const ws = null !== (Ts = Ys(fs)) && void 0 !== Ts ? Ts : this.samePageTarget(ss, fs);
                                return ws ? `](${this.markdownUrl(ws.page,ws.anchor)})` : Qs
                              }))
                            }
                            samePageTarget(ss, Qs) {
                              const fs = (0, ks.w)(Qs.slice(1));
                              return zs(ss, fs) ? {
                                page: ss,
                                anchor: fs
                              } : null
                            }
                            renderPart(ss, Qs, fs, Ts) {
                              const ws = function(ss) {
                                  const Qs = ss.map((ss => ss.section)).filter(Boolean);
                                  if (0 === Qs.length) return "";
                                  const fs = Qs[0],
                                    Ts = Qs.at(-1);
                                  return fs === Ts ? fs : `${fs} to ${Ts}`
                                }(Qs),
                                Ds = Qs.map((ss => ss.markdown)).join("\n\n"),
                                Ks = ws ? `It covers ${ws}. ` : "",
                                ls = `Part ${fs+1} of ${Ts} of [${ss.title}](${this.url((0,qT.t)(ss.slug))}). ${Ks}[llms.txt](${this.url(qT.i)}) lists every part.`;
                              return {
                                path: (0, qT.v)(ss.slug, fs),
                                label: ws,
                                markdown: `# ${ss.title}, part ${fs+1} of ${Ts}\n\n${ls}\n\n${this.resolveLinks(ss,Ds)}\n`
                              }
                            }
                            llmsTxt(ss) {
                              const Qs = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${bT(qT.d)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const fs of ms) {
                                Qs.push("", `## ${fs.title}`, "");
                                for (const ss of fs.pageIds) {
                                  const fs = this.getPage(ss),
                                    {
                                      page: Ts,
                                      parts: ws
                                    } = fs,
                                    Ds = `About ${bT(fs.markdown.length)} tokens${ws.length>0?`, in ${ws.length} parts:`:"."}`;
                                  Qs.push(`- [${Ts.title}](${this.url(fs.path)}): ${Ts.summary} ${Ds}`), ws.forEach(((ss, fs) => {
                                    Qs.push(`  - [Part ${fs+1}${ss.label?`: ${ss.label}`:""}](${this.url(ss.path)})`)
                                  }))
                                }
                              }
                              return Qs.push("", "## Optional", "", `- [Every page in one file](${this.url(qT.f)}): About ${bT(ss.length)} tokens, for a model with a large context window.`, ""), Qs.join("\n")
                            }
                            llmsFullTxt() {
                              return ms.flatMap((ss => ss.pageIds.map((ss => this.getPage(ss).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const ss = this.llmsFullTxt(),
                                Qs = this.llmsTxt(ss),
                                fs = new Map([
                                  [qT.o, Qs],
                                  [qT.i, Qs],
                                  [qT.f, ss]
                                ]);
                              for (const Ts of this.pages) {
                                fs.set(Ts.path, Ts.markdown);
                                for (const ss of Ts.parts) fs.set(ss.path, ss.markdown)
                              }
                              return fs
                            }
                          }

                          function bT(ss) {
                            return `${Math.max(1,Math.round(ss/4e3))}K`
                          }
                          let WT = null;

                          function XT() {
                            return WT ??= new gT(qs, mT.d), WT
                          }
                          var RT = fs(5956);
                          const PT = [RT.e, RT.l];

                          function oT(ss) {
                            return XT().getPage(ss.id).parts.length > 0 ? `Read ${qT.k}, then the parts of the Bloxd Code API's ${ss.title} page it lists, so I can ask questions about it.` : `Read ${mT.d}${(0,qT.t)(ss.slug)} so I can ask questions about it. ${RT.k}`
                          }

                          function ST(ss) {
                            let {
                              page: Qs
                            } = ss;
                            const [fs, Ts] = es();
                            return (0, Os.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Os.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  Ts(XT().getPage(Qs.id).markdown)
                                },
                                children: [(0, Os.jsx)(Ms, {
                                  name: !1 === (null === fs || void 0 === fs ? void 0 : fs.failed) ? "check" : "copy"
                                }), (0, Os.jsx)("span", {
                                  children: fs ? fs.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), PT.map((ss => (0, Os.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, RT.b)(ss, oT(Qs)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Os.jsx)(Ms, {
                                  name: "external-link"
                                }), (0, Os.jsxs)("span", {
                                  children: ["Open in ", ss.name]
                                })]
                              }, ss.name)))]
                            })
                          }

                          function sw(ss) {
                            return `#${[0,1,2].map((Qs=>Math.round(Math.min(255,Math.max(0,ss[Qs]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function Qw(ss) {
                            return [parseInt(ss.slice(1, 3), 16), parseInt(ss.slice(3, 5), 16), parseInt(ss.slice(5, 7), 16)]
                          }

                          function fw(ss) {
                            let {
                              label: Qs,
                              min: fs,
                              max: Ts,
                              step: ws,
                              low: Ds,
                              high: Ks,
                              onChange: ls
                            } = ss;
                            return (0, Os.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Os.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Os.jsx)("span", {
                                  children: Qs
                                }), (0, Os.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Ds === Ks ? Ds : `${Ds}\u2013${Ks}`
                                })]
                              }), (0, Os.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Os.jsx)("input", {
                                  type: "range",
                                  min: fs,
                                  max: Ts,
                                  step: ws,
                                  value: Math.min(Ts, Ds),
                                  "aria-label": `Minimum ${Qs.toLowerCase()}`,
                                  onChange: ss => {
                                    const Qs = Number(ss.target.value);
                                    ls(Qs, Math.max(Qs, Ks))
                                  }
                                }), (0, Os.jsx)("input", {
                                  type: "range",
                                  min: fs,
                                  max: Ts,
                                  step: ws,
                                  value: Math.min(Ts, Ks),
                                  "aria-label": `Maximum ${Qs.toLowerCase()}`,
                                  onChange: ss => {
                                    const Qs = Number(ss.target.value);
                                    ls(Math.min(Qs, Ds), Qs)
                                  }
                                })]
                              })]
                            })
                          }

                          function Tw(ss) {
                            let {
                              label: Qs,
                              min: fs,
                              max: Ts,
                              step: ws,
                              value: Ds,
                              onChange: Ks,
                              format: ls = String
                            } = ss;
                            return (0, Os.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Os.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Os.jsx)("span", {
                                  children: Qs
                                }), (0, Os.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: ls(Ds)
                                })]
                              }), (0, Os.jsx)("input", {
                                type: "range",
                                min: fs,
                                max: Ts,
                                step: ws,
                                value: Math.min(Ts, Math.max(fs, Ds)),
                                "aria-label": Qs,
                                onChange: ss => {
                                  Ks(Number(ss.target.value))
                                }
                              })]
                            })
                          }

                          function ww(ss) {
                            let {
                              opts: Qs,
                              onChange: fs
                            } = ss;
                            const Ts = Qs.colorGradients;
                            if (!Wf(Ts)) return (0, Os.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Os.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Os.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Os.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: Ts.map(((ss, Qs) => (0, Os.jsx)("input", {
                                  type: "color",
                                  value: sw(ss.color),
                                  "aria-label": `Colour ${Qs+1}`,
                                  onChange: ss => {
                                    const ws = [...Ts];
                                    ws[Qs] = {
                                      color: Qw(ss.target.value)
                                    }, fs(ws)
                                  }
                                }, Qs)))
                              })]
                            });
                            const ws = (ss, Qs) => {
                              const ws = [...Ts];
                              ws[ss] = Qs, fs(ws)
                            };
                            return (0, Os.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Os.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Os.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, Os.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), Ts.map(((ss, Qs) => {
                                var fs;
                                const Ts = null !== (fs = ss.maxColor) && void 0 !== fs ? fs : ss.minColor;
                                return (0, Os.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Os.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * ss.timeFraction), "%"]
                                  }), (0, Os.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${sw(ss.minColor)}, ${sw(Ts)})`
                                    }
                                  }), (0, Os.jsx)("input", {
                                    type: "color",
                                    value: sw(ss.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*ss.timeFraction)}%`,
                                    onChange: fs => {
                                      ws(Qs, {
                                        ...ss,
                                        minColor: [...Qw(fs.target.value), ss.minColor[3]]
                                      })
                                    }
                                  }), (0, Os.jsx)("input", {
                                    type: "color",
                                    value: sw(Ts),
                                    "aria-label": `Maximum colour at ${Math.round(100*ss.timeFraction)}%`,
                                    onChange: fs => {
                                      ws(Qs, {
                                        ...ss,
                                        maxColor: [...Qw(fs.target.value), Ts[3]]
                                      })
                                    }
                                  })]
                                }, Qs)
                              }))]
                            })
                          }
                          const Dw = [-.5, -.5, -.5],
                            Kw = [.5, .5, .5],
                            lw = [0, 1, 2, 3, 4, 5, 6, 7].map((ss => [1 & ss ? Kw[0] : Dw[0], 2 & ss ? Kw[1] : Dw[1], 4 & ss ? Kw[2] : Dw[2]]));class Fw {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(ss, Qs, fs, Ts) {
                              const ws = Math.round(31 * Qs),
                                Ds = Math.round(31 * fs),
                                Ks = Math.round(31 * Ts),
                                ls = `${ws}|${Ds}|${Ks}`;
                              let Fs = this.tints.get(ss);
                              (!Fs || Fs.size > 2e3) && (Fs = new Map, this.tints.set(ss, Fs));
                              let vs = Fs.get(ls);
                              if (vs) return vs;
                              vs = document.createElement("canvas"), vs.width = ss.naturalWidth || 16, vs.height = ss.naturalHeight || 16;
                              const Us = vs.getContext("2d");
                              return Us ? (Us.imageSmoothingEnabled = !1, Us.drawImage(ss, 0, 0, vs.width, vs.height), Us.globalCompositeOperation = "multiply", Us.fillStyle = `rgb(${ws/31*255}, ${Ds/31*255}, ${Ks/31*255})`, Us.fillRect(0, 0, vs.width, vs.height), Us.globalCompositeOperation = "destination-in", Us.drawImage(ss, 0, 0, vs.width, vs.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), Fs.set(ls, vs), vs
                            }
                          }

                          function vw(ss) {
                            let {
                              opts: Qs,
                              textureUrl: fs,
                              burst: ws,
                              paused: Ds
                            } = ss;
                            const Ks = (0, Ts.useRef)(null),
                              ls = (0, Ts.useRef)(Qs);
                            ls.current = Qs;
                            const Fs = (0, Ts.useRef)(Ds);
                            Fs.current = Ds;
                            const vs = (0, Ts.useRef)(null),
                              Us = (0, Ts.useRef)(null),
                              Hs = (0, Ts.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(ss) {
                                let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const fs = [-.5, -.5, -.5],
                                  Ts = [.5, .5, .5];
                                let ws = .5;
                                for (let Ds = 0; Ds < 40; Ds++) {
                                  const Ds = Rf(ss, fs, Ts, Qs),
                                    Ks = Math.max(Ds.life / 30, .001);
                                  for (; Sf(Ds, ss.gravity, Ks);) ws = Math.max(ws, Math.hypot(Ds.pos[0], Ds.pos[1], Ds.pos[2]) + Ds.size / 2)
                                }
                                return ws
                              }(Qs)))), [Qs]),
                              as = (0, Ts.useRef)(Hs);
                            return as.current = Hs, (0, Ts.useEffect)((() => {
                              if (vs.current = null, !fs) return;
                              const ss = new Image;
                              let Qs = !1;
                              return ss.onload = () => {
                                Qs || (vs.current = ss)
                              }, ss.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${fs}`)
                              }, ss.src = fs, () => {
                                Qs = !0
                              }
                            }), [fs]), (0, Ts.useEffect)((() => {
                              var ss;
                              null === (ss = Us.current) || void 0 === ss || ss.call(Us)
                            }), [Qs, ws]), (0, Ts.useEffect)((() => {
                              const ss = Ks.current,
                                Qs = null === ss || void 0 === ss ? void 0 : ss.getContext("2d");
                              if (!ss || !Qs) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const fs = new Fw;
                              let Ts = [],
                                ws = 0,
                                Ds = -.7,
                                Hs = as.current,
                                Bs = performance.now(),
                                Os = 0,
                                As = !0,
                                Ms = null;
                              const ys = () => {
                                const ss = ls.current,
                                  Qs = Math.min(400, Math.max(0, Math.ceil(ss.manualEmitCount)));
                                Ts = [];
                                for (let fs = 0; fs < Qs; fs++) Ts.push(Rf(ss, Dw, Kw, Math.random));
                                ws = 0
                              };
                              Us.current = ys, ys();
                              const es = Ks => {
                                Os = requestAnimationFrame(es);
                                const Us = Math.min(.05, (Ks - Bs) / 1e3);
                                if (Bs = Ks, !As) return;
                                const ns = window.devicePixelRatio || 1,
                                  Ns = Math.round(ss.clientWidth * ns),
                                  cs = Math.round(ss.clientHeight * ns);
                                if (0 === Ns || 0 === cs) return;
                                ss.width === Ns && ss.height === cs || (ss.width = Ns, ss.height = cs);
                                const Gs = ls.current;
                                null === Ms && (Ds += .18 * Us), Hs += (as.current - Hs) * Math.min(1, 4 * Us);
                                const Cs = .6 * Us;
                                Ts = Ts.filter((ss => Sf(ss, Gs.gravity, Cs))), 0 !== Ts.length || Fs.current || (ws += Us, ws > .6 && ys());
                                const ks = function(ss, Qs, fs, Ts) {
                                  const ws = 3.2 * Ts,
                                    Ds = .44 * Math.min(ss, Qs) * ws / Ts,
                                    Ks = Math.cos(fs),
                                    ls = Math.sin(fs),
                                    Fs = Math.cos(.42),
                                    vs = Math.sin(.42);
                                  return (fs, Ts, Us) => {
                                    const Hs = fs * ls + Us * Ks,
                                      as = ws - (Ts * vs + Hs * Fs);
                                    if (as < .05) return null;
                                    const Bs = Ds / as;
                                    return {
                                      x: ss / 2 + (fs * Ks - Us * ls) * Bs,
                                      y: Qs / 2 - (Ts * Fs - Hs * vs) * Bs,
                                      scale: Bs,
                                      depth: as
                                    }
                                  }
                                }(Ns, cs, Ds, Hs);
                                ! function(ss, Qs, fs, Ts, ws) {
                                  const Ds = ss.createLinearGradient(0, 0, 0, fs);
                                  Ds.addColorStop(0, "#23262d"), Ds.addColorStop(1, "#16181c"), ss.globalCompositeOperation = "source-over", ss.globalAlpha = 1, ss.fillStyle = Ds, ss.fillRect(0, 0, Qs, fs);
                                  const Ks = (Qs, fs) => {
                                      const ws = Ts(Qs[0], Qs[1], Qs[2]),
                                        Ds = Ts(fs[0], fs[1], fs[2]);
                                      ws && Ds && (ss.beginPath(), ss.moveTo(ws.x, ws.y), ss.lineTo(Ds.x, Ds.y), ss.stroke())
                                    },
                                    ls = Math.ceil(ws) + 1,
                                    Fs = Dw[1];
                                  ss.lineWidth = 1, ss.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let vs = -ls; vs <= ls; vs++) Ks([vs + .5, Fs, .5 - ls], [vs + .5, Fs, ls + .5]), Ks([.5 - ls, Fs, vs + .5], [ls + .5, Fs, vs + .5]);
                                  ss.strokeStyle = "rgba(255, 255, 255, 0.28)", ss.setLineDash([4, 4]);
                                  for (const vs of lw)
                                    for (const ss of lw) {
                                      const Qs = [0, 1, 2].filter((Qs => vs[Qs] !== ss[Qs]));
                                      1 === Qs.length && vs[Qs[0]] < ss[Qs[0]] && Ks(vs, ss)
                                    }
                                  ss.setLineDash([])
                                }(Qs, Ns, cs, ks, Hs);
                                const hs = vs.current,
                                  Zs = Ts.map((ss => ({
                                    particle: ss,
                                    at: ks(ss.pos[0], ss.pos[1], ss.pos[2])
                                  }))).filter((ss => null !== ss.at)).sort(((ss, Qs) => Qs.at.depth - ss.at.depth));
                                Qs.imageSmoothingEnabled = !1;
                                for (const ss of function(ss) {
                                    switch (ss) {
                                      case Ef.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case Ef.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case Ef.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case Ef.g.MultiplyAdd:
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
                                  }(Gs.blendMode)) {
                                  Qs.globalCompositeOperation = ss.operation;
                                  for (const {
                                      particle: Ts,
                                      at: ws
                                    }
                                    of Zs) {
                                    const [Ds, Ks, ls, Fs] = of(Ts), vs = Math.max(1, Ts.size * ws.scale);
                                    Qs.globalAlpha = ss.usesAlpha ? Math.min(1, Math.max(0, Fs)) : 1, hs ? Qs.drawImage(fs.get(hs, Ds, Ks, ls), ws.x - vs / 2, ws.y - vs / 2, vs, vs) : (Qs.fillStyle = `rgb(${255*Ds}, ${255*Ks}, ${255*ls})`, Qs.fillRect(ws.x - vs / 2, ws.y - vs / 2, vs, vs))
                                  }
                                }
                                Qs.globalCompositeOperation = "source-over", Qs.globalAlpha = 1
                              };
                              Os = requestAnimationFrame(es);
                              const ns = new IntersectionObserver((ss => {
                                let [Qs] = ss;
                                As = Qs.isIntersecting
                              }));
                              ns.observe(ss);
                              const Ns = Qs => {
                                  Ms = Qs.clientX, ss.setPointerCapture(Qs.pointerId)
                                },
                                cs = ss => {
                                  null !== Ms && (Ds += .01 * (ss.clientX - Ms), Ms = ss.clientX)
                                },
                                Gs = () => {
                                  Ms = null
                                };
                              return ss.addEventListener("pointerdown", Ns), ss.addEventListener("pointermove", cs), ss.addEventListener("pointerup", Gs), ss.addEventListener("pointercancel", Gs), () => {
                                cancelAnimationFrame(Os), ns.disconnect(), Us.current = null, ss.removeEventListener("pointerdown", Ns), ss.removeEventListener("pointermove", cs), ss.removeEventListener("pointerup", Gs), ss.removeEventListener("pointercancel", Gs)
                              }
                            }), []), (0, Os.jsx)("canvas", {
                              ref: Ks,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${Qs.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const Uw = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            Hw = [{
                              mode: Ef.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: Ef.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: Ef.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: Ef.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: Ef.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            aw = (0, Ts.forwardRef)((function(ss, Qs) {
                              var fs, ws;
                              let {
                                textures: Ks
                              } = ss;
                              const ls = jT(),
                                Fs = (0, Ts.useRef)(null),
                                [vs, Us] = (0, Ts.useState)(Yf),
                                [Hs, as] = (0, Ts.useState)("example"),
                                [Bs, As] = (0, Ts.useState)(0),
                                [ys, es] = (0, Ts.useState)(!1),
                                Ns = ss => {
                                  const Qs = "example" === ss ? Yf : zf(ss);
                                  Qs && (Us(Qs), as(ss))
                                };
                              (0, Ts.useImperativeHandle)(Qs, (() => ({
                                preview: ss => {
                                  var Qs;
                                  Ns(ss), null === (Qs = Fs.current) || void 0 === Qs || Qs.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const cs = ss => {
                                  Us({
                                    ...vs,
                                    ...ss
                                  }), as(null)
                                },
                                Gs = function(ss, Qs) {
                                  if (null !== Qs) return `${TT}    presetId: "${Qs}",\n${wT}\n})`;
                                  const fs = ss.velocityGradients.map((ss => `        {\n            timeFraction: ${sT(ss.timeFraction)},\n            factor: ${sT(ss.factor)},\n            factor2: ${sT(ss.factor2)},\n        },`)),
                                    Ts = [`    dir1: ${QT(ss.dir1)},`, `    dir2: ${QT(ss.dir2)},`, wT, `    texture: "${ss.texture}",`, `    minLifeTime: ${sT(ss.minLifeTime)},`, `    maxLifeTime: ${sT(ss.maxLifeTime)},`, `    minEmitPower: ${sT(ss.minEmitPower)},`, `    maxEmitPower: ${sT(ss.maxEmitPower)},`, `    minSize: ${sT(ss.minSize)},`, `    maxSize: ${sT(ss.maxSize)},`, `    manualEmitCount: ${sT(ss.manualEmitCount)},`, `    gravity: ${QT(ss.gravity)},`, `    colorGradients: ${fT(ss.colorGradients,"    ")},`, `    velocityGradients: ${fs.length>0?`[\n${fs.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${sT(ss.blendMode)},`];
                                  return void 0 !== ss.hideDist && Ts.push(`    hideDist: ${sT(ss.hideDist)},`), `${TT}${Ts.join("\n")}\n})`
                                }(vs, null === Hs || "example" === Hs ? null : Hs),
                                ks = Ks.includes(vs.texture) ? Ks : [...Ks, vs.texture];
                              return (0, Os.jsxs)("section", {
                                ref: Fs,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, Os.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, Os.jsxs)("div", {
                                    children: [(0, Os.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, Os.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, Os.jsx)(ns, {
                                    text: Gs,
                                    label: "Copy code"
                                  })]
                                }), (0, Os.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Os.jsx)("button", {
                                    type: "button",
                                    className: Ds()("DocsVariantChip", {
                                      Active: "example" === Hs
                                    }),
                                    onClick: () => {
                                      Ns("example")
                                    },
                                    children: "Example"
                                  }), Uw.filter((ss => null !== zf(ss))).map((ss => (0, Os.jsx)("button", {
                                    type: "button",
                                    className: Ds()("DocsVariantChip", {
                                      Active: Hs === ss
                                    }),
                                    onClick: () => {
                                      Ns(ss)
                                    },
                                    children: ss
                                  }, ss))), (0, Os.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== Hs && void 0 !== Hs ? Hs : "custom",
                                    "aria-label": "Preset",
                                    onChange: ss => {
                                      Ns(ss.target.value)
                                    },
                                    children: [(0, Os.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === Hs && (0, Os.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Vf.d.map((ss => (0, Os.jsx)("option", {
                                      value: ss,
                                      children: ss
                                    }, ss)))]
                                  })]
                                }), (0, Os.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Os.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Os.jsx)(vw, {
                                      opts: vs,
                                      textureUrl: null !== (fs = null === ls || void 0 === ls ? void 0 : ls.getParticleTextureUrl(vs.texture)) && void 0 !== fs ? fs : null,
                                      burst: Bs,
                                      paused: ys
                                    }), (0, Os.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Os.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          As(Bs + 1)
                                        },
                                        children: [(0, Os.jsx)(Ms, {
                                          name: "replay"
                                        }), (0, Os.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Os.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": ys,
                                        onClick: () => {
                                          es(!ys)
                                        },
                                        children: [(0, Os.jsx)(Ms, {
                                          name: ys ? "play" : "pause"
                                        }), (0, Os.jsx)("span", {
                                          children: ys ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, Os.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, Os.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Os.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, Os.jsx)("span", {
                                          children: "Texture"
                                        }), (0, Os.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: vs.texture
                                        })]
                                      }), (0, Os.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: ks.map((ss => {
                                          var Qs;
                                          const fs = null !== (Qs = null === ls || void 0 === ls ? void 0 : ls.getParticleTextureUrl(ss)) && void 0 !== Qs ? Qs : null;
                                          return (0, Os.jsx)("button", {
                                            type: "button",
                                            className: Ds()("DocsParticleTexture", {
                                              Active: vs.texture === ss
                                            }),
                                            title: ss,
                                            "aria-label": ss,
                                            "aria-pressed": vs.texture === ss,
                                            onClick: () => {
                                              cs({
                                                texture: ss
                                              })
                                            },
                                            children: fs ? (0, Os.jsx)("img", {
                                              src: fs,
                                              alt: ""
                                            }) : (0, Os.jsx)(Ms, {
                                              name: "image"
                                            })
                                          }, ss)
                                        }))
                                      })]
                                    }), (0, Os.jsx)(Tw, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: vs.manualEmitCount,
                                      onChange: ss => {
                                        cs({
                                          manualEmitCount: ss
                                        })
                                      }
                                    }), (0, Os.jsx)(fw, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: vs.minLifeTime,
                                      high: vs.maxLifeTime,
                                      onChange: (ss, Qs) => {
                                        cs({
                                          minLifeTime: ss,
                                          maxLifeTime: Qs
                                        })
                                      }
                                    }), (0, Os.jsx)(fw, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: vs.minEmitPower,
                                      high: vs.maxEmitPower,
                                      onChange: (ss, Qs) => {
                                        cs({
                                          minEmitPower: ss,
                                          maxEmitPower: Qs
                                        })
                                      }
                                    }), (0, Os.jsx)(fw, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: vs.minSize,
                                      high: vs.maxSize,
                                      onChange: (ss, Qs) => {
                                        cs({
                                          minSize: ss,
                                          maxSize: Qs
                                        })
                                      }
                                    }), (0, Os.jsx)(Tw, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (ws = vs.gravity[1]) && void 0 !== ws ? ws : 0,
                                      onChange: ss => {
                                        var Qs, fs;
                                        cs({
                                          gravity: [null !== (Qs = vs.gravity[0]) && void 0 !== Qs ? Qs : 0, ss, null !== (fs = vs.gravity[2]) && void 0 !== fs ? fs : 0]
                                        })
                                      }
                                    }), (0, Os.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Os.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, Os.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, Os.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: vs.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: ss => {
                                          cs({
                                            blendMode: Number(ss.target.value)
                                          })
                                        },
                                        children: Hw.map((ss => {
                                          let {
                                            mode: Qs,
                                            label: fs
                                          } = ss;
                                          return (0, Os.jsx)("option", {
                                            value: Qs,
                                            children: fs
                                          }, Qs)
                                        }))
                                      })]
                                    }), (0, Os.jsx)(ww, {
                                      opts: vs,
                                      onChange: ss => {
                                        cs({
                                          colorGradients: ss
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Os.jsx)(Cs, {
                                  code: Gs,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var Bw = fs(5513),
                            Ow = fs(2118);

                          function Aw(ss, Qs) {
                            return ss ? Bw.e.includes(Qs) ? ss.getIngameIconUrl(Qs) : ss.getItemIconUrl(Qs) : null
                          }

                          function Mw(ss) {
                            var Qs, fs, Ts;
                            let {
                              part: ws,
                              assets: Ks
                            } = ss;
                            const ls = Aw(Ks, ws.icon),
                              Fs = null !== (Qs = null === (fs = ws.style) || void 0 === fs ? void 0 : fs.fontSize) && void 0 !== Qs ? Qs : "1.8em",
                              vs = (0, mQ.nc)(ws.style);
                            return (0, Os.jsxs)("span", {
                              className: Ds()("DocsBloxdTextIcon", {
                                Missing: !ls
                              }),
                              style: {
                                width: Fs,
                                height: Fs,
                                opacity: null === (Ts = ws.style) || void 0 === Ts ? void 0 : Ts.opacity
                              },
                              title: ls ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [ls && vs && (0, Os.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: vs,
                                  maskImage: `url("${ls}")`,
                                  WebkitMaskImage: `url("${ls}")`
                                }
                              }), ls ? (0, Os.jsx)("img", {
                                src: ls,
                                alt: "",
                                className: Ds()({
                                  Tinted: vs
                                })
                              }) : (0, Os.jsx)(Ms, {
                                name: "image"
                              })]
                            })
                          }

                          function yw(ss) {
                            let {
                              parts: Qs,
                              className: fs
                            } = ss;
                            const Ts = jT(),
                              ws = [];
                            let Ks = [];
                            const ls = ss => {
                              Ks.length > 0 && (ws.push((0, Os.jsx)(Ow.e, {
                                text: Ks
                              }, `run-${ss}`)), Ks = [])
                            };
                            return Qs.forEach(((ss, Qs) => {
                              "icon" !== YQ(ss) || VQ(ss.icon) ? Ks.push(ss) : (ls(Qs), ws.push((0, Os.jsx)(Mw, {
                                part: ss,
                                assets: Ts
                              }, `icon-${Qs}`)))
                            })), ls(Qs.length), (0, Os.jsx)("div", {
                              className: Ds()("DocsStyledTextPreview", fs),
                              children: ws
                            })
                          }
                          const ew = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let nw = null;

                          function Nw(ss) {
                            if (nw ??= document.createElement("canvas").getContext("2d"), !nw) return "#000000";
                            nw.fillStyle = "#000000", nw.fillStyle = ss;
                            const Qs = nw.fillStyle;
                            return Qs.startsWith("#") ? Qs : "#000000"
                          }

                          function Gw(ss) {
                            let {
                              value: Qs,
                              label: fs,
                              onChange: Ts
                            } = ss;
                            return (0, Os.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Os.jsx)("input", {
                                type: "color",
                                value: Nw(Qs),
                                "aria-label": `${fs} picker`,
                                onChange: ss => {
                                  Ts(ss.target.value)
                                }
                              }), (0, Os.jsx)("input", {
                                type: "text",
                                value: Qs,
                                placeholder: "#ffb914 or gold",
                                "aria-label": fs,
                                spellCheck: !1,
                                onChange: ss => {
                                  Ts(ss.target.value)
                                }
                              })]
                            })
                          }

                          function jw(ss) {
                            let {
                              value: Qs,
                              fontAwesomeIcons: fs,
                              onChange: ws
                            } = ss;
                            const Ks = jT(),
                              [ls, Fs] = (0, Ts.useState)(VQ(Qs) ? "fontAwesome" : "bloxd"),
                              [vs, Us] = (0, Ts.useState)(""),
                              Hs = vs.trim().toLowerCase(),
                              as = "bloxd" === ls ? Bw.e : fs,
                              Bs = Hs ? as.filter((ss => ss.toLowerCase().includes(Hs))) : as;
                            return (0, Os.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Os.jsx)("input", {
                                type: "text",
                                value: Qs,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: ss => {
                                  ws(ss.target.value)
                                }
                              }), (0, Os.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, Os.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((ss => (0, Os.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": ls === ss,
                                    className: Ds()("DocsVariantChip", {
                                      Active: ls === ss
                                    }),
                                    onClick: () => {
                                      Fs(ss)
                                    },
                                    children: "bloxd" === ss ? `Bloxd icons (${Bw.e.length})` : `Font Awesome (${fs.length})`
                                  }, ss))), (0, Os.jsx)("input", {
                                    type: "search",
                                    value: vs,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: ss => {
                                      Us(ss.target.value)
                                    }
                                  })
                                ]
                              }), (0, Os.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [Bs.map((ss => {
                                  const fs = "bloxd" === ls ? Aw(Ks, ss) : null;
                                  return (0, Os.jsx)("button", {
                                    type: "button",
                                    title: ss,
                                    "aria-label": ss,
                                    "aria-pressed": ss === Qs,
                                    className: Ds()("DocsIconPickerOption", {
                                      Active: ss === Qs
                                    }),
                                    onClick: () => {
                                      ws(ss)
                                    },
                                    children: "fontAwesome" === ls ? (0, Os.jsx)(jf.e, {
                                      name: ss
                                    }) : fs ? (0, Os.jsx)("img", {
                                      src: fs,
                                      alt: ""
                                    }) : (0, Os.jsx)(Ms, {
                                      name: "image"
                                    })
                                  }, ss)
                                })), 0 === Bs.length && (0, Os.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", vs, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function Cw(ss) {
                            let {
                              property: Qs,
                              value: fs,
                              fontAwesomeIcons: Ts,
                              onChange: ws
                            } = ss;
                            const {
                              field: Ds,
                              label: Ks
                            } = Qs, ls = ss => "" !== ss || Qs.isRequired ? ss : void 0;
                            switch (Ds.kind) {
                              case "text":
                                return Ds.multiline ? (0, Os.jsx)("textarea", {
                                  value: String(null !== fs && void 0 !== fs ? fs : ""),
                                  rows: 2,
                                  "aria-label": Ks,
                                  onChange: ss => {
                                    ws(ss.target.value)
                                  }
                                }) : (0, Os.jsx)("input", {
                                  type: "text",
                                  value: String(null !== fs && void 0 !== fs ? fs : ""),
                                  "aria-label": Ks,
                                  onChange: ss => {
                                    ws(ls(ss.target.value))
                                  }
                                });
                              case "size":
                                return (0, Os.jsx)("input", {
                                  type: "text",
                                  value: String(null !== fs && void 0 !== fs ? fs : ""),
                                  placeholder: Qs.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": Ks,
                                  spellCheck: !1,
                                  onChange: ss => {
                                    ws(ls(ss.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Os.jsx)(Gw, {
                                  value: String(null !== fs && void 0 !== fs ? fs : ""),
                                  label: Ks,
                                  onChange: ss => {
                                    ws(ls(ss))
                                  }
                                });
                              case "colours": {
                                const ss = Array.isArray(fs) ? fs : [],
                                  Qs = ss => {
                                    ws(ss.length > 0 ? ss : void 0)
                                  };
                                return (0, Os.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [ss.map(((fs, Ts) => (0, Os.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Os.jsx)(Gw, {
                                      value: fs,
                                      label: `${Ks} ${Ts+1}`,
                                      onChange: fs => {
                                        Qs(ss.map(((ss, Qs) => Qs === Ts ? fs : ss)))
                                      }
                                    }), (0, Os.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${Ts+1}`,
                                      onClick: () => {
                                        Qs(ss.filter(((ss, Qs) => Qs !== Ts)))
                                      },
                                      children: (0, Os.jsx)(Ms, {
                                        name: "cross"
                                      })
                                    })]
                                  }, Ts))), (0, Os.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var fs;
                                      Qs([...ss, null !== (fs = ss.at(-1)) && void 0 !== fs ? fs : "#ffffff"])
                                    },
                                    children: [(0, Os.jsx)(Ms, {
                                      name: "plus"
                                    }), 0 === ss.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var Fs;
                                const ss = "number" === typeof fs ? fs : Number(null !== (Fs = Qs.defaultText) && void 0 !== Fs ? Fs : 0);
                                return (0, Os.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Os.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ss,
                                    "aria-label": Ks,
                                    onChange: ss => {
                                      ws(Number(ss.target.value))
                                    }
                                  }), (0, Os.jsx)("output", {
                                    children: ss.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Os.jsxs)("select", {
                                  value: String(null !== fs && void 0 !== fs ? fs : ""),
                                  "aria-label": Ks,
                                  onChange: ss => {
                                    ws(ls(ss.target.value))
                                  },
                                  children: [!Qs.isRequired && (0, Os.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", Qs.defaultText, ")"]
                                  }), Ds.options.map((ss => (0, Os.jsx)("option", {
                                    value: ss,
                                    children: ss
                                  }, ss)))]
                                });
                              case "icon":
                                return (0, Os.jsx)(jw, {
                                  value: String(null !== fs && void 0 !== fs ? fs : ""),
                                  fontAwesomeIcons: Ts,
                                  onChange: ws
                                })
                            }
                          }

                          function kw(ss) {
                            let Qs;
                            try {
                              Qs = JSON.parse(ss)
                            } catch (fs) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${fs.message}`
                              }
                            }
                            return wf(Qs) ? {
                              part: Qs,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function hw(ss) {
                            let {
                              parts: Qs,
                              index: fs,
                              fontAwesomeIcons: ws,
                              onChange: Ds,
                              Bx: Ks,
                              onClose: ls
                            } = ss;
                            const Fs = (0, Ts.useContext)(yQ),
                              Us = (0, Ts.useRef)(null),
                              Hs = Qs[fs],
                              as = YQ(Hs),
                              [Bs, As] = (0, Ts.useState)((() => JSON.stringify(Hs, null, 2))),
                              ys = (0, Ts.useMemo)((() => "other" === as ? kw(Bs).error : null), [as, Bs]);
                            (0, Ts.useEffect)((() => {
                              var ss;
                              null === (ss = Us.current) || void 0 === ss || ss.focus()
                            }), []);
                            const es = (0, Os.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: ss => {
                                ss.target === ss.currentTarget && ls()
                              },
                              children: (0, Os.jsxs)("div", {
                                ref: Us,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${fs+1}: ${EQ[as]}`,
                                tabIndex: -1,
                                onKeyDown: ss => {
                                  "Escape" === ss.key ? (ss.stopPropagation(), ls()) : "Tab" === ss.key && Us.current && function(ss, Qs) {
                                    const fs = Array.from(ss.querySelectorAll(AQ.b)),
                                      Ts = fs[0],
                                      ws = fs.at(-1);
                                    if (!Ts || !ws) return;
                                    const Ds = document.activeElement;
                                    !Qs.shiftKey || Ds !== Ts && Ds !== ss ? Qs.shiftKey || Ds !== ws || (Qs.preventDefault(), Ts.focus()) : (Qs.preventDefault(), ws.focus())
                                  }(Us.current, ss)
                                },
                                children: [(0, Os.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Os.jsxs)("div", {
                                    children: [(0, Os.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", fs + 1]
                                    }), (0, Os.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: EQ[as]
                                    })]
                                  }), (0, Os.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: ls,
                                    children: (0, Os.jsx)(Ms, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Os.jsx)(yw, {
                                  parts: Qs,
                                  className: "DocsTextDialogPreview"
                                }), (0, Os.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === as ? (0, Os.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Os.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Os.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: Bs,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: ss => {
                                        As(ss.target.value);
                                        const Qs = kw(ss.target.value);
                                        null !== Qs.part && Ds(Qs.part)
                                      }
                                    }), ys && (0, Os.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: ys
                                    })]
                                  }) : bQ[as].map((ss => {
                                    const Qs = XQ(Hs, ss.path),
                                      fs = ss.isRequired ? JSON.stringify(PQ(Hs, ss.path)) === JSON.stringify(Hs) : void 0 === Qs;
                                    return (0, Os.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Os.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Os.jsx)("span", {
                                          children: ss.label
                                        }), (0, Os.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: fs,
                                          "aria-label": `Reset ${ss.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Ds(PQ(Hs, ss.path))
                                          },
                                          children: [(0, Os.jsx)(Ms, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Os.jsx)(Cw, {
                                        property: ss,
                                        value: Qs,
                                        fontAwesomeIcons: ws,
                                        onChange: Qs => {
                                          Ds(RQ(Hs, ss.path, Qs))
                                        }
                                      }), !ss.isRequired && (0, Os.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", ss.defaultText]
                                      })]
                                    }, ss.path.join("."))
                                  }))
                                }), (0, Os.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, Os.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: Ks,
                                    children: [(0, Os.jsx)(Ms, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Os.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: ls,
                                    children: "Done"
                                  })]
                                }), (0, Os.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: ew.map((ss => (0, Os.jsx)("option", {
                                    value: ss
                                  }, ss)))
                                })]
                              })
                            });
                            return Fs ? (0, vs.createPortal)(es, Fs) : es
                          }
                          const Zw = [{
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
                            Lw = Object.keys(zQ);

                          function dw(ss) {
                            let {
                              fontAwesomeIcons: Qs
                            } = ss;
                            const [fs, ws] = (0, Ts.useState)(Zw[0].parts), [Ks, ls] = (0, Ts.useState)((() => Qf(Zw[0].parts))), [Fs, vs] = (0, Ts.useState)(null), [Us, Hs] = (0, Ts.useState)(!1), [as, Bs] = (0, Ts.useState)(null), [As, ys] = (0, Ts.useState)(!1), [es, ns] = (0, Ts.useState)(null), Ns = (0, Ts.useRef)(null), cs = Qf(fs);
                            (0, Ts.useLayoutEffect)((() => {
                              var ss;
                              if (!es) return;
                              const Qs = ss => {
                                  var Qs;
                                  return null === (Qs = Ns.current) || void 0 === Qs ? void 0 : Qs.querySelector(`[data-focus-key="${ss}"]`)
                                },
                                fs = Qs(es.key);
                              null === (ss = fs && !fs.disabled ? fs : Qs(es.fallback)) || void 0 === ss || ss.focus(), ns(null)
                            }), [es]);
                            const Gs = ss => {
                                ws(ss), ls(Qf(ss)), vs(null)
                              },
                              ks = ss => {
                                Gs(fs.filter(((Qs, fs) => fs !== ss))), ns({
                                  key: `edit-${Math.min(ss,fs.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              hs = (ss, Qs) => {
                                const Ts = [...fs],
                                  [ws] = Ts.splice(ss, 1);
                                Ts.splice(ss + Qs, 0, ws), Gs(Ts);
                                ns({
                                  key: `${Qs<0?"up":"down"}-${ss+Qs}`,
                                  fallback: `edit-${ss+Qs}`
                                })
                              };
                            return (0, Os.jsxs)("section", {
                              ref: Ns,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, Os.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, Os.jsxs)("div", {
                                  children: [(0, Os.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, Os.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, Os.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Zw.map((ss => (0, Os.jsx)("button", {
                                  type: "button",
                                  className: Ds()("DocsVariantChip", {
                                    Active: cs === Qf(ss.parts)
                                  }),
                                  onClick: () => {
                                    Gs(ss.parts)
                                  },
                                  children: ss.label
                                }, ss.label)))
                              }), (0, Os.jsx)(yw, {
                                parts: fs,
                                className: "DocsTextEditorPreview"
                              }), (0, Os.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, Os.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Os.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, Os.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [fs.map(((ss, Qs) => {
                                      const Ts = YQ(ss);
                                      return (0, Os.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Os.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${Qs}`,
                                          "aria-label": `Edit part ${Qs+1}, ${EQ[Ts]}`,
                                          onClick: () => {
                                            Bs(Qs)
                                          },
                                          children: [(0, Os.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: EQ[Ts]
                                          }), (0, Os.jsx)(yw, {
                                            parts: [ss],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== Ts && (0, Os.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: oQ(ss)
                                          })]
                                        }), (0, Os.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Os.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Qs+1} up`,
                                            "data-focus-key": `up-${Qs}`,
                                            disabled: 0 === Qs,
                                            onClick: () => {
                                              hs(Qs, -1)
                                            },
                                            children: (0, Os.jsx)(Ms, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Os.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Qs+1} down`,
                                            "data-focus-key": `down-${Qs}`,
                                            disabled: Qs === fs.length - 1,
                                            onClick: () => {
                                              hs(Qs, 1)
                                            },
                                            children: (0, Os.jsx)(Ms, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Os.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${Qs+1}`,
                                            onClick: () => {
                                              ks(Qs)
                                            },
                                            children: (0, Os.jsx)(Ms, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, Qs)
                                    })), 0 === fs.length && (0, Os.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Os.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: ss => {
                                      "Escape" === ss.key && As && (ss.stopPropagation(), ys(!1), ns({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Os.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": As,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        ys(!As)
                                      },
                                      children: [(0, Os.jsx)(Ms, {
                                        name: "plus"
                                      }), "Add a part", (0, Os.jsx)(Ms, {
                                        name: As ? "chevron-up" : "chevron-down"
                                      })]
                                    }), As && (0, Os.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Lw.map((ss => (0, Os.jsx)("li", {
                                        children: (0, Os.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (ss => {
                                              Gs([...fs, zQ[ss]]), ys(!1), Bs(fs.length)
                                            })(ss)
                                          },
                                          children: EQ[ss]
                                        })
                                      }, ss)))
                                    })]
                                  })]
                                }), (0, Os.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Os.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, Os.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Us,
                                      onClick: () => {
                                        Hs(!Us)
                                      },
                                      children: [(0, Os.jsx)(Ms, {
                                        name: Us ? "check" : "pencil"
                                      }), Us ? "Done" : "Edit"]
                                    })]
                                  }), Us ? (0, Os.jsxs)(Os.Fragment, {
                                    children: [(0, Os.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: Ks,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: ss => {
                                        ls(ss.target.value);
                                        const Qs = Df(ss.target.value);
                                        vs(Qs.error), Qs.parts && ws(Qs.parts)
                                      }
                                    }), Fs && (0, Os.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: Fs
                                    })]
                                  }) : (0, Os.jsx)(Cs, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${cs})`
                                  })]
                                })]
                              }), null !== as && as < fs.length && (0, Os.jsx)(hw, {
                                parts: fs,
                                index: as,
                                fontAwesomeIcons: Qs,
                                onChange: ss => {
                                  ((ss, Qs) => {
                                    Gs(fs.map(((fs, Ts) => Ts === ss ? Qs : fs)))
                                  })(as, ss)
                                },
                                Bx: () => {
                                  ks(as), Bs(null)
                                },
                                onClose: () => {
                                  Bs(null), ns({
                                    key: `edit-${as}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var tw = fs(5971),
                            Jw = fs(5958),
                            rw = fs(5969),
                            uw = fs(5980);
                          const Iw = 40,
                            pw = 800,
                            xw = 150,
                            qw = 8e3,
                            mw = 2e3;

                          function iw(ss, Qs) {
                            return 12 * Math.log2(Qs / ss)
                          }

                          function Vw(ss, Qs) {
                            return Math.round(ss * 2 ** (Qs / 12) * 10) / 10
                          }

                          function Ew(ss) {
                            return `${ss} ms`
                          }

                          function zw(ss) {
                            return `${ss} st`
                          }
                          const Yw = [{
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

                          function gw(ss) {
                            let {
                              synth: Qs,
                              onChange: fs
                            } = ss;
                            const Ts = (0, tw.n)(Qs);
                            return (0, Os.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, Os.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Os.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, Os.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, Os.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, Os.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, Os.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: tw.f.map((ss => (0, Os.jsx)("button", {
                                      type: "button",
                                      className: Ds()("DocsVariantChip", {
                                        Active: Qs.waveform === ss
                                      }),
                                      "aria-pressed": Qs.waveform === ss,
                                      onClick: () => {
                                        fs({
                                          waveform: ss
                                        })
                                      },
                                      children: ss
                                    }, ss)))
                                  })]
                                }), (0, Os.jsx)(Tw, {
                                  label: "Pitch",
                                  min: 0,
                                  max: iw(Iw, pw),
                                  step: .1,
                                  value: iw(Iw, Qs.pitchHz),
                                  format: () => `${Qs.pitchHz} Hz`,
                                  onChange: ss => {
                                    fs({
                                      pitchHz: Vw(Iw, ss)
                                    })
                                  }
                                }), (0, Os.jsx)(Tw, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: Qs.syllableMs,
                                  format: Ew,
                                  onChange: ss => {
                                    fs({
                                      syllableMs: ss
                                    })
                                  }
                                }), (0, Os.jsx)(Tw, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: Qs.volume,
                                  onChange: ss => {
                                    fs({
                                      volume: ss
                                    })
                                  }
                                })]
                              }), (0, Os.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Os.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Os.jsx)(Tw, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: Qs.durationMs,
                                  format: Ew,
                                  onChange: ss => {
                                    fs({
                                      durationMs: ss
                                    })
                                  }
                                }), (0, Os.jsx)(Tw, {
                                  label: "Fade in",
                                  min: 0,
                                  max: Ts.durationMs,
                                  step: 1,
                                  value: Ts.attackMs,
                                  format: Ew,
                                  onChange: ss => {
                                    fs({
                                      attackMs: ss
                                    })
                                  }
                                }), (0, Os.jsx)(Tw, {
                                  label: "Fade out",
                                  min: 0,
                                  max: Ts.durationMs - Ts.attackMs,
                                  step: 1,
                                  value: Ts.releaseMs,
                                  format: Ew,
                                  onChange: ss => {
                                    fs({
                                      releaseMs: ss
                                    })
                                  }
                                }), (0, Os.jsx)(Tw, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: Qs.glideSemitones,
                                  format: zw,
                                  onChange: ss => {
                                    fs({
                                      glideSemitones: ss
                                    })
                                  }
                                }), (0, Os.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Os.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== Qs.lowpassHz,
                                    onChange: ss => {
                                      fs({
                                        lowpassHz: ss.target.checked ? mw : null
                                      })
                                    }
                                  }), (0, Os.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== Qs.lowpassHz && (0, Os.jsx)(Tw, {
                                  label: "Filter",
                                  min: 0,
                                  max: iw(xw, qw),
                                  step: .1,
                                  value: iw(xw, Qs.lowpassHz),
                                  format: () => `${Qs.lowpassHz} Hz`,
                                  onChange: ss => {
                                    fs({
                                      lowpassHz: Vw(xw, ss)
                                    })
                                  }
                                })]
                              }), (0, Os.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Os.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Yw.map((ss => {
                                  let {
                                    key: Ts,
                                    label: ws,
                                    max: Ds
                                  } = ss;
                                  return (0, Os.jsx)(Tw, {
                                    label: ws,
                                    min: 0,
                                    max: Ds,
                                    step: .1,
                                    value: Qs.intonation[Ts],
                                    format: zw,
                                    onChange: ss => {
                                      fs({
                                        intonation: {
                                          ...Qs.intonation,
                                          [Ts]: ss
                                        }
                                      })
                                    }
                                  }, Ts)
                                }))]
                              })]
                            })
                          }
                          const bw = Object.keys(tw.j),
                            Ww = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function Xw(ss) {
                            var Qs;
                            const fs = JSON.stringify((0, tw.n)(ss));
                            return null !== (Qs = bw.find((ss => JSON.stringify((0, tw.n)(tw.j[ss])) === fs))) && void 0 !== Qs ? Qs : null
                          }

                          function Rw(ss) {
                            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof ss || null === ss) return JSON.stringify(ss);
                            return `{\n${Object.entries(ss).map((ss=>{let[fs,Ts]=ss;return`${Qs}    ${fs}: ${Rw(Ts,`${Qs}    `)},`})).join("\n")}\n${Qs}}`
                          }

                          function Pw(ss, Qs, fs) {
                            const Ts = Xw(ss),
                              ws = [`    line: ${JSON.stringify(Qs)},`];
                            return fs && ws.push(`    speakerName: ${JSON.stringify(fs)},`), ws.push("    voice,"), `const voice = ${Ts?JSON.stringify(Ts):Rw((0,tw.n)(ss))}\n\napi.setClientOption(playerId, "dialogue", {\n${ws.join("\n")}\n})`
                          }
                          const ow = 400,
                            Sw = 90;
                          let sD = null;

                          function QD(ss, Qs, fs) {
                            return sD ??= new AudioContext, sD.resume(), (0, uw.c)(sD, sD.destination, ss, Qs, fs, (() => {}))
                          }

                          function fD() {
                            const [ss, Qs] = (0, Ts.useState)(tw.j.regular), [fs, ws] = (0, Ts.useState)(Ww[0]), [Ks, ls] = (0, Ts.useState)("Innkeeper"), [Fs, vs] = (0, Ts.useState)(0), Us = OT((ss => ss.volume)), Hs = (0, Ts.useRef)(null), as = (0, Ts.useRef)(0), Bs = (0, Ts.useRef)(0), As = () => {
                              var ss;
                              null === (ss = Hs.current) || void 0 === ss || ss.call(Hs), Hs.current = null
                            };
                            (0, Ts.useEffect)((() => () => {
                              var ss;
                              null === (ss = Hs.current) || void 0 === ss || ss.call(Hs), window.clearTimeout(as.current)
                            }), []);
                            const ys = (0, Ts.useMemo)((() => ({
                                line: fs,
                                speakerName: Ks || void 0,
                                voice: ss
                              })), [fs, Ks, ss]),
                              es = (0, Ts.useRef)(ys);
                            es.current = ys;
                            const Ns = Xw(ss),
                              cs = ss => {
                                window.clearTimeout(as.current), As();
                                const {
                                  plan: Qs,
                                  synth: fs
                                } = (0, rw.g)(ss);
                                fs && (Hs.current = QD(fs, Qs.blips, Us)), vs((ss => ss + 1))
                              },
                              Gs = Pw(ss, fs, Ks);
                            return (0, Os.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, Os.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, Os.jsxs)("div", {
                                  children: [(0, Os.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, Os.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, Os.jsx)(ns, {
                                  text: Gs,
                                  label: "Copy code"
                                })]
                              }), (0, Os.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [bw.map((ss => (0, Os.jsx)("button", {
                                  type: "button",
                                  className: Ds()("DocsVariantChip", {
                                    Active: Ns === ss
                                  }),
                                  "aria-pressed": Ns === ss,
                                  onClick: () => {
                                    (ss => {
                                      const fs = tw.j[ss];
                                      Qs(fs), cs({
                                        ...ys,
                                        voice: fs
                                      })
                                    })(ss)
                                  },
                                  children: ss
                                }, ss))), !Ns && (0, Os.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Os.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Os.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Os.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Os.jsx)(Jw.c, {
                                      display: ys
                                    }, Fs)
                                  }), (0, Os.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: ss => {
                                      ss.preventDefault(), cs(ys)
                                    },
                                    children: [(0, Os.jsx)("input", {
                                      value: fs,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: ss => {
                                        ws(ss.target.value)
                                      }
                                    }), (0, Os.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Os.jsx)(Ms, {
                                        name: "play"
                                      }), (0, Os.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Os.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Ww.map((ss => (0, Os.jsx)("button", {
                                      type: "button",
                                      className: Ds()("DocsVariantChip", {
                                        Active: fs === ss
                                      }),
                                      onClick: () => {
                                        var Qs;
                                        ws(Qs = ss), cs({
                                          ...ys,
                                          line: Qs
                                        })
                                      },
                                      children: ss
                                    }, ss)))
                                  }), (0, Os.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Os.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Os.jsx)("input", {
                                      value: Ks,
                                      placeholder: "No name",
                                      onChange: ss => {
                                        ls(ss.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Os.jsx)(gw, {
                                  synth: ss,
                                  onChange: fs => {
                                    const Ts = {
                                      ...ss,
                                      ...fs
                                    };
                                    Qs(Ts);
                                    const ws = {
                                        ...ys,
                                        voice: Ts
                                      },
                                      Ds = performance.now();
                                    if (Ds - Bs.current >= Sw) {
                                      Bs.current = Ds, As();
                                      const ss = (0, rw.g)(ws).plan.blips[0];
                                      ss && (Hs.current = QD((0, tw.n)(Ts), [{
                                        ...ss,
                                        atMs: 0
                                      }], Us))
                                    }
                                    window.clearTimeout(as.current), as.current = window.setTimeout((() => {
                                      cs(es.current)
                                    }), ow)
                                  }
                                })]
                              }), (0, Os.jsx)(Cs, {
                                code: Gs,
                                lang: "ts"
                              })]
                            })
                          }
                          var TD = fs(6004);
                          const wD = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            DD = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            KD = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${DD}`, "g"), TD.n],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, TD.n]
                            ];

                          function lD(ss) {
                            return `${ss.pageId}#${ss.anchor}`
                          }
                          let FD, vD, UD;

                          function HD(ss) {
                            const Qs = (0, ks.m)(ss),
                              fs = new Set;
                            for (const [, , Ts] of Qs.matchAll(ks.e)) {
                              const ss = Ts.startsWith("#") ? Ys(Ts) : null,
                                Qs = ss ? lD({
                                  pageId: ss.page.id,
                                  anchor: ss.anchor
                                }) : null;
                              null !== Qs && (FD || (FD = new Set(qs.flatMap((ss => ds(ss.layout) ? Es(ss).sections.map((Qs => lD({
                                pageId: ss.id,
                                anchor: Qs.heading.anchor
                              }))) : [])))), FD).has(Qs) && fs.add(Qs)
                            }
                            for (const [, , Ts] of Qs.matchAll(wD)) {
                              const ss = OQ(Ts);
                              ss && fs.add(lD(ss))
                            }
                            return fs
                          }

                          function aD(ss, Qs) {
                            const fs = new Set,
                              Ts = function(ss) {
                                return ss.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(ss);
                            for (const [, ws] of Ts.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) fs.add(ws);
                            for (const [ws, Ds] of KD)
                              for (const [, ss] of(0, TD.f)(Ts, ws, Ds)) Qs.has(ss) && fs.add(ss);
                            return fs
                          }

                          function BD(ss, Qs, fs, Ts) {
                            const ws = ss.get(Qs);
                            ws ? !Ts && ws.some((ss => ss.pageId === fs.pageId)) || ws.push(fs) : ss.set(Qs, [fs])
                          }
                          const OD = /^[A-Za-z_$][\w$]*$/;

                          function AD(ss) {
                            return OD.test(ss.name) ? ss.name : "options"
                          }

                          function MD(ss, Qs) {
                            const fs = ss.params.map(AD).join(", ");
                            return Qs ? `${ss.name} = (${fs}) => {\n\t\n}` : `api.${ss.name}(${fs})`
                          }

                          function yD(ss) {
                            let {
                              method: Qs,
                              isCallback: fs
                            } = ss;
                            return (0, Os.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Os.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [fs ? (0, Os.jsxs)(Os.Fragment, {
                                  children: [(0, Os.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Qs.name
                                  }), (0, Os.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, Os.jsxs)(Os.Fragment, {
                                  children: [(0, Os.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, Os.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Qs.name
                                  }), (0, Os.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), Qs.params.map(((ss, fs) => (0, Os.jsxs)(Ts.Fragment, {
                                  children: [fs > 0 && (0, Os.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Os.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${Qs.name}-${AD(ss)}`,
                                    children: ss.name
                                  })]
                                }, ss.name))), (0, Os.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: fs ? ") => " : ")"
                                }), fs && !Qs.returns && (0, Os.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), Qs.returns && Qs.returns.type && (0, Os.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!fs && (0, Os.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Os.jsx)(LQ, {
                                  type: Qs.returns.type
                                })]
                              })]
                            })
                          }

                          function eD(ss) {
                            let {
                              title: Qs,
                              references: fs
                            } = ss;
                            const ws = (0, Ts.useContext)(MQ);
                            return (0, Os.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Os.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: Qs
                              }), fs.map((ss => (0, Os.jsx)(Ks.b, {
                                to: bs(ws, is(ss.pageId), ss.anchor),
                                children: ss.label
                              }, `${ss.pageId}#${ss.anchor}`)))]
                            })
                          }

                          function nD(ss) {
                            var Qs, fs;
                            let {
                              pageId: Ts,
                              anchor: ws
                            } = ss;
                            const Ds = lD({
                                pageId: Ts,
                                anchor: ws
                              }),
                              Ks = null !== (Qs = function() {
                                if (!UD) {
                                  UD = new Map;
                                  const Ts = new Set(qs.filter((ss => "callbacks" === ss.layout)).flatMap((ss => Es(ss).sections.map((ss => ss.heading.text)))));
                                  for (const ws of qs)
                                    if ("article" === ws.layout || "snippets" === ws.layout)
                                      for (const Ds of (0, ks.x)(Es(ws)))
                                        for (const {
                                            code: Ks
                                          }
                                          of(0, ks.p)(Ds.blocks))
                                          for (const ls of aD(Ks, Ts)) {
                                            const Ts = BQ().get(ls);
                                            if (Ts) {
                                              var ss, Qs, fs;
                                              const Ks = {
                                                pageId: ws.id,
                                                anchor: null !== (ss = null === (Qs = Ds.heading) || void 0 === Qs ? void 0 : Qs.anchor) && void 0 !== ss ? ss : "",
                                                label: null !== (fs = ws.navTitle) && void 0 !== fs ? fs : ws.title
                                              };
                                              BD(UD, lD(Ts), Ks, !1)
                                            }
                                          }
                                }
                                return UD
                              }().get(Ds)) && void 0 !== Qs ? Qs : [],
                              ls = null !== (fs = function() {
                                if (!vD) {
                                  vD = new Map;
                                  const ss = is("changelog");
                                  for (const Qs of Es(ss).sections) {
                                    const fs = new Set(Qs.blocks.flatMap((ss => [...HD(ss)])));
                                    for (const Ts of fs) {
                                      const fs = {
                                        pageId: ss.id,
                                        anchor: Qs.heading.anchor,
                                        label: Qs.heading.text
                                      };
                                      BD(vD, Ts, fs, !0)
                                    }
                                  }
                                }
                                return vD
                              }().get(Ds)) && void 0 !== fs ? fs : [];
                            return 0 === Ks.length && 0 === ls.length ? null : (0, Os.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [Ks.length > 0 && (0, Os.jsx)(eD, {
                                title: "Used in",
                                references: Ks
                              }), ls.length > 0 && (0, Os.jsx)(eD, {
                                title: "Changelog",
                                references: ls
                              })]
                            })
                          }

                          function ND(ss) {
                            let {
                              method: Qs,
                              pageId: fs,
                              anchor: Ts,
                              isCallback: ws
                            } = ss;
                            const Ds = ws ? void 0 : vQ().get(Qs.name),
                              Ks = Qs.description.length > 0 || null === Ds || void 0 === Ds || !Ds.description ? Qs.description : (0, ks.D)(Ds.description);
                            return (0, Os.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Os.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Os.jsx)(Hf, {
                                  level: 2,
                                  text: Qs.name,
                                  anchor: Ts,
                                  className: "DocsCardTitle"
                                }), (0, Os.jsx)(ns, {
                                  text: MD(Qs, ws),
                                  label: ws ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Os.jsx)(yD, {
                                method: Qs,
                                isCallback: ws
                              }), Ds && null !== Ds.deprecation && (0, Os.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Os.jsx)("strong", {
                                  children: "Deprecated"
                                }), Ds.deprecation && (0, Os.jsxs)(Os.Fragment, {
                                  children: [": ", (0, Os.jsx)(kQ, {
                                    text: (ls = Ds.deprecation, (0, TD.t)(ls, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, TD.l)("`\\w"), (ss => {
                                      let [Qs] = ss;
                                      return BQ().has(Qs) ? `\`${Qs}\`` : Qs
                                    })))
                                  })]
                                })]
                              }), Ks.length > 0 && (0, Os.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Os.jsx)(Af, {
                                  blocks: Ks
                                })
                              }), Qs.params.length > 0 && (0, Os.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Os.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Os.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: Qs.params.map((ss => (0, Os.jsxs)("div", {
                                    id: `${Qs.name}-${AD(ss)}`,
                                    className: "DocsParam",
                                    children: [(0, Os.jsxs)("dt", {
                                      children: [(0, Os.jsx)("code", {
                                        className: "DocsParamName",
                                        children: ss.name
                                      }), (0, Os.jsx)(LQ, {
                                        type: ss.type
                                      })]
                                    }), ss.description && (0, Os.jsx)("dd", {
                                      children: (0, Os.jsx)(kQ, {
                                        text: ss.description
                                      })
                                    })]
                                  }, ss.name)))
                                })]
                              }), Qs.returns && (Qs.returns.type || Qs.returns.description.length > 0) && (0, Os.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Os.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Os.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [Qs.returns.type && (0, Os.jsx)(LQ, {
                                    type: Qs.returns.type
                                  }), Qs.returns.description.length > 0 && (0, Os.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Os.jsx)(Af, {
                                      blocks: Qs.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Os.jsx)(nD, {
                                pageId: fs,
                                anchor: Ts
                              })]
                            });
                            var ls
                          }

                          function cD(ss) {
                            var Qs;
                            return null !== ss.defaultValue && "undefined" !== ss.defaultValue ? ss.defaultValue : null !== (Qs = ss.example) && void 0 !== Qs ? Qs : "value"
                          }

                          function GD(ss) {
                            let {
                              setting: Qs,
                              pageId: fs,
                              anchor: Ts,
                              setterSnippet: ws
                            } = ss;
                            const Ds = null === Qs.defaultValue ? null : NQ(Qs.defaultValue);
                            return (0, Os.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Os.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Os.jsx)(Hf, {
                                  level: 2,
                                  text: Qs.name,
                                  anchor: Ts,
                                  className: "DocsCardTitle"
                                }), (0, Os.jsx)(ns, {
                                  text: ws(Qs.name, cD(Qs)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Os.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Os.jsxs)("div", {
                                  children: [(0, Os.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Os.jsx)("dd", {
                                    children: (0, Os.jsx)(LQ, {
                                      type: Qs.type
                                    })
                                  })]
                                }), null !== Qs.defaultValue && (0, Os.jsxs)("div", {
                                  children: [(0, Os.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Os.jsx)("dd", {
                                    children: (0, Os.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Ds && (0, Os.jsx)(cQ, {
                                        colour: Ds
                                      }), Qs.defaultValue]
                                    })
                                  })]
                                }), null !== Qs.example && (0, Os.jsxs)("div", {
                                  children: [(0, Os.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Os.jsx)("dd", {
                                    children: (0, Os.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: Qs.example
                                    })
                                  })]
                                })]
                              }), Qs.description.length > 0 && (0, Os.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Os.jsx)(Af, {
                                  blocks: Qs.description
                                })
                              }), (0, Os.jsx)(nD, {
                                pageId: fs,
                                anchor: Ts
                              })]
                            })
                          }

                          function jD(ss) {
                            let {
                              section: Qs
                            } = ss;
                            return (0, Os.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Os.jsx)(Hf, {
                                level: 2,
                                text: Qs.heading.text,
                                anchor: Qs.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Os.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Os.jsx)(Af, {
                                  blocks: Qs.blocks
                                })
                              })]
                            })
                          }

                          function CD(ss) {
                            let {
                              section: Qs
                            } = ss;
                            return (0, Os.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Os.jsx)(Hf, {
                                level: Qs.heading.level,
                                text: Qs.heading.text,
                                anchor: Qs.heading.anchor
                              }), (0, Os.jsx)(Af, {
                                blocks: Qs.blocks
                              })]
                            })
                          }
                          const kD = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function hD(ss) {
                            let {
                              page: Qs,
                              section: fs
                            } = ss;
                            if ("methods" === Qs.layout || "callbacks" === Qs.layout) return (0, Os.jsx)(ND, {
                              method: hf(fs),
                              pageId: Qs.id,
                              anchor: fs.heading.anchor,
                              isCallback: "callbacks" === Qs.layout
                            });
                            if ("settings" === Qs.layout) {
                              const ss = function(ss) {
                                const Qs = {
                                  name: ss.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const Ts of ss.blocks) {
                                  var fs;
                                  if (kf(Ts)) continue;
                                  const ss = "paragraph" === Ts.kind ? Ts.text.match(Zf) : null;
                                  if (!ss) {
                                    Qs.description.push(Ts);
                                    continue
                                  }
                                  const ws = null !== (fs = Cf(ss[2])) && void 0 !== fs ? fs : ss[2];
                                  "Type" === ss[1] ? Qs.type = ws : "Default" === ss[1] ? Qs.defaultValue = ws : "" !== ws && (Qs.example = ws)
                                }
                                return Qs.type ? Qs : null
                              }(fs);
                              if (ss) return (0, Os.jsx)(GD, {
                                setting: ss,
                                pageId: Qs.id,
                                anchor: fs.heading.anchor,
                                setterSnippet: Qs.setterSnippet
                              })
                            }
                            return "snippets" === Qs.layout ? (0, Os.jsx)(jD, {
                              section: fs
                            }) : "changelog" === Qs.layout ? (0, Os.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Os.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Os.jsx)(Hf, {
                                  level: 2,
                                  text: fs.heading.text,
                                  anchor: fs.heading.anchor
                                })
                              }), (0, Os.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Os.jsx)(Af, {
                                  blocks: Lf(fs.blocks)
                                })
                              })]
                            }) : Qs.gallery ? (0, Os.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Os.jsx)(Hf, {
                                level: fs.heading.level,
                                text: fs.heading.text,
                                anchor: fs.heading.anchor
                              }), (0, Os.jsx)(tT, {
                                kind: Qs.gallery,
                                content: Es(Qs),
                                blocks: fs.blocks
                              })]
                            }) : (0, Os.jsx)(CD, {
                              section: fs
                            })
                          }

                          function ZD(ss) {
                            let {
                              page: Qs,
                              onTocChange: fs
                            } = ss;
                            const ws = Es(Qs),
                              [Ds, Ks] = (0, Ts.useState)(""),
                              ls = "article" !== Qs.layout,
                              Fs = ef(Qs.gallery) ? Qs.gallery : null,
                              vs = null !== Fs,
                              Us = Ds.trim().toLowerCase(),
                              Hs = (0, Ts.useRef)(null),
                              as = (0, Ts.useCallback)((ss => {
                                var Qs;
                                null === (Qs = Hs.current) || void 0 === Qs || Qs.preview(ss)
                              }), []),
                              Bs = (0, Ts.useMemo)((() => {
                                if (!Qs.hasParticlePlayground) return [];
                                const ss = rf(ws.intro).find((ss => "names" === ss.kind && !ss.names.some((ss => null !== zf(ss.name)))));
                                return "names" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.names.map((ss => ss.name)) : []
                              }), [Qs, ws]),
                              As = (0, Ts.useMemo)((() => {
                                if (!Qs.hasTextPlayground) return [];
                                const ss = ws.sections.flatMap((ss => ss.blocks.flatMap((ss => {
                                  var Qs;
                                  return (null !== (Qs = Jf(ss)) && void 0 !== Qs ? Qs : []).flatMap((ss => VQ(ss.name) ? [ss.name] : []))
                                }))));
                                return [...new Set(ss)]
                              }), [Qs, ws]),
                              Ms = (0, Ts.useMemo)((() => Us ? ws.sections.filter((ss => function(ss, Qs) {
                                return !!ss.heading.text.toLowerCase().includes(Qs) || ss.blocks.some((ss => (0, ks.m)(ss).toLowerCase().includes(Qs)))
                              }(ss, Us))) : ws.sections), [ws, Us]),
                              ys = (0, Ts.useMemo)((() => function(ss, Qs) {
                                return "article" !== ss.layout ? Qs.map((ss => ({
                                  anchor: ss.heading.anchor,
                                  text: ss.heading.text,
                                  level: 2
                                }))) : Qs.flatMap((ss => {
                                  const Qs = ss.blocks.flatMap((ss => "heading" === ss.kind && 3 === ss.level ? [{
                                    anchor: ss.anchor,
                                    text: ss.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: ss.heading.anchor,
                                    text: ss.heading.text,
                                    level: 2
                                  }, ...Qs]
                                }))
                              }(Qs, Ms)), [Qs, Ms]);
                            return (0, Ts.useEffect)((() => {
                              fs(ys)
                            }), [ys, fs]), (0, Os.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Os.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Os.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: ws.title || Qs.title
                                }), (0, Os.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: Qs.summary
                                }), (0, Os.jsx)(ST, {
                                  page: Qs
                                }), ls && (0, Os.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Os.jsxs)("span", {
                                    children: [(0, Os.jsx)("strong", {
                                      children: ws.sections.length
                                    }), " ", kD[Qs.layout]]
                                  })
                                })]
                              }), "" === Qs.slug && (0, Os.jsx)(rT, {}), Fs && (0, Os.jsx)(xT, {
                                kind: Fs
                              }, Fs), Qs.hasParticlePlayground && (0, Os.jsx)(aw, {
                                ref: Hs,
                                textures: Bs
                              }), !vs && ws.intro.length > 0 && (0, Os.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Qs.gallery ? (0, Os.jsx)(cT.Provider, {
                                  value: Qs.hasParticlePlayground ? as : null,
                                  children: (0, Os.jsx)(tT, {
                                    kind: Qs.gallery,
                                    content: ws,
                                    blocks: ws.intro
                                  })
                                }) : (0, Os.jsx)(Af, {
                                  blocks: Lf(ws.intro)
                                })
                              }), Qs.hasTextPlayground && (0, Os.jsx)(dw, {
                                fontAwesomeIcons: As
                              }), Qs.hasVoicePlayground && (0, Os.jsx)(fD, {}), Qs.childPageIds && (0, Os.jsx)(rT, {
                                cards: Qs.childPageIds.map((ss => ({
                                  pageId: ss
                                }))),
                                label: Qs.title
                              }), ls && (0, Os.jsx)(Gf, {
                                className: "DocsFilterBar",
                                value: Ds,
                                placeholder: `Filter ${ws.sections.length} ${kD[Qs.layout]}\u2026`,
                                label: `Filter ${kD[Qs.layout]}`,
                                onChange: Ks,
                                count: Us ? {
                                  visible: Ms.length,
                                  total: ws.sections.length
                                } : null
                              }), !vs && (0, Os.jsxs)("div", {
                                className: `DocsSections Layout-${Qs.layout}`,
                                children: [Ms.map((ss => (0, Os.jsx)(hD, {
                                  page: Qs,
                                  section: ss
                                }, ss.heading.anchor))), 0 === Ms.length && (0, Os.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", kD[Qs.layout], " match \u201c", Ds, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const LD = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function dD(ss) {
                            let {
                              entry: Qs,
                              isActive: fs,
                              onNavigate: Ts,
                              label: ws,
                              children: Ks
                            } = ss;
                            return (0, Os.jsx)("a", {
                              href: `#${Qs.anchor}`,
                              "aria-label": ws,
                              className: Ds()(`Level${Qs.level}`, {
                                Active: fs
                              }),
                              "aria-current": fs ? "location" : void 0,
                              onClick: ss => {
                                ss.preventDefault(), Ts(Qs.anchor)
                              },
                              children: Ks
                            })
                          }

                          function tD(ss) {
                            let {
                              toc: Qs,
                              activeAnchor: fs,
                              onNavigate: ws
                            } = ss;
                            const Ks = Math.max(0, Qs.findIndex((ss => ss.anchor === fs))),
                              ls = (0, Ts.useRef)(null),
                              Fs = (0, Ts.useRef)(!1);
                            (0, Ts.useEffect)((() => {
                              var ss, fs;
                              const Ts = null === (ss = ls.current) || void 0 === ss ? void 0 : ss.closest(".DocsToc"),
                                ws = null === (fs = ls.current) || void 0 === fs ? void 0 : fs.querySelector(".DocsTimelineNotch.Active");
                              if (!Ts || !ws) return;
                              let Ds = 0;
                              if (Ks === Qs.length - 1) Ds = Ts.scrollHeight;
                              else if (Ks > 0) {
                                const ss = Ts.getBoundingClientRect(),
                                  Qs = ws.getBoundingClientRect();
                                Ds = Ts.scrollTop + Qs.top + Qs.height / 2 - (ss.top + Ts.clientHeight / 2)
                              }
                              Ts.scrollTo({
                                top: Ds,
                                behavior: Fs.current ? "smooth" : "auto"
                              }), Fs.current = !0
                            }), [Ks, Qs.length]);
                            const vs = [];
                            return Qs.forEach(((ss, Qs) => {
                              var fs, Ts, ws;
                              const Ds = function(ss) {
                                  const Qs = ss.trim().match(LD);
                                  return Qs ? {
                                    day: Qs[1],
                                    month: `${Qs[2]} ${Qs[3]}`
                                  } : null
                                }(ss.text),
                                Ks = null !== (fs = null === Ds || void 0 === Ds ? void 0 : Ds.month) && void 0 !== fs ? fs : null;
                              null !== Ks && (null === (Ts = vs.at(-1)) || void 0 === Ts ? void 0 : Ts.month) === Ks || vs.push({
                                month: Ks,
                                entries: []
                              }), vs.at(-1).entries.push({
                                entry: ss,
                                day: null !== (ws = null === Ds || void 0 === Ds ? void 0 : Ds.day) && void 0 !== ws ? ws : null,
                                index: Qs
                              })
                            })), (0, Os.jsx)("ol", {
                              ref: ls,
                              className: "DocsTimeline",
                              children: vs.map((ss => {
                                let {
                                  month: Qs,
                                  entries: fs
                                } = ss;
                                return (0, Os.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [Qs && (0, Os.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: Qs
                                  }), (0, Os.jsx)("ol", {
                                    children: fs.map((ss => {
                                      let {
                                        entry: Qs,
                                        day: fs,
                                        index: Ts
                                      } = ss;
                                      return (0, Os.jsx)("li", {
                                        className: Ds()("DocsTimelineNotch", {
                                          Passed: Ts < Ks,
                                          Active: Ts === Ks
                                        }),
                                        children: (0, Os.jsx)(dD, {
                                          entry: Qs,
                                          isActive: Ts === Ks,
                                          onNavigate: ws,
                                          label: Qs.text,
                                          children: (0, Os.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== fs && void 0 !== fs ? fs : Qs.text
                                          })
                                        })
                                      }, Qs.anchor)
                                    }))
                                  })]
                                }, fs[0].entry.anchor)
                              }))
                            })
                          }

                          function JD(ss) {
                            let {
                              isChangelog: Qs,
                              toc: fs,
                              activeAnchor: Ts,
                              onNavigate: ws
                            } = ss;
                            return 0 === fs.length ? null : (0, Os.jsxs)(Os.Fragment, {
                              children: [(0, Os.jsx)("div", {
                                className: "DocsTocTitle",
                                children: Qs ? "Updates" : "On this page"
                              }), Qs ? (0, Os.jsx)(tD, {
                                toc: fs,
                                activeAnchor: Ts,
                                onNavigate: ws
                              }) : (0, Os.jsx)("ul", {
                                children: fs.map((ss => (0, Os.jsx)("li", {
                                  children: (0, Os.jsx)(dD, {
                                    entry: ss,
                                    isActive: ss.anchor === Ts,
                                    onNavigate: ws,
                                    children: ss.text.replace(/`/g, "")
                                  })
                                }, ss.anchor)))
                              })]
                            })
                          }
                          const rD = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            uD = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            ID = 20,
                            pD = 10,
                            xD = 40,
                            qD = 120;
                          let mD;

                          function iD(ss) {
                            const Qs = ss.gallery;
                            if (!Qs) return [];
                            if (ef(Qs)) return function(ss) {
                              return Nf(ss).entries.map((ss => ss.name))
                            }(Qs).map((fs => ({
                              page: ss,
                              anchor: If(Qs, fs),
                              title: fs,
                              kind: uD[Qs],
                              text: "",
                              listedUnder: ss.title
                            })));
                            const fs = Es(ss);
                            return (0, ks.x)(fs).flatMap((Ts => {
                              const ws = Ts.heading ? `${ss.title} \u203a ${Ts.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : ss.title;
                              return xf(Qs, fs, Ts.blocks).flatMap((fs => "names" !== fs.kind ? [] : fs.names.map((Ts => {
                                const Ds = fs.isSongs ? "Song" : uD[Qs];
                                return {
                                  page: ss,
                                  anchor: Ts.anchor,
                                  title: Ts.name,
                                  kind: Ds,
                                  text: "",
                                  listedUnder: ws
                                }
                              }))))
                            }))
                          }

                          function VD(ss, Qs, fs) {
                            const Ts = ss.title.toLowerCase();
                            let ws = 0;
                            if (Ts === Qs) ws = 100;
                            else if (Ts.startsWith(Qs)) ws = 80;
                            else if (Ts.includes(Qs)) ws = 60;
                            else if (fs.every((ss => Ts.includes(ss)))) ws = 45;
                            else {
                              if (!ss.text.toLowerCase().includes(Qs)) return 0;
                              ws = 20
                            }
                            return ws - Math.min(Ts.length / 10, 9) + ("Page" === ss.kind ? 8 : "Method" === ss.kind ? 3 : 0) - (ss.listedUnder ? ID : 0)
                          }

                          function ED(ss, Qs) {
                            const fs = ss.toLowerCase().indexOf(Qs),
                              Ts = Math.max(0, fs - qD / 3);
                            return `${Ts>0?"\u2026":""}${ss.slice(Ts,Ts+qD)}${Ts+qD<ss.length?"\u2026":""}`
                          }

                          function zD(ss) {
                            let {
                              text: Qs,
                              query: fs
                            } = ss;
                            const Ts = fs ? Qs.toLowerCase().indexOf(fs) : -1;
                            return -1 === Ts ? (0, Os.jsx)(Os.Fragment, {
                              children: Qs
                            }) : (0, Os.jsxs)(Os.Fragment, {
                              children: [Qs.slice(0, Ts), (0, Os.jsx)("mark", {
                                children: Qs.slice(Ts, Ts + fs.length)
                              }), Qs.slice(Ts + fs.length)]
                            })
                          }

                          function YD(ss) {
                            let {
                              basePath: Qs,
                              onClose: fs
                            } = ss;
                            const ws = (0, ls.v)(),
                              [Ks, Fs] = (0, Ts.useState)(""),
                              [vs, Us] = (0, Ts.useState)(0),
                              Hs = (0, Ts.useRef)(null),
                              as = (0, Ts.useRef)(null),
                              Bs = Ks.trim().toLowerCase(),
                              As = (0, Ts.useMemo)((() => {
                                const ss = (mD || (mD = qs.flatMap((ss => {
                                  const Qs = Es(ss);
                                  return [{
                                    page: ss,
                                    anchor: "",
                                    title: ss.title,
                                    kind: "Page",
                                    text: ss.summary
                                  }, ...Qs.sections.flatMap((Qs => {
                                    const fs = Qs.blocks.filter((ss => "paragraph" === ss.kind)).map(ks.m).join(" ").replace(/[`*]/g, ""),
                                      Ts = {
                                        page: ss,
                                        anchor: Qs.heading.anchor,
                                        title: Qs.heading.text.replace(/`/g, ""),
                                        kind: rD[ss.layout],
                                        text: fs
                                      },
                                      ws = Qs.blocks.flatMap((Qs => "article" === ss.layout && "heading" === Qs.kind && 3 === Qs.level ? [{
                                        page: ss,
                                        anchor: Qs.anchor,
                                        title: Qs.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: Ts.title
                                      }] : []));
                                    return [Ts, ...ws]
                                  })), ...iD(ss)]
                                }))), mD);
                                if (!Bs) return ss.filter((ss => "Page" === ss.kind));
                                const Qs = Bs.split(/\s+/);
                                let fs = 0;
                                return ss.map((ss => ({
                                  entry: ss,
                                  score: VD(ss, Bs, Qs)
                                }))).filter((ss => ss.score > 0)).sort(((ss, Qs) => Qs.score - ss.score)).filter((ss => !ss.entry.listedUnder || (fs++, fs <= pD))).slice(0, xD).map((ss => ss.entry))
                              }), [Bs]);
                            (0, Ts.useEffect)((() => {
                              Us(0)
                            }), [Bs]), (0, Ts.useEffect)((() => {
                              const ss = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === ss || void 0 === ss || ss.focus()
                              }
                            }), []), (0, Ts.useEffect)((() => {
                              var ss, Qs;
                              null === (ss = Hs.current) || void 0 === ss || null === (Qs = ss.querySelector(".Active")) || void 0 === Qs || Qs.scrollIntoView({
                                block: "nearest"
                              })
                            }), [vs]);
                            const ys = ss => {
                              ws(bs(Qs, ss.page, ss.anchor)), fs()
                            };
                            return (0, Os.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: ss => {
                                ss.target === ss.currentTarget && fs()
                              },
                              children: (0, Os.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: ss => {
                                  ss.target !== as.current && ss.preventDefault()
                                },
                                onKeyDown: ss => {
                                  if ("Escape" === ss.key) fs();
                                  else if ("Tab" === ss.key) {
                                    var Qs;
                                    ss.preventDefault(), null === (Qs = as.current) || void 0 === Qs || Qs.focus()
                                  }
                                },
                                children: [(0, Os.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Os.jsx)(Ms, {
                                    name: "magnifying-glass"
                                  }), (0, Os.jsx)("input", {
                                    ref: as,
                                    autoFocus: !0,
                                    value: Ks,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": As.length > 0 ? `DocsSearchResult-${vs}` : void 0,
                                    onChange: ss => {
                                      Fs(ss.target.value)
                                    },
                                    onKeyDown: ss => {
                                      if ("ArrowDown" === ss.key || "ArrowUp" === ss.key) {
                                        ss.preventDefault();
                                        const Qs = "ArrowDown" === ss.key ? 1 : -1;
                                        Us((vs + Qs + As.length) % Math.max(As.length, 1))
                                      } else "Enter" === ss.key && As[vs] && ys(As[vs])
                                    }
                                  }), (0, Os.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Os.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: Hs,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!Bs && (0, Os.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), As.map(((ss, Qs) => {
                                    var fs;
                                    return (0, Os.jsxs)("li", {
                                      id: `DocsSearchResult-${Qs}`,
                                      role: "option",
                                      "aria-selected": Qs === vs,
                                      className: Ds()("DocsSearchResult", {
                                        Active: Qs === vs
                                      }),
                                      onMouseMove: () => {
                                        Us(Qs)
                                      },
                                      onClick: () => {
                                        ys(ss)
                                      },
                                      children: [(0, Os.jsx)(Ms, {
                                        name: ss.page.icon
                                      }), (0, Os.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Os.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, Os.jsx)(zD, {
                                            text: ss.title,
                                            query: Bs
                                          })
                                        }), ss.text && (0, Os.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Os.jsx)(zD, {
                                            text: ED(ss.text, Bs),
                                            query: Bs
                                          })
                                        })]
                                      }), (0, Os.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === ss.kind ? "Page" : null !== (fs = ss.listedUnder) && void 0 !== fs ? fs : `${ss.kind} \xb7 ${ss.page.title}`
                                      })]
                                    }, `${ss.page.id}#${ss.anchor}`)
                                  })), Bs && 0 === As.length && (0, Os.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Ks, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function gD(ss, Qs) {
                            if (Qs < 10) return `${ss.toFixed(1)}s`;
                            const fs = Math.floor(ss);
                            return `${Math.floor(fs/60)}:${String(fs%60).padStart(2,"0")}`
                          }

                          function bD() {
                            const ss = OT((ss => ss.track)),
                              Qs = OT((ss => ss.volume)),
                              [fs, ws] = (0, Ts.useState)(0),
                              Ks = (0, Ts.useRef)(DT);
                            if ((0, Ts.useEffect)((() => {
                                if (!ss) return;
                                if (ws(eT()), "playing" !== ss.status) return;
                                let Qs = 0;
                                const fs = () => {
                                  ws(eT()), Qs = requestAnimationFrame(fs)
                                };
                                return Qs = requestAnimationFrame(fs), () => {
                                  cancelAnimationFrame(Qs)
                                }
                              }), [ss]), !ss) return null;
                            const ls = "paused" !== ss.status,
                              Fs = Math.min(fs, ss.duration);
                            return (0, Os.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Os.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Os.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": ls ? `Pause ${ss.name}` : `Play ${ss.name}`,
                                  onClick: yT,
                                  children: (0, Os.jsx)(Ms, {
                                    name: ls ? "pause" : "play"
                                  })
                                }), (0, Os.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, Os.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, Os.jsx)("code", {
                                      children: ss.name
                                    }), (0, Os.jsx)("span", {
                                      children: ss.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, Os.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, Os.jsx)("span", {
                                      children: gD(Fs, ss.duration)
                                    }), (0, Os.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: ss.duration || 1,
                                      step: .01,
                                      value: Fs,
                                      disabled: 0 === ss.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${gD(Fs,ss.duration)} of ${gD(ss.duration,ss.duration)}`,
                                      onChange: ss => {
                                        const Qs = Number(ss.target.value);
                                        ! function(ss) {
                                          var Qs;
                                          UT = ss, null === (Qs = FT) || void 0 === Qs || Qs.seek(ss)
                                        }(Qs), ws(Qs)
                                      }
                                    }), (0, Os.jsx)("span", {
                                      children: ss.duration > 0 ? gD(ss.duration, ss.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Os.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Os.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === Qs ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === Qs ? nT(Ks.current) : (Ks.current = Qs, nT(0))
                                    },
                                    children: (0, Os.jsx)(Ms, {
                                      name: "volume",
                                      className: Ds()({
                                        Muted: 0 === Qs
                                      })
                                    })
                                  }), (0, Os.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: Qs,
                                    "aria-label": "Volume",
                                    onChange: ss => {
                                      nT(Number(ss.target.value))
                                    }
                                  })]
                                }), (0, Os.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var Qs;
                                    null === (Qs = document.querySelector(`[data-docs-track="${CSS.escape(KT(ss.name,ss.isSong))}"]`)) || void 0 === Qs || Qs.focus(), NT()
                                  },
                                  children: (0, Os.jsx)(Ms, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var WD = fs(34);
                          const XD = "docsTheme",
                            RD = window.matchMedia("(prefers-color-scheme: light)");

                          function PD(ss) {
                            let {
                              theme: Qs,
                              onChange: fs
                            } = ss;
                            const Ts = "dark" === Qs ? "light" : "dark";
                            return (0, Os.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${Ts} theme`,
                              title: `Switch to ${Ts} theme`,
                              onClick: () => {
                                fs(Ts)
                              },
                              children: (0, Os.jsx)(Ms, {
                                name: "dark" === Qs ? "moon" : "sun"
                              })
                            })
                          }
                          const oD = "https://github.com/Bloxdy/code-api",
                            SD = "https://discord.gg/playbloxd",
                            sK = 180,
                            QK = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function fK(ss) {
                            let {
                              basePath: Qs,
                              activePageId: fs,
                              onNavigate: Ts
                            } = ss;
                            return (0, Os.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: ms.map((ss => (0, Os.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Os.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: ss.title
                                }), ss.pageIds.map((ss => {
                                  var ws;
                                  const ls = is(ss);
                                  return (0, Os.jsxs)(Ks.b, {
                                    to: bs(Qs, ls),
                                    className: Ds()("DocsNavLink", {
                                      Active: ls.id === fs
                                    }),
                                    "aria-current": ls.id === fs ? "page" : void 0,
                                    onClick: Ts,
                                    children: [(0, Os.jsx)(Ms, {
                                      name: ls.icon
                                    }), (0, Os.jsx)("span", {
                                      children: null !== (ws = ls.navTitle) && void 0 !== ws ? ws : ls.title
                                    })]
                                  }, ls.id)
                                }))]
                              }, ss.title)))
                            })
                          }

                          function TK(ss) {
                            let {
                              basePath: Qs,
                              pageId: fs
                            } = ss;
                            const Ts = ms.flatMap((ss => ss.pageIds)),
                              ws = Ts.indexOf(fs),
                              Ds = ws > 0 ? is(Ts[ws - 1]) : null,
                              ls = ws < Ts.length - 1 ? is(Ts[ws + 1]) : null;
                            return (0, Os.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [Ds ? (0, Os.jsxs)(Ks.b, {
                                className: "DocsPagerLink Previous",
                                to: bs(Qs, Ds),
                                children: [(0, Os.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Os.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Ds.title
                                })]
                              }) : (0, Os.jsx)("span", {}), ls && (0, Os.jsxs)(Ks.b, {
                                className: "DocsPagerLink Next",
                                to: bs(Qs, ls),
                                children: [(0, Os.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Os.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: ls.title
                                })]
                              })]
                            })
                          }

                          function wK(ss) {
                            let {
                              basePath: Qs,
                              embedded: fs = !1
                            } = ss;
                            const {
                              pageSlug: ws = ""
                            } = (0, ls.B)(), vs = (0, ls.s)(), Us = (0, ls.v)(), Hs = (as = ws, qs.find((ss => ss.slug === as)));
                            var as;
                            const [Bs, As] = function() {
                              const [ss, Qs] = (0, Ts.useState)((() => {
                                const ss = WD.k.getItem(XD);
                                return "dark" === ss || "light" === ss ? ss : null
                              })), [fs, ws] = (0, Ts.useState)(RD.matches ? "light" : "dark");
                              return (0, Ts.useEffect)((() => {
                                const ss = () => {
                                  ws(RD.matches ? "light" : "dark")
                                };
                                return RD.addEventListener("change", ss), () => {
                                  RD.removeEventListener("change", ss)
                                }
                              }), []), [null !== ss && void 0 !== ss ? ss : fs, ss => {
                                WD.k.setItem(XD, ss), Qs(ss)
                              }]
                            }(), [ys, es] = (0, Ts.useState)(null), [ns, Ns] = (0, Ts.useState)(!1), [cs, Gs] = (0, Ts.useState)(!1), [Cs, hs] = (0, Ts.useState)([]), Zs = function(ss, Qs) {
                              const [fs, ws] = (0, Ts.useState)("");
                              return (0, Ts.useEffect)((() => {
                                if (!Qs) return;
                                let fs = 0;
                                const Ts = () => {
                                    var Ts, Ds;
                                    fs = 0;
                                    const Ks = Qs.getBoundingClientRect().top + sK;
                                    let ls = null !== (Ts = null === (Ds = ss[0]) || void 0 === Ds ? void 0 : Ds.anchor) && void 0 !== Ts ? Ts : "";
                                    for (const Qs of ss) {
                                      const ss = document.getElementById(Qs.anchor);
                                      ss && ss.getBoundingClientRect().top <= Ks && (ls = Qs.anchor)
                                    }
                                    Qs.scrollTop + Qs.clientHeight >= Qs.scrollHeight - 2 && Qs.scrollTop > 0 && ss.length > 0 && (ls = ss[ss.length - 1].anchor), ws(ls)
                                  },
                                  Ds = () => {
                                    fs || (fs = requestAnimationFrame(Ts))
                                  };
                                return Ts(), Qs.addEventListener("scroll", Ds, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(fs), Qs.removeEventListener("scroll", Ds)
                                }
                              }), [ss, Qs]), fs
                            }(Cs, ys), Ls = "" === ws && vs.hash ? function(ss) {
                              const Qs = (0, ks.v)(ss);
                              if (zs(is("welcome"), Qs)) return null;
                              const fs = Object.hasOwn(gs, Qs) ? gs[Qs] : null;
                              if (fs) return {
                                page: is(fs.pageId),
                                anchor: fs.anchor
                              };
                              const Ts = is("readme");
                              return zs(Ts, Qs) ? {
                                page: Ts,
                                anchor: Qs
                              } : Ys(`#${Qs}`)
                            }(vs.hash) : null;
                            (0, Ts.useEffect)((() => (Fs.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              Fs.d.set({
                                musicOnFromPage: !0
                              }), NT()
                            })), []), (0, Ts.useEffect)((() => {
                              const ss = ss => {
                                const Qs = ss.target;
                                if (Qs.closest(".DocsTextDialog")) return;
                                const fs = Qs.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(Qs.tagName);
                                "k" === ss.key && (ss.metaKey || ss.ctrlKey) || "/" === ss.key && !fs ? (ss.preventDefault(), Gs(!0)) : "Escape" === ss.key && Ns(!1)
                              };
                              return window.addEventListener("keydown", ss), () => {
                                window.removeEventListener("keydown", ss)
                              }
                            }), []);
                            const ds = (0, Ts.useRef)(null);
                            (0, Ts.useLayoutEffect)((() => {
                              var ss, Qs;
                              if (!ys) return;
                              const fs = ds.current === vs.pathname;
                              ds.current = vs.pathname;
                              const Ts = (0, ks.v)(vs.hash),
                                ws = Ts ? document.getElementById(Ts) : null;
                              if (null === (ss = ys.querySelector(".DocsTargeted")) || void 0 === ss || ss.classList.remove("DocsTargeted"), null === ws || void 0 === ws || null === (Qs = ws.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === Qs || Qs.classList.add("DocsTargeted"), ws) {
                                var Ds;
                                const ss = ws.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Ds = ws.closest(".DocsChangelogEntry")) && void 0 !== Ds ? Ds : ws).scrollIntoView({
                                  block: ss ? "center" : "start",
                                  behavior: fs ? "smooth" : "auto"
                                })
                              } else fs || ys.scrollTo({
                                top: 0
                              })
                            }), [ys, vs.pathname, vs.hash, vs.key]);
                            const ts = (0, Ts.useCallback)((() => {
                                Ns(!1)
                              }), []),
                              rs = (0, Ts.useCallback)((ss => {
                                Us({
                                  hash: ss
                                })
                              }), [Us]);
                            if (Ls) return (0, Os.jsx)(ls.e, {
                              replace: !0,
                              to: bs(Qs, Ls.page, Ls.anchor)
                            });
                            if (!Hs) return (0, Os.jsx)(ls.e, {
                              replace: !0,
                              to: Qs
                            });
                            const us = fs ? "div" : "main";
                            return (0, Os.jsx)(MQ.Provider, {
                              value: Qs,
                              children: (0, Os.jsx)(yQ.Provider, {
                                value: ys,
                                children: (0, Os.jsxs)("div", {
                                  ref: es,
                                  className: Ds()("DocsSite", {
                                    Embedded: fs,
                                    NavOpen: ns
                                  }),
                                  "data-theme": Bs,
                                  children: [(0, Os.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Os.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": ns ? "Close menu" : "Open menu",
                                      "aria-expanded": ns,
                                      onClick: () => {
                                        Ns(!ns)
                                      },
                                      children: (0, Os.jsx)(Ms, {
                                        name: ns ? "cross" : "menu"
                                      })
                                    }), (0, Os.jsxs)(Ks.b, {
                                      to: Qs,
                                      className: "DocsBrand",
                                      children: [(0, Os.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, Os.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, Os.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, Os.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        Gs(!0)
                                      },
                                      children: [(0, Os.jsx)(Ms, {
                                        name: "magnifying-glass"
                                      }), (0, Os.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Os.jsxs)("kbd", {
                                        children: [QK ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Os.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Os.jsxs)("a", {
                                        href: SD,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Os.jsx)(Ms, {
                                          name: "discord"
                                        }), (0, Os.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, Os.jsxs)("a", {
                                        href: oD,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Os.jsx)(Ms, {
                                          name: "external-link"
                                        }), (0, Os.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !fs && (0, Os.jsxs)(Ks.b, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Os.jsx)(Ms, {
                                          name: "play"
                                        }), (0, Os.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Os.jsx)(PD, {
                                        theme: Bs,
                                        onChange: As
                                      })]
                                    })]
                                  }), (0, Os.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Os.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Os.jsx)(fK, {
                                        basePath: Qs,
                                        activePageId: Hs.id,
                                        onNavigate: ts
                                      })
                                    }), (0, Os.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: ts
                                    }), (0, Os.jsxs)(us, {
                                      className: "DocsMain",
                                      children: [(0, Os.jsx)(ZD, {
                                        page: Hs,
                                        onTocChange: hs
                                      }, Hs.id), (0, Os.jsx)(TK, {
                                        basePath: Qs,
                                        pageId: Hs.id
                                      })]
                                    }), (0, Os.jsx)("aside", {
                                      className: Ds()("DocsToc", {
                                        Timeline: "changelog" === Hs.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Os.jsx)(JD, {
                                        isChangelog: "changelog" === Hs.layout,
                                        toc: Cs,
                                        activeAnchor: Zs,
                                        onNavigate: rs
                                      })
                                    })]
                                  }), (0, Os.jsx)(bD, {}), cs && (0, Os.jsx)(YD, {
                                    basePath: Qs,
                                    onClose: () => {
                                      Gs(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 5867: (ss, Qs, fs) => {
                          fs.d(Qs, {
                            D: () => as,
                            e: () => Ts,
                            i: () => Ks,
                            m: () => Ms,
                            p: () => As,
                            r: () => ls,
                            v: () => ws,
                            w: () => Ds,
                            x: () => Os,
                            z: () => Bs
                          });
                          const Ts = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function ws(ss) {
                            try {
                              return decodeURIComponent(ss.slice(1))
                            } catch {
                              return ss.slice(1)
                            }
                          }

                          function Ds(ss) {
                            return ss.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const Ks = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${Ts.source}`, "g");

                          function ls(ss, Qs) {
                            return 2 === ss.length ? Qs.replace(/^ (.*) $/, "$1") : Qs
                          }

                          function Fs(ss) {
                            return "" === ss.trim()
                          }

                          function vs(ss) {
                            const Qs = [];
                            for (const fs of ss.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Qs.length > 0 && Qs[Qs.length - 1].endsWith("\\") ? Qs[Qs.length - 1] += `|${fs}` : Qs.push(fs);
                            return Qs.map((ss => ss.trim().replaceAll("\\|", "|")))
                          }
                          const Us = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function Hs(ss) {
                            const Qs = [],
                              fs = [{
                                indent: -1,
                                items: Qs
                              }];
                            let Ts = null;
                            for (const ws of ss) {
                              const ss = ws.match(Us);
                              if (!ss) {
                                Ts && (Ts.text += ` ${ws.trim()}`);
                                continue
                              }
                              const Qs = ss[1].replace(/\t/g, "  ").length;
                              for (; Qs <= fs[fs.length - 1].indent;) fs.pop();
                              Ts = {
                                text: ss[3].trim(),
                                children: []
                              }, fs[fs.length - 1].items.push(Ts), fs.push({
                                indent: Qs,
                                items: Ts.children
                              })
                            }
                            return Qs
                          }

                          function as(ss) {
                            const Qs = ss.replace(/\r\n/g, "\n").split("\n"),
                              fs = [];
                            let Ts = 0;
                            for (; Ts < Qs.length;) {
                              const ss = Qs[Ts];
                              if (Fs(ss)) {
                                Ts++;
                                continue
                              }
                              const ws = ss.match(/^\s*```\s*(\w*)\s*$/);
                              if (ws) {
                                const ss = [];
                                for (Ts++; Ts < Qs.length && !/^\s*```\s*$/.test(Qs[Ts]);) ss.push(Qs[Ts]), Ts++;
                                Ts++, fs.push({
                                  kind: "code",
                                  lang: ws[1] || "text",
                                  code: ss.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const Ks = ss.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (Ks) {
                                const ss = Ks[2].trim();
                                fs.push({
                                  kind: "heading",
                                  level: Ks[1].length,
                                  text: ss,
                                  anchor: Ds(ss)
                                }), Ts++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(ss)) {
                                fs.push({
                                  kind: "rule"
                                }), Ts++;
                                continue
                              }
                              if (ss.trim().startsWith("|") && Ts + 1 < Qs.length && /^\s*\|[\s:|-]+\|\s*$/.test(Qs[Ts + 1])) {
                                const ws = vs(ss),
                                  Ds = [];
                                for (Ts += 2; Ts < Qs.length && Qs[Ts].trim().startsWith("|");) Ds.push(vs(Qs[Ts])), Ts++;
                                fs.push({
                                  kind: "table",
                                  header: ws,
                                  rows: Ds
                                });
                                continue
                              }
                              if (ss.startsWith(">")) {
                                const ss = [];
                                for (; Ts < Qs.length && Qs[Ts].startsWith(">");) ss.push(Qs[Ts].replace(/^>\s?/, "")), Ts++;
                                fs.push({
                                  kind: "quote",
                                  blocks: as(ss.join("\n"))
                                });
                                continue
                              }
                              if (Us.test(ss)) {
                                const ws = [],
                                  Ds = /^\s*\d+\./.test(ss);
                                for (; Ts < Qs.length && !Fs(Qs[Ts]) && (Us.test(Qs[Ts]) || /^\s+\S/.test(Qs[Ts]));) ws.push(Qs[Ts]), Ts++;
                                fs.push({
                                  kind: "list",
                                  ordered: Ds,
                                  items: Hs(ws)
                                });
                                continue
                              }
                              const ls = [];
                              for (; Ts < Qs.length && !Fs(Qs[Ts]) && !/^\s*```/.test(Qs[Ts]) && !/^#{1,6}\s/.test(Qs[Ts]) && !Qs[Ts].startsWith(">") && !Us.test(Qs[Ts]) && (!Qs[Ts].trim().startsWith("|") || 0 !== ls.length);) ls.push(Qs[Ts].trim()), Ts++;
                              0 === ls.length && (ls.push(Qs[Ts].trim()), Ts++), fs.push({
                                kind: "paragraph",
                                text: ls.join(" ")
                              })
                            }
                            return fs
                          }

                          function Bs(ss) {
                            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const fs = as(ss);
                            let Ts = "";
                            const ws = [],
                              Ds = [],
                              Ks = new Map;
                            for (const vs of fs) {
                              if ("heading" === vs.kind) {
                                var ls;
                                const ss = (null !== (ls = Ks.get(vs.anchor)) && void 0 !== ls ? ls : 0) + 1;
                                Ks.set(vs.anchor, ss), ss > 1 && (vs.anchor = `${vs.anchor}-${ss}`)
                              }
                              if ("heading" === vs.kind && 1 === vs.level && !Ts) {
                                Ts = vs.text;
                                continue
                              }
                              if ("heading" === vs.kind && vs.level <= Qs) {
                                Ds.push({
                                  heading: vs,
                                  blocks: []
                                });
                                continue
                              }
                              const ss = Ds.at(-1);
                              ss ? ss.blocks.push(vs) : ws.push(vs)
                            }
                            const Fs = ss => {
                              for (;
                                "rule" === (null === (Qs = ss.at(-1)) || void 0 === Qs ? void 0 : Qs.kind);) {
                                var Qs;
                                ss.pop()
                              }
                            };
                            Fs(ws);
                            for (const vs of Ds) Fs(vs.blocks);
                            return {
                              title: Ts,
                              intro: ws,
                              sections: Ds
                            }
                          }

                          function Os(ss) {
                            return [{
                              heading: null,
                              blocks: ss.intro
                            }, ...ss.sections.map((ss => ({
                              heading: ss.heading,
                              blocks: ss.blocks
                            })))]
                          }

                          function As(ss) {
                            return ss.flatMap((ss => "code" === ss.kind ? [ss] : "quote" === ss.kind ? As(ss.blocks) : []))
                          }

                          function Ms(ss) {
                            switch (ss.kind) {
                              case "heading":
                              case "paragraph":
                                return ss.text;
                              case "code":
                                return ss.code;
                              case "table":
                                return [ss.header, ...ss.rows].map((ss => ss.join(" "))).join(" ");
                              case "list": {
                                const Qs = ss => ss.map((ss => `${ss.text} ${Qs(ss.children)}`)).join(" ");
                                return Qs(ss.items)
                              }
                              case "quote":
                                return ss.blocks.map(Ms).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 5967: (ss, Qs, fs) => {
                          fs.d(Qs, {
                            d: () => ls
                          });
                          var Ts = fs(53),
                            ws = fs(340),
                            Ds = fs(2137),
                            Ks = fs(1357);

                          function ls(ss) {
                            let {
                              text: Qs
                            } = ss;
                            const fs = [];
                            let ls = "";
                            return (0, ws.sc)(Qs).forEach(((ss, Qs) => {
                              if ("string" === typeof ss || !(0, Ds.f)(ss.icon)) return void(ls += "string" === typeof ss ? ss : ss.icon);
                              const ws = Math.max(0, ls.trimEnd().search(/\S{1,12}$/));
                              fs.push((0, Ks.jsxs)(Ts.Fragment, {
                                children: [ls.slice(0, ws), (0, Ks.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [ls.slice(ws), (0, Ks.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": ss.icon,
                                    children: (0, Ks.jsx)(Ds.e, {
                                      itemName: ss.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, Qs)), ls = ""
                            })), fs.push(ls), (0, Ks.jsx)(Ks.Fragment, {
                              children: fs
                            })
                          }
                        }, 5897: (ss, Qs, fs) => {
                          fs.d(Qs, {
                            g: () => es,
                            d: () => ys
                          });
                          var Ts = fs(53),
                            ws = fs(1600),
                            Ds = fs(2118),
                            Ks = fs(5899),
                            ls = fs(1357);
                          const Fs = (0, Ts.memo)((function(ss) {
                            let {
                              initialParameters: Qs
                            } = ss;
                            const fs = (0, Ts.useRef)(null),
                              ws = (0, Ts.useRef)(null),
                              Fs = (0, Ts.useRef)(0),
                              vs = (0, Ts.useRef)(null),
                              Us = Qs.description,
                              Hs = Qs.Sf,
                              {
                                scale: as,
                                rotation: Bs
                              } = null !== Qs && void 0 !== Qs ? Qs : {},
                              Os = (0, Ks.f)();
                            return (0, Ts.useEffect)((() => {
                              const ss = Os.onFrame((() => {
                                const ss = Os.getState();
                                if (!ss.isActive || !fs.current || !ws.current) return;
                                const Qs = ss.state;
                                if (fs.current.value = Qs.progress, Qs.clickCount > Fs.current) {
                                  Fs.current = Qs.clickCount;
                                  const ss = ws.current;
                                  ss.classList.add("pulse"), vs.current = setTimeout((() => {
                                    ss.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(vs.current), ss()
                              }
                            }), [Os]), (0, ls.jsx)(ls.Fragment, {
                              children: (0, ls.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== as && {
                                    "--scale": as
                                  },
                                  ...null !== Bs && {
                                    "--rotation": `${Bs}deg`
                                  }
                                },
                                children: [(0, ls.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: fs
                                }), (0, ls.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: ws,
                                  children: (0, ls.jsx)(Ds.e, {
                                    text: [{
                                      icon: Hs
                                    }]
                                  })
                                }), (0, ls.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, ls.jsx)(Ds.e, {
                                    text: Us
                                  })
                                })]
                              })
                            })
                          }));
                          var vs = fs(1165),
                            Us = fs.n(vs);
                          const Hs = 2 * Math.PI * 90,
                            as = (0, Ts.memo)((function(ss) {
                              let {
                                initialParameters: Qs
                              } = ss;
                              const fs = (0, Ts.useRef)(null),
                                ws = (0, Ts.useRef)(null),
                                Fs = (0, Ts.useRef)(null),
                                vs = Qs.label,
                                as = Qs.icon,
                                Bs = Qs.fT,
                                {
                                  scale: Os,
                                  rotation: As,
                                  TT: Ms
                                } = null !== Qs && void 0 !== Qs ? Qs : {},
                                ys = (0, Ks.f)();
                              return (0, Ts.useEffect)((() => {
                                const ss = ys.onFrame((() => {
                                  var ss, Qs;
                                  const Ts = ys.getState();
                                  if (!Ts.isActive || !ws.current) return;
                                  const Ds = Ts.state,
                                    Ks = null !== (ss = Ds.timeRemaining) && void 0 !== ss ? ss : 0,
                                    ls = null !== (Qs = Ds.QT) && void 0 !== Qs ? Qs : 1,
                                    vs = Hs * (1 - Ks / ls);
                                  ws.current.style.strokeDashoffset = `${vs}`, fs.current && (fs.current.style.opacity = Ks > 0 ? "1" : "0"), Fs.current && Bs && (Fs.current.textContent = `${(Ks/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  ss()
                                }
                              }), [ys, Bs]), (0, ls.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: fs,
                                style: {
                                  ...null !== Os && {
                                    "--scale": Os
                                  },
                                  ...null !== As && {
                                    "--rotation": `${As}deg`
                                  }
                                },
                                children: [(0, ls.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, ls.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, ls.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, ls.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: Hs,
                                      ref: ws
                                    })]
                                  }), (0, ls.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, ls.jsx)(Ds.e, {
                                      text: [{
                                        icon: as
                                      }],
                                      className: Us()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: Ms
                                      })
                                    })
                                  })]
                                }), (0, ls.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, ls.jsx)(Ds.e, {
                                    text: vs,
                                    className: "QTETimedClickLabelText"
                                  }), Bs && (0, ls.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: Fs
                                  })]
                                })]
                              })
                            })),
                            Bs = (0, Ts.memo)((function(ss) {
                              let {
                                initialParameters: Qs
                              } = ss;
                              const fs = (0, Ts.useRef)(null),
                                ws = (0, Ts.useRef)(null),
                                Fs = (0, Ts.useRef)(null),
                                vs = (0, Ts.useRef)(!1),
                                Us = Qs.description,
                                Hs = null === Qs || void 0 === Qs ? void 0 : Qs.icon,
                                as = (0, Ks.f)();
                              return (0, Ts.useEffect)((() => {
                                const ss = as.onFrame((() => {
                                  const ss = as.getState();
                                  if (!ss.isActive) return;
                                  const Qs = ss.state;
                                  if (fs.current) {
                                    const ss = 100 * (Qs.catchZonePosition - Qs.DT / 2);
                                    fs.current.style.left = `${ss}%`, fs.current.style.width = 100 * Qs.DT + "%", Qs.isCatching !== vs.current && (vs.current = Qs.isCatching, Qs.isCatching ? fs.current.classList.add("catching") : fs.current.classList.remove("catching"))
                                  }
                                  ws.current && (ws.current.style.left = 100 * Qs.moverPosition + "%"), Fs.current && (Fs.current.value = Qs.progress)
                                }));
                                return () => {
                                  ss()
                                }
                              }), [as]), (0, ls.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, ls.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, ls.jsx)(Ds.e, {
                                    text: Us
                                  })
                                }), (0, ls.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: Fs
                                }), (0, ls.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, ls.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: fs
                                  }), (0, ls.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: ws,
                                    children: (0, ls.jsx)("span", {
                                      children: Hs && (0, ls.jsx)(Ds.e, {
                                        text: [{
                                          icon: Hs,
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
                          var Os = fs(641);
                          const As = (0, Ts.memo)((function(ss) {
                              let {
                                initialParameters: Qs
                              } = ss;
                              const fs = (0, Ts.useRef)(null),
                                ws = Qs.label,
                                Fs = Qs.aT,
                                {
                                  icon: vs,
                                  scale: Us,
                                  rotation: Hs
                                } = null !== Qs && void 0 !== Qs ? Qs : {},
                                as = 100 * (.5 - Fs / 2),
                                Bs = 100 * Fs,
                                As = (0, Ks.f)();
                              return (0, Ts.useEffect)((() => {
                                const ss = As.onFrame((() => {
                                  const ss = As.getState();
                                  if (!ss.isActive || !fs.current) return;
                                  const Qs = ss.state;
                                  fs.current.style.left = 100 * Qs.markerPosition + "%"
                                }));
                                return () => {
                                  ss()
                                }
                              }), [As]), (0, ls.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, Os.O)(Us) && {
                                    "--scale": Us
                                  },
                                  ...!(0, Os.O)(Hs) && {
                                    "--rotation": `${Hs}deg`
                                  }
                                },
                                children: [vs && (0, ls.jsx)(Ds.e, {
                                  text: [{
                                    icon: vs
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, ls.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, ls.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${as}%`,
                                      width: `${Bs}%`
                                    }
                                  }), (0, ls.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: fs
                                  })]
                                }), (0, ls.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, ls.jsx)(Ds.e, {
                                    text: ws
                                  })
                                })]
                              })
                            })),
                            Ms = (0, Ts.memo)((function(ss) {
                              let {
                                initialParameters: Qs
                              } = ss;
                              const fs = (0, Ts.useRef)(null),
                                [ws, Fs] = (0, Ts.useState)((() => new Array(Qs.AT).fill("pending"))),
                                [vs, Us] = (0, Ts.useState)((() => {
                                  const ss = Qs.eT;
                                  return (0, Os.O)(ss) || ss <= 0 ? [] : new Array(ss).fill("pending")
                                })),
                                Hs = Qs.label,
                                {
                                  icon: as
                                } = Qs,
                                Bs = (0, Ts.useRef)(0),
                                As = (0, Ts.useRef)(0),
                                Ms = (0, Ts.useRef)([]),
                                ys = (0, Ks.f)();
                              return (0, Ts.useEffect)((() => {
                                const ss = ys.onFrame((() => {
                                  const ss = ys.getState();
                                  if (!ss.isActive || !fs.current) return;
                                  const Qs = ss.state,
                                    Ts = 30 + 60 * Qs.outerCircleProgress;
                                  if (fs.current.setAttribute("r", String(Ts)), !0 === Qs.lastClickResult && Qs.successes > Bs.current) {
                                    fs.current.classList.remove("QTERhythmClickOuterCircle--miss"), fs.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const ss = setTimeout((() => {
                                      var ss;
                                      null === (ss = fs.current) || void 0 === ss || ss.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    Ms.current.push(ss)
                                  } else if (!1 === Qs.lastClickResult && Qs.misses > As.current) {
                                    fs.current.classList.remove("QTERhythmClickOuterCircle--hit"), fs.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const ss = setTimeout((() => {
                                      var ss;
                                      null === (ss = fs.current) || void 0 === ss || ss.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    Ms.current.push(ss)
                                  }
                                  Qs.successes === Bs.current && Qs.misses === As.current || (Bs.current = Qs.successes, As.current = Qs.misses, Fs((ss => {
                                    const fs = [...ss];
                                    for (let Ts = 0; Ts < Qs.AT; Ts++) fs[Ts] = Ts < Qs.successes ? "success" : "pending";
                                    return fs
                                  })), Us((ss => {
                                    if (0 === ss.length) return ss;
                                    const fs = [...ss];
                                    for (let Ts = 0; Ts < fs.length; Ts++) fs[Ts] = Ts < Qs.misses ? "miss" : "pending";
                                    return fs
                                  })))
                                }));
                                return () => {
                                  ss();
                                  for (const ss of Ms.current) clearTimeout(ss);
                                  Ms.current = []
                                }
                              }), [ys]), (0, ls.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, ls.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: ws.map(((ss, Qs) => (0, ls.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === ss ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, Qs)))
                                }), (0, ls.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, ls.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, ls.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, ls.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: fs
                                    })]
                                  }), as && (0, ls.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, ls.jsx)(Ds.e, {
                                      text: [{
                                        icon: as
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), vs.length > 0 && (0, ls.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: vs.map(((ss, Qs) => (0, ls.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === ss ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, Qs)))
                                }), (0, ls.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, ls.jsx)(Ds.e, {
                                    text: Hs
                                  })
                                })]
                              })
                            }));

                          function ys(ss) {
                            let {
                              qte: Qs
                            } = ss;
                            switch (Qs.type) {
                              case "progressBar":
                                return (0, ls.jsx)(Fs, {
                                  initialParameters: Qs.parameters
                                });
                              case "timedClick":
                                return (0, ls.jsx)(as, {
                                  initialParameters: Qs.parameters
                                });
                              case "gravityBar":
                                return (0, ls.jsx)(Bs, {
                                  initialParameters: Qs.parameters
                                });
                              case "precisionBar":
                                return (0, ls.jsx)(As, {
                                  initialParameters: Qs.parameters
                                });
                              case "rhythmClick":
                                return (0, ls.jsx)(Ms, {
                                  initialParameters: Qs.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const es = (0, Ts.memo)((function() {
                            const [ss, Qs] = (0, Ts.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, ws.f)("qteStateUpdated", (ss => {
                              Qs(ss)
                            })), ss.isActive && ss.type ? (0, ls.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, ls.jsx)(ys, {
                                qte: ss
                              })
                            }) : null
                          }))
                        }, 5899: (ss, Qs, fs) => {
                          fs.d(Qs, {
                            d: () => ls,
                            f: () => Fs
                          });
                          var Ts = fs(53),
                            ws = fs(1380),
                            Ds = fs(5905);
                          const Ks = {
                              getState: () => Ds.b.getCurrentState(),
                              onFrame: ws.K
                            },
                            ls = (0, Ts.createContext)(Ks);

                          function Fs() {
                            return (0, Ts.useContext)(ls)
                          }
                        }, 5969: (ss, Qs, fs) => {
                          fs.d(Qs, {
                            e: () => ps,
                            g: () => Is
                          });
                          var Ts = fs(5971),
                            ws = fs(340);
                          const Ds = 120,
                            Ks = 260,
                            ls = 1.15,
                            Fs = 1.2,
                            vs = 2,
                            Us = 1.08,
                            Hs = .8,
                            as = .95,
                            Bs = 8,
                            Os = "[\"')\\]\u300d\u300f\uff09]*",
                            As = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Os}$`),
                            Ms = new RegExp(`[?\uff1f]${Os}$`),
                            ys = new RegExp(`[!\uff01]${Os}$`),
                            es = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            ns = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            Ns = new RegExp(`[${ns}]`),
                            cs = new RegExp(`[${ns}]|[^${ns}]+`, "g"),
                            Gs = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function Cs(ss) {
                            let Qs = 2166136261;
                            for (let fs = 0; fs < ss.length; fs++) Qs ^= ss.charCodeAt(fs), Qs = Math.imul(Qs, 16777619);
                            return (Qs >>> 0) / 4294967295 * 2 - 1
                          }

                          function ks(ss) {
                            var Qs;
                            if (Ns.test(ss)) return 1;
                            const fs = ss.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              Ts = fs.replace(/[^0-9]/g, "");
                            if (Ts.length > 0 && !/\p{L}/u.test(fs)) return Math.min(Ts.length, 4);
                            const ws = null !== (Qs = fs.match(Gs)) && void 0 !== Qs ? Qs : [];
                            if (0 === ws.length) {
                              var Ds, Ks;
                              const ss = null !== (Ds = null === (Ks = fs.match(/\p{L}/gu)) || void 0 === Ks ? void 0 : Ks.length) && void 0 !== Ds ? Ds : 0;
                              return 0 === ss ? 0 : Math.min(Math.max(1, Math.round(ss / 2.5)), Bs)
                            }
                            const ls = fs.replace(/[^\p{L}]/gu, ""),
                              Fs = ws.length > 1 && "e" === ws.at(-1) && ls.endsWith("e") && !ls.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ss.replace(/[^\p{L}]/gu, ""));
                            return Math.min(ws.length - (Fs ? 1 : 0), Bs)
                          }

                          function hs(ss) {
                            return ss.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function Zs(ss) {
                            const Qs = ss.replace(/[^\p{L}]/gu, "");
                            return Qs.length >= 2 && Qs === Qs.toUpperCase() && Qs !== Qs.toLowerCase()
                          }

                          function Ls(ss, Qs) {
                            var fs;
                            const Bs = Qs && (0, Ts.n)(Qs),
                              Os = null !== (fs = null === Bs || void 0 === Bs ? void 0 : Bs.syllableMs) && void 0 !== fs ? fs : Ts.d,
                              ns = function(ss) {
                                const Qs = [];
                                for (const Ts of (0, ws.sc)(ss))
                                  if ("string" === typeof Ts)
                                    for (const ss of Ts.split(/(\s+)/)) {
                                      if ("" === ss) continue;
                                      if (/^\s+$/.test(ss)) {
                                        Qs.push({
                                          kind: "space",
                                          text: ss
                                        });
                                        continue
                                      }
                                      if (!Ns.test(ss)) {
                                        Qs.push({
                                          kind: "word",
                                          text: ss,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let Ts = !0;
                                      for (const ws of null !== (fs = ss.match(cs)) && void 0 !== fs ? fs : []) {
                                        var fs;
                                        const ss = Qs.at(-1);
                                        Ts || "word" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || Ns.test(ws) || /[\p{L}\p{N}]/u.test(ws) ? (Ts || Qs.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), Qs.push({
                                          kind: "word",
                                          text: ws,
                                          delayMs: 0
                                        }), Ts = !1) : ss.text += ws
                                      }
                                    } else Qs.push({
                                      kind: "icon",
                                      text: Ts.icon,
                                      delayMs: 0
                                    });
                                return Qs
                              }(ss),
                              Gs = [];
                            let Ls = [];
                            for (const Ts of ns) "space" !== Ts.kind && (Ls.push(Ts), As.test(Ts.text) && (Gs.push(Ls), Ls = []));
                            Gs.push(Ls);
                            const ds = [];
                            let ts = 0;
                            for (const Ts of Gs) {
                              var rs, us;
                              const ss = null !== (rs = null === (us = Ts.at(-1)) || void 0 === us ? void 0 : us.text) && void 0 !== rs ? rs : "",
                                Qs = Ms.test(ss),
                                fs = ys.test(ss),
                                ws = Ts.map((ss => "word" === ss.kind ? ks(ss.text) : 1)),
                                ns = ws.findLastIndex((ss => ss > 0));
                              for (const [Ms, ys] of Ts.entries()) {
                                const ss = "word" === ys.kind,
                                  Ts = ws[Ms];
                                ys.delayMs = ts;
                                for (let ws = 0; Bs && ws < Ts; ws++) {
                                  const {
                                    intonation: Ds
                                  } = Bs;
                                  let Ks = ns > 0 ? -Ds.declineSemitones * (Ms / ns) : 0;
                                  Ks += Cs(`${hs(ys.text)}|${ws}`) * Ds.variationSemitones;
                                  const As = Math.min(1, Ds.variationSemitones);
                                  let es = Bs.glideSemitones,
                                    Ns = 1;
                                  fs && (Ks += Ds.exclaimLiftSemitones, Ns *= ls), Qs && Ms === ns && (Ks += Ds.questionRiseSemitones * (Ts > 1 ? .5 + .5 * ws / (Ts - 1) : 1), ws === Ts - 1 && (es = Math.abs(es) + Ds.questionRiseSemitones / 2)), ss && Zs(ys.text) && (Ks += vs * As, Ns *= Fs), Ts > 1 && 0 === ws && (Ks += Hs * As, Ns *= Us), ds.push({
                                    atMs: ts + ws * Os,
                                    semitones: Ks,
                                    glideSemitones: es,
                                    durationMs: ws < Ts - 1 ? Math.min(Bs.durationMs, Os * as) : Bs.durationMs,
                                    level: Ns
                                  })
                                }
                                ts += Ts * Os + (As.test(ys.text) ? Ks : es.test(ys.text) ? Ds : 0)
                              }
                            }
                            return {
                              pieces: ns.map((ss => "space" === ss.kind ? ss : "icon" === ss.kind ? {
                                kind: "icon",
                                icon: ss.text,
                                delayMs: ss.delayMs
                              } : {
                                kind: "word",
                                text: ss.text,
                                delayMs: ss.delayMs
                              })),
                              blips: ds
                            }
                          }
                          var ds = fs(1260),
                            ts = fs(1326),
                            rs = fs(2153);

                          function us(ss) {
                            if ("string" === typeof ss) return ss;
                            const Qs = ts.e.get().getCurrentLanguageCode();
                            return (0, ds.v)(Qs, ss.translationKey, (0, ds.u)(ss.params, rs.d.shown))
                          }

                          function Is(ss) {
                            const Qs = void 0 === ss.voice ? null : (0, Ts.r)(ss.voice),
                              fs = Qs && (0, Ts.n)(Qs);
                            return {
                              plan: Ls(us(ss.line), fs),
                              synth: fs
                            }
                          }

                          function ps(ss) {
                            const Qs = [];
                            let fs = [];
                            for (const [ws, Ds] of ss.entries()) {
                              var Ts;
                              "space" === Ds.kind && (" " !== Ds.text || "icon" !== (null === (Ts = ss[ws + 1]) || void 0 === Ts ? void 0 : Ts.kind)) ? (fs.length > 0 && Qs.push(fs), Qs.push([Ds]), fs = []) : fs.push(Ds)
                            }
                            return fs.length > 0 && Qs.push(fs), Qs
                          }
                        }, 5980: (ss, Qs, fs) => {
                          fs.d(Qs, {
                            c: () => Us,
                            d: () => Hs
                          });
                          var Ts = fs(5988),
                            ws = fs(20);
                          const Ds = .25,
                            Ks = .85,
                            ls = .02,
                            Fs = .01;

                          function vs(ss, Qs, fs, Ts, ws, Ds, ls) {
                            const {
                              waveform: Fs,
                              pitchHz: vs,
                              attackMs: Us,
                              releaseMs: Hs,
                              lowpassHz: as
                            } = fs, Bs = ws + Ts.durationMs / 1e3, Os = vs * 2 ** (Ts.semitones / 12), As = ss.createOscillator();
                            As.type = Fs, As.frequency.setValueAtTime(Os, ws), As.frequency.exponentialRampToValueAtTime(Os * 2 ** (Ts.glideSemitones / 12), Bs);
                            const Ms = ws + Math.min(Us, Ts.durationMs) / 1e3,
                              ys = ss.createGain();
                            ys.gain.setValueAtTime(0, ws), ys.gain.linearRampToValueAtTime(Ds, Ms), ys.gain.linearRampToValueAtTime(Ds * Ks, Math.max(Ms, Bs - Hs / 1e3)), ys.gain.linearRampToValueAtTime(0, Bs);
                            const es = [As];
                            if (null !== as) {
                              const Qs = ss.createBiquadFilter();
                              Qs.type = "lowpass", Qs.frequency.value = as, es.push(Qs)
                            }
                            es.push(ys, Qs);
                            for (let Ks = 1; Ks < es.length; Ks++) es[Ks - 1].connect(es[Ks]);
                            return As.onended = () => {
                              for (const ss of es.slice(0, -1)) ss.disconnect();
                              ls()
                            }, As.start(ws), As.stop(Bs), As
                          }

                          function Us(ss, Qs, fs, Ts, ws, Ks) {
                            if (0 === Ts.length) return Ks(), () => {};
                            const Us = Ds * fs.volume * ws,
                              Hs = ss.createGain();
                            Hs.connect(Qs);
                            const as = ss.currentTime + ls,
                              Bs = new Set;
                            for (const Ds of Ts) {
                              const Qs = vs(ss, Hs, fs, Ds, as + Ds.atMs / 1e3, Us * Ds.level, (() => {
                                Bs.delete(Qs), 0 === Bs.size && (Hs.disconnect(), Ks())
                              }));
                              Bs.add(Qs)
                            }
                            return () => {
                              const Qs = ss.currentTime;
                              Hs.gain.setTargetAtTime(0, Qs, Fs);
                              for (const ss of Bs) try {
                                ss.stop(Qs + 5 * Fs)
                              } catch {}
                            }
                          }

                          function Hs(ss, Qs) {
                            var fs;
                            const Ds = Ts.Howler.ctx,
                              Ks = Ts.Howler.masterGain;
                            if (!Ds || !Ks || !ws.d.get("soundOnFromAd")) return () => {};
                            const ls = Ts.Howler;
                            return null === (fs = ls._autoResume) || void 0 === fs || fs.call(ls), Us(Ds, Ks, ss, Qs, ws.d.get("soundVolume"), (() => {
                              var ss;
                              null === (ss = ls._autoSuspend) || void 0 === ss || ss.call(ls)
                            }))
                          }
                        }, 5956: (ss, Qs, fs) => {
                          fs.d(Qs, {
                            b: () => ls,
                            e: () => ws,
                            h: () => Fs,
                            k: () => Ks,
                            l: () => Ds
                          });
                          var Ts = fs(5954);
                          const ws = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Ds = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            Ks = `${Ts.k} lists every page of the Bloxd Code API docs.`;

                          function ls(ss, Qs) {
                            return `${ss.url}${encodeURIComponent(Qs.toWellFormed())}`
                          }

                          function Fs(ss) {
                            const Qs = ls(ws, ss);
                            return Qs.length <= 3e4 ? {
                              url: Qs,
                              sendsPrompt: !0
                            } : {
                              url: new URL(ws.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 5988: (ss, Qs, fs) => {
                          fs.r(Qs), fs.d(Qs, {
                            Howl: () => ws.Howl,
                            Howler: () => ws.Howler,
                            musicOutput: () => Ms,
                            readyAudioContext: () => ys
                          });
                          var Ts, ws = fs(5996),
                            Ds = fs(4924),
                            Ks = fs(5735);
                          const ls = ws.Howler;

                          function Fs() {
                            var ss, Qs;
                            if (ls.ctx || !ls.usingWebAudio || "undefined" === typeof AudioContext || !(0, Ks.i)()) return;
                            const fs = navigator.audioSession;
                            let Ts;
                            "auto" === (null === fs || void 0 === fs ? void 0 : fs.type) && (fs.type = "ambient");
                            try {
                              Ts = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const ws = Ts.createGain();
                            ws.gain.setValueAtTime(ls._muted ? 0 : null !== (ss = ls._volume) && void 0 !== ss ? ss : 1, Ts.currentTime), ws.connect(Ts.destination), ls.ctx = Ts, ls.masterGain = ws, null === (Qs = ls._setup) || void 0 === Qs || Qs.call(ls)
                          }
                          ls._mobileUnloaded = !0;
                          const vs = ls.volume.bind(ws.Howler);
                          ls.volume = function() {
                            return Fs(), vs(...arguments)
                          };
                          const Us = ls.mute.bind(ws.Howler);
                          ls.mute = ss => (Fs(), Us(ss));
                          const Hs = ws.Howl.prototype,
                            as = Hs.init;

                          function Bs() {
                            for (; ls._html5AudioPool.length < ls.html5PoolSize;) {
                              const ss = new Audio;
                              ss._unlocked = !0, ls._releaseHtml5Audio(ss)
                            }
                            for (const Qs of ls._howls)
                              if (!Qs._webAudio)
                                for (const fs of Qs._getSoundIds()) {
                                  var ss;
                                  const Ts = null === (ss = Qs._soundById(fs)) || void 0 === ss ? void 0 : ss._node;
                                  Ts && !Ts._unlocked && (Ts._unlocked = !0, Ts.load())
                                }
                          }
                          Hs.init = function(ss) {
                            return Fs(), as.call(this, ss)
                          }, (0, Ks.i)() && (ls._unlockAudio = () => {
                            const ss = ls.ctx;
                            if (ls._audioUnlocked || !ss) return;
                            ls.autoUnlock = !1;
                            const Qs = ss.createBuffer(1, 1, 22050);
                            ls._scratchBuffer = Qs;
                            const fs = new AbortController;
                            let Ts = "afterPaint";
                            const ws = () => {
                                var Ts;
                                if (ls._audioUnlocked) return;
                                null === (Ts = ls._autoResume) || void 0 === Ts || Ts.call(ls);
                                const ws = ss.createBufferSource();
                                ws.buffer = Qs, ws.connect(ss.destination), ws.start(0), ss.resume().catch((() => {})), ws.onended = () => {
                                  ws.disconnect(0), ls._audioUnlocked = !0, fs.abort();
                                  for (const ss of ls._howls) ss._emit("unlock")
                                }
                              },
                              Fs = () => {
                                Bs(), ws()
                              },
                              vs = Qs => {
                                if (Bs(), "inTap" === Ts) {
                                  if ("running" === ss.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), ws()
                                } else "afterPaint" === Ts && (Ts = "queued", (0, Ds.e)(Qs.timeStamp, (() => {
                                  Ts = "inTap", ws()
                                })))
                              };
                            for (const Ds of ["touchstart", "touchend"]) document.addEventListener(Ds, Fs, {
                              capture: !0,
                              signal: fs.signal
                            });
                            for (const Ds of Ks.e) document.addEventListener(Ds, vs, {
                              capture: !0,
                              signal: fs.signal
                            })
                          });
                          let Os = 0;
                          const As = null === (Ts = ls._autoSuspend) || void 0 === Ts ? void 0 : Ts.bind(ws.Howler);

                          function Ms() {
                            ys();
                            const {
                              ctx: ss,
                              masterGain: Qs
                            } = ls;
                            return ss && Qs ? {
                              ctx: ss,
                              destination: Qs,
                              holdAwake: ss => {
                                var Qs, fs;
                                (Os += ss ? 1 : -1, ss) ? null === (Qs = ls._autoResume) || void 0 === Qs || Qs.call(ls): null === (fs = ls._autoSuspend) || void 0 === fs || fs.call(ls)
                              },
                              wake: () => {
                                var Qs;
                                "running" !== ss.state && (null === (Qs = ls._autoResume) || void 0 === Qs || Qs.call(ls), ss.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function ys() {
                            var ss;
                            (ls.volume(), ls.ctx && ls.autoUnlock) && (null === (ss = ls._unlockAudio) || void 0 === ss || ss.call(ls))
                          }
                          As && (ls._autoSuspend = () => Os > 0 ? ws.Howler : As())
                        }, 6004: (ss, Qs, fs) => {
                          function Ts(ss) {
                            return {
                              notAfter: ss
                            }
                          }
                          fs.d(Qs, {
                            e: () => Fs,
                            f: () => vs,
                            h: () => ls,
                            l: () => Ts,
                            n: () => ws,
                            q: () => Ds,
                            s: () => Ks,
                            t: () => Us,
                            v: () => Hs
                          });
                          const ws = Ts("\\w$."),
                            Ds = Ts("\\w.,");

                          function Ks(ss) {
                            return Qs => Fs(Qs, ss)
                          }

                          function ls(ss) {
                            return Qs => !ss.test(Qs.input.slice(0, Qs.index))
                          }

                          function Fs(ss, Qs) {
                            return ss.index > 0 && new RegExp(`[${Qs}]`).test(ss.input[ss.index - 1])
                          }

                          function vs(ss, Qs, fs) {
                            return function(ss) {
                              return void 0 !== ss && "function" !== typeof ss
                            }(fs) ? function(ss, Qs, fs) {
                              const Ts = Qs.flags.replace(/[gy]/g, ""),
                                ws = new RegExp(`[^${fs}](?:${Qs.source})`, `${Ts}g`),
                                Ds = [],
                                Ks = fs => {
                                  const Ts = fs.index + fs[0].length;
                                  return ("" === fs[0] ? as(ss, Qs, Ts) : Ts) - 1
                                },
                                ls = new RegExp(`(?:${Qs.source})`, `${Ts}y`).exec(ss);
                              if (ls) {
                                if (Ds.push(ls), !Qs.global) return Ds;
                                ws.lastIndex = Ks(ls)
                              }
                              for (let Fs = ws.exec(ss); Fs; Fs = ws.exec(ss)) {
                                const fs = as(ss, Qs, Fs.index) - Fs.index;
                                if (Fs[0] = Fs[0].slice(fs), Fs.index += fs, Ds.push(Fs), !Qs.global) break;
                                ws.lastIndex = Ks(Fs)
                              }
                              return Ds
                            }(ss, Qs, fs.notAfter) : function(ss, Qs, fs) {
                              const Ts = new RegExp(Qs.source, `${Qs.flags.replace(/[gy]/g,"")}g`),
                                ws = [];
                              for (let Ds = Ts.exec(ss); Ds; Ds = Ts.exec(ss))
                                if (!fs || fs(Ds)) {
                                  if (ws.push(Ds), !Qs.global) break;
                                  "" === Ds[0] && (Ts.lastIndex = as(ss, Qs, Ts.lastIndex))
                                } else Ts.lastIndex = as(ss, Qs, Ds.index);
                              return ws
                            }(ss, Qs, fs)
                          }

                          function Us(ss, Qs, fs, Ts) {
                            let ws = "",
                              Ds = 0;
                            for (const Ks of vs(ss, Qs, fs)) ws += ss.slice(Ds, Ks.index) + Ts(Ks), Ds = Ks.index + Ks[0].length;
                            return ws + ss.slice(Ds)
                          }

                          function Hs(ss, Qs, fs) {
                            const Ts = [];
                            let ws = 0;
                            for (const Ds of vs(ss, Qs, fs)) Ts.push(ss.slice(ws, Ds.index)), ws = Ds.index + Ds[0].length;
                            return [...Ts, ss.slice(ws)]
                          }

                          function as(ss, Qs, fs) {
                            var Ts;
                            return fs + (Qs.unicode && (null !== (Ts = ss.codePointAt(fs)) && void 0 !== Ts ? Ts : 0) > 65535 ? 2 : 1)
                          }
                        }, 5954: (ss, Qs, fs) => {
                          fs.d(Qs, {
                            D: () => Bs,
                            d: () => ws,
                            f: () => Fs,
                            i: () => Ds,
                            k: () => Ks,
                            o: () => ls,
                            r: () => Ms,
                            t: () => Us,
                            v: () => Hs,
                            z: () => As
                          });
                          var Ts = fs(1754);
                          const ws = 24e3,
                            Ds = "/docs/llms.txt",
                            Ks = `${Ts.d}${Ds}`,
                            ls = "/llms.txt",
                            Fs = "/docs/llms-full.txt";

                          function vs(ss) {
                            return ss || "index"
                          }

                          function Us(ss) {
                            return `/docs/${vs(ss)}.md`
                          }

                          function Hs(ss, Qs) {
                            return `/docs/${vs(ss)}/${Qs+1}.md`
                          }
                          const as = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function Bs(ss) {
                            const Qs = as.exec(ss);
                            return null === Qs ? null : {
                              name: Qs[1],
                              part: void 0 === Qs[2] ? null : Number(Qs[2])
                            }
                          }
                          const Os = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function As(ss) {
                            const Qs = Os.exec(ss);
                            if (null === Qs) return null;
                            const [, fs = "", Ts] = Qs;
                            return void 0 === Ts ? Us(fs) : Hs(fs, Number(Ts) - 1)
                          }

                          function Ms(ss) {
                            return `/docsHtml/${vs(ss)}.html`
                          }
                        }, 5971: (ss, Qs, fs) => {
                          fs.d(Qs, {
                            d: () => ws,
                            f: () => Ts,
                            j: () => Ds,
                            n: () => Fs,
                            r: () => Ks
                          });
                          const Ts = ["sine", "triangle", "square", "sawtooth"],
                            ws = 55,
                            Ds = {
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

                          function Ks(ss) {
                            return "string" !== typeof ss ? ss : Object.hasOwn(Ds, ss) ? Ds[ss] : null
                          }

                          function ls(ss, Qs, fs) {
                            return Math.min(fs, Math.max(Qs, ss))
                          }

                          function Fs(ss) {
                            const Qs = ls(ss.durationMs, 10, 500),
                              fs = ls(ss.attackMs, 0, Qs),
                              {
                                intonation: ws
                              } = ss;
                            return {
                              waveform: Ts.includes(ss.waveform) ? ss.waveform : "sine",
                              pitchHz: ls(ss.pitchHz, 20, 4e3),
                              glideSemitones: ls(ss.glideSemitones, -24, 24),
                              durationMs: Qs,
                              attackMs: fs,
                              releaseMs: ls(ss.releaseMs, 0, Qs - fs),
                              lowpassHz: null === ss.lowpassHz ? null : ls(ss.lowpassHz, 20, 2e4),
                              volume: ls(ss.volume, 0, 2),
                              intonation: {
                                variationSemitones: ls(ws.variationSemitones, 0, 6),
                                declineSemitones: ls(ws.declineSemitones, 0, 12),
                                questionRiseSemitones: ls(ws.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: ls(ws.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: ls(ss.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const ss in modules) Object.freeze(modules[ss]);