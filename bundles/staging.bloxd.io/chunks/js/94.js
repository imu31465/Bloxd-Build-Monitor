export const id = 94;
export const ids = [94, 110];
export const modules = {
    5624: (tt, jt, bt) => {
      bt.d(jt, {
        c: () => ot,
        g: () => rt
      });
      var dt = bt(1116),
        qt = bt.n(dt),
        Kt = bt(44),
        Wt = bt(1204),
        Dt = bt(5626),
        Qt = bt(2037),
        Ct = bt(3364),
        Jt = bt(5629),
        Vt = bt(1317);
      const pt = new WeakMap;
      let It = 0;

      function Tt(tt) {
        let jt = pt.get(tt);
        return void 0 === jt && (jt = It++, pt.set(tt, jt)), jt
      }

      function nt(tt) {
        let {
          piece: jt
        } = tt;
        return "space" === jt.kind ? (0, Vt.jsx)(Vt.Fragment, {
          children: jt.text
        }) : (0, Vt.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${jt.delayMs}ms`
          },
          children: (0, Vt.jsx)(Dt.e, {
            text: "icon" === jt.kind ? `[[${jt.icon}]]` : jt.text
          })
        })
      }

      function ot(tt) {
        let {
          display: jt
        } = tt;
        const {
          selectedLanguage: bt
        } = (0, Wt.J)(), dt = (0, Kt.useMemo)((() => (0, Jt.b)((0, Jt.f)(jt).plan.pieces)), [jt, bt.code]);
        return (0, Vt.jsxs)("div", {
          className: qt()("Dialogue", {
            DialogueAnimateIn: !1 !== jt.animateIn
          }),
          children: [jt.speakerName && (0, Vt.jsx)(Qt.b, {
            text: jt.speakerName,
            className: "DialogueSpeaker"
          }), (0, Vt.jsx)("p", {
            className: "DialogueLine",
            children: dt.map(((tt, jt) => 1 === tt.length && "space" === tt[0].kind ? tt[0].text : (0, Vt.jsx)("span", {
              className: "DialogueGlue",
              children: tt.map(((tt, jt) => (0, Vt.jsx)(nt, {
                piece: tt
              }, jt)))
            }, jt)))
          })]
        })
      }
      const rt = (0, Kt.memo)((function() {
        const tt = (0, Ct.h)("dialogue");
        return (0, Vt.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: tt && (0, Vt.jsx)(ot, {
            display: tt
          }, Tt(tt))
        })
      }))
    },
    5514: (tt, jt, bt) => {
        bt.r(jt), bt.d(jt, {
          default: () => bW
        });
        var dt = bt(44),
          qt = bt(1116),
          Kt = bt.n(qt),
          Wt = bt(1609),
          Dt = bt(1616),
          Qt = bt(16),
          Ct = bt(64),
          Jt = bt(5520),
          Vt = bt(5531),
          pt = bt(5538),
          It = bt(5085),
          Tt = bt(1317);
        const nt = "/textures/docs/icons";

        function ot(tt) {
          let {
            name: jt,
            isTinted: bt,
            className: dt,
            style: qt
          } = tt;
          const Wt = `${nt}/${jt}.png`;
          return bt ? (0, Tt.jsxs)("span", {
            className: Kt()("DocsPixelIcon", "Tinted", dt),
            "aria-hidden": "true",
            style: qt,
            children: [(0, Tt.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${Wt}")`,
                WebkitMaskImage: `url("${Wt}")`
              }
            }), (0, Tt.jsx)("img", {
              src: Wt,
              alt: ""
            })]
          }) : (0, Tt.jsx)("img", {
            className: Kt()("DocsPixelIcon", dt),
            src: Wt,
            alt: "",
            "aria-hidden": "true",
            style: qt
          })
        }
        const rt = 1500;

        function it() {
          const [tt, jt] = (0, dt.useState)(null);
          (0, dt.useEffect)((() => {
            if (null === tt) return;
            const bt = setTimeout((() => {
              jt(null)
            }), rt);
            return () => {
              clearTimeout(bt)
            }
          }), [tt]);
          return [tt, tt => {
            (0, It.d)(tt).then((() => {
              jt({
                text: tt,
                failed: !1
              })
            }), (bt => {
              console.error("Could not copy to the clipboard", bt), jt({
                text: tt,
                failed: !0
              })
            }))
          }]
        }

        function Rt(tt) {
          let {
            text: jt,
            label: bt,
            className: dt
          } = tt;
          const [qt, Wt] = it(), Dt = !1 === (null === qt || void 0 === qt ? void 0 : qt.failed);
          return (0, Tt.jsxs)("button", {
            type: "button",
            className: Kt()("DocsCopyButton", dt, {
              Copied: Dt
            }),
            title: "Copy to clipboard",
            "aria-label": bt ? void 0 : `Copy ${jt}`,
            onClick: tt => {
              tt.stopPropagation(), Wt(jt)
            },
            children: [(0, Tt.jsx)(ot, {
              name: Dt ? "check" : "copy"
            }), bt && (0, Tt.jsx)("span", {
              children: Dt ? "Copied" : null !== qt && void 0 !== qt && qt.failed ? "Copy failed" : bt
            })]
          })
        }
        Jt.e.registerLanguage("javascript", Vt.d), Jt.e.registerLanguage("typescript", pt.e);
        const zt = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          lt = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          Bt = 24;

        function Yt(tt) {
          let {
            code: jt,
            lang: bt,
            compact: qt = !1
          } = tt;
          const Wt = (0, dt.useMemo)((() => function(tt, jt) {
              const bt = zt[jt];
              return bt ? Jt.e.highlight(tt, {
                language: bt
              }).value : tt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(jt, bt)), [jt, bt]),
            Dt = jt.split("\n").length,
            Qt = !qt && Dt > Bt + 6,
            [Ct, Vt] = (0, dt.useState)(!1),
            pt = zt[bt];
          return (0, Tt.jsxs)("div", {
            className: Kt()("DocsCodeBlock", {
              Compact: qt,
              Collapsed: Qt && !Ct
            }),
            children: [!qt && (0, Tt.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Tt.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: pt ? lt[pt] : "Text"
              }), (0, Tt.jsx)(Rt, {
                text: jt,
                label: "Copy"
              })]
            }), (0, Tt.jsx)("pre", {
              children: (0, Tt.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: Wt
                }
              })
            }), Qt && (0, Tt.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": Ct,
              onClick: () => {
                Vt(!Ct)
              },
              children: [(0, Tt.jsx)(ot, {
                name: Ct ? "chevron-up" : "chevron-down"
              }), Ct ? "Show less" : `Show all ${Dt} lines`]
            })]
          })
        }
        var Nt = bt(5546);
        var vt = bt(5552);
        const Ot = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function St(tt) {
          const jt = new Map;
          let bt, dt = [],
            qt = !1;
          const Kt = () => {
            bt && jt.set(bt.name, bt.lines.join("\n").trimEnd())
          };
          for (const Wt of tt.split("\n")) {
            const tt = Wt.match(Ot);
            qt || Wt.startsWith("/*") ? (qt || (Kt(), bt = void 0), dt.push(Wt), qt = !Wt.includes("*/")) : tt ? (Kt(), bt = {
              name: tt[1],
              lines: [...dt, Wt]
            }, dt = []) : bt && (Wt.startsWith(" ") || Wt.startsWith("\t") || /^[}\])|]/.test(Wt)) ? bt.lines.push(Wt) : bt && "" !== Wt.trim() && (Kt(), bt = void 0)
          }
          return Kt(), jt
        }

        function Mt(tt) {
          return "methods" === tt || "callbacks" === tt || "settings" === tt
        }
        const Ht = {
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
              setterSnippet: (tt, jt) => `api.setClientOption(playerId, "${tt}", ${jt})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (tt, jt) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${tt}", ${jt})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (tt, jt) => `api.setMobSetting(mobId, "${tt}", ${jt})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (tt, jt) => `api.setVehicleSetting(vehicleId, "${tt}", ${jt})`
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
          ct = {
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

        function st(tt) {
          return tt.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function mt(tt) {
          let jt = !1;
          return tt.split("\n").map((tt => (tt.startsWith("```") && (jt = !jt), !jt && /^#{3,} /.test(tt) ? tt.slice(1) : tt))).join("\n")
        }

        function et(tt) {
          return "readme" === tt ? "getting-started" : st(tt)
        }
        const Ut = "## Glossary of Referenced Types";
        const Gt = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...vt.c.flatMap((tt => {
            const jt = {
              id: tt.id,
              slug: et(tt.id),
              title: tt.title,
              markdown: tt.content,
              ...Ht[tt.id]
            };
            if ("readme" === tt.id) return function(tt) {
              const jt = tt.markdown.indexOf(Ut),
                bt = tt.markdown.indexOf("\n```", jt),
                dt = tt.markdown.indexOf("\n```", bt + 1);
              if (-1 === jt || -1 === bt || -1 === dt) throw new Error(`Getting started has no "${Ut}" section with a code block`);
              const qt = tt.markdown.slice(jt + 31, bt).trim(),
                Kt = [...St(tt.markdown.slice(tt.markdown.indexOf("\n", bt + 1) + 1, dt))].map((tt => {
                  let [jt, bt] = tt;
                  return `## ${jt}\n\n\`\`\`ts\n${bt}\n\`\`\`\n`
                })),
                Wt = tt.markdown.slice(tt.markdown.indexOf("\n", dt + 1) + 1);
              return [{
                ...tt,
                markdown: `${tt.markdown.slice(0,jt)}${Wt}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${qt}\n\n${Kt.join("\n")}`
              }]
            }(jt);
            if ("howTo" === tt.id) {
              const {
                parent: tt,
                guides: bt
              } = function(tt) {
                const [jt, ...bt] = tt.markdown.split(/^(?=## )/m), dt = [jt], qt = [];
                for (const Wt of bt) {
                  var Kt;
                  const jt = Wt.indexOf("\n"),
                    bt = Wt.slice(3, jt).trim(),
                    Dt = Wt.slice(jt + 1);
                  if (!Dt.includes("```")) {
                    dt.push(Wt);
                    continue
                  }
                  const Qt = null !== (Kt = ct[bt]) && void 0 !== Kt ? Kt : {
                    icon: "lightbulb",
                    summary: `How to use ${bt.toLowerCase()} in World Code.`
                  };
                  qt.push({
                    id: `${tt.id}${bt.split(/[^A-Za-z0-9]+/).map((tt=>tt.charAt(0).toUpperCase()+tt.slice(1))).join("")}`,
                    slug: `${tt.slug}-${st(bt)}`,
                    title: bt,
                    layout: "article",
                    sourceAnchor: (0, Nt.s)(bt),
                    markdown: `# ${bt}\n\n${mt(Dt)}`,
                    ...Qt
                  })
                }
                return {
                  parent: {
                    ...tt,
                    markdown: dt.join(""),
                    childPageIds: qt.map((tt => tt.id))
                  },
                  guides: qt
                }
              }(jt);
              return [tt, ...bt]
            }
            return [jt]
          }))],
          xt = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...Gt.filter((tt => void 0 !== tt.sourceAnchor)).map((tt => tt.id))]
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

        function ht(tt) {
          return Gt.find((jt => jt.id === tt))
        }
        const Zt = new Map;

        function Pt(tt) {
          let jt = Zt.get(tt.id);
          return jt || (jt = (0, Nt.z)(tt.markdown, "changelog" === tt.layout ? 3 : 2), Zt.set(tt.id, jt)), jt
        }

        function ut(tt, jt) {
          return Pt(tt).sections.some((tt => tt.heading.anchor === jt || tt.blocks.some((tt => "heading" === tt.kind && tt.anchor === jt))))
        }

        function gt(tt) {
          const [jt, ...bt] = tt.replace(/^#/, "").split("-"), dt = Gt.find((tt => tt.id === jt));
          if (!dt) return null;
          const qt = bt.length > 0 ? (0, Nt.s)(bt.join("-")) : "";
          for (const Wt of null !== (Kt = dt.childPageIds) && void 0 !== Kt ? Kt : []) {
            var Kt;
            const tt = ht(Wt);
            if (tt.sourceAnchor === qt) return {
              page: tt,
              anchor: ""
            };
            if (ut(tt, qt)) return {
              page: tt,
              anchor: qt
            }
          }
          return {
            page: dt,
            anchor: qt
          }
        }
        const Xt = {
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

        function Et(tt, jt) {
          let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const dt = jt.slug ? `${tt}/${jt.slug}` : tt;
          return bt ? `${dt}#${bt}` : dt
        }
        var Ft = bt(5562);
        const yt = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          Lt = new Set(["GameApi", "Console", "_TypeOf"]),
          kt = 4;

        function ft(tt) {
          let jt = tt.length;
          for (; jt > 0 && "" === tt[jt - 1].trim();) jt--;
          return tt.slice(0, jt)
        }

        function wt(tt) {
          var jt;
          const bt = ft(tt);
          if (null === (jt = bt.at(-1)) || void 0 === jt || !jt.trimEnd().endsWith("*/")) return {
            lines: bt,
            doc: ""
          };
          const dt = bt.findLastIndex((tt => tt.startsWith("/**")));
          return -1 === dt ? {
            lines: bt,
            doc: ""
          } : {
            lines: ft(bt.slice(0, dt)),
            doc: bt.slice(dt).join("\n")
          }
        }

        function At(tt) {
          var jt;
          const bt = tt.split("\n"),
            dt = bt.flatMap(((tt, jt) => yt.test(tt) ? [jt] : []));
          let qt = wt(bt.slice(0, null !== (jt = dt[0]) && void 0 !== jt ? jt : bt.length)).doc;
          return dt.map(((tt, jt) => {
            var Kt;
            const Wt = wt(bt.slice(tt, null !== (Kt = dt[jt + 1]) && void 0 !== Kt ? Kt : bt.length)),
              Dt = {
                name: bt[tt].match(yt)[1],
                doc: qt,
                lines: Wt.lines
              };
            return qt = Wt.doc, Dt
          }))
        }

        function tj(tt) {
          var jt;
          const bt = tt.match(/^readonly \[([\s\S]*)\]$/);
          return bt ? null !== (jt = bt[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== jt ? jt : [] : null
        }

        function jj(tt) {
          if (!tt.startsWith("{") || !tt.endsWith("}")) return null;
          const jt = {
              keys: [],
              values: []
            },
            bt = tt => {
              const bt = tt.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              bt && (jt.keys.push(bt[1].startsWith('"') ? bt[1] : `"${bt[1]}"`), jt.values.push(bt[2].trim()))
            };
          let dt = 0,
            qt = "";
          for (const Kt of tt.slice(1, -1)) "{[(".includes(Kt) ? dt++ : "}])".includes(Kt) && dt--, ";" === Kt && 0 === dt ? (bt(qt), qt = "") : qt += Kt;
          return bt(qt), jt
        }

        function bj(tt) {
          return tt.length > kt ? `\n\t| ${tt.join("\n\t| ")}` : tt.join(" | ")
        }

        function dj(tt, jt) {
          const bt = function(tt, jt) {
            return tt.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((tt, bt) => {
              var dt;
              const qt = null === (dt = jt.get(bt)) || void 0 === dt ? void 0 : dt.object;
              return qt ? bj(qt.values) : tt
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((tt, bt) => {
              var dt, qt;
              const Kt = null === (dt = jt.get(bt)) || void 0 === dt || null === (qt = dt.object) || void 0 === qt ? void 0 : qt.values.map(tj);
              return null !== Kt && void 0 !== Kt && Kt.every((tt => null !== tt)) ? bj([...new Set(Kt.flat())]) : tt
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((tt, bt) => {
              var dt;
              const qt = null === (dt = jt.get(bt)) || void 0 === dt ? void 0 : dt.members;
              return qt ? bj(qt) : tt
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((tt, bt) => {
              var dt;
              const qt = null === (dt = jt.get(bt)) || void 0 === dt ? void 0 : dt.object;
              return qt ? bj(qt.keys) : tt
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((tt, bt) => {
              var dt, qt;
              return null !== (dt = null === (qt = jt.get(bt)) || void 0 === qt ? void 0 : qt.text) && void 0 !== dt ? dt : tt
            }))
          }(tt.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), jt);
          return [tt.doc, bt].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function qj(tt) {
          const jt = At(tt),
            bt = function(tt) {
              const jt = new Map,
                bt = tt.find((tt => "_TypeOf" === tt.name));
              let dt = null;
              const qt = () => {
                if (dt) {
                  const tt = dt.lines.join("\n");
                  jt.set(dt.name, {
                    text: tt,
                    members: tj(tt),
                    object: jj(tt)
                  })
                }
              };
              for (const Kt of bt.lines.slice(1, -1)) {
                const tt = Kt.match(/^\t([\w$]+): (.+)$/);
                tt ? (qt(), dt = {
                  name: tt[1],
                  lines: [tt[2]]
                }) : dt && dt.lines.push(Kt.replace(/^\t/, ""))
              }
              return qt(), jt
            }(jt),
            dt = new Map;
          for (const qt of jt) Lt.has(qt.name) || dt.has(qt.name) || dt.set(qt.name, dj(qt, bt));
          return dt
        }
        let Kj, Wj, Dj;

        function aj() {
          return Wj ??= function(tt) {
            const jt = At(tt).find((tt => "GameApi" === tt.name)),
              bt = new Map,
              dt = jt.lines;
            for (let Kt = 0; Kt < dt.length; Kt++) {
              var qt;
              if (!dt[Kt].trimStart().startsWith("/**")) continue;
              const tt = Kt;
              for (; Kt < dt.length && !dt[Kt].includes("*/");) Kt++;
              const jt = null === (qt = dt[Kt + 1]) || void 0 === qt ? void 0 : qt.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!jt) continue;
              let Wt = null;
              const Dt = [];
              let Qt = "description",
                Ct = !1;
              for (const bt of dt.slice(tt, Kt + 1).join("\n").split("\n").map((tt => tt.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const tt = bt.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                tt ? (Wt = tt[1].trim(), Qt = "deprecation") : bt.startsWith("@") ? (Qt = "otherTag", Ct = !0) : "" === bt.trim() ? Ct || (Qt = "description", Dt.push(bt)) : "deprecation" !== Qt || /^[A-Z]/.test(bt.trim()) ? "otherTag" !== Qt && (Qt = "description", Dt.push(bt)) : Wt = `${Wt} ${bt.trim()}`.trim()
              }
              bt.set(jt[1], {
                deprecation: Wt,
                description: Dt.join("\n").trim()
              })
            }
            return bt
          }(Ft.default), Wj
        }

        function Qj() {
          if (!Dj) {
            Dj = new Map;
            for (const tt of Gt) {
              const jt = (0, Nt.v)(Pt(tt)).flatMap((tt => tt.blocks));
              for (const tt of (0, Nt.k)(jt))
                if ("ts" === tt.lang || "typescript" === tt.lang)
                  for (const [jt, bt] of St(tt.code)) Dj.set(jt, bt)
            }
            for (const [tt, jt] of(Kj ??= qj(Ft.default), Kj)) Dj.has(tt) || Dj.set(tt, jt)
          }
          return Dj
        }
        const Cj = {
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
        let Jj;

        function Vj() {
          if (!Jj) {
            Jj = new Map;
            for (const tt of Gt)
              if (Mt(tt.layout))
                for (const jt of Pt(tt).sections) Jj.has(jt.heading.text) || Jj.set(jt.heading.text, {
                  pageId: tt.id,
                  anchor: jt.heading.anchor
                })
          }
          return Jj
        }

        function pj(tt) {
          const jt = tt.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return jt ? Vj().get(jt[1]) : void 0
        }
        const Ij = (0, dt.createContext)("/docs"),
          Tj = (0, dt.createContext)(null),
          nj = (0, dt.createContext)(!1),
          oj = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function rj(tt) {
          const jt = tt.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return jt ? jt[1] : null
        }

        function ij(tt) {
          let {
            colour: jt
          } = tt;
          return (0, Tt.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: jt
            },
            "aria-hidden": "true"
          })
        }

        function Rj(tt) {
          const jt = [];
          let bt = 0;
          for (const dt of tt.matchAll(oj)) jt.push(tt.slice(bt, dt.index), (0, Tt.jsx)(ij, {
            colour: dt[0]
          }), dt[0]), bt = dt.index + dt[0].length;
          return jt.push(tt.slice(bt)), jt
        }

        function zj(tt) {
          let {
            href: jt,
            children: bt
          } = tt;
          const qt = (0, dt.useContext)(Ij);
          if (jt.startsWith("#")) {
            const tt = gt(jt);
            if (tt) return (0, Tt.jsx)(Wt.d, {
              to: Et(qt, tt.page, tt.anchor),
              children: (0, Tt.jsx)(nj.Provider, {
                value: !0,
                children: bt
              })
            })
          }
          return (0, Tt.jsx)("a", {
            href: jt,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Tt.jsx)(nj.Provider, {
              value: !0,
              children: bt
            })
          })
        }

        function lj(tt) {
          let {
            code: jt
          } = tt;
          const bt = (0, dt.useContext)(Ij);
          if ((0, dt.useContext)(nj)) return (0, Tt.jsx)("code", {
            className: "DocsInlineCode",
            children: jt
          });
          if (Qj().has(jt)) return (0, Tt.jsx)(vj, {
            type: jt
          });
          const qt = pj(jt);
          if (qt) return (0, Tt.jsx)(Wt.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: Et(bt, ht(qt.pageId), qt.anchor),
            children: jt
          });
          const Kt = rj(jt);
          return (0, Tt.jsxs)("code", {
            className: "DocsInlineCode",
            children: [Kt && (0, Tt.jsx)(ij, {
              colour: Kt
            }), jt]
          })
        }

        function Bj(tt) {
          let {
            text: jt
          } = tt;
          const bt = [];
          let qt = 0;
          for (const dt of jt.matchAll(Nt.h)) {
            dt.index > qt && bt.push(...Rj(jt.slice(qt, dt.index)));
            const [, tt, Kt, Wt, Dt, Qt] = dt;
            tt ? bt.push((0, Tt.jsx)(lj, {
              code: (0, Nt.o)(tt, Kt)
            })) : Wt ? bt.push((0, Tt.jsx)("strong", {
              children: (0, Tt.jsx)(Bj, {
                text: Wt
              })
            })) : bt.push((0, Tt.jsx)(zj, {
              href: Qt,
              children: (0, Tt.jsx)(Bj, {
                text: Dt
              })
            })), qt = dt.index + dt[0].length
          }
          return qt < jt.length && bt.push(...Rj(jt.slice(qt))), (0, Tt.jsx)(Tt.Fragment, {
            children: bt.map(((tt, jt) => (0, Tt.jsx)(dt.Fragment, {
              children: tt
            }, jt)))
          })
        }
        const Yj = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Nj = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function vj(tt) {
          let {
            type: jt
          } = tt;
          const bt = Qj(),
            qt = [];
          for (const dt of jt.trim().matchAll(Yj)) {
            const [tt, jt, Kt, Wt, Dt] = dt;
            jt ? qt.push((0, Tt.jsx)("span", {
              className: "DocsTypeString",
              children: tt
            })) : Kt && bt.has(Kt) ? qt.push((0, Tt.jsx)(cj, {
              name: Kt,
              definition: bt.get(Kt)
            })) : Kt ? qt.push((0, Tt.jsx)("span", {
              className: Nj.has(Kt) ? "DocsTypeKeyword" : "DocsTypeName",
              children: tt
            })) : Wt ? qt.push((0, Tt.jsx)("span", {
              className: "DocsTypeNumber",
              children: tt
            })) : Dt ? qt.push(" ") : qt.push((0, Tt.jsx)("span", {
              className: "DocsTypePunctuation",
              children: tt
            }))
          }
          return (0, Tt.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: qt.map(((tt, jt) => (0, Tt.jsx)(dt.Fragment, {
              children: tt
            }, jt)))
          })
        }
        const Oj = 480,
          Sj = 6,
          Mj = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";
        let Hj = 0;

        function cj(tt) {
          let {
            name: jt,
            definition: bt
          } = tt;
          const qt = (0, dt.useContext)(Ij),
            Kt = Cj[jt],
            Dt = (0, dt.useRef)(null),
            Qt = (0, dt.useRef)(null),
            Jt = (0, dt.useRef)(null),
            [Vt, pt] = (0, dt.useState)(!1),
            [It, nt] = (0, dt.useState)(null),
            rt = (0, dt.useRef)(),
            it = (0, dt.useContext)(Tj),
            [Rt] = (0, dt.useState)((() => "DocsTypePopover-" + Hj++)),
            zt = () => {
              clearTimeout(rt.current), pt(!0)
            },
            lt = () => {
              clearTimeout(rt.current), rt.current = setTimeout((() => {
                pt(!1)
              }), 120)
            };
          return (0, dt.useEffect)((() => {
            if (!Vt) return;
            const tt = tt => {
              if ("Escape" === tt.key) {
                var jt, bt;
                if (null !== (jt = Qt.current) && void 0 !== jt && jt.contains(document.activeElement)) null === (bt = Dt.current) || void 0 === bt || bt.focus();
                pt(!1)
              }
            };
            return document.addEventListener("keydown", tt), () => {
              document.removeEventListener("keydown", tt)
            }
          }), [Vt]), (0, dt.useEffect)((() => () => {
            clearTimeout(rt.current)
          }), []), (0, dt.useLayoutEffect)((() => {
            if (!Vt || !Dt.current || !Qt.current) return void nt(null);
            const tt = Dt.current.getBoundingClientRect(),
              jt = Qt.current.offsetHeight,
              bt = Math.min(Oj, window.innerWidth - 32),
              dt = Math.min(Math.max(16, tt.left), window.innerWidth - bt - 16),
              qt = tt.bottom + Sj + jt < window.innerHeight;
            nt({
              left: dt,
              top: qt ? tt.bottom + Sj : Math.max(16, tt.top - Sj - jt)
            })
          }), [Vt]), (0, Tt.jsxs)(Tt.Fragment, {
            children: [(0, Tt.jsx)("button", {
              type: "button",
              ref: Dt,
              className: "DocsTypeLink",
              "aria-expanded": Vt,
              "aria-describedby": Vt ? Rt : void 0,
              onMouseEnter: zt,
              onMouseLeave: lt,
              onFocus: zt,
              onBlur: lt,
              onKeyDown: tt => {
                "Tab" === tt.key && !tt.shiftKey && Jt.current && (tt.preventDefault(), Jt.current.focus())
              },
              onClick: zt,
              children: jt
            }), Vt && (0, Ct.createPortal)((0, Tt.jsxs)("span", {
              ref: Qt,
              id: Rt,
              className: "DocsTypePopover",
              role: "tooltip",
              style: It ? {
                left: It.left,
                top: It.top,
                maxWidth: Oj
              } : {
                visibility: "hidden"
              },
              onMouseEnter: zt,
              onMouseLeave: lt,
              onFocus: zt,
              onBlur: lt,
              children: [(0, Tt.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Tt.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: jt
                }), Kt && (0, Tt.jsxs)(Wt.d, {
                  ref: Jt,
                  className: "DocsTypePopoverLink",
                  to: Et(qt, ht(Kt)),
                  onClick: () => {
                    pt(!1)
                  },
                  onKeyDown: tt => {
                    if ("Tab" === tt.key) {
                      var jt;
                      if (tt.preventDefault(), tt.shiftKey || !Dt.current || ! function(tt, jt) {
                          const bt = [...document.querySelectorAll(Mj)],
                            dt = bt.slice(bt.indexOf(tt) + 1).find((tt => tt.getClientRects().length > 0 && !(null !== jt && void 0 !== jt && jt.contains(tt))));
                          return null === dt || void 0 === dt || dt.focus(), void 0 !== dt
                        }(Dt.current, Qt.current)) null === (jt = Dt.current) || void 0 === jt || jt.focus();
                      tt.shiftKey || pt(!1)
                    }
                  },
                  children: [ht(Kt).title, (0, Tt.jsx)(ot, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Tt.jsx)(Yt, {
                lang: "ts",
                code: bt,
                compact: !0
              })]
            }), null !== it && void 0 !== it ? it : document.body)]
          })
        }
        var sj = bt(182),
          mj = bt(5567),
          ej = bt(5574),
          Uj = bt(5577);
        const Gj = {
          progressBar: {
            zK: 30,
            lK: .075,
            BK: 5,
            YK: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            NK: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            SK: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            MK: !0,
            scale: 3,
            rotation: 15,
            HK: !1
          },
          gravityBar: {
            zK: 30,
            sK: .25,
            mK: 3,
            eK: .8,
            gravity: 1,
            UK: 1.5,
            GK: 8,
            xK: 4,
            YK: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            ZK: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            uK: 5,
            gK: 1200,
            XK: .15,
            EK: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var xj = bt(331),
          hj = bt(2123);

        function Zj(tt) {
          return tt.startsWith("fa-")
        }
        const Pj = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          uj = {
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

        function gj(tt) {
          return "string" === typeof tt ? "text" : "entityName" in tt || "translationKey" in tt ? "other" : (0, xj.Db)(tt) ? "progressBar" : (0, xj.zb)(tt) ? "keyBinding" : "icon" in tt ? "icon" : "str" in tt && "string" === typeof tt.str ? "text" : "other"
        }
        const Xj = [{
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
          Ej = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...Xj],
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
                options: hj.n
              },
              isRequired: !0
            }, ...Xj],
            other: []
          };

        function Fj(tt) {
          return "string" === typeof tt ? {
            str: tt
          } : tt
        }

        function yj(tt, jt) {
          let bt = Fj(tt);
          for (const dt of jt) bt = bt && "object" === typeof bt ? bt[dt] : void 0;
          return bt
        }

        function Lj(tt, jt, bt) {
          const dt = (tt, qt) => {
            var Kt;
            const Wt = jt[qt],
              Dt = {
                ...tt
              };
            if (qt === jt.length - 1) return void 0 === bt ? delete Dt[Wt] : Dt[Wt] = bt, Dt;
            const Qt = dt(null !== (Kt = tt[Wt]) && void 0 !== Kt ? Kt : {}, qt + 1);
            return 0 === Object.keys(Qt).length ? delete Dt[Wt] : Dt[Wt] = Qt, Dt
          };
          return function(tt) {
            const jt = Object.keys(tt);
            return "string" === typeof tt.str && 1 === jt.length ? tt.str : tt
          }(dt(Fj(tt), 0))
        }

        function kj(tt, jt) {
          const bt = gj(tt),
            dt = Ej[bt].find((tt => tt.path.join(".") === jt.join("."))),
            qt = null !== dt && void 0 !== dt && dt.isRequired && "other" !== bt ? yj(uj[bt], jt) : void 0;
          return Lj(tt, jt, qt)
        }

        function fj(tt) {
          switch (gj(tt)) {
            case "text":
              return String(yj(tt, ["str"]));
            case "icon":
              return String(yj(tt, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(yj(tt,["progress"])))}%`;
            case "keyBinding":
              return String(yj(tt, ["action"]));
            case "other":
              return JSON.stringify(tt)
          }
        }
        const wj = /^[A-Za-z_$][\w$]*$/;

        function Aj(tt) {
          if (Array.isArray(tt)) return `[${tt.map(Aj).join(", ")}]`;
          if (tt && "object" === typeof tt) {
            const jt = Object.entries(tt).map((tt => {
              let [jt, bt] = tt;
              return `${wj.test(jt)?jt:JSON.stringify(jt)}: ${Aj(bt)}`
            }));
            return 0 === jt.length ? "{}" : `{ ${jt.join(", ")} }`
          }
          return JSON.stringify(tt)
        }

        function tb(tt) {
          const jt = tt.map(Aj),
            bt = `[${jt.join(", ")}]`;
          return bt.length <= 60 ? bt : `[\n${jt.map((tt=>`    ${tt},`)).join("\n")}\n]`
        }
        const jb = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function bb(tt) {
          let jt = "";
          for (let qt = 0; qt < tt.length; qt++) {
            const Kt = tt[qt];
            if ("\\" === Kt) {
              var bt;
              const dt = null !== (bt = tt[qt + 1]) && void 0 !== bt ? bt : "";
              jt += "'" === dt ? "'" : Kt + dt, qt++
            } else if ('"' === Kt) jt += '\\"';
            else {
              var dt;
              jt += null !== (dt = jb[Kt]) && void 0 !== dt ? dt : Kt
            }
          }
          return `"${jt}"`
        }

        function db(tt) {
          if ("string" === typeof tt) return !0;
          if (!tt || "object" !== typeof tt || Array.isArray(tt)) return !1;
          const jt = tt;
          return "ProgressBar" === jt.type ? "number" === typeof jt.progress : "StyledKeyBinding" === jt.type ? hj.n.includes(jt.action) : "string" === typeof jt.icon || "string" === typeof jt.str || "string" === typeof jt.entityName || "string" === typeof jt.translationKey
        }

        function qb(tt) {
          let jt;
          try {
            jt = function(tt) {
              let jt = "",
                bt = "",
                dt = 0;
              const qt = () => {
                jt += bt.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), bt = ""
              };
              for (; dt < tt.length;) {
                const Kt = tt.slice(dt).search(/["'`]|\/\//);
                if (-1 === Kt) {
                  bt += tt.slice(dt);
                  break
                }
                bt += tt.slice(dt, dt + Kt);
                const Wt = dt + Kt,
                  Dt = tt[Wt];
                if ("/" === Dt) {
                  const jt = tt.indexOf("\n", Wt);
                  dt = -1 === jt ? tt.length : jt;
                  continue
                }
                if (qt(), "`" === Dt) throw new Error("Use quotes rather than template strings.");
                let Qt = Wt + 1;
                for (; Qt < tt.length && tt[Qt] !== Dt;) Qt += "\\" === tt[Qt] ? 2 : 1;
                if (Qt >= tt.length) throw new Error("A string is missing its closing quote.");
                const Ct = tt.slice(Wt + 1, Qt);
                jt += bb(Ct), dt = Qt + 1
              }
              return qt(), JSON.parse(jt)
            }(tt.trim())
          } catch (dt) {
            return {
              parts: null,
              error: dt instanceof SyntaxError ? "This isn't a valid array yet." : dt.message
            }
          }
          if (!Array.isArray(jt)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const bt = jt.findIndex((tt => !db(tt)));
          return -1 !== bt ? {
            parts: null,
            error: `Part ${bt+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: jt,
            error: null
          }
        }
        const Kb = 1 / sj.e.clientTicksPerSecond,
          Wb = 700,
          Db = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          ab = {
            progressBar: Gj.progressBar.NK,
            timedClick: Gj.timedClick.icon,
            gravityBar: Gj.gravityBar.icon,
            precisionBar: Gj.precisionBar.icon,
            rhythmClick: Gj.rhythmClick.icon
          };

        function Qb(tt) {
          let {
            type: jt
          } = tt;
          const [bt, qt] = (0, dt.useState)("ready"), [Wt, Dt] = (0, dt.useState)(1), [Qt, Ct] = (0, dt.useState)(!0), Jt = (0, dt.useRef)(null), Vt = (0, dt.useRef)(null), pt = (0, dt.useRef)(null), It = (0, dt.useRef)(new Set), nt = (0, dt.useRef)(!1), rt = ab[jt], it = (0, dt.useMemo)((() => ({
            getState: () => {
              var tt, jt;
              return null !== (tt = null === (jt = pt.current) || void 0 === jt ? void 0 : jt.getState()) && void 0 !== tt ? tt : Db
            },
            onFrame: tt => (It.current.add(tt), () => {
              It.current.delete(tt)
            })
          })), []);
          (0, dt.useEffect)((() => {
            const tt = Jt.current,
              jt = Vt.current;
            if (!tt || !jt) return;
            const bt = new ResizeObserver((() => {
              Dt(tt.clientWidth / Math.max(1, jt.offsetWidth))
            }));
            return bt.observe(tt), () => {
              bt.disconnect()
            }
          }), []), (0, dt.useEffect)((() => {
            var tt;
            if ("playing" !== bt) return;
            let dt = !1;
            const Kt = new Uj.f[jt](Gj[jt], (tt => {
              dt = !0, Ct(!1), qt(tt ? "succeeded" : "failed")
            }), (() => {}));
            pt.current = Kt;
            let Wt = 0,
              Dt = performance.now(),
              Qt = requestAnimationFrame((function tt(jt) {
                for (Wt += Math.min(.25, (jt - Dt) / 1e3), Dt = jt; Wt >= Kb && !dt;) Wt -= Kb, Kt.handleTick(Kb);
                for (const bt of It.current) bt();
                dt || (Qt = requestAnimationFrame(tt))
              }));
            return null === (tt = Jt.current) || void 0 === tt || tt.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(Qt), Kt.tearDown(), pt.current = null, nt.current = !1
            }
          }), [bt, jt]), (0, dt.useEffect)((() => {
            if (Qt) return;
            const tt = setTimeout((() => {
              Ct(!0)
            }), Wb);
            return () => {
              clearTimeout(tt)
            }
          }), [Qt]);
          const Rt = tt => {
            var jt;
            "playing" === bt && nt.current !== tt && (nt.current = tt, null === (jt = pt.current) || void 0 === jt || jt.handleMouseInput(tt))
          };
          return (0, Tt.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Tt.jsxs)("div", {
              ref: Jt,
              className: Kt()("DocsQteStage", {
                Playing: "playing" === bt
              }),
              tabIndex: "playing" === bt ? 0 : -1,
              role: "playing" === bt ? "button" : void 0,
              "aria-label": "playing" === bt ? `${jt} quick time event: click or press Space` : void 0,
              onPointerDown: tt => {
                0 === tt.button && Rt(!0)
              },
              onPointerUp: () => {
                Rt(!1)
              },
              onPointerLeave: () => {
                Rt(!1)
              },
              onPointerCancel: () => {
                Rt(!1)
              },
              onKeyDown: tt => {
                "playing" !== bt || " " !== tt.key && "Enter" !== tt.key || (tt.preventDefault(), Rt(!0))
              },
              onKeyUp: tt => {
                "playing" !== bt || " " !== tt.key && "Enter" !== tt.key || Rt(!1)
              },
              children: [(0, Tt.jsx)("div", {
                ref: Vt,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${Wt})`
                },
                children: "playing" === bt && (0, Tt.jsx)(ej.c.Provider, {
                  value: it,
                  children: (0, Tt.jsx)(mj.d, {
                    qte: {
                      type: jt,
                      parameters: Gj[jt]
                    }
                  })
                })
              }), "playing" !== bt && (0, Tt.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== bt && (0, Tt.jsxs)("div", {
                  className: Kt()("DocsQteResult", "succeeded" === bt ? "Succeeded" : "Failed"),
                  children: [(0, Tt.jsx)(ot, {
                    name: "succeeded" === bt ? "check" : "cross",
                    isTinted: !0
                  }), (0, Tt.jsx)("span", {
                    children: "succeeded" === bt ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Tt.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !Qt,
                  onClick: () => {
                    qt("playing")
                  },
                  children: [(0, Tt.jsx)(ot, {
                    name: "ready" === bt ? "play" : "replay"
                  }), (0, Tt.jsx)("span", {
                    children: "ready" === bt ? `Try ${jt}` : "Play again"
                  })]
                })]
              })]
            }), rt && !Zj(rt) && (0, Tt.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Tt.jsx)("code", {
                children: rt
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function Cb(tt) {
          let {
            level: jt,
            text: bt,
            anchor: dt,
            className: qt
          } = tt;
          const Wt = `h${Math.min(jt,6)}`;
          return (0, Tt.jsxs)(Wt, {
                id: dt,
                className: Kt()("DocsHeading", qt),
                children: [(0, Tt.jsx)(Bj, {
                      text: bt
                    }), (0, Tt.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${dt}`,
                        "aria-label": `Link to ${bt.replace(/`/g,"")}`,children:"#"})]})}function Jb(tt){let{items:jt,ordered:bt}=tt;const dt=bt?"ol":"ul";return(0,Tt.jsx)(dt,{className:"DocsList",children:jt.map(((tt,jt)=>(0,Tt.jsxs)("li",{children:[(0,Tt.jsx)(Bj,{text:tt.text}),tt.children.length>0&&(0,Tt.jsx)(Jb,{items:tt.children,ordered:bt})]},jt)))})}function Vb(tt){const jt=tt[0],bt="paragraph"===(null===jt||void 0===jt?void 0:jt.kind)?jt.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(bt)?"warning":/^\*\*(tip|prefer)/.test(bt)?"tip":"note"}function pb(tt){let{block:jt}=tt;switch(jt.kind){case"heading":return(0,Tt.jsx)(Cb,{level:jt.level,text:jt.text,anchor:jt.anchor});case"paragraph":return(0,Tt.jsx)("p",{children:(0,Tt.jsx)(Bj,{text:jt.text})});case"code":{const tt="ts"===jt.lang?function(tt){const jt=tt.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return jt&&Object.hasOwn(Gj,jt[1])?jt[1]:null}(jt.code):null;return(0,Tt.jsxs)(Tt.Fragment,{children:[(0,Tt.jsx)(Yt,{code:jt.code,lang:jt.lang}),tt&&(0,Tt.jsx)(Qb,{type:tt})]})}case"table":return(0,Tt.jsx)("div",{className:"DocsTableScroll",children:(0,Tt.jsxs)("table",{className:"DocsTable",children:[(0,Tt.jsx)("thead",{children:(0,Tt.jsx)("tr",{children:jt.header.map(((tt,jt)=>(0,Tt.jsx)("th",{children:(0,Tt.jsx)(Bj,{text:tt})},jt)))})}),(0,Tt.jsx)("tbody",{children:jt.rows.map(((tt,jt)=>(0,Tt.jsx)("tr",{children:tt.map(((tt,jt)=>(0,Tt.jsx)("td",{children:(0,Tt.jsx)(Bj,{text:tt})},jt)))},jt)))})]})});case"list":return(0,Tt.jsx)(Jb,{items:jt.items,ordered:jt.ordered});case"quote":return(0,Tt.jsx)("aside",{className:Kt()("DocsCallout",Vb(jt.blocks)),children:(0,Tt.jsx)(Ib,{blocks:jt.blocks})});case"rule":return(0,Tt.jsx)("hr",{className:"DocsRule"})}}function Ib(tt){let{blocks:jt}=tt;return(0,Tt.jsx)(Tt.Fragment,{children:jt.map(((tt,jt)=>(0,Tt.jsx)(pb,{block:tt},jt)))})}var Tb=bt(5557),nb=bt(5560);function ob(tt){return"blocks"===tt||"items"===tt}const rb=new Map;function ib(tt){let jt=rb.get(tt);return jt||(jt=function(tt){const jt={entries:[],legend:[],notes:[],examples:[]};let bt=!1;for(const Kt of tt.split(/\r?\n/).slice(1)){if(Kt.startsWith("#")){const tt=Kt.replace(/^# ?/,""),dt=tt.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);dt?jt.legend.push({code:dt[1],meaning:dt[2],usage:dt[3].trim()}):/^Examples:/.test(tt.trim())?bt=!0:bt&&tt.trim()?jt.examples.push(tt.trim()):tt.trim()&&!/^\s/.test(tt)&&jt.notes.push(tt.trim());continue}const tt=Kt.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var dt,qt;tt&&jt.entries.push({name:tt[1],variants:null!==(dt=null===(qt=tt[2])||void 0===qt?void 0:qt.split(","))&&void 0!==dt?dt:[]})}return jt}("blocks"===tt?Tb:nb),rb.set(tt,jt)),jt}function Rb(tt){let{className:jt,value:bt,placeholder:dt,label:qt,onChange:Kt,count:Wt,children:Dt}=tt;return(0,Tt.jsxs)("div",{className:jt,children:[(0,Tt.jsx)(ot,{name:"magnifying-glass"}),(0,Tt.jsx)("input",{type:"search",value:bt,placeholder:dt,"aria-label":qt,onChange:tt=>{Kt(tt.target.value)}}),Dt,Wt&&(0,Tt.jsxs)("span",{className:"DocsFilterCount",children:[Wt.visible," of ",Wt.total]})]})}var zb=bt(1434);function lb(tt){const jt=tt.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return jt?jt[2]:null}function Bb(tt){return"paragraph"===tt.kind&&""===tt.text.trim()}function Yb(tt){const jt={name:tt.heading.text,description:[],params:[],returns:null};let bt="description";for(const qt of tt.blocks)if(!Bb(qt))if("heading"===qt.kind&&/^Parameters:?$/.test(qt.text))bt="params";else if("heading"===qt.kind&&/^Returns:?$/.test(qt.text))bt="returns",jt.returns={type:"",description:[]};else if("params"!==bt||"table"!==qt.kind){if("returns"===bt&&"paragraph"===qt.kind&&""===jt.returns.type){const tt=lb(qt.text);if(null!==tt){jt.returns.type=tt.replaceAll("\\|","|");continue}}"returns"===bt?jt.returns.description.push(qt):jt.description.push(qt)}else for(const[tt,bt,Kt]of qt.rows){var dt;jt.params.push({name:tt,type:null!==(dt=lb(bt))&&void 0!==dt?dt:bt,description:null!==Kt&&void 0!==Kt?Kt:""})}return jt}const Nb=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function vb(tt){return tt.filter((tt=>!Bb(tt)))}const Ob=/^[\w][\w .'&!:()-]*$/,Sb=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Mb(tt){var jt;if("code"===tt.kind&&"text"===tt.lang){const jt=tt.code.split("\n").map((tt=>tt.trim())).filter(Boolean);return jt.length>0&&jt.every((tt=>Ob.test(tt)))?jt.map((tt=>({name:tt}))):null}return"paragraph"===tt.kind&&Sb.test(tt.text.trim())?[...tt.text.matchAll(/`([ ^ `]+)` / g)].flatMap((tt => tt[1].split(/,\s*/).map((tt => ({
                              name: tt.trim()
                            }))))): "table" === tt.kind && null !== (jt = tt.header[0]) && void 0 !== jt && jt.startsWith("Song") ? tt.rows.map((tt => {
                              let [jt, bt] = tt;
                              return {
                                name: jt.replace(/`/g, ""),
                                caption: bt
                              }
                            })) : null
                          }

                          function Hb(tt) {
                            const jt = [];
                            for (const bt of tt) {
                              const tt = Mb(bt),
                                dt = jt.at(-1),
                                qt = "table" === bt.kind;
                              tt ? "names" === (null === dt || void 0 === dt ? void 0 : dt.kind) && dt.isSongs === qt ? dt.names.push(...tt) : jt.push({
                                kind: "names",
                                names: tt,
                                isSongs: qt
                              }) : jt.push({
                                kind: "block",
                                block: bt
                              })
                            }
                            return jt
                          }
                          const cb = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function sb(tt, jt) {
                            return `${cb[tt]}-${(0,Nt.s)(jt)}`
                          }
                          const mb = new WeakMap;

                          function eb(tt, jt, bt) {
                            let dt = mb.get(jt);
                            if (!dt) {
                              dt = new Map;
                              const bt = new Set;
                              for (const qt of (0, Nt.v)(jt)) {
                                const jt = Hb(vb(qt.blocks)).map((jt => {
                                  if ("block" === jt.kind) return jt;
                                  return {
                                    kind: "names",
                                    names: jt.names.map((jt => {
                                      var dt, Kt;
                                      const Wt = sb(tt, jt.name);
                                      let Dt = Wt;
                                      for (let tt = 2; bt.has(Dt); tt++) Dt = `${Wt}-${tt}`;
                                      return bt.add(Dt), {
                                        ...jt,
                                        anchor: Dt,
                                        heading: null !== (dt = null === (Kt = qt.heading) || void 0 === Kt ? void 0 : Kt.text) && void 0 !== dt ? dt : ""
                                      }
                                    })),
                                    isSongs: jt.isSongs
                                  }
                                }));
                                dt.set(qt.blocks, jt)
                              }
                              mb.set(jt, dt)
                            }
                            const qt = dt.get(bt);
                            if (!qt) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return qt
                          }
                          const Ub = "/textures/docs/skinPreviews",
                            Gb = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var xb = bt(2943),
                            hb = bt(2957);

                          function Zb(tt) {
                            return Object.hasOwn(xb.f, tt) ? xb.f[tt] : null
                          }
                          const Pb = {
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
                            blendMode: hb.f.Standard
                          };

                          function ub(tt, jt, bt) {
                            return jt + (bt - jt) * tt()
                          }

                          function gb(tt, jt, bt) {
                            return tt + (jt - tt) * bt
                          }

                          function Xb(tt) {
                            return tt.length > 0 && "timeFraction" in tt[0]
                          }

                          function Eb(tt, jt) {
                            if (0 === tt.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Xb(tt.colorGradients)) {
                              const bt = tt.colorGradients,
                                {
                                  color: dt
                                } = bt[Math.floor(jt() * bt.length) % bt.length];
                              return [{
                                at: 0,
                                colour: [dt[0] / 255, dt[1] / 255, dt[2] / 255, 1]
                              }]
                            }
                            return [...tt.colorGradients].sort(((tt, jt) => tt.timeFraction - jt.timeFraction)).map((tt => {
                              var bt, dt, qt;
                              const Kt = tt.minColor,
                                Wt = null !== (bt = tt.maxColor) && void 0 !== bt ? bt : Kt,
                                Dt = jt(),
                                Qt = [gb(Kt[0], Wt[0], Dt) / 255, gb(Kt[1], Wt[1], Dt) / 255, gb(Kt[2], Wt[2], Dt) / 255, gb(null !== (dt = Kt[3]) && void 0 !== dt ? dt : 1, null !== (qt = Wt[3]) && void 0 !== qt ? qt : 1, Dt)];
                              return {
                                at: tt.timeFraction,
                                colour: Qt
                              }
                            }))
                          }

                          function Fb(tt, jt, bt, dt) {
                            const qt = ub(dt, tt.minEmitPower, tt.maxEmitPower),
                              Kt = jt => ub(dt, Math.min(tt.dir1[jt], tt.dir2[jt]), Math.max(tt.dir1[jt], tt.dir2[jt])) * qt,
                              Wt = [...tt.velocityGradients].sort(((tt, jt) => tt.timeFraction - jt.timeFraction)).map((tt => ({
                                at: tt.timeFraction,
                                factor: ub(dt, tt.factor, tt.factor2)
                              })));
                            return {
                              pos: [ub(dt, jt[0], bt[0]), ub(dt, jt[1], bt[1]), ub(dt, jt[2], bt[2])],
                              dir: [Kt(0), Kt(1), Kt(2)],
                              age: 0,
                              life: ub(dt, tt.minLifeTime, tt.maxLifeTime),
                              size: ub(dt, tt.minSize, tt.maxSize),
                              colours: Eb(tt, dt),
                              velocityFactors: Wt
                            }
                          }

                          function yb(tt, jt, bt, dt) {
                            if (jt < tt[0].at) return bt(Math.min(1, tt.length - 1));
                            for (let qt = 0; qt < tt.length - 1; qt++)
                              if (jt <= tt[qt + 1].at) {
                                const Kt = tt[qt + 1].at - tt[qt].at;
                                return dt(bt(qt), bt(qt + 1), Kt > 0 ? (jt - tt[qt].at) / Kt : 1)
                              } return bt(tt.length - 1)
                          }

                          function Lb(tt) {
                            return yb(tt.colours, tt.age / tt.life, (jt => tt.colours[jt].colour), ((tt, jt, bt) => [gb(tt[0], jt[0], bt), gb(tt[1], jt[1], bt), gb(tt[2], jt[2], bt), gb(tt[3], jt[3], bt)]))
                          }

                          function kb(tt, jt, bt) {
                            if (tt.age += bt, tt.age >= tt.life) return !1;
                            const dt = function(tt) {
                              return 0 === tt.velocityFactors.length ? 1 : yb(tt.velocityFactors, tt.age / tt.life, (jt => tt.velocityFactors[jt].factor), gb)
                            }(tt) * bt;
                            for (let Kt = 0; Kt < 3; Kt++) {
                              var qt;
                              tt.pos[Kt] += tt.dir[Kt] * dt, tt.dir[Kt] += (null !== (qt = jt[Kt]) && void 0 !== qt ? qt : 0) * bt
                            }
                            return !0
                          }

                          function fb(tt) {
                            return String(Math.round(1e6 * tt) / 1e6)
                          }

                          function wb(tt) {
                            return `[${tt.map(fb).join(", ")}]`
                          }

                          function Ab(tt, jt) {
                            const bt = `${jt}    `;
                            return `[\n${(Xb(tt)?tt.map((tt=>{const jt=[`${bt}    timeFraction: ${fb(tt.timeFraction)},`,`${bt}    minColor: ${wb(tt.minColor)},`];return tt.maxColor&&jt.push(`${bt}    maxColor: ${wb(tt.maxColor)},`),`${bt}{\n${jt.join("\n")}\n${bt}},`})):tt.map((tt=>`
                            $ {
                              bt
                            } {
                              color: $ {
                                wb(tt.color)
                              }
                            }, `))).join("\n")}\n${jt}]`
                          }
                          const td = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            jd = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const bd = .6;

                          function dd(tt, jt) {
                            return `${jt?"song":"sound"}:${tt}`
                          }
                          let qd = {
                              track: null,
                              volume: bd
                            },
                            Kd = null,
                            Wd = 0,
                            Dd = 0;
                          const Qd = new Set;

                          function Cd(tt) {
                            qd = {
                              ...qd,
                              ...tt
                            }, Qd.forEach((tt => {
                              tt()
                            }))
                          }

                          function Jd(tt) {
                            qd.track && Cd({
                              track: {
                                ...qd.track,
                                ...tt
                              }
                            })
                          }

                          function Vd(tt) {
                            const [jt, bt] = (0, dt.useState)((() => tt(qd))), qt = (0, dt.useRef)(tt);
                            return qt.current = tt, (0, dt.useEffect)((() => {
                              const tt = () => {
                                bt((() => qt.current(qd)))
                              };
                              return Qd.add(tt), tt(), () => {
                                Qd.delete(tt)
                              }
                            }), []), jt
                          }

                          function pd() {
                            Wd++;
                            const tt = Kd;
                            Kd = null, null === tt || void 0 === tt || tt.stop()
                          }

                          function Id(tt, jt) {
                            let dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            pd();
                            const qt = Wd,
                              {
                                track: Kt
                              } = qd,
                              Wt = Kt && Kt.name === tt && Kt.isSong === jt ? Kt.duration : 0;
                            Dd = dt, Cd({
                              track: {
                                name: tt,
                                isSong: jt,
                                status: "loading",
                                duration: Wt
                              }
                            }), Promise.all([bt.e(253), bt.e(285)]).then((() => bt(41627))).then((bt => {
                              let {
                                playDocsSound: Kt
                              } = bt;
                              qt === Wd && (Kd = Kt(tt, jt, qd.volume, dt, {
                                onPlay: tt => {
                                  qt === Wd && Jd({
                                    status: "playing",
                                    duration: tt
                                  })
                                },
                                onEnd: tt => {
                                  var jt, bt;
                                  qt === Wd && (Kd = null, tt ? Cd({
                                    track: null
                                  }) : (Dd = null !== (jt = null === (bt = qd.track) || void 0 === bt ? void 0 : bt.duration) && void 0 !== jt ? jt : 0, Jd({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((jt => {
                              console.error(`Could not play docs sound ${tt}`, jt), qt === Wd && Cd({
                                track: null
                              })
                            }))
                          }

                          function Td() {
                            const {
                              track: tt
                            } = qd;
                            if (!tt) return;
                            if ("playing" === tt.status && Kd) return Dd = Kd.zB(), Kd.pause(), void Jd({
                              status: "paused"
                            });
                            if ("loading" === tt.status) return pd(), void Jd({
                              status: "paused"
                            });
                            if (Kd) return void Kd.resume();
                            const jt = tt.duration > 0 && Dd >= tt.duration - .05;
                            Id(tt.name, tt.isSong, jt ? 0 : Dd)
                          }

                          function nd() {
                            var tt;
                            return Kd && "playing" === (null === (tt = qd.track) || void 0 === tt ? void 0 : tt.status) ? Kd.zB() : Dd
                          }

                          function od(tt) {
                            var jt;
                            null === (jt = Kd) || void 0 === jt || jt.setVolume(tt), Cd({
                              volume: tt
                            })
                          }

                          function rd() {
                            pd(), Dd = 0, Cd({
                              track: null
                            })
                          }
                          const Rd = (0, dt.createContext)(null);
                          let zd = null;

                          function ld() {
                            const [tt, jt] = (0, dt.useState)(null);
                            return (0, dt.useEffect)((() => {
                              let tt = !1;
                              return zd ??= Promise.all([bt.e(85), bt.e(89), bt.e(86), bt.e(87), bt.e(88), bt.e(124), bt.e(36), bt.e(259)]).then((() => bt(41623))), zd.then((bt => {
                                tt || jt(bt)
                              }), (tt => {
                                console.error("Could not load the docs gallery's textures", tt), zd = null
                              })), () => {
                                tt = !0
                              }
                            }), []), tt
                          }
                          const Bd = 24,
                            Yd = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Nd(tt, jt) {
                            const bt = "skins" === tt ? function(tt, jt) {
                              const bt = Gb.find((jt => tt.startsWith(jt.heading)));
                              return bt ? function(tt, jt) {
                                return `${tt}-${jt}`
                              }(bt.prefix, jt) : null
                            }(jt.heading, jt.name) : null;
                            return null === bt ? null : `${Ub}/${bt}.webp`
                          }

                          function vd(tt) {
                            let {
                              kind: jt,
                              entry: bt,
                              assets: qt,
                              renderedUrl: Wt
                            } = tt;
                            const {
                              name: Dt
                            } = bt, [Qt, Ct] = (0, dt.useState)(!1);
                            if ("icons" === jt && Zj(Dt)) return (0, Tt.jsx)(zb.d, {
                              className: "DocsTileIcon",
                              name: Dt
                            });
                            let Jt = null;
                            var Vt;
                            if ("icons" === jt) Jt = null !== (Vt = null === qt || void 0 === qt ? void 0 : qt.getIngameIconUrl(Dt)) && void 0 !== Vt ? Vt : null;
                            else if ("particles" === jt) {
                              var pt, It, nt;
                              Jt = null !== (pt = null === qt || void 0 === qt ? void 0 : qt.getParticleTextureUrl(null !== (It = null === (nt = Zb(Dt)) || void 0 === nt ? void 0 : nt.texture) && void 0 !== It ? It : Dt)) && void 0 !== pt ? pt : null
                            } else "skins" === jt && (Jt = null !== Wt && void 0 !== Wt ? Wt : Yd.test(Dt) ? `/textures/charSkins/previews/${Dt}_preview.png` : null);
                            return !Jt || Qt ? (0, Tt.jsx)(ot, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === jt ? "person" : "image"
                            }) : (0, Tt.jsx)("img", {
                              className: Kt()("DocsTileImage", {
                                Pixelated: "skins" !== jt
                              }),
                              src: Jt,
                              srcSet: Jt === Wt ? `${Jt} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Jt}`), Ct(!0)
                              }
                            })
                          }

                          function Od(tt) {
                            let {
                              entry: jt,
                              isSong: bt
                            } = tt;
                            const dt = Vd((tt => {
                                let {
                                  track: dt
                                } = tt;
                                return (null === dt || void 0 === dt ? void 0 : dt.name) === jt.name && dt.isSong === bt ? dt.status : null
                              })),
                              qt = null !== dt && "paused" !== dt;
                            return (0, Tt.jsxs)("button", {
                              type: "button",
                              id: jt.anchor,
                              className: Kt()("DocsSoundTile", {
                                Playing: qt
                              }),
                              "data-docs-track": dd(jt.name, bt),
                              "aria-label": qt ? `Pause ${jt.name}` : `Play ${jt.name}`,
                              onClick: () => {
                                null !== dt ? Td() : Id(jt.name, bt)
                              },
                              children: [(0, Tt.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Tt.jsx)(ot, {
                                  name: qt ? "pause" : "play"
                                })
                              }), (0, Tt.jsx)("code", {
                                className: "DocsSoundName",
                                children: jt.name
                              }), jt.caption && (0, Tt.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: jt.caption
                              })]
                            })
                          }

                          function Sd(tt) {
                            let {
                              kind: jt,
                              names: bt,
                              isSongs: qt
                            } = tt;
                            const Wt = ld(),
                              [Dt, Qt] = it(),
                              Ct = !1 === (null === Dt || void 0 === Dt ? void 0 : Dt.failed) ? Dt.text : null,
                              Jt = (0, dt.useContext)(Rd),
                              [Vt, pt] = (0, dt.useState)(""),
                              It = Vt.trim().toLowerCase(),
                              nt = It ? bt.filter((tt => tt.name.toLowerCase().includes(It))) : bt;
                            return (0, Tt.jsxs)("div", {
                              className: "DocsGallery",
                              children: [bt.length > Bd && (0, Tt.jsx)(Rb, {
                                className: "DocsGalleryFilter",
                                value: Vt,
                                placeholder: `Filter ${bt.length} names\u2026`,
                                label: "Filter names",
                                onChange: pt,
                                count: It ? {
                                  visible: nt.length,
                                  total: bt.length
                                } : null
                              }), (0, Tt.jsx)("div", {
                                className: Kt()("DocsGalleryGrid", `Kind-${jt}`, {
                                  Songs: qt
                                }),
                                children: nt.map((tt => {
                                  if ("sounds" === jt) return (0, Tt.jsx)(Od, {
                                    entry: tt,
                                    isSong: qt
                                  }, tt.anchor);
                                  if (Jt && "particles" === jt && Zb(tt.name)) return (0, Tt.jsxs)("button", {
                                    type: "button",
                                    id: tt.anchor,
                                    className: Kt()("DocsTile Previewable", {
                                      Copied: Ct === tt.name
                                    }),
                                    title: `Play "${tt.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Jt(tt.name), Qt(tt.name)
                                    },
                                    children: [(0, Tt.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Tt.jsx)(vd, {
                                        kind: jt,
                                        entry: tt,
                                        assets: Wt,
                                        renderedUrl: null
                                      }), (0, Tt.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Tt.jsx)(ot, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Tt.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Ct === tt.name ? "Copied!" : tt.name
                                    })]
                                  }, tt.anchor);
                                  const bt = Nd(jt, tt);
                                  return (0, Tt.jsxs)("button", {
                                    type: "button",
                                    id: tt.anchor,
                                    className: Kt()("DocsTile", {
                                      Copied: Ct === tt.name
                                    }),
                                    title: `Copy "${tt.name}"`,
                                    onClick: () => {
                                      Qt(tt.name)
                                    },
                                    children: [(0, Tt.jsx)("span", {
                                      className: Kt()("DocsTilePreview", {
                                        Rendered: null !== bt
                                      }),
                                      children: (0, Tt.jsx)(vd, {
                                        kind: jt,
                                        entry: tt,
                                        assets: Wt,
                                        renderedUrl: bt
                                      })
                                    }), (0, Tt.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Ct === tt.name ? "Copied!" : tt.name
                                    })]
                                  }, tt.anchor)
                                }))
                              })]
                            })
                          }

                          function Md(tt) {
                            let {
                              kind: jt,
                              content: bt,
                              blocks: dt
                            } = tt;
                            return (0, Tt.jsx)(Tt.Fragment, {
                              children: eb(jt, bt, dt).map(((tt, bt) => "block" === tt.kind ? (0, Tt.jsx)(pb, {
                                block: tt.block
                              }, bt) : (0, Tt.jsx)(Sd, {
                                kind: jt,
                                names: tt.names,
                                isSongs: tt.isSongs
                              }, bt)))
                            })
                          }
                          const Hd = [{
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

                          function cd(tt) {
                            let {
                              cards: jt = Hd,
                              label: bt = "Start here"
                            } = tt;
                            const qt = (0, dt.useContext)(Ij);
                            return (0, Tt.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": bt,
                              children: jt.map((tt => {
                                let {
                                  pageId: jt,
                                  countNoun: bt
                                } = tt;
                                const dt = ht(jt);
                                return (0, Tt.jsxs)(Wt.d, {
                                  to: Et(qt, dt),
                                  className: "DocsLandingCard",
                                  children: [(0, Tt.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Tt.jsx)(ot, {
                                      name: dt.icon
                                    })
                                  }), (0, Tt.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: dt.title
                                  }), (0, Tt.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: dt.summary
                                  }), bt && (0, Tt.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Pt(dt).sections.length, " ", bt]
                                  })]
                                }, jt)
                              }))
                            })
                          }
                          const sd = 240;

                          function md(tt) {
                            let {
                              faces: jt
                            } = tt;
                            return (0, Tt.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Tt.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${jt.top}")`
                                }
                              }), (0, Tt.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${jt.left}")`
                                }
                              }), (0, Tt.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${jt.right}")`
                                }
                              })]
                            })
                          }

                          function ed(tt) {
                            let {
                              src: jt
                            } = tt;
                            const [bt, qt] = (0, dt.useState)(!1);
                            return bt ? null : (0, Tt.jsx)("img", {
                              src: jt,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${jt}`), qt(!0)
                              }
                            })
                          }

                          function Ud(tt) {
                            let {
                              kind: jt
                            } = tt;
                            const bt = ib(jt),
                              qt = ld(),
                              Wt = (0, Dt.r)(),
                              [Qt, Ct] = (0, dt.useState)(""),
                              [Jt, Vt] = (0, dt.useState)(null),
                              [pt, It] = (0, dt.useState)(sd),
                              [nt, rt] = (0, dt.useState)(null),
                              it = (0, dt.useRef)(null),
                              zt = Qt.trim().toLowerCase();
                            (0, dt.useEffect)((() => {
                              const tt = (0, Nt.r)(Wt.hash),
                                dt = bt.entries.find((bt => sb(jt, bt.name) === tt));
                              if (dt) it.current = dt.name, Ct(dt.name), Vt(null), rt(dt.name);
                              else if (null !== it.current) {
                                const tt = it.current;
                                it.current = null, Ct((jt => jt === tt ? "" : jt)), rt(null)
                              }
                            }), [bt, jt, Wt.hash, Wt.key]), (0, dt.useEffect)((() => {
                              var tt;
                              null !== nt && (null === (tt = document.getElementById(sb(jt, nt))) || void 0 === tt || tt.scrollIntoView({
                                block: "center"
                              }))
                            }), [jt, nt]);
                            const lt = bt.entries.filter((tt => (!zt || tt.name.toLowerCase().includes(zt)) && (!Jt || tt.variants.includes(Jt))));
                            return (0, Tt.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [bt.notes.length > 0 && (0, Tt.jsx)("div", {
                                className: "DocsProse",
                                children: bt.notes.map((tt => (0, Tt.jsx)("p", {
                                  children: tt
                                }, tt)))
                              }), bt.legend.length > 0 && (0, Tt.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, Tt.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, Tt.jsx)("thead", {
                                    children: (0, Tt.jsxs)("tr", {
                                      children: [(0, Tt.jsx)("th", {
                                        children: "Code"
                                      }), (0, Tt.jsx)("th", {
                                        children: "Variant"
                                      }), (0, Tt.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, Tt.jsx)("tbody", {
                                    children: bt.legend.map((tt => (0, Tt.jsxs)("tr", {
                                      children: [(0, Tt.jsx)("td", {
                                        children: (0, Tt.jsx)("button", {
                                          type: "button",
                                          className: Kt()("DocsVariantChip", {
                                            Active: Jt === tt.code
                                          }),
                                          "aria-pressed": Jt === tt.code,
                                          title: `Show only ${jt} with ${tt.meaning} variants`,
                                          onClick: () => {
                                            Vt(Jt === tt.code ? null : tt.code)
                                          },
                                          children: tt.code
                                        })
                                      }), (0, Tt.jsx)("td", {
                                        children: tt.meaning
                                      }), (0, Tt.jsx)("td", {
                                        children: (0, Tt.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: tt.usage
                                        })
                                      })]
                                    }, tt.code)))
                                  })]
                                })
                              }), bt.examples.length > 0 && (0, Tt.jsx)(Yt, {
                                lang: "text",
                                code: bt.examples.join("\n")
                              }), (0, Tt.jsx)(Rb, {
                                className: "DocsFilterBar",
                                value: Qt,
                                placeholder: `Search ${bt.entries.length} ${jt}\u2026`,
                                label: `Search ${jt}`,
                                onChange: tt => {
                                  Ct(tt), It(sd)
                                },
                                count: zt || Jt ? {
                                  visible: lt.length,
                                  total: bt.entries.length
                                } : null,
                                children: Jt && (0, Tt.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    Vt(null)
                                  },
                                  children: [Jt, " ", (0, Tt.jsx)(ot, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Tt.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: lt.slice(0, pt).map((tt => {
                                  const bt = "blocks" === jt ? null === qt || void 0 === qt ? void 0 : qt.getBlockFaces(tt.name) : null,
                                    dt = qt && !bt ? qt.getItemTextureUrl(tt.name) : null;
                                  return (0, Tt.jsxs)("div", {
                                    id: sb(jt, tt.name),
                                    className: Kt()("DocsCatalogueTile", {
                                      Linked: tt.name === nt
                                    }),
                                    children: [(0, Tt.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [bt && (0, Tt.jsx)(md, {
                                        faces: bt
                                      }), dt && (0, Tt.jsx)(ed, {
                                        src: dt
                                      })]
                                    }), (0, Tt.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: tt.name
                                    }), tt.variants.length > 0 && (0, Tt.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: tt.variants.map((tt => (0, Tt.jsx)("span", {
                                        children: tt
                                      }, tt)))
                                    }), (0, Tt.jsx)(Rt, {
                                      text: tt.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, tt.name)
                                }))
                              }), lt.length > pt && (0, Tt.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  It(lt.length)
                                },
                                children: ["Show all ", lt.length]
                              }), 0 === lt.length && (0, Tt.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", jt, " match."]
                              })]
                            })
                          }
                          var Gd = bt(5614),
                            xd = bt(1686);
                          const hd = .95 * Gd.d;

                          function Zd(tt) {
                            return /^\s*```/.test(tt)
                          }

                          function Pd(tt, jt) {
                            const bt = [
                              []
                            ];
                            let dt = !1;
                            for (const qt of tt.split("\n")) !dt && jt(qt) && bt.at(-1).length > 0 && bt.push([]), Zd(qt) && (dt = !dt), bt.at(-1).push(qt);
                            return bt.map((tt => tt.join("\n").trim())).filter(Boolean)
                          }

                          function ud(tt, jt) {
                            const bt = `${"#".repeat(jt)} `,
                              dt = [];
                            let qt = !1;
                            for (const Kt of tt.split("\n")) Zd(Kt) ? qt = !qt : !qt && Kt.startsWith(bt) && dt.push(Kt.slice(bt.length).trim());
                            return dt
                          }

                          function gd(tt) {
                            return tt.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class Xd {
                            constructor(tt, jt) {
                              this.origin = jt, this.pages = void 0, this.partPaths = new Map;
                              const bt = tt.map((tt => {
                                const jt = jt => this.resolveLinks(tt, jt).length,
                                  bt = function(tt, jt) {
                                    const bt = tt.map((tt => jt(tt.markdown) + 2)),
                                      dt = bt.reduce(((tt, jt) => tt + jt), 0),
                                      qt = dt / Math.ceil(dt / hd),
                                      Kt = [];
                                    let Wt = 0;
                                    return tt.forEach(((tt, jt) => {
                                      const dt = bt[jt];
                                      (0 === Kt.length || Wt + dt > hd || Wt + dt / 2 > qt) && (Kt.push([]), Wt = 0), Kt.at(-1).push(tt), Wt += dt
                                    })), Kt
                                  }(function(tt, jt) {
                                    return Pd(tt, (tt => tt.startsWith("## "))).flatMap((tt => {
                                      var bt;
                                      const dt = null !== (bt = ud(tt, 2)[0]) && void 0 !== bt ? bt : "";
                                      if (jt(tt) <= hd) return [{
                                        markdown: tt,
                                        section: dt
                                      }];
                                      let qt = !1,
                                        Kt = "";
                                      return Pd(tt, (tt => {
                                        const jt = qt && "" !== tt.trim();
                                        return qt = "" === tt.trim(), jt
                                      })).map((tt => {
                                        var jt;
                                        const bt = ud(tt, 3),
                                          qt = tt.startsWith("### ") ? bt[0] : Kt;
                                        return Kt = null !== (jt = bt.at(-1)) && void 0 !== jt ? jt : Kt, {
                                          markdown: tt,
                                          section: dt || qt
                                        }
                                      }))
                                    }))
                                  }(gd(tt), jt), jt);
                                return {
                                  page: tt,
                                  groups: bt.length > 1 ? bt : []
                                }
                              }));
                              for (const {
                                  page: dt,
                                  groups: qt
                                }
                                of bt) qt.forEach(((tt, jt) => {
                                const bt = (0, Gd.x)(dt.slug, jt);
                                for (const qt of tt.flatMap((tt => [...ud(tt.markdown, 2), ...ud(tt.markdown, 3)]))) {
                                  const tt = `${dt.id}#${(0,Nt.s)(qt)}`;
                                  this.partPaths.has(tt) || this.partPaths.set(tt, bt)
                                }
                              }));
                              this.pages = bt.map((tt => {
                                let {
                                  page: jt,
                                  groups: bt
                                } = tt;
                                return {
                                  page: jt,
                                  path: (0, Gd.v)(jt.slug),
                                  markdown: `# ${jt.title}\n\n${this.resolveLinks(jt,gd(jt))}\n`,
                                  parts: bt.map(((tt, dt) => this.renderPart(jt, tt, dt, bt.length)))
                                }
                              }))
                            }
                            url(tt) {
                              return `${this.origin}${tt}`
                            }
                            getPage(tt) {
                              return this.pages.find((jt => jt.page.id === tt))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((tt => (tt.parts.length > 0 ? tt.parts : [{
                                path: tt.path,
                                label: "",
                                markdown: tt.markdown
                              }]).filter((tt => tt.markdown.length > Gd.d))))
                            }
                            markdownUrl(tt, jt) {
                              const bt = jt && this.partPaths.get(`${tt.id}#${jt}`) || (0, Gd.v)(tt.slug);
                              return this.url(jt ? `${bt}#${jt}` : bt)
                            }
                            resolveLinks(tt, jt) {
                              return jt.replace(/\]\((#[^)]+)\)/g, ((jt, bt) => {
                                var dt;
                                const qt = null !== (dt = gt(bt)) && void 0 !== dt ? dt : this.samePageTarget(tt, bt);
                                return qt ? `](${this.markdownUrl(qt.page,qt.anchor)})` : jt
                              }))
                            }
                            samePageTarget(tt, jt) {
                              const bt = (0, Nt.s)(jt.slice(1));
                              return ut(tt, bt) ? {
                                page: tt,
                                anchor: bt
                              } : null
                            }
                            renderPart(tt, jt, bt, dt) {
                              const qt = function(tt) {
                                  const jt = tt.map((tt => tt.section)).filter(Boolean);
                                  if (0 === jt.length) return "";
                                  const bt = jt[0],
                                    dt = jt.at(-1);
                                  return bt === dt ? bt : `${bt} to ${dt}`
                                }(jt),
                                Kt = jt.map((tt => tt.markdown)).join("\n\n"),
                                Wt = qt ? `It covers ${qt}. ` : "",
                                Dt = `Part ${bt+1} of ${dt} of [${tt.title}](${this.url((0,Gd.v)(tt.slug))}). ${Wt}[llms.txt](${this.url(Gd.k)}) lists every part.`;
                              return {
                                path: (0, Gd.x)(tt.slug, bt),
                                label: qt,
                                markdown: `# ${tt.title}, part ${bt+1} of ${dt}\n\n${Dt}\n\n${this.resolveLinks(tt,Kt)}\n`
                              }
                            }
                            llmsTxt(tt) {
                              const jt = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Ed(Gd.d)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const bt of xt) {
                                jt.push("", `## ${bt.title}`, "");
                                for (const tt of bt.pageIds) {
                                  const bt = this.getPage(tt),
                                    {
                                      page: dt,
                                      parts: qt
                                    } = bt,
                                    Kt = `About ${Ed(bt.markdown.length)} tokens${qt.length>0?`, in ${qt.length} parts:`:"."}`;
                                  jt.push(`- [${dt.title}](${this.url(bt.path)}): ${dt.summary} ${Kt}`), qt.forEach(((tt, bt) => {
                                    jt.push(`  - [Part ${bt+1}${tt.label?`: ${tt.label}`:""}](${this.url(tt.path)})`)
                                  }))
                                }
                              }
                              return jt.push("", "## Optional", "", `- [Every page in one file](${this.url(Gd.h)}): About ${Ed(tt.length)} tokens, for a model with a large context window.`, ""), jt.join("\n")
                            }
                            llmsFullTxt() {
                              return xt.flatMap((tt => tt.pageIds.map((tt => this.getPage(tt).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const tt = this.llmsFullTxt(),
                                jt = this.llmsTxt(tt),
                                bt = new Map([
                                  [Gd.p, jt],
                                  [Gd.k, jt],
                                  [Gd.h, tt]
                                ]);
                              for (const dt of this.pages) {
                                bt.set(dt.path, dt.markdown);
                                for (const tt of dt.parts) bt.set(tt.path, tt.markdown)
                              }
                              return bt
                            }
                          }

                          function Ed(tt) {
                            return `${Math.max(1,Math.round(tt/4e3))}K`
                          }
                          let Fd = null;

                          function yd() {
                            return Fd ??= new Xd(Gt, xd.e), Fd
                          }
                          var Ld = bt(5620);
                          const kd = [Ld.f, Ld.q];

                          function fd(tt) {
                            return yd().getPage(tt.id).parts.length > 0 ? `Read ${Gd.o}, then the parts of the Bloxd Code API's ${tt.title} page it lists, so I can ask questions about it.` : `Read ${xd.e}${(0,Gd.v)(tt.slug)} so I can ask questions about it. ${Ld.m}`
                          }

                          function wd(tt) {
                            let {
                              page: jt
                            } = tt;
                            const [bt, dt] = it();
                            return (0, Tt.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Tt.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  dt(yd().getPage(jt.id).markdown)
                                },
                                children: [(0, Tt.jsx)(ot, {
                                  name: !1 === (null === bt || void 0 === bt ? void 0 : bt.failed) ? "check" : "copy"
                                }), (0, Tt.jsx)("span", {
                                  children: bt ? bt.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), kd.map((tt => (0, Tt.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Ld.b)(tt, fd(jt)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Tt.jsx)(ot, {
                                  name: "external-link"
                                }), (0, Tt.jsxs)("span", {
                                  children: ["Open in ", tt.name]
                                })]
                              }, tt.name)))]
                            })
                          }

                          function Ad(tt) {
                            return `#${[0,1,2].map((jt=>Math.round(Math.min(255,Math.max(0,tt[jt]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function tq(tt) {
                            return [parseInt(tt.slice(1, 3), 16), parseInt(tt.slice(3, 5), 16), parseInt(tt.slice(5, 7), 16)]
                          }

                          function jq(tt) {
                            let {
                              label: jt,
                              min: bt,
                              max: dt,
                              step: qt,
                              low: Kt,
                              high: Wt,
                              onChange: Dt
                            } = tt;
                            return (0, Tt.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Tt.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Tt.jsx)("span", {
                                  children: jt
                                }), (0, Tt.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Kt === Wt ? Kt : `${Kt}\u2013${Wt}`
                                })]
                              }), (0, Tt.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Tt.jsx)("input", {
                                  type: "range",
                                  min: bt,
                                  max: dt,
                                  step: qt,
                                  value: Math.min(dt, Kt),
                                  "aria-label": `Minimum ${jt.toLowerCase()}`,
                                  onChange: tt => {
                                    const jt = Number(tt.target.value);
                                    Dt(jt, Math.max(jt, Wt))
                                  }
                                }), (0, Tt.jsx)("input", {
                                  type: "range",
                                  min: bt,
                                  max: dt,
                                  step: qt,
                                  value: Math.min(dt, Wt),
                                  "aria-label": `Maximum ${jt.toLowerCase()}`,
                                  onChange: tt => {
                                    const jt = Number(tt.target.value);
                                    Dt(Math.min(jt, Kt), jt)
                                  }
                                })]
                              })]
                            })
                          }

                          function bq(tt) {
                            let {
                              label: jt,
                              min: bt,
                              max: dt,
                              step: qt,
                              value: Kt,
                              onChange: Wt,
                              format: Dt = String
                            } = tt;
                            return (0, Tt.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Tt.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Tt.jsx)("span", {
                                  children: jt
                                }), (0, Tt.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Dt(Kt)
                                })]
                              }), (0, Tt.jsx)("input", {
                                type: "range",
                                min: bt,
                                max: dt,
                                step: qt,
                                value: Math.min(dt, Math.max(bt, Kt)),
                                "aria-label": jt,
                                onChange: tt => {
                                  Wt(Number(tt.target.value))
                                }
                              })]
                            })
                          }

                          function dq(tt) {
                            let {
                              opts: jt,
                              onChange: bt
                            } = tt;
                            const dt = jt.colorGradients;
                            if (!Xb(dt)) return (0, Tt.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Tt.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Tt.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Tt.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: dt.map(((tt, jt) => (0, Tt.jsx)("input", {
                                  type: "color",
                                  value: Ad(tt.color),
                                  "aria-label": `Colour ${jt+1}`,
                                  onChange: tt => {
                                    const qt = [...dt];
                                    qt[jt] = {
                                      color: tq(tt.target.value)
                                    }, bt(qt)
                                  }
                                }, jt)))
                              })]
                            });
                            const qt = (tt, jt) => {
                              const qt = [...dt];
                              qt[tt] = jt, bt(qt)
                            };
                            return (0, Tt.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Tt.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Tt.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, Tt.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), dt.map(((tt, jt) => {
                                var bt;
                                const dt = null !== (bt = tt.maxColor) && void 0 !== bt ? bt : tt.minColor;
                                return (0, Tt.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Tt.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * tt.timeFraction), "%"]
                                  }), (0, Tt.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${Ad(tt.minColor)}, ${Ad(dt)})`
                                    }
                                  }), (0, Tt.jsx)("input", {
                                    type: "color",
                                    value: Ad(tt.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*tt.timeFraction)}%`,
                                    onChange: bt => {
                                      qt(jt, {
                                        ...tt,
                                        minColor: [...tq(bt.target.value), tt.minColor[3]]
                                      })
                                    }
                                  }), (0, Tt.jsx)("input", {
                                    type: "color",
                                    value: Ad(dt),
                                    "aria-label": `Maximum colour at ${Math.round(100*tt.timeFraction)}%`,
                                    onChange: bt => {
                                      qt(jt, {
                                        ...tt,
                                        maxColor: [...tq(bt.target.value), dt[3]]
                                      })
                                    }
                                  })]
                                }, jt)
                              }))]
                            })
                          }
                          const qq = [-.5, -.5, -.5],
                            Kq = [.5, .5, .5],
                            Wq = [0, 1, 2, 3, 4, 5, 6, 7].map((tt => [1 & tt ? Kq[0] : qq[0], 2 & tt ? Kq[1] : qq[1], 4 & tt ? Kq[2] : qq[2]]));class Dq {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(tt, jt, bt, dt) {
                              const qt = Math.round(31 * jt),
                                Kt = Math.round(31 * bt),
                                Wt = Math.round(31 * dt),
                                Dt = `${qt}|${Kt}|${Wt}`;
                              let Qt = this.tints.get(tt);
                              (!Qt || Qt.size > 2e3) && (Qt = new Map, this.tints.set(tt, Qt));
                              let Ct = Qt.get(Dt);
                              if (Ct) return Ct;
                              Ct = document.createElement("canvas"), Ct.width = tt.naturalWidth || 16, Ct.height = tt.naturalHeight || 16;
                              const Jt = Ct.getContext("2d");
                              return Jt ? (Jt.imageSmoothingEnabled = !1, Jt.drawImage(tt, 0, 0, Ct.width, Ct.height), Jt.globalCompositeOperation = "multiply", Jt.fillStyle = `rgb(${qt/31*255}, ${Kt/31*255}, ${Wt/31*255})`, Jt.fillRect(0, 0, Ct.width, Ct.height), Jt.globalCompositeOperation = "destination-in", Jt.drawImage(tt, 0, 0, Ct.width, Ct.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), Qt.set(Dt, Ct), Ct
                            }
                          }

                          function aq(tt) {
                            let {
                              opts: jt,
                              textureUrl: bt,
                              burst: qt,
                              paused: Kt
                            } = tt;
                            const Wt = (0, dt.useRef)(null),
                              Dt = (0, dt.useRef)(jt);
                            Dt.current = jt;
                            const Qt = (0, dt.useRef)(Kt);
                            Qt.current = Kt;
                            const Ct = (0, dt.useRef)(null),
                              Jt = (0, dt.useRef)(null),
                              Vt = (0, dt.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(tt) {
                                let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const bt = [-.5, -.5, -.5],
                                  dt = [.5, .5, .5];
                                let qt = .5;
                                for (let Kt = 0; Kt < 40; Kt++) {
                                  const Kt = Fb(tt, bt, dt, jt),
                                    Wt = Math.max(Kt.life / 30, .001);
                                  for (; kb(Kt, tt.gravity, Wt);) qt = Math.max(qt, Math.hypot(Kt.pos[0], Kt.pos[1], Kt.pos[2]) + Kt.size / 2)
                                }
                                return qt
                              }(jt)))), [jt]),
                              pt = (0, dt.useRef)(Vt);
                            return pt.current = Vt, (0, dt.useEffect)((() => {
                              if (Ct.current = null, !bt) return;
                              const tt = new Image;
                              let jt = !1;
                              return tt.onload = () => {
                                jt || (Ct.current = tt)
                              }, tt.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${bt}`)
                              }, tt.src = bt, () => {
                                jt = !0
                              }
                            }), [bt]), (0, dt.useEffect)((() => {
                              var tt;
                              null === (tt = Jt.current) || void 0 === tt || tt.call(Jt)
                            }), [jt, qt]), (0, dt.useEffect)((() => {
                              const tt = Wt.current,
                                jt = null === tt || void 0 === tt ? void 0 : tt.getContext("2d");
                              if (!tt || !jt) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const bt = new Dq;
                              let dt = [],
                                qt = 0,
                                Kt = -.7,
                                Vt = pt.current,
                                It = performance.now(),
                                Tt = 0,
                                nt = !0,
                                ot = null;
                              const rt = () => {
                                const tt = Dt.current,
                                  jt = Math.min(400, Math.max(0, Math.ceil(tt.manualEmitCount)));
                                dt = [];
                                for (let bt = 0; bt < jt; bt++) dt.push(Fb(tt, qq, Kq, Math.random));
                                qt = 0
                              };
                              Jt.current = rt, rt();
                              const it = Wt => {
                                Tt = requestAnimationFrame(it);
                                const Jt = Math.min(.05, (Wt - It) / 1e3);
                                if (It = Wt, !nt) return;
                                const Rt = window.devicePixelRatio || 1,
                                  zt = Math.round(tt.clientWidth * Rt),
                                  lt = Math.round(tt.clientHeight * Rt);
                                if (0 === zt || 0 === lt) return;
                                tt.width === zt && tt.height === lt || (tt.width = zt, tt.height = lt);
                                const Bt = Dt.current;
                                null === ot && (Kt += .18 * Jt), Vt += (pt.current - Vt) * Math.min(1, 4 * Jt);
                                const Yt = .6 * Jt;
                                dt = dt.filter((tt => kb(tt, Bt.gravity, Yt))), 0 !== dt.length || Qt.current || (qt += Jt, qt > .6 && rt());
                                const Nt = function(tt, jt, bt, dt) {
                                  const qt = 3.2 * dt,
                                    Kt = .44 * Math.min(tt, jt) * qt / dt,
                                    Wt = Math.cos(bt),
                                    Dt = Math.sin(bt),
                                    Qt = Math.cos(.42),
                                    Ct = Math.sin(.42);
                                  return (bt, dt, Jt) => {
                                    const Vt = bt * Dt + Jt * Wt,
                                      pt = qt - (dt * Ct + Vt * Qt);
                                    if (pt < .05) return null;
                                    const It = Kt / pt;
                                    return {
                                      x: tt / 2 + (bt * Wt - Jt * Dt) * It,
                                      y: jt / 2 - (dt * Qt - Vt * Ct) * It,
                                      scale: It,
                                      depth: pt
                                    }
                                  }
                                }(zt, lt, Kt, Vt);
                                ! function(tt, jt, bt, dt, qt) {
                                  const Kt = tt.createLinearGradient(0, 0, 0, bt);
                                  Kt.addColorStop(0, "#23262d"), Kt.addColorStop(1, "#16181c"), tt.globalCompositeOperation = "source-over", tt.globalAlpha = 1, tt.fillStyle = Kt, tt.fillRect(0, 0, jt, bt);
                                  const Wt = (jt, bt) => {
                                      const qt = dt(jt[0], jt[1], jt[2]),
                                        Kt = dt(bt[0], bt[1], bt[2]);
                                      qt && Kt && (tt.beginPath(), tt.moveTo(qt.x, qt.y), tt.lineTo(Kt.x, Kt.y), tt.stroke())
                                    },
                                    Dt = Math.ceil(qt) + 1,
                                    Qt = qq[1];
                                  tt.lineWidth = 1, tt.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let Ct = -Dt; Ct <= Dt; Ct++) Wt([Ct + .5, Qt, .5 - Dt], [Ct + .5, Qt, Dt + .5]), Wt([.5 - Dt, Qt, Ct + .5], [Dt + .5, Qt, Ct + .5]);
                                  tt.strokeStyle = "rgba(255, 255, 255, 0.28)", tt.setLineDash([4, 4]);
                                  for (const Ct of Wq)
                                    for (const tt of Wq) {
                                      const jt = [0, 1, 2].filter((jt => Ct[jt] !== tt[jt]));
                                      1 === jt.length && Ct[jt[0]] < tt[jt[0]] && Wt(Ct, tt)
                                    }
                                  tt.setLineDash([])
                                }(jt, zt, lt, Nt, Vt);
                                const vt = Ct.current,
                                  Ot = dt.map((tt => ({
                                    particle: tt,
                                    at: Nt(tt.pos[0], tt.pos[1], tt.pos[2])
                                  }))).filter((tt => null !== tt.at)).sort(((tt, jt) => jt.at.depth - tt.at.depth));
                                jt.imageSmoothingEnabled = !1;
                                for (const tt of function(tt) {
                                    switch (tt) {
                                      case hb.f.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case hb.f.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case hb.f.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case hb.f.MultiplyAdd:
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
                                  }(Bt.blendMode)) {
                                  jt.globalCompositeOperation = tt.operation;
                                  for (const {
                                      particle: dt,
                                      at: qt
                                    }
                                    of Ot) {
                                    const [Kt, Wt, Dt, Qt] = Lb(dt), Ct = Math.max(1, dt.size * qt.scale);
                                    jt.globalAlpha = tt.usesAlpha ? Math.min(1, Math.max(0, Qt)) : 1, vt ? jt.drawImage(bt.get(vt, Kt, Wt, Dt), qt.x - Ct / 2, qt.y - Ct / 2, Ct, Ct) : (jt.fillStyle = `rgb(${255*Kt}, ${255*Wt}, ${255*Dt})`, jt.fillRect(qt.x - Ct / 2, qt.y - Ct / 2, Ct, Ct))
                                  }
                                }
                                jt.globalCompositeOperation = "source-over", jt.globalAlpha = 1
                              };
                              Tt = requestAnimationFrame(it);
                              const Rt = new IntersectionObserver((tt => {
                                let [jt] = tt;
                                nt = jt.isIntersecting
                              }));
                              Rt.observe(tt);
                              const zt = jt => {
                                  ot = jt.clientX, tt.setPointerCapture(jt.pointerId)
                                },
                                lt = tt => {
                                  null !== ot && (Kt += .01 * (tt.clientX - ot), ot = tt.clientX)
                                },
                                Bt = () => {
                                  ot = null
                                };
                              return tt.addEventListener("pointerdown", zt), tt.addEventListener("pointermove", lt), tt.addEventListener("pointerup", Bt), tt.addEventListener("pointercancel", Bt), () => {
                                cancelAnimationFrame(Tt), Rt.disconnect(), Jt.current = null, tt.removeEventListener("pointerdown", zt), tt.removeEventListener("pointermove", lt), tt.removeEventListener("pointerup", Bt), tt.removeEventListener("pointercancel", Bt)
                              }
                            }), []), (0, Tt.jsx)("canvas", {
                              ref: Wt,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${jt.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const Qq = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            Cq = [{
                              mode: hb.f.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: hb.f.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: hb.f.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: hb.f.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: hb.f.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            Jq = (0, dt.forwardRef)((function(tt, jt) {
                              var bt, qt;
                              let {
                                textures: Wt
                              } = tt;
                              const Dt = ld(),
                                Qt = (0, dt.useRef)(null),
                                [Ct, Jt] = (0, dt.useState)(Pb),
                                [Vt, pt] = (0, dt.useState)("example"),
                                [It, nt] = (0, dt.useState)(0),
                                [rt, it] = (0, dt.useState)(!1),
                                zt = tt => {
                                  const jt = "example" === tt ? Pb : Zb(tt);
                                  jt && (Jt(jt), pt(tt))
                                };
                              (0, dt.useImperativeHandle)(jt, (() => ({
                                preview: tt => {
                                  var jt;
                                  zt(tt), null === (jt = Qt.current) || void 0 === jt || jt.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const lt = tt => {
                                  Jt({
                                    ...Ct,
                                    ...tt
                                  }), pt(null)
                                },
                                Bt = function(tt, jt) {
                                  if (null !== jt) return `${td}    presetId: "${jt}",\n${jd}\n})`;
                                  const bt = tt.velocityGradients.map((tt => `        {\n            timeFraction: ${fb(tt.timeFraction)},\n            factor: ${fb(tt.factor)},\n            factor2: ${fb(tt.factor2)},\n        },`)),
                                    dt = [`    dir1: ${wb(tt.dir1)},`, `    dir2: ${wb(tt.dir2)},`, jd, `    texture: "${tt.texture}",`, `    minLifeTime: ${fb(tt.minLifeTime)},`, `    maxLifeTime: ${fb(tt.maxLifeTime)},`, `    minEmitPower: ${fb(tt.minEmitPower)},`, `    maxEmitPower: ${fb(tt.maxEmitPower)},`, `    minSize: ${fb(tt.minSize)},`, `    maxSize: ${fb(tt.maxSize)},`, `    manualEmitCount: ${fb(tt.manualEmitCount)},`, `    gravity: ${wb(tt.gravity)},`, `    colorGradients: ${Ab(tt.colorGradients,"    ")},`, `    velocityGradients: ${bt.length>0?`[\n${bt.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${fb(tt.blendMode)},`];
                                  return void 0 !== tt.hideDist && dt.push(`    hideDist: ${fb(tt.hideDist)},`), `${td}${dt.join("\n")}\n})`
                                }(Ct, null === Vt || "example" === Vt ? null : Vt),
                                Nt = Wt.includes(Ct.texture) ? Wt : [...Wt, Ct.texture];
                              return (0, Tt.jsxs)("section", {
                                ref: Qt,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, Tt.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, Tt.jsxs)("div", {
                                    children: [(0, Tt.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, Tt.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, Tt.jsx)(Rt, {
                                    text: Bt,
                                    label: "Copy code"
                                  })]
                                }), (0, Tt.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Tt.jsx)("button", {
                                    type: "button",
                                    className: Kt()("DocsVariantChip", {
                                      Active: "example" === Vt
                                    }),
                                    onClick: () => {
                                      zt("example")
                                    },
                                    children: "Example"
                                  }), Qq.filter((tt => null !== Zb(tt))).map((tt => (0, Tt.jsx)("button", {
                                    type: "button",
                                    className: Kt()("DocsVariantChip", {
                                      Active: Vt === tt
                                    }),
                                    onClick: () => {
                                      zt(tt)
                                    },
                                    children: tt
                                  }, tt))), (0, Tt.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== Vt && void 0 !== Vt ? Vt : "custom",
                                    "aria-label": "Preset",
                                    onChange: tt => {
                                      zt(tt.target.value)
                                    },
                                    children: [(0, Tt.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === Vt && (0, Tt.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), xb.b.map((tt => (0, Tt.jsx)("option", {
                                      value: tt,
                                      children: tt
                                    }, tt)))]
                                  })]
                                }), (0, Tt.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Tt.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Tt.jsx)(aq, {
                                      opts: Ct,
                                      textureUrl: null !== (bt = null === Dt || void 0 === Dt ? void 0 : Dt.getParticleTextureUrl(Ct.texture)) && void 0 !== bt ? bt : null,
                                      burst: It,
                                      paused: rt
                                    }), (0, Tt.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Tt.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          nt(It + 1)
                                        },
                                        children: [(0, Tt.jsx)(ot, {
                                          name: "replay"
                                        }), (0, Tt.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Tt.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": rt,
                                        onClick: () => {
                                          it(!rt)
                                        },
                                        children: [(0, Tt.jsx)(ot, {
                                          name: rt ? "play" : "pause"
                                        }), (0, Tt.jsx)("span", {
                                          children: rt ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, Tt.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, Tt.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Tt.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, Tt.jsx)("span", {
                                          children: "Texture"
                                        }), (0, Tt.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: Ct.texture
                                        })]
                                      }), (0, Tt.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: Nt.map((tt => {
                                          var jt;
                                          const bt = null !== (jt = null === Dt || void 0 === Dt ? void 0 : Dt.getParticleTextureUrl(tt)) && void 0 !== jt ? jt : null;
                                          return (0, Tt.jsx)("button", {
                                            type: "button",
                                            className: Kt()("DocsParticleTexture", {
                                              Active: Ct.texture === tt
                                            }),
                                            title: tt,
                                            "aria-label": tt,
                                            "aria-pressed": Ct.texture === tt,
                                            onClick: () => {
                                              lt({
                                                texture: tt
                                              })
                                            },
                                            children: bt ? (0, Tt.jsx)("img", {
                                              src: bt,
                                              alt: ""
                                            }) : (0, Tt.jsx)(ot, {
                                              name: "image"
                                            })
                                          }, tt)
                                        }))
                                      })]
                                    }), (0, Tt.jsx)(bq, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: Ct.manualEmitCount,
                                      onChange: tt => {
                                        lt({
                                          manualEmitCount: tt
                                        })
                                      }
                                    }), (0, Tt.jsx)(jq, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: Ct.minLifeTime,
                                      high: Ct.maxLifeTime,
                                      onChange: (tt, jt) => {
                                        lt({
                                          minLifeTime: tt,
                                          maxLifeTime: jt
                                        })
                                      }
                                    }), (0, Tt.jsx)(jq, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: Ct.minEmitPower,
                                      high: Ct.maxEmitPower,
                                      onChange: (tt, jt) => {
                                        lt({
                                          minEmitPower: tt,
                                          maxEmitPower: jt
                                        })
                                      }
                                    }), (0, Tt.jsx)(jq, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: Ct.minSize,
                                      high: Ct.maxSize,
                                      onChange: (tt, jt) => {
                                        lt({
                                          minSize: tt,
                                          maxSize: jt
                                        })
                                      }
                                    }), (0, Tt.jsx)(bq, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (qt = Ct.gravity[1]) && void 0 !== qt ? qt : 0,
                                      onChange: tt => {
                                        var jt, bt;
                                        lt({
                                          gravity: [null !== (jt = Ct.gravity[0]) && void 0 !== jt ? jt : 0, tt, null !== (bt = Ct.gravity[2]) && void 0 !== bt ? bt : 0]
                                        })
                                      }
                                    }), (0, Tt.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Tt.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, Tt.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, Tt.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: Ct.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: tt => {
                                          lt({
                                            blendMode: Number(tt.target.value)
                                          })
                                        },
                                        children: Cq.map((tt => {
                                          let {
                                            mode: jt,
                                            label: bt
                                          } = tt;
                                          return (0, Tt.jsx)("option", {
                                            value: jt,
                                            children: bt
                                          }, jt)
                                        }))
                                      })]
                                    }), (0, Tt.jsx)(dq, {
                                      opts: Ct,
                                      onChange: tt => {
                                        lt({
                                          colorGradients: tt
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Tt.jsx)(Yt, {
                                  code: Bt,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var Vq = bt(5224),
                            pq = bt(2037);

                          function Iq(tt, jt) {
                            return tt ? Vq.e.includes(jt) ? tt.getIngameIconUrl(jt) : tt.getItemIconUrl(jt) : null
                          }

                          function Tq(tt) {
                            var jt, bt, dt;
                            let {
                              part: qt,
                              assets: Wt
                            } = tt;
                            const Dt = Iq(Wt, qt.icon),
                              Qt = null !== (jt = null === (bt = qt.style) || void 0 === bt ? void 0 : bt.fontSize) && void 0 !== jt ? jt : "1.8em",
                              Ct = (0, xj.fc)(qt.style);
                            return (0, Tt.jsxs)("span", {
                              className: Kt()("DocsBloxdTextIcon", {
                                Missing: !Dt
                              }),
                              style: {
                                width: Qt,
                                height: Qt,
                                opacity: null === (dt = qt.style) || void 0 === dt ? void 0 : dt.opacity
                              },
                              title: Dt ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [Dt && Ct && (0, Tt.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: Ct,
                                  maskImage: `url("${Dt}")`,
                                  WebkitMaskImage: `url("${Dt}")`
                                }
                              }), Dt ? (0, Tt.jsx)("img", {
                                src: Dt,
                                alt: "",
                                className: Kt()({
                                  Tinted: Ct
                                })
                              }) : (0, Tt.jsx)(ot, {
                                name: "image"
                              })]
                            })
                          }

                          function nq(tt) {
                            let {
                              parts: jt,
                              className: bt
                            } = tt;
                            const dt = ld(),
                              qt = [];
                            let Wt = [];
                            const Dt = tt => {
                              Wt.length > 0 && (qt.push((0, Tt.jsx)(pq.b, {
                                text: Wt
                              }, `run-${tt}`)), Wt = [])
                            };
                            return jt.forEach(((tt, jt) => {
                              "icon" !== gj(tt) || Zj(tt.icon) ? Wt.push(tt) : (Dt(jt), qt.push((0, Tt.jsx)(Tq, {
                                part: tt,
                                assets: dt
                              }, `icon-${jt}`)))
                            })), Dt(jt.length), (0, Tt.jsx)("div", {
                              className: Kt()("DocsStyledTextPreview", bt),
                              children: qt
                            })
                          }
                          const oq = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let rq = null;

                          function iq(tt) {
                            if (rq ??= document.createElement("canvas").getContext("2d"), !rq) return "#000000";
                            rq.fillStyle = "#000000", rq.fillStyle = tt;
                            const jt = rq.fillStyle;
                            return jt.startsWith("#") ? jt : "#000000"
                          }

                          function Rq(tt) {
                            let {
                              value: jt,
                              label: bt,
                              onChange: dt
                            } = tt;
                            return (0, Tt.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Tt.jsx)("input", {
                                type: "color",
                                value: iq(jt),
                                "aria-label": `${bt} picker`,
                                onChange: tt => {
                                  dt(tt.target.value)
                                }
                              }), (0, Tt.jsx)("input", {
                                type: "text",
                                value: jt,
                                placeholder: "#ffb914 or gold",
                                "aria-label": bt,
                                spellCheck: !1,
                                onChange: tt => {
                                  dt(tt.target.value)
                                }
                              })]
                            })
                          }

                          function zq(tt) {
                            let {
                              value: jt,
                              fontAwesomeIcons: bt,
                              onChange: qt
                            } = tt;
                            const Wt = ld(),
                              [Dt, Qt] = (0, dt.useState)(Zj(jt) ? "fontAwesome" : "bloxd"),
                              [Ct, Jt] = (0, dt.useState)(""),
                              Vt = Ct.trim().toLowerCase(),
                              pt = "bloxd" === Dt ? Vq.e : bt,
                              It = Vt ? pt.filter((tt => tt.toLowerCase().includes(Vt))) : pt;
                            return (0, Tt.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Tt.jsx)("input", {
                                type: "text",
                                value: jt,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: tt => {
                                  qt(tt.target.value)
                                }
                              }), (0, Tt.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, Tt.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((tt => (0, Tt.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": Dt === tt,
                                    className: Kt()("DocsVariantChip", {
                                      Active: Dt === tt
                                    }),
                                    onClick: () => {
                                      Qt(tt)
                                    },
                                    children: "bloxd" === tt ? `Bloxd icons (${Vq.e.length})` : `Font Awesome (${bt.length})`
                                  }, tt))), (0, Tt.jsx)("input", {
                                    type: "search",
                                    value: Ct,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: tt => {
                                      Jt(tt.target.value)
                                    }
                                  })
                                ]
                              }), (0, Tt.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [It.map((tt => {
                                  const bt = "bloxd" === Dt ? Iq(Wt, tt) : null;
                                  return (0, Tt.jsx)("button", {
                                    type: "button",
                                    title: tt,
                                    "aria-label": tt,
                                    "aria-pressed": tt === jt,
                                    className: Kt()("DocsIconPickerOption", {
                                      Active: tt === jt
                                    }),
                                    onClick: () => {
                                      qt(tt)
                                    },
                                    children: "fontAwesome" === Dt ? (0, Tt.jsx)(zb.d, {
                                      name: tt
                                    }) : bt ? (0, Tt.jsx)("img", {
                                      src: bt,
                                      alt: ""
                                    }) : (0, Tt.jsx)(ot, {
                                      name: "image"
                                    })
                                  }, tt)
                                })), 0 === It.length && (0, Tt.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", Ct, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function lq(tt) {
                            let {
                              property: jt,
                              value: bt,
                              fontAwesomeIcons: dt,
                              onChange: qt
                            } = tt;
                            const {
                              field: Kt,
                              label: Wt
                            } = jt, Dt = tt => "" !== tt || jt.isRequired ? tt : void 0;
                            switch (Kt.kind) {
                              case "text":
                                return Kt.multiline ? (0, Tt.jsx)("textarea", {
                                  value: String(null !== bt && void 0 !== bt ? bt : ""),
                                  rows: 2,
                                  "aria-label": Wt,
                                  onChange: tt => {
                                    qt(tt.target.value)
                                  }
                                }) : (0, Tt.jsx)("input", {
                                  type: "text",
                                  value: String(null !== bt && void 0 !== bt ? bt : ""),
                                  "aria-label": Wt,
                                  onChange: tt => {
                                    qt(Dt(tt.target.value))
                                  }
                                });
                              case "size":
                                return (0, Tt.jsx)("input", {
                                  type: "text",
                                  value: String(null !== bt && void 0 !== bt ? bt : ""),
                                  placeholder: jt.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": Wt,
                                  spellCheck: !1,
                                  onChange: tt => {
                                    qt(Dt(tt.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Tt.jsx)(Rq, {
                                  value: String(null !== bt && void 0 !== bt ? bt : ""),
                                  label: Wt,
                                  onChange: tt => {
                                    qt(Dt(tt))
                                  }
                                });
                              case "colours": {
                                const tt = Array.isArray(bt) ? bt : [],
                                  jt = tt => {
                                    qt(tt.length > 0 ? tt : void 0)
                                  };
                                return (0, Tt.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [tt.map(((bt, dt) => (0, Tt.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Tt.jsx)(Rq, {
                                      value: bt,
                                      label: `${Wt} ${dt+1}`,
                                      onChange: bt => {
                                        jt(tt.map(((tt, jt) => jt === dt ? bt : tt)))
                                      }
                                    }), (0, Tt.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${dt+1}`,
                                      onClick: () => {
                                        jt(tt.filter(((tt, jt) => jt !== dt)))
                                      },
                                      children: (0, Tt.jsx)(ot, {
                                        name: "cross"
                                      })
                                    })]
                                  }, dt))), (0, Tt.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var bt;
                                      jt([...tt, null !== (bt = tt.at(-1)) && void 0 !== bt ? bt : "#ffffff"])
                                    },
                                    children: [(0, Tt.jsx)(ot, {
                                      name: "plus"
                                    }), 0 === tt.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var Qt;
                                const tt = "number" === typeof bt ? bt : Number(null !== (Qt = jt.defaultText) && void 0 !== Qt ? Qt : 0);
                                return (0, Tt.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Tt.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: tt,
                                    "aria-label": Wt,
                                    onChange: tt => {
                                      qt(Number(tt.target.value))
                                    }
                                  }), (0, Tt.jsx)("output", {
                                    children: tt.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Tt.jsxs)("select", {
                                  value: String(null !== bt && void 0 !== bt ? bt : ""),
                                  "aria-label": Wt,
                                  onChange: tt => {
                                    qt(Dt(tt.target.value))
                                  },
                                  children: [!jt.isRequired && (0, Tt.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", jt.defaultText, ")"]
                                  }), Kt.options.map((tt => (0, Tt.jsx)("option", {
                                    value: tt,
                                    children: tt
                                  }, tt)))]
                                });
                              case "icon":
                                return (0, Tt.jsx)(zq, {
                                  value: String(null !== bt && void 0 !== bt ? bt : ""),
                                  fontAwesomeIcons: dt,
                                  onChange: qt
                                })
                            }
                          }

                          function Bq(tt) {
                            let jt;
                            try {
                              jt = JSON.parse(tt)
                            } catch (bt) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${bt.message}`
                              }
                            }
                            return db(jt) ? {
                              part: jt,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function Yq(tt) {
                            let {
                              parts: jt,
                              index: bt,
                              fontAwesomeIcons: qt,
                              onChange: Kt,
                              PU: Wt,
                              onClose: Dt
                            } = tt;
                            const Qt = (0, dt.useContext)(Tj),
                              Jt = (0, dt.useRef)(null),
                              Vt = jt[bt],
                              pt = gj(Vt),
                              [It, nt] = (0, dt.useState)((() => JSON.stringify(Vt, null, 2))),
                              rt = (0, dt.useMemo)((() => "other" === pt ? Bq(It).error : null), [pt, It]);
                            (0, dt.useEffect)((() => {
                              var tt;
                              null === (tt = Jt.current) || void 0 === tt || tt.focus()
                            }), []);
                            const it = (0, Tt.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: tt => {
                                tt.target === tt.currentTarget && Dt()
                              },
                              children: (0, Tt.jsxs)("div", {
                                ref: Jt,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${bt+1}: ${Pj[pt]}`,
                                tabIndex: -1,
                                onKeyDown: tt => {
                                  "Escape" === tt.key ? (tt.stopPropagation(), Dt()) : "Tab" === tt.key && Jt.current && function(tt, jt) {
                                    const bt = Array.from(tt.querySelectorAll(Mj)),
                                      dt = bt[0],
                                      qt = bt.at(-1);
                                    if (!dt || !qt) return;
                                    const Kt = document.activeElement;
                                    !jt.shiftKey || Kt !== dt && Kt !== tt ? jt.shiftKey || Kt !== qt || (jt.preventDefault(), dt.focus()) : (jt.preventDefault(), qt.focus())
                                  }(Jt.current, tt)
                                },
                                children: [(0, Tt.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Tt.jsxs)("div", {
                                    children: [(0, Tt.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", bt + 1]
                                    }), (0, Tt.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Pj[pt]
                                    })]
                                  }), (0, Tt.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: Dt,
                                    children: (0, Tt.jsx)(ot, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Tt.jsx)(nq, {
                                  parts: jt,
                                  className: "DocsTextDialogPreview"
                                }), (0, Tt.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === pt ? (0, Tt.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Tt.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Tt.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: It,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: tt => {
                                        nt(tt.target.value);
                                        const jt = Bq(tt.target.value);
                                        null !== jt.part && Kt(jt.part)
                                      }
                                    }), rt && (0, Tt.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: rt
                                    })]
                                  }) : Ej[pt].map((tt => {
                                    const jt = yj(Vt, tt.path),
                                      bt = tt.isRequired ? JSON.stringify(kj(Vt, tt.path)) === JSON.stringify(Vt) : void 0 === jt;
                                    return (0, Tt.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Tt.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Tt.jsx)("span", {
                                          children: tt.label
                                        }), (0, Tt.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: bt,
                                          "aria-label": `Reset ${tt.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Kt(kj(Vt, tt.path))
                                          },
                                          children: [(0, Tt.jsx)(ot, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Tt.jsx)(lq, {
                                        property: tt,
                                        value: jt,
                                        fontAwesomeIcons: qt,
                                        onChange: jt => {
                                          Kt(Lj(Vt, tt.path, jt))
                                        }
                                      }), !tt.isRequired && (0, Tt.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", tt.defaultText]
                                      })]
                                    }, tt.path.join("."))
                                  }))
                                }), (0, Tt.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, Tt.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: Wt,
                                    children: [(0, Tt.jsx)(ot, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Tt.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: Dt,
                                    children: "Done"
                                  })]
                                }), (0, Tt.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: oq.map((tt => (0, Tt.jsx)("option", {
                                    value: tt
                                  }, tt)))
                                })]
                              })
                            });
                            return Qt ? (0, Ct.createPortal)(it, Qt) : it
                          }
                          const Nq = [{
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
                            vq = Object.keys(uj);

                          function Oq(tt) {
                            let {
                              fontAwesomeIcons: jt
                            } = tt;
                            const [bt, qt] = (0, dt.useState)(Nq[0].parts), [Wt, Dt] = (0, dt.useState)((() => tb(Nq[0].parts))), [Qt, Ct] = (0, dt.useState)(null), [Jt, Vt] = (0, dt.useState)(!1), [pt, It] = (0, dt.useState)(null), [nt, rt] = (0, dt.useState)(!1), [it, Rt] = (0, dt.useState)(null), zt = (0, dt.useRef)(null), lt = tb(bt);
                            (0, dt.useLayoutEffect)((() => {
                              var tt;
                              if (!it) return;
                              const jt = tt => {
                                  var jt;
                                  return null === (jt = zt.current) || void 0 === jt ? void 0 : jt.querySelector(`[data-focus-key="${tt}"]`)
                                },
                                bt = jt(it.key);
                              null === (tt = bt && !bt.disabled ? bt : jt(it.fallback)) || void 0 === tt || tt.focus(), Rt(null)
                            }), [it]);
                            const Bt = tt => {
                                qt(tt), Dt(tb(tt)), Ct(null)
                              },
                              Nt = tt => {
                                Bt(bt.filter(((jt, bt) => bt !== tt))), Rt({
                                  key: `edit-${Math.min(tt,bt.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              vt = (tt, jt) => {
                                const dt = [...bt],
                                  [qt] = dt.splice(tt, 1);
                                dt.splice(tt + jt, 0, qt), Bt(dt);
                                Rt({
                                  key: `${jt<0?"up":"down"}-${tt+jt}`,
                                  fallback: `edit-${tt+jt}`
                                })
                              };
                            return (0, Tt.jsxs)("section", {
                              ref: zt,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, Tt.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, Tt.jsxs)("div", {
                                  children: [(0, Tt.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, Tt.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, Tt.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Nq.map((tt => (0, Tt.jsx)("button", {
                                  type: "button",
                                  className: Kt()("DocsVariantChip", {
                                    Active: lt === tb(tt.parts)
                                  }),
                                  onClick: () => {
                                    Bt(tt.parts)
                                  },
                                  children: tt.label
                                }, tt.label)))
                              }), (0, Tt.jsx)(nq, {
                                parts: bt,
                                className: "DocsTextEditorPreview"
                              }), (0, Tt.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, Tt.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Tt.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, Tt.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [bt.map(((tt, jt) => {
                                      const dt = gj(tt);
                                      return (0, Tt.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Tt.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${jt}`,
                                          "aria-label": `Edit part ${jt+1}, ${Pj[dt]}`,
                                          onClick: () => {
                                            It(jt)
                                          },
                                          children: [(0, Tt.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Pj[dt]
                                          }), (0, Tt.jsx)(nq, {
                                            parts: [tt],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== dt && (0, Tt.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: fj(tt)
                                          })]
                                        }), (0, Tt.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Tt.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${jt+1} up`,
                                            "data-focus-key": `up-${jt}`,
                                            disabled: 0 === jt,
                                            onClick: () => {
                                              vt(jt, -1)
                                            },
                                            children: (0, Tt.jsx)(ot, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Tt.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${jt+1} down`,
                                            "data-focus-key": `down-${jt}`,
                                            disabled: jt === bt.length - 1,
                                            onClick: () => {
                                              vt(jt, 1)
                                            },
                                            children: (0, Tt.jsx)(ot, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Tt.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${jt+1}`,
                                            onClick: () => {
                                              Nt(jt)
                                            },
                                            children: (0, Tt.jsx)(ot, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, jt)
                                    })), 0 === bt.length && (0, Tt.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Tt.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: tt => {
                                      "Escape" === tt.key && nt && (tt.stopPropagation(), rt(!1), Rt({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Tt.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": nt,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        rt(!nt)
                                      },
                                      children: [(0, Tt.jsx)(ot, {
                                        name: "plus"
                                      }), "Add a part", (0, Tt.jsx)(ot, {
                                        name: nt ? "chevron-up" : "chevron-down"
                                      })]
                                    }), nt && (0, Tt.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: vq.map((tt => (0, Tt.jsx)("li", {
                                        children: (0, Tt.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (tt => {
                                              Bt([...bt, uj[tt]]), rt(!1), It(bt.length)
                                            })(tt)
                                          },
                                          children: Pj[tt]
                                        })
                                      }, tt)))
                                    })]
                                  })]
                                }), (0, Tt.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Tt.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, Tt.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Jt,
                                      onClick: () => {
                                        Vt(!Jt)
                                      },
                                      children: [(0, Tt.jsx)(ot, {
                                        name: Jt ? "check" : "pencil"
                                      }), Jt ? "Done" : "Edit"]
                                    })]
                                  }), Jt ? (0, Tt.jsxs)(Tt.Fragment, {
                                    children: [(0, Tt.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: Wt,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: tt => {
                                        Dt(tt.target.value);
                                        const jt = qb(tt.target.value);
                                        Ct(jt.error), jt.parts && qt(jt.parts)
                                      }
                                    }), Qt && (0, Tt.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: Qt
                                    })]
                                  }) : (0, Tt.jsx)(Yt, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${lt})`
                                  })]
                                })]
                              }), null !== pt && pt < bt.length && (0, Tt.jsx)(Yq, {
                                parts: bt,
                                index: pt,
                                fontAwesomeIcons: jt,
                                onChange: tt => {
                                  ((tt, jt) => {
                                    Bt(bt.map(((bt, dt) => dt === tt ? jt : bt)))
                                  })(pt, tt)
                                },
                                PU: () => {
                                  Nt(pt), It(null)
                                },
                                onClose: () => {
                                  It(null), Rt({
                                    key: `edit-${pt}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Sq = bt(5634),
                            Mq = bt(5624),
                            Hq = bt(5629),
                            cq = bt(5638);
                          const sq = 40,
                            mq = 800,
                            eq = 150,
                            Uq = 8e3,
                            Gq = 2e3;

                          function xq(tt, jt) {
                            return 12 * Math.log2(jt / tt)
                          }

                          function hq(tt, jt) {
                            return Math.round(tt * 2 ** (jt / 12) * 10) / 10
                          }

                          function Zq(tt) {
                            return `${tt} ms`
                          }

                          function Pq(tt) {
                            return `${tt} st`
                          }
                          const uq = [{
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

                          function gq(tt) {
                            let {
                              synth: jt,
                              onChange: bt
                            } = tt;
                            const dt = (0, Sq.n)(jt);
                            return (0, Tt.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, Tt.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Tt.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, Tt.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, Tt.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, Tt.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, Tt.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Sq.g.map((tt => (0, Tt.jsx)("button", {
                                      type: "button",
                                      className: Kt()("DocsVariantChip", {
                                        Active: jt.waveform === tt
                                      }),
                                      "aria-pressed": jt.waveform === tt,
                                      onClick: () => {
                                        bt({
                                          waveform: tt
                                        })
                                      },
                                      children: tt
                                    }, tt)))
                                  })]
                                }), (0, Tt.jsx)(bq, {
                                  label: "Pitch",
                                  min: 0,
                                  max: xq(sq, mq),
                                  step: .1,
                                  value: xq(sq, jt.pitchHz),
                                  format: () => `${jt.pitchHz} Hz`,
                                  onChange: tt => {
                                    bt({
                                      pitchHz: hq(sq, tt)
                                    })
                                  }
                                }), (0, Tt.jsx)(bq, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: jt.syllableMs,
                                  format: Zq,
                                  onChange: tt => {
                                    bt({
                                      syllableMs: tt
                                    })
                                  }
                                }), (0, Tt.jsx)(bq, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: jt.volume,
                                  onChange: tt => {
                                    bt({
                                      volume: tt
                                    })
                                  }
                                })]
                              }), (0, Tt.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Tt.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Tt.jsx)(bq, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: jt.durationMs,
                                  format: Zq,
                                  onChange: tt => {
                                    bt({
                                      durationMs: tt
                                    })
                                  }
                                }), (0, Tt.jsx)(bq, {
                                  label: "Fade in",
                                  min: 0,
                                  max: dt.durationMs,
                                  step: 1,
                                  value: dt.attackMs,
                                  format: Zq,
                                  onChange: tt => {
                                    bt({
                                      attackMs: tt
                                    })
                                  }
                                }), (0, Tt.jsx)(bq, {
                                  label: "Fade out",
                                  min: 0,
                                  max: dt.durationMs - dt.attackMs,
                                  step: 1,
                                  value: dt.releaseMs,
                                  format: Zq,
                                  onChange: tt => {
                                    bt({
                                      releaseMs: tt
                                    })
                                  }
                                }), (0, Tt.jsx)(bq, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: jt.glideSemitones,
                                  format: Pq,
                                  onChange: tt => {
                                    bt({
                                      glideSemitones: tt
                                    })
                                  }
                                }), (0, Tt.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Tt.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== jt.lowpassHz,
                                    onChange: tt => {
                                      bt({
                                        lowpassHz: tt.target.checked ? Gq : null
                                      })
                                    }
                                  }), (0, Tt.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== jt.lowpassHz && (0, Tt.jsx)(bq, {
                                  label: "Filter",
                                  min: 0,
                                  max: xq(eq, Uq),
                                  step: .1,
                                  value: xq(eq, jt.lowpassHz),
                                  format: () => `${jt.lowpassHz} Hz`,
                                  onChange: tt => {
                                    bt({
                                      lowpassHz: hq(eq, tt)
                                    })
                                  }
                                })]
                              }), (0, Tt.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Tt.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), uq.map((tt => {
                                  let {
                                    key: dt,
                                    label: qt,
                                    max: Kt
                                  } = tt;
                                  return (0, Tt.jsx)(bq, {
                                    label: qt,
                                    min: 0,
                                    max: Kt,
                                    step: .1,
                                    value: jt.intonation[dt],
                                    format: Pq,
                                    onChange: tt => {
                                      bt({
                                        intonation: {
                                          ...jt.intonation,
                                          [dt]: tt
                                        }
                                      })
                                    }
                                  }, dt)
                                }))]
                              })]
                            })
                          }
                          const Xq = Object.keys(Sq.j),
                            Eq = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function Fq(tt) {
                            var jt;
                            const bt = JSON.stringify((0, Sq.n)(tt));
                            return null !== (jt = Xq.find((tt => JSON.stringify((0, Sq.n)(Sq.j[tt])) === bt))) && void 0 !== jt ? jt : null
                          }

                          function yq(tt) {
                            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof tt || null === tt) return JSON.stringify(tt);
                            return `{\n${Object.entries(tt).map((tt=>{let[bt,dt]=tt;return`${jt}    ${bt}: ${yq(dt,`${jt}    `)},`})).join("\n")}\n${jt}}`
                          }

                          function Lq(tt, jt, bt) {
                            const dt = Fq(tt),
                              qt = [`    line: ${JSON.stringify(jt)},`];
                            return bt && qt.push(`    speakerName: ${JSON.stringify(bt)},`), qt.push("    voice,"), `const voice = ${dt?JSON.stringify(dt):yq((0,Sq.n)(tt))}\n\napi.setClientOption(playerId, "dialogue", {\n${qt.join("\n")}\n})`
                          }
                          const kq = 400,
                            fq = 90;
                          let wq = null;

                          function Aq(tt, jt, bt) {
                            return wq ??= new AudioContext, wq.resume(), (0, cq.c)(wq, wq.destination, tt, jt, bt, (() => {}))
                          }

                          function tK() {
                            const [tt, jt] = (0, dt.useState)(Sq.j.regular), [bt, qt] = (0, dt.useState)(Eq[0]), [Wt, Dt] = (0, dt.useState)("Innkeeper"), [Qt, Ct] = (0, dt.useState)(0), Jt = Vd((tt => tt.volume)), Vt = (0, dt.useRef)(null), pt = (0, dt.useRef)(0), It = (0, dt.useRef)(0), nt = () => {
                              var tt;
                              null === (tt = Vt.current) || void 0 === tt || tt.call(Vt), Vt.current = null
                            };
                            (0, dt.useEffect)((() => () => {
                              var tt;
                              null === (tt = Vt.current) || void 0 === tt || tt.call(Vt), window.clearTimeout(pt.current)
                            }), []);
                            const rt = (0, dt.useMemo)((() => ({
                                line: bt,
                                speakerName: Wt || void 0,
                                voice: tt
                              })), [bt, Wt, tt]),
                              it = (0, dt.useRef)(rt);
                            it.current = rt;
                            const zt = Fq(tt),
                              lt = tt => {
                                window.clearTimeout(pt.current), nt();
                                const {
                                  plan: jt,
                                  synth: bt
                                } = (0, Hq.f)(tt);
                                bt && (Vt.current = Aq(bt, jt.blips, Jt)), Ct((tt => tt + 1))
                              },
                              Bt = Lq(tt, bt, Wt);
                            return (0, Tt.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, Tt.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, Tt.jsxs)("div", {
                                  children: [(0, Tt.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, Tt.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, Tt.jsx)(Rt, {
                                  text: Bt,
                                  label: "Copy code"
                                })]
                              }), (0, Tt.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Xq.map((tt => (0, Tt.jsx)("button", {
                                  type: "button",
                                  className: Kt()("DocsVariantChip", {
                                    Active: zt === tt
                                  }),
                                  "aria-pressed": zt === tt,
                                  onClick: () => {
                                    (tt => {
                                      const bt = Sq.j[tt];
                                      jt(bt), lt({
                                        ...rt,
                                        voice: bt
                                      })
                                    })(tt)
                                  },
                                  children: tt
                                }, tt))), !zt && (0, Tt.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Tt.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Tt.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Tt.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Tt.jsx)(Mq.c, {
                                      display: rt
                                    }, Qt)
                                  }), (0, Tt.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: tt => {
                                      tt.preventDefault(), lt(rt)
                                    },
                                    children: [(0, Tt.jsx)("input", {
                                      value: bt,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: tt => {
                                        qt(tt.target.value)
                                      }
                                    }), (0, Tt.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Tt.jsx)(ot, {
                                        name: "play"
                                      }), (0, Tt.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Tt.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Eq.map((tt => (0, Tt.jsx)("button", {
                                      type: "button",
                                      className: Kt()("DocsVariantChip", {
                                        Active: bt === tt
                                      }),
                                      onClick: () => {
                                        var jt;
                                        qt(jt = tt), lt({
                                          ...rt,
                                          line: jt
                                        })
                                      },
                                      children: tt
                                    }, tt)))
                                  }), (0, Tt.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Tt.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Tt.jsx)("input", {
                                      value: Wt,
                                      placeholder: "No name",
                                      onChange: tt => {
                                        Dt(tt.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Tt.jsx)(gq, {
                                  synth: tt,
                                  onChange: bt => {
                                    const dt = {
                                      ...tt,
                                      ...bt
                                    };
                                    jt(dt);
                                    const qt = {
                                        ...rt,
                                        voice: dt
                                      },
                                      Kt = performance.now();
                                    if (Kt - It.current >= fq) {
                                      It.current = Kt, nt();
                                      const tt = (0, Hq.f)(qt).plan.blips[0];
                                      tt && (Vt.current = Aq((0, Sq.n)(dt), [{
                                        ...tt,
                                        atMs: 0
                                      }], Jt))
                                    }
                                    window.clearTimeout(pt.current), pt.current = window.setTimeout((() => {
                                      lt(it.current)
                                    }), kq)
                                  }
                                })]
                              }), (0, Tt.jsx)(Yt, {
                                code: Bt,
                                lang: "ts"
                              })]
                            })
                          }
                          var jK = bt(5653);
                          const bK = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            dK = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            qK = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${dK}`, "g"), jK.n],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, jK.n]
                            ];

                          function KK(tt) {
                            return `${tt.pageId}#${tt.anchor}`
                          }
                          let WK, DK, aK;

                          function QK(tt) {
                            const jt = (0, Nt.j)(tt),
                              bt = new Set;
                            for (const [, , dt] of jt.matchAll(Nt.e)) {
                              const tt = dt.startsWith("#") ? gt(dt) : null,
                                jt = tt ? KK({
                                  pageId: tt.page.id,
                                  anchor: tt.anchor
                                }) : null;
                              null !== jt && (WK || (WK = new Set(Gt.flatMap((tt => Mt(tt.layout) ? Pt(tt).sections.map((jt => KK({
                                pageId: tt.id,
                                anchor: jt.heading.anchor
                              }))) : [])))), WK).has(jt) && bt.add(jt)
                            }
                            for (const [, , dt] of jt.matchAll(bK)) {
                              const tt = pj(dt);
                              tt && bt.add(KK(tt))
                            }
                            return bt
                          }

                          function CK(tt, jt) {
                            const bt = new Set,
                              dt = function(tt) {
                                return tt.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(tt);
                            for (const [, qt] of dt.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) bt.add(qt);
                            for (const [qt, Kt] of qK)
                              for (const [, tt] of(0, jK.f)(dt, qt, Kt)) jt.has(tt) && bt.add(tt);
                            return bt
                          }

                          function JK(tt, jt, bt, dt) {
                            const qt = tt.get(jt);
                            qt ? !dt && qt.some((tt => tt.pageId === bt.pageId)) || qt.push(bt) : tt.set(jt, [bt])
                          }
                          const VK = /^[A-Za-z_$][\w$]*$/;

                          function pK(tt) {
                            return VK.test(tt.name) ? tt.name : "options"
                          }

                          function IK(tt, jt) {
                            const bt = tt.params.map(pK).join(", ");
                            return jt ? `${tt.name} = (${bt}) => {\n\t\n}` : `api.${tt.name}(${bt})`
                          }

                          function TK(tt) {
                            let {
                              method: jt,
                              isCallback: bt
                            } = tt;
                            return (0, Tt.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Tt.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [bt ? (0, Tt.jsxs)(Tt.Fragment, {
                                  children: [(0, Tt.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: jt.name
                                  }), (0, Tt.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, Tt.jsxs)(Tt.Fragment, {
                                  children: [(0, Tt.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, Tt.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: jt.name
                                  }), (0, Tt.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), jt.params.map(((tt, bt) => (0, Tt.jsxs)(dt.Fragment, {
                                  children: [bt > 0 && (0, Tt.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Tt.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${jt.name}-${pK(tt)}`,
                                    children: tt.name
                                  })]
                                }, tt.name))), (0, Tt.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: bt ? ") => " : ")"
                                }), bt && !jt.returns && (0, Tt.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), jt.returns && jt.returns.type && (0, Tt.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!bt && (0, Tt.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Tt.jsx)(vj, {
                                  type: jt.returns.type
                                })]
                              })]
                            })
                          }

                          function nK(tt) {
                            let {
                              title: jt,
                              references: bt
                            } = tt;
                            const qt = (0, dt.useContext)(Ij);
                            return (0, Tt.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Tt.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: jt
                              }), bt.map((tt => (0, Tt.jsx)(Wt.d, {
                                to: Et(qt, ht(tt.pageId), tt.anchor),
                                children: tt.label
                              }, `${tt.pageId}#${tt.anchor}`)))]
                            })
                          }

                          function oK(tt) {
                            var jt, bt;
                            let {
                              pageId: dt,
                              anchor: qt
                            } = tt;
                            const Kt = KK({
                                pageId: dt,
                                anchor: qt
                              }),
                              Wt = null !== (jt = function() {
                                if (!aK) {
                                  aK = new Map;
                                  const dt = new Set(Gt.filter((tt => "callbacks" === tt.layout)).flatMap((tt => Pt(tt).sections.map((tt => tt.heading.text)))));
                                  for (const qt of Gt)
                                    if ("article" === qt.layout || "snippets" === qt.layout)
                                      for (const Kt of (0, Nt.v)(Pt(qt)))
                                        for (const {
                                            code: Wt
                                          }
                                          of(0, Nt.k)(Kt.blocks))
                                          for (const Dt of CK(Wt, dt)) {
                                            const dt = Vj().get(Dt);
                                            if (dt) {
                                              var tt, jt, bt;
                                              const Wt = {
                                                pageId: qt.id,
                                                anchor: null !== (tt = null === (jt = Kt.heading) || void 0 === jt ? void 0 : jt.anchor) && void 0 !== tt ? tt : "",
                                                label: null !== (bt = qt.navTitle) && void 0 !== bt ? bt : qt.title
                                              };
                                              JK(aK, KK(dt), Wt, !1)
                                            }
                                          }
                                }
                                return aK
                              }().get(Kt)) && void 0 !== jt ? jt : [],
                              Dt = null !== (bt = function() {
                                if (!DK) {
                                  DK = new Map;
                                  const tt = ht("changelog");
                                  for (const jt of Pt(tt).sections) {
                                    const bt = new Set(jt.blocks.flatMap((tt => [...QK(tt)])));
                                    for (const dt of bt) {
                                      const bt = {
                                        pageId: tt.id,
                                        anchor: jt.heading.anchor,
                                        label: jt.heading.text
                                      };
                                      JK(DK, dt, bt, !0)
                                    }
                                  }
                                }
                                return DK
                              }().get(Kt)) && void 0 !== bt ? bt : [];
                            return 0 === Wt.length && 0 === Dt.length ? null : (0, Tt.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [Wt.length > 0 && (0, Tt.jsx)(nK, {
                                title: "Used in",
                                references: Wt
                              }), Dt.length > 0 && (0, Tt.jsx)(nK, {
                                title: "Changelog",
                                references: Dt
                              })]
                            })
                          }

                          function rK(tt) {
                            let {
                              method: jt,
                              pageId: bt,
                              anchor: dt,
                              isCallback: qt
                            } = tt;
                            const Kt = qt ? void 0 : aj().get(jt.name),
                              Wt = jt.description.length > 0 || null === Kt || void 0 === Kt || !Kt.description ? jt.description : (0, Nt.D)(Kt.description);
                            return (0, Tt.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Tt.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Tt.jsx)(Cb, {
                                  level: 2,
                                  text: jt.name,
                                  anchor: dt,
                                  className: "DocsCardTitle"
                                }), (0, Tt.jsx)(Rt, {
                                  text: IK(jt, qt),
                                  label: qt ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Tt.jsx)(TK, {
                                method: jt,
                                isCallback: qt
                              }), Kt && null !== Kt.deprecation && (0, Tt.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Tt.jsx)("strong", {
                                  children: "Deprecated"
                                }), Kt.deprecation && (0, Tt.jsxs)(Tt.Fragment, {
                                  children: [": ", (0, Tt.jsx)(Bj, {
                                    text: (Dt = Kt.deprecation, (0, jK.t)(Dt, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, jK.j)("`\\w"), (tt => {
                                      let [jt] = tt;
                                      return Vj().has(jt) ? `\`${jt}\`` : jt
                                    })))
                                  })]
                                })]
                              }), Wt.length > 0 && (0, Tt.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Tt.jsx)(Ib, {
                                  blocks: Wt
                                })
                              }), jt.params.length > 0 && (0, Tt.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Tt.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Tt.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: jt.params.map((tt => (0, Tt.jsxs)("div", {
                                    id: `${jt.name}-${pK(tt)}`,
                                    className: "DocsParam",
                                    children: [(0, Tt.jsxs)("dt", {
                                      children: [(0, Tt.jsx)("code", {
                                        className: "DocsParamName",
                                        children: tt.name
                                      }), (0, Tt.jsx)(vj, {
                                        type: tt.type
                                      })]
                                    }), tt.description && (0, Tt.jsx)("dd", {
                                      children: (0, Tt.jsx)(Bj, {
                                        text: tt.description
                                      })
                                    })]
                                  }, tt.name)))
                                })]
                              }), jt.returns && (jt.returns.type || jt.returns.description.length > 0) && (0, Tt.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Tt.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Tt.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [jt.returns.type && (0, Tt.jsx)(vj, {
                                    type: jt.returns.type
                                  }), jt.returns.description.length > 0 && (0, Tt.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Tt.jsx)(Ib, {
                                      blocks: jt.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Tt.jsx)(oK, {
                                pageId: bt,
                                anchor: dt
                              })]
                            });
                            var Dt
                          }

                          function iK(tt) {
                            var jt;
                            return null !== tt.defaultValue && "undefined" !== tt.defaultValue ? tt.defaultValue : null !== (jt = tt.example) && void 0 !== jt ? jt : "value"
                          }

                          function RK(tt) {
                            let {
                              setting: jt,
                              pageId: bt,
                              anchor: dt,
                              setterSnippet: qt
                            } = tt;
                            const Kt = null === jt.defaultValue ? null : rj(jt.defaultValue);
                            return (0, Tt.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Tt.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Tt.jsx)(Cb, {
                                  level: 2,
                                  text: jt.name,
                                  anchor: dt,
                                  className: "DocsCardTitle"
                                }), (0, Tt.jsx)(Rt, {
                                  text: qt(jt.name, iK(jt)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Tt.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Tt.jsxs)("div", {
                                  children: [(0, Tt.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Tt.jsx)("dd", {
                                    children: (0, Tt.jsx)(vj, {
                                      type: jt.type
                                    })
                                  })]
                                }), null !== jt.defaultValue && (0, Tt.jsxs)("div", {
                                  children: [(0, Tt.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Tt.jsx)("dd", {
                                    children: (0, Tt.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Kt && (0, Tt.jsx)(ij, {
                                        colour: Kt
                                      }), jt.defaultValue]
                                    })
                                  })]
                                }), null !== jt.example && (0, Tt.jsxs)("div", {
                                  children: [(0, Tt.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Tt.jsx)("dd", {
                                    children: (0, Tt.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: jt.example
                                    })
                                  })]
                                })]
                              }), jt.description.length > 0 && (0, Tt.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Tt.jsx)(Ib, {
                                  blocks: jt.description
                                })
                              }), (0, Tt.jsx)(oK, {
                                pageId: bt,
                                anchor: dt
                              })]
                            })
                          }

                          function zK(tt) {
                            let {
                              section: jt
                            } = tt;
                            return (0, Tt.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Tt.jsx)(Cb, {
                                level: 2,
                                text: jt.heading.text,
                                anchor: jt.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Tt.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Tt.jsx)(Ib, {
                                  blocks: jt.blocks
                                })
                              })]
                            })
                          }

                          function lK(tt) {
                            let {
                              section: jt
                            } = tt;
                            return (0, Tt.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Tt.jsx)(Cb, {
                                level: jt.heading.level,
                                text: jt.heading.text,
                                anchor: jt.heading.anchor
                              }), (0, Tt.jsx)(Ib, {
                                blocks: jt.blocks
                              })]
                            })
                          }
                          const BK = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function YK(tt) {
                            let {
                              page: jt,
                              section: bt
                            } = tt;
                            if ("methods" === jt.layout || "callbacks" === jt.layout) return (0, Tt.jsx)(rK, {
                              method: Yb(bt),
                              pageId: jt.id,
                              anchor: bt.heading.anchor,
                              isCallback: "callbacks" === jt.layout
                            });
                            if ("settings" === jt.layout) {
                              const tt = function(tt) {
                                const jt = {
                                  name: tt.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const dt of tt.blocks) {
                                  var bt;
                                  if (Bb(dt)) continue;
                                  const tt = "paragraph" === dt.kind ? dt.text.match(Nb) : null;
                                  if (!tt) {
                                    jt.description.push(dt);
                                    continue
                                  }
                                  const qt = null !== (bt = lb(tt[2])) && void 0 !== bt ? bt : tt[2];
                                  "Type" === tt[1] ? jt.type = qt : "Default" === tt[1] ? jt.defaultValue = qt : "" !== qt && (jt.example = qt)
                                }
                                return jt.type ? jt : null
                              }(bt);
                              if (tt) return (0, Tt.jsx)(RK, {
                                setting: tt,
                                pageId: jt.id,
                                anchor: bt.heading.anchor,
                                setterSnippet: jt.setterSnippet
                              })
                            }
                            return "snippets" === jt.layout ? (0, Tt.jsx)(zK, {
                              section: bt
                            }) : "changelog" === jt.layout ? (0, Tt.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Tt.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Tt.jsx)(Cb, {
                                  level: 2,
                                  text: bt.heading.text,
                                  anchor: bt.heading.anchor
                                })
                              }), (0, Tt.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Tt.jsx)(Ib, {
                                  blocks: vb(bt.blocks)
                                })
                              })]
                            }) : jt.gallery ? (0, Tt.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Tt.jsx)(Cb, {
                                level: bt.heading.level,
                                text: bt.heading.text,
                                anchor: bt.heading.anchor
                              }), (0, Tt.jsx)(Md, {
                                kind: jt.gallery,
                                content: Pt(jt),
                                blocks: bt.blocks
                              })]
                            }) : (0, Tt.jsx)(lK, {
                              section: bt
                            })
                          }

                          function NK(tt) {
                            let {
                              page: jt,
                              onTocChange: bt
                            } = tt;
                            const qt = Pt(jt),
                              [Kt, Wt] = (0, dt.useState)(""),
                              Dt = "article" !== jt.layout,
                              Qt = ob(jt.gallery) ? jt.gallery : null,
                              Ct = null !== Qt,
                              Jt = Kt.trim().toLowerCase(),
                              Vt = (0, dt.useRef)(null),
                              pt = (0, dt.useCallback)((tt => {
                                var jt;
                                null === (jt = Vt.current) || void 0 === jt || jt.preview(tt)
                              }), []),
                              It = (0, dt.useMemo)((() => {
                                if (!jt.hasParticlePlayground) return [];
                                const tt = Hb(qt.intro).find((tt => "names" === tt.kind && !tt.names.some((tt => null !== Zb(tt.name)))));
                                return "names" === (null === tt || void 0 === tt ? void 0 : tt.kind) ? tt.names.map((tt => tt.name)) : []
                              }), [jt, qt]),
                              nt = (0, dt.useMemo)((() => {
                                if (!jt.hasTextPlayground) return [];
                                const tt = qt.sections.flatMap((tt => tt.blocks.flatMap((tt => {
                                  var jt;
                                  return (null !== (jt = Mb(tt)) && void 0 !== jt ? jt : []).flatMap((tt => Zj(tt.name) ? [tt.name] : []))
                                }))));
                                return [...new Set(tt)]
                              }), [jt, qt]),
                              ot = (0, dt.useMemo)((() => Jt ? qt.sections.filter((tt => function(tt, jt) {
                                return !!tt.heading.text.toLowerCase().includes(jt) || tt.blocks.some((tt => (0, Nt.j)(tt).toLowerCase().includes(jt)))
                              }(tt, Jt))) : qt.sections), [qt, Jt]),
                              rt = (0, dt.useMemo)((() => function(tt, jt) {
                                return "article" !== tt.layout ? jt.map((tt => ({
                                  anchor: tt.heading.anchor,
                                  text: tt.heading.text,
                                  level: 2
                                }))) : jt.flatMap((tt => {
                                  const jt = tt.blocks.flatMap((tt => "heading" === tt.kind && 3 === tt.level ? [{
                                    anchor: tt.anchor,
                                    text: tt.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: tt.heading.anchor,
                                    text: tt.heading.text,
                                    level: 2
                                  }, ...jt]
                                }))
                              }(jt, ot)), [jt, ot]);
                            return (0, dt.useEffect)((() => {
                              bt(rt)
                            }), [rt, bt]), (0, Tt.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Tt.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Tt.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: qt.title || jt.title
                                }), (0, Tt.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: jt.summary
                                }), (0, Tt.jsx)(wd, {
                                  page: jt
                                }), Dt && (0, Tt.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Tt.jsxs)("span", {
                                    children: [(0, Tt.jsx)("strong", {
                                      children: qt.sections.length
                                    }), " ", BK[jt.layout]]
                                  })
                                })]
                              }), "" === jt.slug && (0, Tt.jsx)(cd, {}), Qt && (0, Tt.jsx)(Ud, {
                                kind: Qt
                              }, Qt), jt.hasParticlePlayground && (0, Tt.jsx)(Jq, {
                                ref: Vt,
                                textures: It
                              }), !Ct && qt.intro.length > 0 && (0, Tt.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: jt.gallery ? (0, Tt.jsx)(Rd.Provider, {
                                  value: jt.hasParticlePlayground ? pt : null,
                                  children: (0, Tt.jsx)(Md, {
                                    kind: jt.gallery,
                                    content: qt,
                                    blocks: qt.intro
                                  })
                                }) : (0, Tt.jsx)(Ib, {
                                  blocks: vb(qt.intro)
                                })
                              }), jt.hasTextPlayground && (0, Tt.jsx)(Oq, {
                                fontAwesomeIcons: nt
                              }), jt.hasVoicePlayground && (0, Tt.jsx)(tK, {}), jt.childPageIds && (0, Tt.jsx)(cd, {
                                cards: jt.childPageIds.map((tt => ({
                                  pageId: tt
                                }))),
                                label: jt.title
                              }), Dt && (0, Tt.jsx)(Rb, {
                                className: "DocsFilterBar",
                                value: Kt,
                                placeholder: `Filter ${qt.sections.length} ${BK[jt.layout]}\u2026`,
                                label: `Filter ${BK[jt.layout]}`,
                                onChange: Wt,
                                count: Jt ? {
                                  visible: ot.length,
                                  total: qt.sections.length
                                } : null
                              }), !Ct && (0, Tt.jsxs)("div", {
                                className: `DocsSections Layout-${jt.layout}`,
                                children: [ot.map((tt => (0, Tt.jsx)(YK, {
                                  page: jt,
                                  section: tt
                                }, tt.heading.anchor))), 0 === ot.length && (0, Tt.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", BK[jt.layout], " match \u201c", Kt, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const vK = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function OK(tt) {
                            let {
                              entry: jt,
                              isActive: bt,
                              onNavigate: dt,
                              label: qt,
                              children: Wt
                            } = tt;
                            return (0, Tt.jsx)("a", {
                              href: `#${jt.anchor}`,
                              "aria-label": qt,
                              className: Kt()(`Level${jt.level}`, {
                                Active: bt
                              }),
                              "aria-current": bt ? "location" : void 0,
                              onClick: tt => {
                                tt.preventDefault(), dt(jt.anchor)
                              },
                              children: Wt
                            })
                          }

                          function SK(tt) {
                            let {
                              toc: jt,
                              activeAnchor: bt,
                              onNavigate: qt
                            } = tt;
                            const Wt = Math.max(0, jt.findIndex((tt => tt.anchor === bt))),
                              Dt = (0, dt.useRef)(null),
                              Qt = (0, dt.useRef)(!1);
                            (0, dt.useEffect)((() => {
                              var tt, bt;
                              const dt = null === (tt = Dt.current) || void 0 === tt ? void 0 : tt.closest(".DocsToc"),
                                qt = null === (bt = Dt.current) || void 0 === bt ? void 0 : bt.querySelector(".DocsTimelineNotch.Active");
                              if (!dt || !qt) return;
                              let Kt = 0;
                              if (Wt === jt.length - 1) Kt = dt.scrollHeight;
                              else if (Wt > 0) {
                                const tt = dt.getBoundingClientRect(),
                                  jt = qt.getBoundingClientRect();
                                Kt = dt.scrollTop + jt.top + jt.height / 2 - (tt.top + dt.clientHeight / 2)
                              }
                              dt.scrollTo({
                                top: Kt,
                                behavior: Qt.current ? "smooth" : "auto"
                              }), Qt.current = !0
                            }), [Wt, jt.length]);
                            const Ct = [];
                            return jt.forEach(((tt, jt) => {
                              var bt, dt, qt;
                              const Kt = function(tt) {
                                  const jt = tt.trim().match(vK);
                                  return jt ? {
                                    day: jt[1],
                                    month: `${jt[2]} ${jt[3]}`
                                  } : null
                                }(tt.text),
                                Wt = null !== (bt = null === Kt || void 0 === Kt ? void 0 : Kt.month) && void 0 !== bt ? bt : null;
                              null !== Wt && (null === (dt = Ct.at(-1)) || void 0 === dt ? void 0 : dt.month) === Wt || Ct.push({
                                month: Wt,
                                entries: []
                              }), Ct.at(-1).entries.push({
                                entry: tt,
                                day: null !== (qt = null === Kt || void 0 === Kt ? void 0 : Kt.day) && void 0 !== qt ? qt : null,
                                index: jt
                              })
                            })), (0, Tt.jsx)("ol", {
                              ref: Dt,
                              className: "DocsTimeline",
                              children: Ct.map((tt => {
                                let {
                                  month: jt,
                                  entries: bt
                                } = tt;
                                return (0, Tt.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [jt && (0, Tt.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: jt
                                  }), (0, Tt.jsx)("ol", {
                                    children: bt.map((tt => {
                                      let {
                                        entry: jt,
                                        day: bt,
                                        index: dt
                                      } = tt;
                                      return (0, Tt.jsx)("li", {
                                        className: Kt()("DocsTimelineNotch", {
                                          Passed: dt < Wt,
                                          Active: dt === Wt
                                        }),
                                        children: (0, Tt.jsx)(OK, {
                                          entry: jt,
                                          isActive: dt === Wt,
                                          onNavigate: qt,
                                          label: jt.text,
                                          children: (0, Tt.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== bt && void 0 !== bt ? bt : jt.text
                                          })
                                        })
                                      }, jt.anchor)
                                    }))
                                  })]
                                }, bt[0].entry.anchor)
                              }))
                            })
                          }

                          function MK(tt) {
                            let {
                              isChangelog: jt,
                              toc: bt,
                              activeAnchor: dt,
                              onNavigate: qt
                            } = tt;
                            return 0 === bt.length ? null : (0, Tt.jsxs)(Tt.Fragment, {
                              children: [(0, Tt.jsx)("div", {
                                className: "DocsTocTitle",
                                children: jt ? "Updates" : "On this page"
                              }), jt ? (0, Tt.jsx)(SK, {
                                toc: bt,
                                activeAnchor: dt,
                                onNavigate: qt
                              }) : (0, Tt.jsx)("ul", {
                                children: bt.map((tt => (0, Tt.jsx)("li", {
                                  children: (0, Tt.jsx)(OK, {
                                    entry: tt,
                                    isActive: tt.anchor === dt,
                                    onNavigate: qt,
                                    children: tt.text.replace(/`/g, "")
                                  })
                                }, tt.anchor)))
                              })]
                            })
                          }
                          const HK = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            cK = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            sK = 20,
                            mK = 10,
                            eK = 40,
                            UK = 120;
                          let GK;

                          function xK(tt) {
                            const jt = tt.gallery;
                            if (!jt) return [];
                            if (ob(jt)) return function(tt) {
                              return ib(tt).entries.map((tt => tt.name))
                            }(jt).map((bt => ({
                              page: tt,
                              anchor: sb(jt, bt),
                              title: bt,
                              kind: cK[jt],
                              text: "",
                              listedUnder: tt.title
                            })));
                            const bt = Pt(tt);
                            return (0, Nt.v)(bt).flatMap((dt => {
                              const qt = dt.heading ? `${tt.title} \u203a ${dt.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : tt.title;
                              return eb(jt, bt, dt.blocks).flatMap((bt => "names" !== bt.kind ? [] : bt.names.map((dt => {
                                const Kt = bt.isSongs ? "Song" : cK[jt];
                                return {
                                  page: tt,
                                  anchor: dt.anchor,
                                  title: dt.name,
                                  kind: Kt,
                                  text: "",
                                  listedUnder: qt
                                }
                              }))))
                            }))
                          }

                          function hK(tt, jt, bt) {
                            const dt = tt.title.toLowerCase();
                            let qt = 0;
                            if (dt === jt) qt = 100;
                            else if (dt.startsWith(jt)) qt = 80;
                            else if (dt.includes(jt)) qt = 60;
                            else if (bt.every((tt => dt.includes(tt)))) qt = 45;
                            else {
                              if (!tt.text.toLowerCase().includes(jt)) return 0;
                              qt = 20
                            }
                            return qt - Math.min(dt.length / 10, 9) + ("Page" === tt.kind ? 8 : "Method" === tt.kind ? 3 : 0) - (tt.listedUnder ? sK : 0)
                          }

                          function ZK(tt, jt) {
                            const bt = tt.toLowerCase().indexOf(jt),
                              dt = Math.max(0, bt - UK / 3);
                            return `${dt>0?"\u2026":""}${tt.slice(dt,dt+UK)}${dt+UK<tt.length?"\u2026":""}`
                          }

                          function PK(tt) {
                            let {
                              text: jt,
                              query: bt
                            } = tt;
                            const dt = bt ? jt.toLowerCase().indexOf(bt) : -1;
                            return -1 === dt ? (0, Tt.jsx)(Tt.Fragment, {
                              children: jt
                            }) : (0, Tt.jsxs)(Tt.Fragment, {
                              children: [jt.slice(0, dt), (0, Tt.jsx)("mark", {
                                children: jt.slice(dt, dt + bt.length)
                              }), jt.slice(dt + bt.length)]
                            })
                          }

                          function uK(tt) {
                            let {
                              basePath: jt,
                              onClose: bt
                            } = tt;
                            const qt = (0, Dt.v)(),
                              [Wt, Qt] = (0, dt.useState)(""),
                              [Ct, Jt] = (0, dt.useState)(0),
                              Vt = (0, dt.useRef)(null),
                              pt = (0, dt.useRef)(null),
                              It = Wt.trim().toLowerCase(),
                              nt = (0, dt.useMemo)((() => {
                                const tt = (GK || (GK = Gt.flatMap((tt => {
                                  const jt = Pt(tt);
                                  return [{
                                    page: tt,
                                    anchor: "",
                                    title: tt.title,
                                    kind: "Page",
                                    text: tt.summary
                                  }, ...jt.sections.flatMap((jt => {
                                    const bt = jt.blocks.filter((tt => "paragraph" === tt.kind)).map(Nt.j).join(" ").replace(/[`*]/g, ""),
                                      dt = {
                                        page: tt,
                                        anchor: jt.heading.anchor,
                                        title: jt.heading.text.replace(/`/g, ""),
                                        kind: HK[tt.layout],
                                        text: bt
                                      },
                                      qt = jt.blocks.flatMap((jt => "article" === tt.layout && "heading" === jt.kind && 3 === jt.level ? [{
                                        page: tt,
                                        anchor: jt.anchor,
                                        title: jt.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: dt.title
                                      }] : []));
                                    return [dt, ...qt]
                                  })), ...xK(tt)]
                                }))), GK);
                                if (!It) return tt.filter((tt => "Page" === tt.kind));
                                const jt = It.split(/\s+/);
                                let bt = 0;
                                return tt.map((tt => ({
                                  entry: tt,
                                  score: hK(tt, It, jt)
                                }))).filter((tt => tt.score > 0)).sort(((tt, jt) => jt.score - tt.score)).filter((tt => !tt.entry.listedUnder || (bt++, bt <= mK))).slice(0, eK).map((tt => tt.entry))
                              }), [It]);
                            (0, dt.useEffect)((() => {
                              Jt(0)
                            }), [It]), (0, dt.useEffect)((() => {
                              const tt = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === tt || void 0 === tt || tt.focus()
                              }
                            }), []), (0, dt.useEffect)((() => {
                              var tt, jt;
                              null === (tt = Vt.current) || void 0 === tt || null === (jt = tt.querySelector(".Active")) || void 0 === jt || jt.scrollIntoView({
                                block: "nearest"
                              })
                            }), [Ct]);
                            const rt = tt => {
                              qt(Et(jt, tt.page, tt.anchor)), bt()
                            };
                            return (0, Tt.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: tt => {
                                tt.target === tt.currentTarget && bt()
                              },
                              children: (0, Tt.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: tt => {
                                  tt.target !== pt.current && tt.preventDefault()
                                },
                                onKeyDown: tt => {
                                  if ("Escape" === tt.key) bt();
                                  else if ("Tab" === tt.key) {
                                    var jt;
                                    tt.preventDefault(), null === (jt = pt.current) || void 0 === jt || jt.focus()
                                  }
                                },
                                children: [(0, Tt.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Tt.jsx)(ot, {
                                    name: "magnifying-glass"
                                  }), (0, Tt.jsx)("input", {
                                    ref: pt,
                                    autoFocus: !0,
                                    value: Wt,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": nt.length > 0 ? `DocsSearchResult-${Ct}` : void 0,
                                    onChange: tt => {
                                      Qt(tt.target.value)
                                    },
                                    onKeyDown: tt => {
                                      if ("ArrowDown" === tt.key || "ArrowUp" === tt.key) {
                                        tt.preventDefault();
                                        const jt = "ArrowDown" === tt.key ? 1 : -1;
                                        Jt((Ct + jt + nt.length) % Math.max(nt.length, 1))
                                      } else "Enter" === tt.key && nt[Ct] && rt(nt[Ct])
                                    }
                                  }), (0, Tt.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Tt.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: Vt,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!It && (0, Tt.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), nt.map(((tt, jt) => {
                                    var bt;
                                    return (0, Tt.jsxs)("li", {
                                      id: `DocsSearchResult-${jt}`,
                                      role: "option",
                                      "aria-selected": jt === Ct,
                                      className: Kt()("DocsSearchResult", {
                                        Active: jt === Ct
                                      }),
                                      onMouseMove: () => {
                                        Jt(jt)
                                      },
                                      onClick: () => {
                                        rt(tt)
                                      },
                                      children: [(0, Tt.jsx)(ot, {
                                        name: tt.page.icon
                                      }), (0, Tt.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Tt.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, Tt.jsx)(PK, {
                                            text: tt.title,
                                            query: It
                                          })
                                        }), tt.text && (0, Tt.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Tt.jsx)(PK, {
                                            text: ZK(tt.text, It),
                                            query: It
                                          })
                                        })]
                                      }), (0, Tt.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === tt.kind ? "Page" : null !== (bt = tt.listedUnder) && void 0 !== bt ? bt : `${tt.kind} \xb7 ${tt.page.title}`
                                      })]
                                    }, `${tt.page.id}#${tt.anchor}`)
                                  })), It && 0 === nt.length && (0, Tt.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Wt, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function gK(tt, jt) {
                            if (jt < 10) return `${tt.toFixed(1)}s`;
                            const bt = Math.floor(tt);
                            return `${Math.floor(bt/60)}:${String(bt%60).padStart(2,"0")}`
                          }

                          function XK() {
                            const tt = Vd((tt => tt.track)),
                              jt = Vd((tt => tt.volume)),
                              [bt, qt] = (0, dt.useState)(0),
                              Wt = (0, dt.useRef)(bd);
                            if ((0, dt.useEffect)((() => {
                                if (!tt) return;
                                if (qt(nd()), "playing" !== tt.status) return;
                                let jt = 0;
                                const bt = () => {
                                  qt(nd()), jt = requestAnimationFrame(bt)
                                };
                                return jt = requestAnimationFrame(bt), () => {
                                  cancelAnimationFrame(jt)
                                }
                              }), [tt]), !tt) return null;
                            const Dt = "paused" !== tt.status,
                              Qt = Math.min(bt, tt.duration);
                            return (0, Tt.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Tt.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Tt.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": Dt ? `Pause ${tt.name}` : `Play ${tt.name}`,
                                  onClick: Td,
                                  children: (0, Tt.jsx)(ot, {
                                    name: Dt ? "pause" : "play"
                                  })
                                }), (0, Tt.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, Tt.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, Tt.jsx)("code", {
                                      children: tt.name
                                    }), (0, Tt.jsx)("span", {
                                      children: tt.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, Tt.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, Tt.jsx)("span", {
                                      children: gK(Qt, tt.duration)
                                    }), (0, Tt.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: tt.duration || 1,
                                      step: .01,
                                      value: Qt,
                                      disabled: 0 === tt.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${gK(Qt,tt.duration)} of ${gK(tt.duration,tt.duration)}`,
                                      onChange: tt => {
                                        const jt = Number(tt.target.value);
                                        ! function(tt) {
                                          var jt;
                                          Dd = tt, null === (jt = Kd) || void 0 === jt || jt.seek(tt)
                                        }(jt), qt(jt)
                                      }
                                    }), (0, Tt.jsx)("span", {
                                      children: tt.duration > 0 ? gK(tt.duration, tt.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Tt.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Tt.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === jt ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === jt ? od(Wt.current) : (Wt.current = jt, od(0))
                                    },
                                    children: (0, Tt.jsx)(ot, {
                                      name: "volume",
                                      className: Kt()({
                                        Muted: 0 === jt
                                      })
                                    })
                                  }), (0, Tt.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: jt,
                                    "aria-label": "Volume",
                                    onChange: tt => {
                                      od(Number(tt.target.value))
                                    }
                                  })]
                                }), (0, Tt.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var jt;
                                    null === (jt = document.querySelector(`[data-docs-track="${CSS.escape(dd(tt.name,tt.isSong))}"]`)) || void 0 === jt || jt.focus(), rd()
                                  },
                                  children: (0, Tt.jsx)(ot, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var EK = bt(27);
                          const FK = "docsTheme",
                            yK = window.matchMedia("(prefers-color-scheme: light)");

                          function LK(tt) {
                            let {
                              theme: jt,
                              onChange: bt
                            } = tt;
                            const dt = "dark" === jt ? "light" : "dark";
                            return (0, Tt.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${dt} theme`,
                              title: `Switch to ${dt} theme`,
                              onClick: () => {
                                bt(dt)
                              },
                              children: (0, Tt.jsx)(ot, {
                                name: "dark" === jt ? "moon" : "sun"
                              })
                            })
                          }
                          const kK = "https://github.com/Bloxdy/code-api",
                            fK = "https://discord.gg/playbloxd",
                            wK = 180,
                            AK = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function tW(tt) {
                            let {
                              basePath: jt,
                              activePageId: bt,
                              onNavigate: dt
                            } = tt;
                            return (0, Tt.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: xt.map((tt => (0, Tt.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Tt.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: tt.title
                                }), tt.pageIds.map((tt => {
                                  var qt;
                                  const Dt = ht(tt);
                                  return (0, Tt.jsxs)(Wt.d, {
                                    to: Et(jt, Dt),
                                    className: Kt()("DocsNavLink", {
                                      Active: Dt.id === bt
                                    }),
                                    "aria-current": Dt.id === bt ? "page" : void 0,
                                    onClick: dt,
                                    children: [(0, Tt.jsx)(ot, {
                                      name: Dt.icon
                                    }), (0, Tt.jsx)("span", {
                                      children: null !== (qt = Dt.navTitle) && void 0 !== qt ? qt : Dt.title
                                    })]
                                  }, Dt.id)
                                }))]
                              }, tt.title)))
                            })
                          }

                          function jW(tt) {
                            let {
                              basePath: jt,
                              pageId: bt
                            } = tt;
                            const dt = xt.flatMap((tt => tt.pageIds)),
                              qt = dt.indexOf(bt),
                              Kt = qt > 0 ? ht(dt[qt - 1]) : null,
                              Dt = qt < dt.length - 1 ? ht(dt[qt + 1]) : null;
                            return (0, Tt.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [Kt ? (0, Tt.jsxs)(Wt.d, {
                                className: "DocsPagerLink Previous",
                                to: Et(jt, Kt),
                                children: [(0, Tt.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Tt.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Kt.title
                                })]
                              }) : (0, Tt.jsx)("span", {}), Dt && (0, Tt.jsxs)(Wt.d, {
                                className: "DocsPagerLink Next",
                                to: Et(jt, Dt),
                                children: [(0, Tt.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Tt.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Dt.title
                                })]
                              })]
                            })
                          }

                          function bW(tt) {
                            let {
                              basePath: jt,
                              embedded: bt = !1
                            } = tt;
                            const {
                              pageSlug: qt = ""
                            } = (0, Dt.C)(), Ct = (0, Dt.r)(), Jt = (0, Dt.v)(), Vt = (pt = qt, Gt.find((tt => tt.slug === pt)));
                            var pt;
                            const [It, nt] = function() {
                              const [tt, jt] = (0, dt.useState)((() => {
                                const tt = EK.f.getItem(FK);
                                return "dark" === tt || "light" === tt ? tt : null
                              })), [bt, qt] = (0, dt.useState)(yK.matches ? "light" : "dark");
                              return (0, dt.useEffect)((() => {
                                const tt = () => {
                                  qt(yK.matches ? "light" : "dark")
                                };
                                return yK.addEventListener("change", tt), () => {
                                  yK.removeEventListener("change", tt)
                                }
                              }), []), [null !== tt && void 0 !== tt ? tt : bt, tt => {
                                EK.f.setItem(FK, tt), jt(tt)
                              }]
                            }(), [rt, it] = (0, dt.useState)(null), [Rt, zt] = (0, dt.useState)(!1), [lt, Bt] = (0, dt.useState)(!1), [Yt, vt] = (0, dt.useState)([]), Ot = function(tt, jt) {
                              const [bt, qt] = (0, dt.useState)("");
                              return (0, dt.useEffect)((() => {
                                if (!jt) return;
                                let bt = 0;
                                const dt = () => {
                                    var dt, Kt;
                                    bt = 0;
                                    const Wt = jt.getBoundingClientRect().top + wK;
                                    let Dt = null !== (dt = null === (Kt = tt[0]) || void 0 === Kt ? void 0 : Kt.anchor) && void 0 !== dt ? dt : "";
                                    for (const jt of tt) {
                                      const tt = document.getElementById(jt.anchor);
                                      tt && tt.getBoundingClientRect().top <= Wt && (Dt = jt.anchor)
                                    }
                                    jt.scrollTop + jt.clientHeight >= jt.scrollHeight - 2 && jt.scrollTop > 0 && tt.length > 0 && (Dt = tt[tt.length - 1].anchor), qt(Dt)
                                  },
                                  Kt = () => {
                                    bt || (bt = requestAnimationFrame(dt))
                                  };
                                return dt(), jt.addEventListener("scroll", Kt, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(bt), jt.removeEventListener("scroll", Kt)
                                }
                              }), [tt, jt]), bt
                            }(Yt, rt), St = "" === qt && Ct.hash ? function(tt) {
                              const jt = (0, Nt.r)(tt);
                              if (ut(ht("welcome"), jt)) return null;
                              const bt = Object.hasOwn(Xt, jt) ? Xt[jt] : null;
                              if (bt) return {
                                page: ht(bt.pageId),
                                anchor: bt.anchor
                              };
                              const dt = ht("readme");
                              return ut(dt, jt) ? {
                                page: dt,
                                anchor: jt
                              } : gt(`#${jt}`)
                            }(Ct.hash) : null;
                            (0, dt.useEffect)((() => (Qt.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              Qt.e.set({
                                musicOnFromPage: !0
                              }), rd()
                            })), []), (0, dt.useEffect)((() => {
                              const tt = tt => {
                                const jt = tt.target;
                                if (jt.closest(".DocsTextDialog")) return;
                                const bt = jt.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(jt.tagName);
                                "k" === tt.key && (tt.metaKey || tt.ctrlKey) || "/" === tt.key && !bt ? (tt.preventDefault(), Bt(!0)) : "Escape" === tt.key && zt(!1)
                              };
                              return window.addEventListener("keydown", tt), () => {
                                window.removeEventListener("keydown", tt)
                              }
                            }), []);
                            const Mt = (0, dt.useRef)(null);
                            (0, dt.useLayoutEffect)((() => {
                              var tt, jt;
                              if (!rt) return;
                              const bt = Mt.current === Ct.pathname;
                              Mt.current = Ct.pathname;
                              const dt = (0, Nt.r)(Ct.hash),
                                qt = dt ? document.getElementById(dt) : null;
                              if (null === (tt = rt.querySelector(".DocsTargeted")) || void 0 === tt || tt.classList.remove("DocsTargeted"), null === qt || void 0 === qt || null === (jt = qt.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === jt || jt.classList.add("DocsTargeted"), qt) {
                                var Kt;
                                const tt = qt.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Kt = qt.closest(".DocsChangelogEntry")) && void 0 !== Kt ? Kt : qt).scrollIntoView({
                                  block: tt ? "center" : "start",
                                  behavior: bt ? "smooth" : "auto"
                                })
                              } else bt || rt.scrollTo({
                                top: 0
                              })
                            }), [rt, Ct.pathname, Ct.hash, Ct.key]);
                            const Ht = (0, dt.useCallback)((() => {
                                zt(!1)
                              }), []),
                              ct = (0, dt.useCallback)((tt => {
                                Jt({
                                  hash: tt
                                })
                              }), [Jt]);
                            if (St) return (0, Tt.jsx)(Dt.b, {
                              replace: !0,
                              to: Et(jt, St.page, St.anchor)
                            });
                            if (!Vt) return (0, Tt.jsx)(Dt.b, {
                              replace: !0,
                              to: jt
                            });
                            const st = bt ? "div" : "main";
                            return (0, Tt.jsx)(Ij.Provider, {
                              value: jt,
                              children: (0, Tt.jsx)(Tj.Provider, {
                                value: rt,
                                children: (0, Tt.jsxs)("div", {
                                  ref: it,
                                  className: Kt()("DocsSite", {
                                    Embedded: bt,
                                    NavOpen: Rt
                                  }),
                                  "data-theme": It,
                                  children: [(0, Tt.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Tt.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": Rt ? "Close menu" : "Open menu",
                                      "aria-expanded": Rt,
                                      onClick: () => {
                                        zt(!Rt)
                                      },
                                      children: (0, Tt.jsx)(ot, {
                                        name: Rt ? "cross" : "menu"
                                      })
                                    }), (0, Tt.jsxs)(Wt.d, {
                                      to: jt,
                                      className: "DocsBrand",
                                      children: [(0, Tt.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, Tt.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, Tt.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, Tt.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        Bt(!0)
                                      },
                                      children: [(0, Tt.jsx)(ot, {
                                        name: "magnifying-glass"
                                      }), (0, Tt.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Tt.jsxs)("kbd", {
                                        children: [AK ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Tt.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Tt.jsxs)("a", {
                                        href: fK,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Tt.jsx)(ot, {
                                          name: "discord"
                                        }), (0, Tt.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, Tt.jsxs)("a", {
                                        href: kK,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Tt.jsx)(ot, {
                                          name: "external-link"
                                        }), (0, Tt.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !bt && (0, Tt.jsxs)(Wt.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Tt.jsx)(ot, {
                                          name: "play"
                                        }), (0, Tt.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Tt.jsx)(LK, {
                                        theme: It,
                                        onChange: nt
                                      })]
                                    })]
                                  }), (0, Tt.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Tt.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Tt.jsx)(tW, {
                                        basePath: jt,
                                        activePageId: Vt.id,
                                        onNavigate: Ht
                                      })
                                    }), (0, Tt.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: Ht
                                    }), (0, Tt.jsxs)(st, {
                                      className: "DocsMain",
                                      children: [(0, Tt.jsx)(NK, {
                                        page: Vt,
                                        onTocChange: vt
                                      }, Vt.id), (0, Tt.jsx)(jW, {
                                        basePath: jt,
                                        pageId: Vt.id
                                      })]
                                    }), (0, Tt.jsx)("aside", {
                                      className: Kt()("DocsToc", {
                                        Timeline: "changelog" === Vt.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Tt.jsx)(MK, {
                                        isChangelog: "changelog" === Vt.layout,
                                        toc: Yt,
                                        activeAnchor: Ot,
                                        onNavigate: ct
                                      })
                                    })]
                                  }), (0, Tt.jsx)(XK, {}), lt && (0, Tt.jsx)(uK, {
                                    basePath: jt,
                                    onClose: () => {
                                      Bt(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 5546: (tt, jt, bt) => {
                          bt.d(jt, {
                            D: () => pt,
                            e: () => dt,
                            h: () => Wt,
                            j: () => ot,
                            k: () => nt,
                            o: () => Dt,
                            r: () => qt,
                            s: () => Kt,
                            v: () => Tt,
                            z: () => It
                          });
                          const dt = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function qt(tt) {
                            try {
                              return decodeURIComponent(tt.slice(1))
                            } catch {
                              return tt.slice(1)
                            }
                          }

                          function Kt(tt) {
                            return tt.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const Wt = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${dt.source}`, "g");

                          function Dt(tt, jt) {
                            return 2 === tt.length ? jt.replace(/^ (.*) $/, "$1") : jt
                          }

                          function Qt(tt) {
                            return "" === tt.trim()
                          }

                          function Ct(tt) {
                            const jt = [];
                            for (const bt of tt.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) jt.length > 0 && jt[jt.length - 1].endsWith("\\") ? jt[jt.length - 1] += `|${bt}` : jt.push(bt);
                            return jt.map((tt => tt.trim().replaceAll("\\|", "|")))
                          }
                          const Jt = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function Vt(tt) {
                            const jt = [],
                              bt = [{
                                indent: -1,
                                items: jt
                              }];
                            let dt = null;
                            for (const qt of tt) {
                              const tt = qt.match(Jt);
                              if (!tt) {
                                dt && (dt.text += ` ${qt.trim()}`);
                                continue
                              }
                              const jt = tt[1].replace(/\t/g, "  ").length;
                              for (; jt <= bt[bt.length - 1].indent;) bt.pop();
                              dt = {
                                text: tt[3].trim(),
                                children: []
                              }, bt[bt.length - 1].items.push(dt), bt.push({
                                indent: jt,
                                items: dt.children
                              })
                            }
                            return jt
                          }

                          function pt(tt) {
                            const jt = tt.replace(/\r\n/g, "\n").split("\n"),
                              bt = [];
                            let dt = 0;
                            for (; dt < jt.length;) {
                              const tt = jt[dt];
                              if (Qt(tt)) {
                                dt++;
                                continue
                              }
                              const qt = tt.match(/^\s*```\s*(\w*)\s*$/);
                              if (qt) {
                                const tt = [];
                                for (dt++; dt < jt.length && !/^\s*```\s*$/.test(jt[dt]);) tt.push(jt[dt]), dt++;
                                dt++, bt.push({
                                  kind: "code",
                                  lang: qt[1] || "text",
                                  code: tt.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const Wt = tt.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (Wt) {
                                const tt = Wt[2].trim();
                                bt.push({
                                  kind: "heading",
                                  level: Wt[1].length,
                                  text: tt,
                                  anchor: Kt(tt)
                                }), dt++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(tt)) {
                                bt.push({
                                  kind: "rule"
                                }), dt++;
                                continue
                              }
                              if (tt.trim().startsWith("|") && dt + 1 < jt.length && /^\s*\|[\s:|-]+\|\s*$/.test(jt[dt + 1])) {
                                const qt = Ct(tt),
                                  Kt = [];
                                for (dt += 2; dt < jt.length && jt[dt].trim().startsWith("|");) Kt.push(Ct(jt[dt])), dt++;
                                bt.push({
                                  kind: "table",
                                  header: qt,
                                  rows: Kt
                                });
                                continue
                              }
                              if (tt.startsWith(">")) {
                                const tt = [];
                                for (; dt < jt.length && jt[dt].startsWith(">");) tt.push(jt[dt].replace(/^>\s?/, "")), dt++;
                                bt.push({
                                  kind: "quote",
                                  blocks: pt(tt.join("\n"))
                                });
                                continue
                              }
                              if (Jt.test(tt)) {
                                const qt = [],
                                  Kt = /^\s*\d+\./.test(tt);
                                for (; dt < jt.length && !Qt(jt[dt]) && (Jt.test(jt[dt]) || /^\s+\S/.test(jt[dt]));) qt.push(jt[dt]), dt++;
                                bt.push({
                                  kind: "list",
                                  ordered: Kt,
                                  items: Vt(qt)
                                });
                                continue
                              }
                              const Dt = [];
                              for (; dt < jt.length && !Qt(jt[dt]) && !/^\s*```/.test(jt[dt]) && !/^#{1,6}\s/.test(jt[dt]) && !jt[dt].startsWith(">") && !Jt.test(jt[dt]) && (!jt[dt].trim().startsWith("|") || 0 !== Dt.length);) Dt.push(jt[dt].trim()), dt++;
                              0 === Dt.length && (Dt.push(jt[dt].trim()), dt++), bt.push({
                                kind: "paragraph",
                                text: Dt.join(" ")
                              })
                            }
                            return bt
                          }

                          function It(tt) {
                            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const bt = pt(tt);
                            let dt = "";
                            const qt = [],
                              Kt = [],
                              Wt = new Map;
                            for (const Ct of bt) {
                              if ("heading" === Ct.kind) {
                                var Dt;
                                const tt = (null !== (Dt = Wt.get(Ct.anchor)) && void 0 !== Dt ? Dt : 0) + 1;
                                Wt.set(Ct.anchor, tt), tt > 1 && (Ct.anchor = `${Ct.anchor}-${tt}`)
                              }
                              if ("heading" === Ct.kind && 1 === Ct.level && !dt) {
                                dt = Ct.text;
                                continue
                              }
                              if ("heading" === Ct.kind && Ct.level <= jt) {
                                Kt.push({
                                  heading: Ct,
                                  blocks: []
                                });
                                continue
                              }
                              const tt = Kt.at(-1);
                              tt ? tt.blocks.push(Ct) : qt.push(Ct)
                            }
                            const Qt = tt => {
                              for (;
                                "rule" === (null === (jt = tt.at(-1)) || void 0 === jt ? void 0 : jt.kind);) {
                                var jt;
                                tt.pop()
                              }
                            };
                            Qt(qt);
                            for (const Ct of Kt) Qt(Ct.blocks);
                            return {
                              title: dt,
                              intro: qt,
                              sections: Kt
                            }
                          }

                          function Tt(tt) {
                            return [{
                              heading: null,
                              blocks: tt.intro
                            }, ...tt.sections.map((tt => ({
                              heading: tt.heading,
                              blocks: tt.blocks
                            })))]
                          }

                          function nt(tt) {
                            return tt.flatMap((tt => "code" === tt.kind ? [tt] : "quote" === tt.kind ? nt(tt.blocks) : []))
                          }

                          function ot(tt) {
                            switch (tt.kind) {
                              case "heading":
                              case "paragraph":
                                return tt.text;
                              case "code":
                                return tt.code;
                              case "table":
                                return [tt.header, ...tt.rows].map((tt => tt.join(" "))).join(" ");
                              case "list": {
                                const jt = tt => tt.map((tt => `${tt.text} ${jt(tt.children)}`)).join(" ");
                                return jt(tt.items)
                              }
                              case "quote":
                                return tt.blocks.map(ot).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 5626: (tt, jt, bt) => {
                          bt.d(jt, {
                            e: () => Dt
                          });
                          var dt = bt(44),
                            qt = bt(331),
                            Kt = bt(2051),
                            Wt = bt(1317);

                          function Dt(tt) {
                            let {
                              text: jt
                            } = tt;
                            const bt = [];
                            let Dt = "";
                            return (0, qt.kc)(jt).forEach(((tt, jt) => {
                              if ("string" === typeof tt || !(0, Kt.e)(tt.icon)) return void(Dt += "string" === typeof tt ? tt : tt.icon);
                              const qt = Math.max(0, Dt.trimEnd().search(/\S{1,12}$/));
                              bt.push((0, Wt.jsxs)(dt.Fragment, {
                                children: [Dt.slice(0, qt), (0, Wt.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [Dt.slice(qt), (0, Wt.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": tt.icon,
                                    children: (0, Wt.jsx)(Kt.d, {
                                      itemName: tt.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, jt)), Dt = ""
                            })), bt.push(Dt), (0, Wt.jsx)(Wt.Fragment, {
                              children: bt
                            })
                          }
                        }, 5567: (tt, jt, bt) => {
                          bt.d(jt, {
                            g: () => it,
                            d: () => rt
                          });
                          var dt = bt(44),
                            qt = bt(1539),
                            Kt = bt(2037),
                            Wt = bt(5574),
                            Dt = bt(1317);
                          const Qt = (0, dt.memo)((function(tt) {
                            let {
                              initialParameters: jt
                            } = tt;
                            const bt = (0, dt.useRef)(null),
                              qt = (0, dt.useRef)(null),
                              Qt = (0, dt.useRef)(0),
                              Ct = (0, dt.useRef)(null),
                              Jt = jt.description,
                              Vt = jt.NK,
                              {
                                scale: pt,
                                rotation: It
                              } = null !== jt && void 0 !== jt ? jt : {},
                              Tt = (0, Wt.g)();
                            return (0, dt.useEffect)((() => {
                              const tt = Tt.onFrame((() => {
                                const tt = Tt.getState();
                                if (!tt.isActive || !bt.current || !qt.current) return;
                                const jt = tt.state;
                                if (bt.current.value = jt.progress, jt.clickCount > Qt.current) {
                                  Qt.current = jt.clickCount;
                                  const tt = qt.current;
                                  tt.classList.add("pulse"), Ct.current = setTimeout((() => {
                                    tt.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(Ct.current), tt()
                              }
                            }), [Tt]), (0, Dt.jsx)(Dt.Fragment, {
                              children: (0, Dt.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== pt && {
                                    "--scale": pt
                                  },
                                  ...null !== It && {
                                    "--rotation": `${It}deg`
                                  }
                                },
                                children: [(0, Dt.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: bt
                                }), (0, Dt.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: qt,
                                  children: (0, Dt.jsx)(Kt.b, {
                                    text: [{
                                      icon: Vt
                                    }]
                                  })
                                }), (0, Dt.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, Dt.jsx)(Kt.b, {
                                    text: Jt
                                  })
                                })]
                              })
                            })
                          }));
                          var Ct = bt(1116),
                            Jt = bt.n(Ct);
                          const Vt = 2 * Math.PI * 90,
                            pt = (0, dt.memo)((function(tt) {
                              let {
                                initialParameters: jt
                              } = tt;
                              const bt = (0, dt.useRef)(null),
                                qt = (0, dt.useRef)(null),
                                Qt = (0, dt.useRef)(null),
                                Ct = jt.label,
                                pt = jt.icon,
                                It = jt.MK,
                                {
                                  scale: Tt,
                                  rotation: nt,
                                  HK: ot
                                } = null !== jt && void 0 !== jt ? jt : {},
                                rt = (0, Wt.g)();
                              return (0, dt.useEffect)((() => {
                                const tt = rt.onFrame((() => {
                                  var tt, jt;
                                  const dt = rt.getState();
                                  if (!dt.isActive || !qt.current) return;
                                  const Kt = dt.state,
                                    Wt = null !== (tt = Kt.timeRemaining) && void 0 !== tt ? tt : 0,
                                    Dt = null !== (jt = Kt.SK) && void 0 !== jt ? jt : 1,
                                    Ct = Vt * (1 - Wt / Dt);
                                  qt.current.style.strokeDashoffset = `${Ct}`, bt.current && (bt.current.style.opacity = Wt > 0 ? "1" : "0"), Qt.current && It && (Qt.current.textContent = `${(Wt/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  tt()
                                }
                              }), [rt, It]), (0, Dt.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: bt,
                                style: {
                                  ...null !== Tt && {
                                    "--scale": Tt
                                  },
                                  ...null !== nt && {
                                    "--rotation": `${nt}deg`
                                  }
                                },
                                children: [(0, Dt.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, Dt.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, Dt.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, Dt.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: Vt,
                                      ref: qt
                                    })]
                                  }), (0, Dt.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, Dt.jsx)(Kt.b, {
                                      text: [{
                                        icon: pt
                                      }],
                                      className: Jt()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: ot
                                      })
                                    })
                                  })]
                                }), (0, Dt.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, Dt.jsx)(Kt.b, {
                                    text: Ct,
                                    className: "QTETimedClickLabelText"
                                  }), It && (0, Dt.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: Qt
                                  })]
                                })]
                              })
                            })),
                            It = (0, dt.memo)((function(tt) {
                              let {
                                initialParameters: jt
                              } = tt;
                              const bt = (0, dt.useRef)(null),
                                qt = (0, dt.useRef)(null),
                                Qt = (0, dt.useRef)(null),
                                Ct = (0, dt.useRef)(!1),
                                Jt = jt.description,
                                Vt = null === jt || void 0 === jt ? void 0 : jt.icon,
                                pt = (0, Wt.g)();
                              return (0, dt.useEffect)((() => {
                                const tt = pt.onFrame((() => {
                                  const tt = pt.getState();
                                  if (!tt.isActive) return;
                                  const jt = tt.state;
                                  if (bt.current) {
                                    const tt = 100 * (jt.catchZonePosition - jt.sK / 2);
                                    bt.current.style.left = `${tt}%`, bt.current.style.width = 100 * jt.sK + "%", jt.isCatching !== Ct.current && (Ct.current = jt.isCatching, jt.isCatching ? bt.current.classList.add("catching") : bt.current.classList.remove("catching"))
                                  }
                                  qt.current && (qt.current.style.left = 100 * jt.moverPosition + "%"), Qt.current && (Qt.current.value = jt.progress)
                                }));
                                return () => {
                                  tt()
                                }
                              }), [pt]), (0, Dt.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, Dt.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, Dt.jsx)(Kt.b, {
                                    text: Jt
                                  })
                                }), (0, Dt.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: Qt
                                }), (0, Dt.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, Dt.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: bt
                                  }), (0, Dt.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: qt,
                                    children: (0, Dt.jsx)("span", {
                                      children: Vt && (0, Dt.jsx)(Kt.b, {
                                        text: [{
                                          icon: Vt,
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
                          var Tt = bt(645);
                          const nt = (0, dt.memo)((function(tt) {
                              let {
                                initialParameters: jt
                              } = tt;
                              const bt = (0, dt.useRef)(null),
                                qt = jt.label,
                                Qt = jt.ZK,
                                {
                                  icon: Ct,
                                  scale: Jt,
                                  rotation: Vt
                                } = null !== jt && void 0 !== jt ? jt : {},
                                pt = 100 * (.5 - Qt / 2),
                                It = 100 * Qt,
                                nt = (0, Wt.g)();
                              return (0, dt.useEffect)((() => {
                                const tt = nt.onFrame((() => {
                                  const tt = nt.getState();
                                  if (!tt.isActive || !bt.current) return;
                                  const jt = tt.state;
                                  bt.current.style.left = 100 * jt.markerPosition + "%"
                                }));
                                return () => {
                                  tt()
                                }
                              }), [nt]), (0, Dt.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, Tt.C)(Jt) && {
                                    "--scale": Jt
                                  },
                                  ...!(0, Tt.C)(Vt) && {
                                    "--rotation": `${Vt}deg`
                                  }
                                },
                                children: [Ct && (0, Dt.jsx)(Kt.b, {
                                  text: [{
                                    icon: Ct
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, Dt.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, Dt.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${pt}%`,
                                      width: `${It}%`
                                    }
                                  }), (0, Dt.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: bt
                                  })]
                                }), (0, Dt.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, Dt.jsx)(Kt.b, {
                                    text: qt
                                  })
                                })]
                              })
                            })),
                            ot = (0, dt.memo)((function(tt) {
                              let {
                                initialParameters: jt
                              } = tt;
                              const bt = (0, dt.useRef)(null),
                                [qt, Qt] = (0, dt.useState)((() => new Array(jt.uK).fill("pending"))),
                                [Ct, Jt] = (0, dt.useState)((() => {
                                  const tt = jt.EK;
                                  return (0, Tt.C)(tt) || tt <= 0 ? [] : new Array(tt).fill("pending")
                                })),
                                Vt = jt.label,
                                {
                                  icon: pt
                                } = jt,
                                It = (0, dt.useRef)(0),
                                nt = (0, dt.useRef)(0),
                                ot = (0, dt.useRef)([]),
                                rt = (0, Wt.g)();
                              return (0, dt.useEffect)((() => {
                                const tt = rt.onFrame((() => {
                                  const tt = rt.getState();
                                  if (!tt.isActive || !bt.current) return;
                                  const jt = tt.state,
                                    dt = 30 + 60 * jt.outerCircleProgress;
                                  if (bt.current.setAttribute("r", String(dt)), !0 === jt.lastClickResult && jt.successes > It.current) {
                                    bt.current.classList.remove("QTERhythmClickOuterCircle--miss"), bt.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const tt = setTimeout((() => {
                                      var tt;
                                      null === (tt = bt.current) || void 0 === tt || tt.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    ot.current.push(tt)
                                  } else if (!1 === jt.lastClickResult && jt.misses > nt.current) {
                                    bt.current.classList.remove("QTERhythmClickOuterCircle--hit"), bt.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const tt = setTimeout((() => {
                                      var tt;
                                      null === (tt = bt.current) || void 0 === tt || tt.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    ot.current.push(tt)
                                  }
                                  jt.successes === It.current && jt.misses === nt.current || (It.current = jt.successes, nt.current = jt.misses, Qt((tt => {
                                    const bt = [...tt];
                                    for (let dt = 0; dt < jt.uK; dt++) bt[dt] = dt < jt.successes ? "success" : "pending";
                                    return bt
                                  })), Jt((tt => {
                                    if (0 === tt.length) return tt;
                                    const bt = [...tt];
                                    for (let dt = 0; dt < bt.length; dt++) bt[dt] = dt < jt.misses ? "miss" : "pending";
                                    return bt
                                  })))
                                }));
                                return () => {
                                  tt();
                                  for (const tt of ot.current) clearTimeout(tt);
                                  ot.current = []
                                }
                              }), [rt]), (0, Dt.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, Dt.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: qt.map(((tt, jt) => (0, Dt.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === tt ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, jt)))
                                }), (0, Dt.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, Dt.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, Dt.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, Dt.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: bt
                                    })]
                                  }), pt && (0, Dt.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, Dt.jsx)(Kt.b, {
                                      text: [{
                                        icon: pt
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), Ct.length > 0 && (0, Dt.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: Ct.map(((tt, jt) => (0, Dt.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === tt ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, jt)))
                                }), (0, Dt.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, Dt.jsx)(Kt.b, {
                                    text: Vt
                                  })
                                })]
                              })
                            }));

                          function rt(tt) {
                            let {
                              qte: jt
                            } = tt;
                            switch (jt.type) {
                              case "progressBar":
                                return (0, Dt.jsx)(Qt, {
                                  initialParameters: jt.parameters
                                });
                              case "timedClick":
                                return (0, Dt.jsx)(pt, {
                                  initialParameters: jt.parameters
                                });
                              case "gravityBar":
                                return (0, Dt.jsx)(It, {
                                  initialParameters: jt.parameters
                                });
                              case "precisionBar":
                                return (0, Dt.jsx)(nt, {
                                  initialParameters: jt.parameters
                                });
                              case "rhythmClick":
                                return (0, Dt.jsx)(ot, {
                                  initialParameters: jt.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const it = (0, dt.memo)((function() {
                            const [tt, jt] = (0, dt.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, qt.g)("qteStateUpdated", (tt => {
                              jt(tt)
                            })), tt.isActive && tt.type ? (0, Dt.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, Dt.jsx)(rt, {
                                qte: tt
                              })
                            }) : null
                          }))
                        }, 5574: (tt, jt, bt) => {
                          bt.d(jt, {
                            c: () => Dt,
                            g: () => Qt
                          });
                          var dt = bt(44),
                            qt = bt(1340),
                            Kt = bt(5577);
                          const Wt = {
                              getState: () => Kt.e.getCurrentState(),
                              onFrame: qt.z
                            },
                            Dt = (0, dt.createContext)(Wt);

                          function Qt() {
                            return (0, dt.useContext)(Dt)
                          }
                        }, 5629: (tt, jt, bt) => {
                          bt.d(jt, {
                            b: () => et,
                            f: () => mt
                          });
                          var dt = bt(5634),
                            qt = bt(331);
                          const Kt = 120,
                            Wt = 260,
                            Dt = 1.15,
                            Qt = 1.2,
                            Ct = 2,
                            Jt = 1.08,
                            Vt = .8,
                            pt = .95,
                            It = 8,
                            Tt = "[\"')\\]\u300d\u300f\uff09]*",
                            nt = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Tt}$`),
                            ot = new RegExp(`[?\uff1f]${Tt}$`),
                            rt = new RegExp(`[!\uff01]${Tt}$`),
                            it = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            Rt = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            zt = new RegExp(`[${Rt}]`),
                            lt = new RegExp(`[${Rt}]|[^${Rt}]+`, "g"),
                            Bt = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function Yt(tt) {
                            let jt = 2166136261;
                            for (let bt = 0; bt < tt.length; bt++) jt ^= tt.charCodeAt(bt), jt = Math.imul(jt, 16777619);
                            return (jt >>> 0) / 4294967295 * 2 - 1
                          }

                          function Nt(tt) {
                            var jt;
                            if (zt.test(tt)) return 1;
                            const bt = tt.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              dt = bt.replace(/[^0-9]/g, "");
                            if (dt.length > 0 && !/\p{L}/u.test(bt)) return Math.min(dt.length, 4);
                            const qt = null !== (jt = bt.match(Bt)) && void 0 !== jt ? jt : [];
                            if (0 === qt.length) {
                              var Kt, Wt;
                              const tt = null !== (Kt = null === (Wt = bt.match(/\p{L}/gu)) || void 0 === Wt ? void 0 : Wt.length) && void 0 !== Kt ? Kt : 0;
                              return 0 === tt ? 0 : Math.min(Math.max(1, Math.round(tt / 2.5)), It)
                            }
                            const Dt = bt.replace(/[^\p{L}]/gu, ""),
                              Qt = qt.length > 1 && "e" === qt.at(-1) && Dt.endsWith("e") && !Dt.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(tt.replace(/[^\p{L}]/gu, ""));
                            return Math.min(qt.length - (Qt ? 1 : 0), It)
                          }

                          function vt(tt) {
                            return tt.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function Ot(tt) {
                            const jt = tt.replace(/[^\p{L}]/gu, "");
                            return jt.length >= 2 && jt === jt.toUpperCase() && jt !== jt.toLowerCase()
                          }

                          function St(tt, jt) {
                            var bt;
                            const It = jt && (0, dt.n)(jt),
                              Tt = null !== (bt = null === It || void 0 === It ? void 0 : It.syllableMs) && void 0 !== bt ? bt : dt.d,
                              Rt = function(tt) {
                                const jt = [];
                                for (const dt of (0, qt.kc)(tt))
                                  if ("string" === typeof dt)
                                    for (const tt of dt.split(/(\s+)/)) {
                                      if ("" === tt) continue;
                                      if (/^\s+$/.test(tt)) {
                                        jt.push({
                                          kind: "space",
                                          text: tt
                                        });
                                        continue
                                      }
                                      if (!zt.test(tt)) {
                                        jt.push({
                                          kind: "word",
                                          text: tt,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let dt = !0;
                                      for (const qt of null !== (bt = tt.match(lt)) && void 0 !== bt ? bt : []) {
                                        var bt;
                                        const tt = jt.at(-1);
                                        dt || "word" !== (null === tt || void 0 === tt ? void 0 : tt.kind) || zt.test(qt) || /[\p{L}\p{N}]/u.test(qt) ? (dt || jt.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), jt.push({
                                          kind: "word",
                                          text: qt,
                                          delayMs: 0
                                        }), dt = !1) : tt.text += qt
                                      }
                                    } else jt.push({
                                      kind: "icon",
                                      text: dt.icon,
                                      delayMs: 0
                                    });
                                return jt
                              }(tt),
                              Bt = [];
                            let St = [];
                            for (const dt of Rt) "space" !== dt.kind && (St.push(dt), nt.test(dt.text) && (Bt.push(St), St = []));
                            Bt.push(St);
                            const Mt = [];
                            let Ht = 0;
                            for (const dt of Bt) {
                              var ct, st;
                              const tt = null !== (ct = null === (st = dt.at(-1)) || void 0 === st ? void 0 : st.text) && void 0 !== ct ? ct : "",
                                jt = ot.test(tt),
                                bt = rt.test(tt),
                                qt = dt.map((tt => "word" === tt.kind ? Nt(tt.text) : 1)),
                                Rt = qt.findLastIndex((tt => tt > 0));
                              for (const [ot, rt] of dt.entries()) {
                                const tt = "word" === rt.kind,
                                  dt = qt[ot];
                                rt.delayMs = Ht;
                                for (let qt = 0; It && qt < dt; qt++) {
                                  const {
                                    intonation: Kt
                                  } = It;
                                  let Wt = Rt > 0 ? -Kt.declineSemitones * (ot / Rt) : 0;
                                  Wt += Yt(`${vt(rt.text)}|${qt}`) * Kt.variationSemitones;
                                  const nt = Math.min(1, Kt.variationSemitones);
                                  let it = It.glideSemitones,
                                    zt = 1;
                                  bt && (Wt += Kt.exclaimLiftSemitones, zt *= Dt), jt && ot === Rt && (Wt += Kt.questionRiseSemitones * (dt > 1 ? .5 + .5 * qt / (dt - 1) : 1), qt === dt - 1 && (it = Math.abs(it) + Kt.questionRiseSemitones / 2)), tt && Ot(rt.text) && (Wt += Ct * nt, zt *= Qt), dt > 1 && 0 === qt && (Wt += Vt * nt, zt *= Jt), Mt.push({
                                    atMs: Ht + qt * Tt,
                                    semitones: Wt,
                                    glideSemitones: it,
                                    durationMs: qt < dt - 1 ? Math.min(It.durationMs, Tt * pt) : It.durationMs,
                                    level: zt
                                  })
                                }
                                Ht += dt * Tt + (nt.test(rt.text) ? Wt : it.test(rt.text) ? Kt : 0)
                              }
                            }
                            return {
                              pieces: Rt.map((tt => "space" === tt.kind ? tt : "icon" === tt.kind ? {
                                kind: "icon",
                                icon: tt.text,
                                delayMs: tt.delayMs
                              } : {
                                kind: "word",
                                text: tt.text,
                                delayMs: tt.delayMs
                              })),
                              blips: Mt
                            }
                          }
                          var Mt = bt(1204),
                            Ht = bt(1274),
                            ct = bt(2065);

                          function st(tt) {
                            if ("string" === typeof tt) return tt;
                            const jt = Ht.g.get().getCurrentLanguageCode();
                            return (0, Mt.w)(jt, tt.translationKey, (0, Mt.u)(tt.params, ct.d.shown))
                          }

                          function mt(tt) {
                            const jt = void 0 === tt.voice ? null : (0, dt.r)(tt.voice),
                              bt = jt && (0, dt.n)(jt);
                            return {
                              plan: St(st(tt.line), bt),
                              synth: bt
                            }
                          }

                          function et(tt) {
                            const jt = [];
                            let bt = [];
                            for (const [qt, Kt] of tt.entries()) {
                              var dt;
                              "space" === Kt.kind && (" " !== Kt.text || "icon" !== (null === (dt = tt[qt + 1]) || void 0 === dt ? void 0 : dt.kind)) ? (bt.length > 0 && jt.push(bt), jt.push([Kt]), bt = []) : bt.push(Kt)
                            }
                            return bt.length > 0 && jt.push(bt), jt
                          }
                        }, 5638: (tt, jt, bt) => {
                          bt.d(jt, {
                            c: () => Jt,
                            f: () => Vt
                          });
                          var dt = bt(5645),
                            qt = bt(16);
                          const Kt = .25,
                            Wt = .85,
                            Dt = .02,
                            Qt = .01;

                          function Ct(tt, jt, bt, dt, qt, Kt, Dt) {
                            const {
                              waveform: Qt,
                              pitchHz: Ct,
                              attackMs: Jt,
                              releaseMs: Vt,
                              lowpassHz: pt
                            } = bt, It = qt + dt.durationMs / 1e3, Tt = Ct * 2 ** (dt.semitones / 12), nt = tt.createOscillator();
                            nt.type = Qt, nt.frequency.setValueAtTime(Tt, qt), nt.frequency.exponentialRampToValueAtTime(Tt * 2 ** (dt.glideSemitones / 12), It);
                            const ot = qt + Math.min(Jt, dt.durationMs) / 1e3,
                              rt = tt.createGain();
                            rt.gain.setValueAtTime(0, qt), rt.gain.linearRampToValueAtTime(Kt, ot), rt.gain.linearRampToValueAtTime(Kt * Wt, Math.max(ot, It - Vt / 1e3)), rt.gain.linearRampToValueAtTime(0, It);
                            const it = [nt];
                            if (null !== pt) {
                              const jt = tt.createBiquadFilter();
                              jt.type = "lowpass", jt.frequency.value = pt, it.push(jt)
                            }
                            it.push(rt, jt);
                            for (let Wt = 1; Wt < it.length; Wt++) it[Wt - 1].connect(it[Wt]);
                            return nt.onended = () => {
                              for (const tt of it.slice(0, -1)) tt.disconnect();
                              Dt()
                            }, nt.start(qt), nt.stop(It), nt
                          }

                          function Jt(tt, jt, bt, dt, qt, Wt) {
                            if (0 === dt.length) return Wt(), () => {};
                            const Jt = Kt * bt.volume * qt,
                              Vt = tt.createGain();
                            Vt.connect(jt);
                            const pt = tt.currentTime + Dt,
                              It = new Set;
                            for (const Kt of dt) {
                              const jt = Ct(tt, Vt, bt, Kt, pt + Kt.atMs / 1e3, Jt * Kt.level, (() => {
                                It.delete(jt), 0 === It.size && (Vt.disconnect(), Wt())
                              }));
                              It.add(jt)
                            }
                            return () => {
                              const jt = tt.currentTime;
                              Vt.gain.setTargetAtTime(0, jt, Qt);
                              for (const tt of It) try {
                                tt.stop(jt + 5 * Qt)
                              } catch {}
                            }
                          }

                          function Vt(tt, jt) {
                            var bt;
                            const Kt = dt.Howler.ctx,
                              Wt = dt.Howler.masterGain;
                            if (!Kt || !Wt || !qt.e.get("soundOnFromAd")) return () => {};
                            const Dt = dt.Howler;
                            return null === (bt = Dt._autoResume) || void 0 === bt || bt.call(Dt), Jt(Kt, Wt, tt, jt, qt.e.get("soundVolume"), (() => {
                              var tt;
                              null === (tt = Dt._autoSuspend) || void 0 === tt || tt.call(Dt)
                            }))
                          }
                        }, 5620: (tt, jt, bt) => {
                          bt.d(jt, {
                            b: () => Dt,
                            f: () => qt,
                            j: () => Qt,
                            m: () => Wt,
                            q: () => Kt
                          });
                          var dt = bt(5614);
                          const qt = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Kt = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            Wt = `${dt.o} lists every page of the Bloxd Code API docs.`;

                          function Dt(tt, jt) {
                            return `${tt.url}${encodeURIComponent(jt.toWellFormed())}`
                          }

                          function Qt(tt) {
                            const jt = Dt(qt, tt);
                            return jt.length <= 3e4 ? {
                              url: jt,
                              sendsPrompt: !0
                            } : {
                              url: new URL(qt.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 5645: (tt, jt, bt) => {
                          bt.r(jt), bt.d(jt, {
                            Howl: () => qt.Howl,
                            Howler: () => qt.Howler,
                            musicOutput: () => ot,
                            readyAudioContext: () => rt
                          });
                          var dt, qt = bt(5648),
                            Kt = bt(4690),
                            Wt = bt(5390);
                          const Dt = qt.Howler;

                          function Qt() {
                            var tt, jt;
                            if (Dt.ctx || !Dt.usingWebAudio || "undefined" === typeof AudioContext || !(0, Wt.i)()) return;
                            const bt = navigator.audioSession;
                            let dt;
                            "auto" === (null === bt || void 0 === bt ? void 0 : bt.type) && (bt.type = "ambient");
                            try {
                              dt = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const qt = dt.createGain();
                            qt.gain.setValueAtTime(Dt._muted ? 0 : null !== (tt = Dt._volume) && void 0 !== tt ? tt : 1, dt.currentTime), qt.connect(dt.destination), Dt.ctx = dt, Dt.masterGain = qt, null === (jt = Dt._setup) || void 0 === jt || jt.call(Dt)
                          }
                          Dt._mobileUnloaded = !0;
                          const Ct = Dt.volume.bind(qt.Howler);
                          Dt.volume = function() {
                            return Qt(), Ct(...arguments)
                          };
                          const Jt = Dt.mute.bind(qt.Howler);
                          Dt.mute = tt => (Qt(), Jt(tt));
                          const Vt = qt.Howl.prototype,
                            pt = Vt.init;

                          function It() {
                            for (; Dt._html5AudioPool.length < Dt.html5PoolSize;) {
                              const tt = new Audio;
                              tt._unlocked = !0, Dt._releaseHtml5Audio(tt)
                            }
                            for (const jt of Dt._howls)
                              if (!jt._webAudio)
                                for (const bt of jt._getSoundIds()) {
                                  var tt;
                                  const dt = null === (tt = jt._soundById(bt)) || void 0 === tt ? void 0 : tt._node;
                                  dt && !dt._unlocked && (dt._unlocked = !0, dt.load())
                                }
                          }
                          Vt.init = function(tt) {
                            return Qt(), pt.call(this, tt)
                          }, (0, Wt.i)() && (Dt._unlockAudio = () => {
                            const tt = Dt.ctx;
                            if (Dt._audioUnlocked || !tt) return;
                            Dt.autoUnlock = !1;
                            const jt = tt.createBuffer(1, 1, 22050);
                            Dt._scratchBuffer = jt;
                            const bt = new AbortController;
                            let dt = "afterPaint";
                            const qt = () => {
                                var dt;
                                if (Dt._audioUnlocked) return;
                                null === (dt = Dt._autoResume) || void 0 === dt || dt.call(Dt);
                                const qt = tt.createBufferSource();
                                qt.buffer = jt, qt.connect(tt.destination), qt.start(0), tt.resume().catch((() => {})), qt.onended = () => {
                                  qt.disconnect(0), Dt._audioUnlocked = !0, bt.abort();
                                  for (const tt of Dt._howls) tt._emit("unlock")
                                }
                              },
                              Qt = () => {
                                It(), qt()
                              },
                              Ct = jt => {
                                if (It(), "inTap" === dt) {
                                  if ("running" === tt.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), qt()
                                } else "afterPaint" === dt && (dt = "queued", (0, Kt.b)(jt.timeStamp, (() => {
                                  dt = "inTap", qt()
                                })))
                              };
                            for (const Kt of ["touchstart", "touchend"]) document.addEventListener(Kt, Qt, {
                              capture: !0,
                              signal: bt.signal
                            });
                            for (const Kt of Wt.c) document.addEventListener(Kt, Ct, {
                              capture: !0,
                              signal: bt.signal
                            })
                          });
                          let Tt = 0;
                          const nt = null === (dt = Dt._autoSuspend) || void 0 === dt ? void 0 : dt.bind(qt.Howler);

                          function ot() {
                            rt();
                            const {
                              ctx: tt,
                              masterGain: jt
                            } = Dt;
                            return tt && jt ? {
                              ctx: tt,
                              destination: jt,
                              holdAwake: tt => {
                                var jt, bt;
                                (Tt += tt ? 1 : -1, tt) ? null === (jt = Dt._autoResume) || void 0 === jt || jt.call(Dt): null === (bt = Dt._autoSuspend) || void 0 === bt || bt.call(Dt)
                              },
                              wake: () => {
                                var jt;
                                "running" !== tt.state && (null === (jt = Dt._autoResume) || void 0 === jt || jt.call(Dt), tt.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function rt() {
                            var tt;
                            (Dt.volume(), Dt.ctx && Dt.autoUnlock) && (null === (tt = Dt._unlockAudio) || void 0 === tt || tt.call(Dt))
                          }
                          nt && (Dt._autoSuspend = () => Tt > 0 ? qt.Howler : nt())
                        }, 5653: (tt, jt, bt) => {
                          function dt(tt) {
                            return {
                              notAfter: tt
                            }
                          }
                          bt.d(jt, {
                            d: () => Qt,
                            f: () => Ct,
                            i: () => Dt,
                            j: () => dt,
                            n: () => qt,
                            o: () => Kt,
                            r: () => Wt,
                            t: () => Jt,
                            x: () => Vt
                          });
                          const qt = dt("\\w$."),
                            Kt = dt("\\w.,");

                          function Wt(tt) {
                            return jt => Qt(jt, tt)
                          }

                          function Dt(tt) {
                            return jt => !tt.test(jt.input.slice(0, jt.index))
                          }

                          function Qt(tt, jt) {
                            return tt.index > 0 && new RegExp(`[${jt}]`).test(tt.input[tt.index - 1])
                          }

                          function Ct(tt, jt, bt) {
                            return function(tt) {
                              return void 0 !== tt && "function" !== typeof tt
                            }(bt) ? function(tt, jt, bt) {
                              const dt = jt.flags.replace(/[gy]/g, ""),
                                qt = new RegExp(`[^${bt}](?:${jt.source})`, `${dt}g`),
                                Kt = [],
                                Wt = bt => {
                                  const dt = bt.index + bt[0].length;
                                  return ("" === bt[0] ? pt(tt, jt, dt) : dt) - 1
                                },
                                Dt = new RegExp(`(?:${jt.source})`, `${dt}y`).exec(tt);
                              if (Dt) {
                                if (Kt.push(Dt), !jt.global) return Kt;
                                qt.lastIndex = Wt(Dt)
                              }
                              for (let Qt = qt.exec(tt); Qt; Qt = qt.exec(tt)) {
                                const bt = pt(tt, jt, Qt.index) - Qt.index;
                                if (Qt[0] = Qt[0].slice(bt), Qt.index += bt, Kt.push(Qt), !jt.global) break;
                                qt.lastIndex = Wt(Qt)
                              }
                              return Kt
                            }(tt, jt, bt.notAfter) : function(tt, jt, bt) {
                              const dt = new RegExp(jt.source, `${jt.flags.replace(/[gy]/g,"")}g`),
                                qt = [];
                              for (let Kt = dt.exec(tt); Kt; Kt = dt.exec(tt))
                                if (!bt || bt(Kt)) {
                                  if (qt.push(Kt), !jt.global) break;
                                  "" === Kt[0] && (dt.lastIndex = pt(tt, jt, dt.lastIndex))
                                } else dt.lastIndex = pt(tt, jt, Kt.index);
                              return qt
                            }(tt, jt, bt)
                          }

                          function Jt(tt, jt, bt, dt) {
                            let qt = "",
                              Kt = 0;
                            for (const Wt of Ct(tt, jt, bt)) qt += tt.slice(Kt, Wt.index) + dt(Wt), Kt = Wt.index + Wt[0].length;
                            return qt + tt.slice(Kt)
                          }

                          function Vt(tt, jt, bt) {
                            const dt = [];
                            let qt = 0;
                            for (const Kt of Ct(tt, jt, bt)) dt.push(tt.slice(qt, Kt.index)), qt = Kt.index + Kt[0].length;
                            return [...dt, tt.slice(qt)]
                          }

                          function pt(tt, jt, bt) {
                            var dt;
                            return bt + (jt.unicode && (null !== (dt = tt.codePointAt(bt)) && void 0 !== dt ? dt : 0) > 65535 ? 2 : 1)
                          }
                        }, 5614: (tt, jt, bt) => {
                          bt.d(jt, {
                            B: () => nt,
                            D: () => It,
                            d: () => qt,
                            h: () => Qt,
                            k: () => Kt,
                            o: () => Wt,
                            p: () => Dt,
                            r: () => ot,
                            v: () => Jt,
                            x: () => Vt
                          });
                          var dt = bt(1686);
                          const qt = 24e3,
                            Kt = "/docs/llms.txt",
                            Wt = `${dt.e}${Kt}`,
                            Dt = "/llms.txt",
                            Qt = "/docs/llms-full.txt";

                          function Ct(tt) {
                            return tt || "index"
                          }

                          function Jt(tt) {
                            return `/docs/${Ct(tt)}.md`
                          }

                          function Vt(tt, jt) {
                            return `/docs/${Ct(tt)}/${jt+1}.md`
                          }
                          const pt = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function It(tt) {
                            const jt = pt.exec(tt);
                            return null === jt ? null : {
                              name: jt[1],
                              part: void 0 === jt[2] ? null : Number(jt[2])
                            }
                          }
                          const Tt = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function nt(tt) {
                            const jt = Tt.exec(tt);
                            if (null === jt) return null;
                            const [, bt = "", dt] = jt;
                            return void 0 === dt ? Jt(bt) : Vt(bt, Number(dt) - 1)
                          }

                          function ot(tt) {
                            return `/docsHtml/${Ct(tt)}.html`
                          }
                        }, 5634: (tt, jt, bt) => {
                          bt.d(jt, {
                            d: () => qt,
                            g: () => dt,
                            j: () => Kt,
                            n: () => Qt,
                            r: () => Wt
                          });
                          const dt = ["sine", "triangle", "square", "sawtooth"],
                            qt = 55,
                            Kt = {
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

                          function Wt(tt) {
                            return "string" !== typeof tt ? tt : Object.hasOwn(Kt, tt) ? Kt[tt] : null
                          }

                          function Dt(tt, jt, bt) {
                            return Math.min(bt, Math.max(jt, tt))
                          }

                          function Qt(tt) {
                            const jt = Dt(tt.durationMs, 10, 500),
                              bt = Dt(tt.attackMs, 0, jt),
                              {
                                intonation: qt
                              } = tt;
                            return {
                              waveform: dt.includes(tt.waveform) ? tt.waveform : "sine",
                              pitchHz: Dt(tt.pitchHz, 20, 4e3),
                              glideSemitones: Dt(tt.glideSemitones, -24, 24),
                              durationMs: jt,
                              attackMs: bt,
                              releaseMs: Dt(tt.releaseMs, 0, jt - bt),
                              lowpassHz: null === tt.lowpassHz ? null : Dt(tt.lowpassHz, 20, 2e4),
                              volume: Dt(tt.volume, 0, 2),
                              intonation: {
                                variationSemitones: Dt(qt.variationSemitones, 0, 6),
                                declineSemitones: Dt(qt.declineSemitones, 0, 12),
                                questionRiseSemitones: Dt(qt.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: Dt(qt.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: Dt(tt.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const tt in modules) Object.freeze(modules[tt]);