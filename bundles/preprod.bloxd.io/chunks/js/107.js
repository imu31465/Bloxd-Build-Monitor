export const id = 107;
export const ids = [107, 123];
export const modules = {
    7179: (tt, pt, ht) => {
      ht.d(pt, {
        e: () => Kt,
        h: () => it
      });
      var Lt = ht(1330),
        Rt = ht.n(Lt),
        At = ht(64),
        bt = ht(1418),
        Ut = ht(7186),
        Gt = ht(2353),
        et = ht(3941),
        kt = ht(7193),
        mt = ht(1504);
      const Tt = new WeakMap;
      let Ot = 0;

      function rt(tt) {
        let pt = Tt.get(tt);
        return void 0 === pt && (pt = Ot++, Tt.set(tt, pt)), pt
      }

      function ft(tt) {
        let {
          piece: pt
        } = tt;
        return "space" === pt.kind ? (0, mt.jsx)(mt.Fragment, {
          children: pt.text
        }) : (0, mt.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${pt.delayMs}ms`
          },
          children: (0, mt.jsx)(Ut.b, {
            text: "icon" === pt.kind ? `[[${pt.icon}]]` : pt.text
          })
        })
      }

      function Kt(tt) {
        let {
          display: pt
        } = tt;
        const {
          selectedLanguage: ht
        } = (0, bt.A)(), Lt = (0, At.useMemo)((() => (0, kt.b)((0, kt.e)(pt).plan.pieces)), [pt, ht.code]);
        return (0, mt.jsxs)("div", {
          className: Rt()("Dialogue", {
            DialogueAnimateIn: !1 !== pt.animateIn
          }),
          children: [pt.speakerName && (0, mt.jsx)(Gt.c, {
            text: pt.speakerName,
            className: "DialogueSpeaker"
          }), (0, mt.jsx)("p", {
            className: "DialogueLine",
            children: Lt.map(((tt, pt) => 1 === tt.length && "space" === tt[0].kind ? tt[0].text : (0, mt.jsx)("span", {
              className: "DialogueGlue",
              children: tt.map(((tt, pt) => (0, mt.jsx)(ft, {
                piece: tt
              }, pt)))
            }, pt)))
          })]
        })
      }
      const it = (0, At.memo)((function() {
        const tt = (0, et.j)("dialogue");
        return (0, mt.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: tt && (0, mt.jsx)(Kt, {
            display: tt
          }, rt(tt))
        })
      }))
    },
    7064: (tt, pt, ht) => {
        ht.r(pt), ht.d(pt, {
          default: () => tb
        });
        var Lt = ht(64),
          Rt = ht(1330),
          At = ht.n(Rt),
          bt = ht(1849),
          Ut = ht(1857),
          Gt = ht(22),
          et = ht(77),
          kt = ht(7069),
          mt = ht(7081),
          Tt = ht(7087),
          Ot = ht(4871),
          rt = ht(1504);
        const ft = "/textures/docs/icons";

        function Kt(tt) {
          let {
            name: pt,
            isTinted: ht,
            className: Lt,
            style: Rt
          } = tt;
          const bt = `${ft}/${pt}.png`;
          return ht ? (0, rt.jsxs)("span", {
            className: At()("DocsPixelIcon", "Tinted", Lt),
            "aria-hidden": "true",
            style: Rt,
            children: [(0, rt.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${bt}")`,
                WebkitMaskImage: `url("${bt}")`
              }
            }), (0, rt.jsx)("img", {
              src: bt,
              alt: ""
            })]
          }) : (0, rt.jsx)("img", {
            className: At()("DocsPixelIcon", Lt),
            src: bt,
            alt: "",
            "aria-hidden": "true",
            style: Rt
          })
        }
        const it = 1500;

        function qt() {
          const [tt, pt] = (0, Lt.useState)(null);
          (0, Lt.useEffect)((() => {
            if (null === tt) return;
            const ht = setTimeout((() => {
              pt(null)
            }), it);
            return () => {
              clearTimeout(ht)
            }
          }), [tt]);
          return [tt, tt => {
            (0, Ot.h)(tt).then((() => {
              pt({
                text: tt,
                failed: !1
              })
            }), (ht => {
              console.error("Could not copy to the clipboard", ht), pt({
                text: tt,
                failed: !0
              })
            }))
          }]
        }

        function ot(tt) {
          let {
            text: pt,
            label: ht,
            className: Lt
          } = tt;
          const [Rt, bt] = qt(), Ut = !1 === (null === Rt || void 0 === Rt ? void 0 : Rt.failed);
          return (0, rt.jsxs)("button", {
            type: "button",
            className: At()("DocsCopyButton", Lt, {
              Copied: Ut
            }),
            title: "Copy to clipboard",
            "aria-label": ht ? void 0 : `Copy ${pt}`,
            onClick: tt => {
              tt.stopPropagation(), bt(pt)
            },
            children: [(0, rt.jsx)(Kt, {
              name: Ut ? "check" : "copy"
            }), ht && (0, rt.jsx)("span", {
              children: Ut ? "Copied" : null !== Rt && void 0 !== Rt && Rt.failed ? "Copy failed" : ht
            })]
          })
        }
        kt.c.registerLanguage("javascript", mt.b), kt.c.registerLanguage("typescript", Tt.c);
        const It = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          Qt = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          Yt = 24;

        function Bt(tt) {
          let {
            code: pt,
            lang: ht,
            compact: Rt = !1
          } = tt;
          const bt = (0, Lt.useMemo)((() => function(tt, pt) {
              const ht = It[pt];
              return ht ? kt.c.highlight(tt, {
                language: ht
              }).value : tt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(pt, ht)), [pt, ht]),
            Ut = pt.split("\n").length,
            Gt = !Rt && Ut > Yt + 6,
            [et, mt] = (0, Lt.useState)(!1),
            Tt = It[ht];
          return (0, rt.jsxs)("div", {
            className: At()("DocsCodeBlock", {
              Compact: Rt,
              Collapsed: Gt && !et
            }),
            children: [!Rt && (0, rt.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, rt.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: Tt ? Qt[Tt] : "Text"
              }), (0, rt.jsx)(ot, {
                text: pt,
                label: "Copy"
              })]
            }), (0, rt.jsx)("pre", {
              children: (0, rt.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: bt
                }
              })
            }), Gt && (0, rt.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": et,
              onClick: () => {
                mt(!et)
              },
              children: [(0, rt.jsx)(Kt, {
                name: et ? "chevron-up" : "chevron-down"
              }), et ? "Show less" : `Show all ${Ut} lines`]
            })]
          })
        }
        var Dt = ht(7107);
        var Mt = ht(7091);
        const Ct = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function jt(tt) {
          const pt = new Map;
          let ht, Lt = [],
            Rt = !1;
          const At = () => {
            ht && pt.set(ht.name, ht.lines.join("\n").trimEnd())
          };
          for (const bt of tt.split("\n")) {
            const tt = bt.match(Ct);
            Rt || bt.startsWith("/*") ? (Rt || (At(), ht = void 0), Lt.push(bt), Rt = !bt.includes("*/")) : tt ? (At(), ht = {
              name: tt[1],
              lines: [...Lt, bt]
            }, Lt = []) : ht && (bt.startsWith(" ") || bt.startsWith("\t") || /^[}\])|]/.test(bt)) ? ht.lines.push(bt) : ht && "" !== bt.trim() && (At(), ht = void 0)
          }
          return At(), pt
        }

        function lt(tt) {
          return "methods" === tt || "callbacks" === tt || "settings" === tt
        }
        const Xt = {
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
              setterSnippet: (tt, pt) => `api.setClientOption(playerId, "${tt}", ${pt})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (tt, pt) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${tt}", ${pt})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (tt, pt) => `api.setMobSetting(mobId, "${tt}", ${pt})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (tt, pt) => `api.setVehicleSetting(vehicleId, "${tt}", ${pt})`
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
          st = {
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

        function dt(tt) {
          return tt.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function Wt(tt) {
          let pt = !1;
          return tt.split("\n").map((tt => (tt.startsWith("```") && (pt = !pt), !pt && /^#{3,} /.test(tt) ? tt.slice(1) : tt))).join("\n")
        }

        function ut(tt) {
          return "readme" === tt ? "getting-started" : dt(tt)
        }
        const Pt = "## Glossary of Referenced Types";
        const gt = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...Mt.e.flatMap((tt => {
            const pt = {
              id: tt.id,
              slug: ut(tt.id),
              title: tt.title,
              markdown: tt.content,
              ...Xt[tt.id]
            };
            if ("readme" === tt.id) return function(tt) {
              const pt = tt.markdown.indexOf(Pt),
                ht = tt.markdown.indexOf("\n```", pt),
                Lt = tt.markdown.indexOf("\n```", ht + 1);
              if (-1 === pt || -1 === ht || -1 === Lt) throw new Error(`Getting started has no "${Pt}" section with a code block`);
              const Rt = tt.markdown.slice(pt + 31, ht).trim(),
                At = [...jt(tt.markdown.slice(tt.markdown.indexOf("\n", ht + 1) + 1, Lt))].map((tt => {
                  let [pt, ht] = tt;
                  return `## ${pt}\n\n\`\`\`ts\n${ht}\n\`\`\`\n`
                })),
                bt = tt.markdown.slice(tt.markdown.indexOf("\n", Lt + 1) + 1);
              return [{
                ...tt,
                markdown: `${tt.markdown.slice(0,pt)}${bt}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${Rt}\n\n${At.join("\n")}`
              }]
            }(pt);
            if ("howTo" === tt.id) {
              const {
                parent: tt,
                guides: ht
              } = function(tt) {
                const [pt, ...ht] = tt.markdown.split(/^(?=## )/m), Lt = [pt], Rt = [];
                for (const bt of ht) {
                  var At;
                  const pt = bt.indexOf("\n"),
                    ht = bt.slice(3, pt).trim(),
                    Ut = bt.slice(pt + 1);
                  if (!Ut.includes("```")) {
                    Lt.push(bt);
                    continue
                  }
                  const Gt = null !== (At = st[ht]) && void 0 !== At ? At : {
                    icon: "lightbulb",
                    summary: `How to use ${ht.toLowerCase()} in World Code.`
                  };
                  Rt.push({
                    id: `${tt.id}${ht.split(/[^A-Za-z0-9]+/).map((tt=>tt.charAt(0).toUpperCase()+tt.slice(1))).join("")}`,
                    slug: `${tt.slug}-${dt(ht)}`,
                    title: ht,
                    layout: "article",
                    sourceAnchor: (0, Dt.w)(ht),
                    markdown: `# ${ht}\n\n${Wt(Ut)}`,
                    ...Gt
                  })
                }
                return {
                  parent: {
                    ...tt,
                    markdown: Lt.join(""),
                    childPageIds: Rt.map((tt => tt.id))
                  },
                  guides: Rt
                }
              }(pt);
              return [tt, ...ht]
            }
            return [pt]
          }))],
          Ft = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...gt.filter((tt => void 0 !== tt.sourceAnchor)).map((tt => tt.id))]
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

        function nt(tt) {
          return gt.find((pt => pt.id === tt))
        }
        const vt = new Map;

        function Zt(tt) {
          let pt = vt.get(tt.id);
          return pt || (pt = (0, Dt.B)(tt.markdown, "changelog" === tt.layout ? 3 : 2), vt.set(tt.id, pt)), pt
        }

        function yt(tt, pt) {
          return Zt(tt).sections.some((tt => tt.heading.anchor === pt || tt.blocks.some((tt => "heading" === tt.kind && tt.anchor === pt))))
        }

        function Nt(tt) {
          const [pt, ...ht] = tt.replace(/^#/, "").split("-"), Lt = gt.find((tt => tt.id === pt));
          if (!Lt) return null;
          const Rt = ht.length > 0 ? (0, Dt.w)(ht.join("-")) : "";
          for (const bt of null !== (At = Lt.childPageIds) && void 0 !== At ? At : []) {
            var At;
            const tt = nt(bt);
            if (tt.sourceAnchor === Rt) return {
              page: tt,
              anchor: ""
            };
            if (yt(tt, Rt)) return {
              page: tt,
              anchor: Rt
            }
          }
          return {
            page: Lt,
            anchor: Rt
          }
        }
        const wt = {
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

        function xt(tt, pt) {
          let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Lt = pt.slug ? `${tt}/${pt.slug}` : tt;
          return ht ? `${Lt}#${ht}` : Lt
        }
        var Ht = ht(7116);
        const Vt = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          ct = new Set(["GameApi", "Console", "_TypeOf"]),
          zt = 4;

        function Et(tt) {
          let pt = tt.length;
          for (; pt > 0 && "" === tt[pt - 1].trim();) pt--;
          return tt.slice(0, pt)
        }

        function St(tt) {
          var pt;
          const ht = Et(tt);
          if (null === (pt = ht.at(-1)) || void 0 === pt || !pt.trimEnd().endsWith("*/")) return {
            lines: ht,
            doc: ""
          };
          const Lt = ht.findLastIndex((tt => tt.startsWith("/**")));
          return -1 === Lt ? {
            lines: ht,
            doc: ""
          } : {
            lines: Et(ht.slice(0, Lt)),
            doc: ht.slice(Lt).join("\n")
          }
        }

        function Jt(tt) {
          var pt;
          const ht = tt.split("\n"),
            Lt = ht.flatMap(((tt, pt) => Vt.test(tt) ? [pt] : []));
          let Rt = St(ht.slice(0, null !== (pt = Lt[0]) && void 0 !== pt ? pt : ht.length)).doc;
          return Lt.map(((tt, pt) => {
            var At;
            const bt = St(ht.slice(tt, null !== (At = Lt[pt + 1]) && void 0 !== At ? At : ht.length)),
              Ut = {
                name: ht[tt].match(Vt)[1],
                doc: Rt,
                lines: bt.lines
              };
            return Rt = bt.doc, Ut
          }))
        }

        function tp(tt) {
          var pt;
          const ht = tt.match(/^readonly \[([\s\S]*)\]$/);
          return ht ? null !== (pt = ht[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== pt ? pt : [] : null
        }

        function pp(tt) {
          if (!tt.startsWith("{") || !tt.endsWith("}")) return null;
          const pt = {
              keys: [],
              values: []
            },
            ht = tt => {
              const ht = tt.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              ht && (pt.keys.push(ht[1].startsWith('"') ? ht[1] : `"${ht[1]}"`), pt.values.push(ht[2].trim()))
            };
          let Lt = 0,
            Rt = "";
          for (const At of tt.slice(1, -1)) "{[(".includes(At) ? Lt++ : "}])".includes(At) && Lt--, ";" === At && 0 === Lt ? (ht(Rt), Rt = "") : Rt += At;
          return ht(Rt), pt
        }

        function hp(tt) {
          return tt.length > zt ? `\n\t| ${tt.join("\n\t| ")}` : tt.join(" | ")
        }

        function Lp(tt, pt) {
          const ht = function(tt, pt) {
            return tt.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((tt, ht) => {
              var Lt;
              const Rt = null === (Lt = pt.get(ht)) || void 0 === Lt ? void 0 : Lt.object;
              return Rt ? hp(Rt.values) : tt
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((tt, ht) => {
              var Lt, Rt;
              const At = null === (Lt = pt.get(ht)) || void 0 === Lt || null === (Rt = Lt.object) || void 0 === Rt ? void 0 : Rt.values.map(tp);
              return null !== At && void 0 !== At && At.every((tt => null !== tt)) ? hp([...new Set(At.flat())]) : tt
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((tt, ht) => {
              var Lt;
              const Rt = null === (Lt = pt.get(ht)) || void 0 === Lt ? void 0 : Lt.members;
              return Rt ? hp(Rt) : tt
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((tt, ht) => {
              var Lt;
              const Rt = null === (Lt = pt.get(ht)) || void 0 === Lt ? void 0 : Lt.object;
              return Rt ? hp(Rt.keys) : tt
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((tt, ht) => {
              var Lt, Rt;
              return null !== (Lt = null === (Rt = pt.get(ht)) || void 0 === Rt ? void 0 : Rt.text) && void 0 !== Lt ? Lt : tt
            }))
          }(tt.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), pt);
          return [tt.doc, ht].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function Rp(tt) {
          const pt = Jt(tt),
            ht = function(tt) {
              const pt = new Map,
                ht = tt.find((tt => "_TypeOf" === tt.name));
              let Lt = null;
              const Rt = () => {
                if (Lt) {
                  const tt = Lt.lines.join("\n");
                  pt.set(Lt.name, {
                    text: tt,
                    members: tp(tt),
                    object: pp(tt)
                  })
                }
              };
              for (const At of ht.lines.slice(1, -1)) {
                const tt = At.match(/^\t([\w$]+): (.+)$/);
                tt ? (Rt(), Lt = {
                  name: tt[1],
                  lines: [tt[2]]
                }) : Lt && Lt.lines.push(At.replace(/^\t/, ""))
              }
              return Rt(), pt
            }(pt),
            Lt = new Map;
          for (const Rt of pt) ct.has(Rt.name) || Lt.has(Rt.name) || Lt.set(Rt.name, Lp(Rt, ht));
          return Lt
        }
        let Ap, bp, Up;

        function Gp() {
          return bp ??= function(tt) {
            const pt = Jt(tt).find((tt => "GameApi" === tt.name)),
              ht = new Map,
              Lt = pt.lines;
            for (let At = 0; At < Lt.length; At++) {
              var Rt;
              if (!Lt[At].trimStart().startsWith("/**")) continue;
              const tt = At;
              for (; At < Lt.length && !Lt[At].includes("*/");) At++;
              const pt = null === (Rt = Lt[At + 1]) || void 0 === Rt ? void 0 : Rt.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!pt) continue;
              let bt = null;
              const Ut = [];
              let Gt = "description",
                et = !1;
              for (const ht of Lt.slice(tt, At + 1).join("\n").split("\n").map((tt => tt.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const tt = ht.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                tt ? (bt = tt[1].trim(), Gt = "deprecation") : ht.startsWith("@") ? (Gt = "otherTag", et = !0) : "" === ht.trim() ? et || (Gt = "description", Ut.push(ht)) : "deprecation" !== Gt || /^[A-Z]/.test(ht.trim()) ? "otherTag" !== Gt && (Gt = "description", Ut.push(ht)) : bt = `${bt} ${ht.trim()}`.trim()
              }
              ht.set(pt[1], {
                deprecation: bt,
                description: Ut.join("\n").trim()
              })
            }
            return ht
          }(Ht.default), bp
        }

        function ep() {
          if (!Up) {
            Up = new Map;
            for (const tt of gt) {
              const pt = (0, Dt.y)(Zt(tt)).flatMap((tt => tt.blocks));
              for (const tt of (0, Dt.n)(pt))
                if ("ts" === tt.lang || "typescript" === tt.lang)
                  for (const [pt, ht] of jt(tt.code)) Up.set(pt, ht)
            }
            for (const [tt, pt] of(Ap ??= Rp(Ht.default), Ap)) Up.has(tt) || Up.set(tt, pt)
          }
          return Up
        }
        const kp = {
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
        let mp;

        function Tp() {
          if (!mp) {
            mp = new Map;
            for (const tt of gt)
              if (lt(tt.layout))
                for (const pt of Zt(tt).sections) mp.has(pt.heading.text) || mp.set(pt.heading.text, {
                  pageId: tt.id,
                  anchor: pt.heading.anchor
                })
          }
          return mp
        }

        function Op(tt) {
          const pt = tt.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return pt ? Tp().get(pt[1]) : void 0
        }
        var rp = ht(1496);
        const fp = (0, Lt.createContext)("/docs"),
          Kp = (0, Lt.createContext)(null),
          ip = (0, Lt.createContext)(!1),
          qp = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function op(tt) {
          const pt = tt.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return pt ? pt[1] : null
        }

        function Ip(tt) {
          let {
            colour: pt
          } = tt;
          return (0, rt.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: pt
            },
            "aria-hidden": "true"
          })
        }

        function Qp(tt) {
          const pt = [];
          let ht = 0;
          for (const Lt of tt.matchAll(qp)) pt.push(tt.slice(ht, Lt.index), (0, rt.jsx)(Ip, {
            colour: Lt[0]
          }), Lt[0]), ht = Lt.index + Lt[0].length;
          return pt.push(tt.slice(ht)), pt
        }

        function Yp(tt) {
          let {
            href: pt,
            children: ht
          } = tt;
          const Rt = (0, Lt.useContext)(fp);
          if (pt.startsWith("#")) {
            const tt = Nt(pt);
            if (tt) return (0, rt.jsx)(bt.c, {
              to: xt(Rt, tt.page, tt.anchor),
              children: (0, rt.jsx)(ip.Provider, {
                value: !0,
                children: ht
              })
            })
          }
          return (0, rt.jsx)("a", {
            href: pt,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, rt.jsx)(ip.Provider, {
              value: !0,
              children: ht
            })
          })
        }

        function Bp(tt) {
          let {
            code: pt
          } = tt;
          const ht = (0, Lt.useContext)(fp);
          if ((0, Lt.useContext)(ip)) return (0, rt.jsx)("code", {
            className: "DocsInlineCode",
            children: pt
          });
          if (ep().has(pt)) return (0, rt.jsx)(jp, {
            type: pt
          });
          const Rt = Op(pt);
          if (Rt) return (0, rt.jsx)(bt.c, {
            className: "DocsInlineCode DocsSymbolLink",
            to: xt(ht, nt(Rt.pageId), Rt.anchor),
            children: pt
          });
          const At = op(pt);
          return (0, rt.jsxs)("code", {
            className: "DocsInlineCode",
            children: [At && (0, rt.jsx)(Ip, {
              colour: At
            }), pt]
          })
        }

        function Dp(tt) {
          let {
            text: pt
          } = tt;
          const ht = [];
          let Rt = 0;
          for (const Lt of pt.matchAll(Dt.i)) {
            Lt.index > Rt && ht.push(...Qp(pt.slice(Rt, Lt.index)));
            const [, tt, At, bt, Ut, Gt] = Lt;
            tt ? ht.push((0, rt.jsx)(Bp, {
              code: (0, Dt.q)(tt, At)
            })) : bt ? ht.push((0, rt.jsx)("strong", {
              children: (0, rt.jsx)(Dp, {
                text: bt
              })
            })) : ht.push((0, rt.jsx)(Yp, {
              href: Gt,
              children: (0, rt.jsx)(Dp, {
                text: Ut
              })
            })), Rt = Lt.index + Lt[0].length
          }
          return Rt < pt.length && ht.push(...Qp(pt.slice(Rt))), (0, rt.jsx)(rt.Fragment, {
            children: ht.map(((tt, pt) => (0, rt.jsx)(Lt.Fragment, {
              children: tt
            }, pt)))
          })
        }
        const Mp = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Cp = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function jp(tt) {
          let {
            type: pt
          } = tt;
          const ht = ep(),
            Rt = [];
          for (const Lt of pt.trim().matchAll(Mp)) {
            const [tt, pt, At, bt, Ut] = Lt;
            pt ? Rt.push((0, rt.jsx)("span", {
              className: "DocsTypeString",
              children: tt
            })) : At && ht.has(At) ? Rt.push((0, rt.jsx)(dp, {
              name: At,
              definition: ht.get(At)
            })) : At ? Rt.push((0, rt.jsx)("span", {
              className: Cp.has(At) ? "DocsTypeKeyword" : "DocsTypeName",
              children: tt
            })) : bt ? Rt.push((0, rt.jsx)("span", {
              className: "DocsTypeNumber",
              children: tt
            })) : Ut ? Rt.push(" ") : Rt.push((0, rt.jsx)("span", {
              className: "DocsTypePunctuation",
              children: tt
            }))
          }
          return (0, rt.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: Rt.map(((tt, pt) => (0, rt.jsx)(Lt.Fragment, {
              children: tt
            }, pt)))
          })
        }
        const lp = 480,
          Xp = 6;
        let sp = 0;

        function dp(tt) {
          let {
            name: pt,
            definition: ht
          } = tt;
          const Rt = (0, Lt.useContext)(fp),
            At = kp[pt],
            Ut = (0, Lt.useRef)(null),
            Gt = (0, Lt.useRef)(null),
            kt = (0, Lt.useRef)(null),
            [mt, Tt] = (0, Lt.useState)(!1),
            [Ot, ft] = (0, Lt.useState)(null),
            it = (0, Lt.useRef)(),
            qt = (0, Lt.useContext)(Kp),
            [ot] = (0, Lt.useState)((() => "DocsTypePopover-" + sp++)),
            It = () => {
              clearTimeout(it.current), Tt(!0)
            },
            Qt = () => {
              clearTimeout(it.current), it.current = setTimeout((() => {
                Tt(!1)
              }), 120)
            };
          return (0, Lt.useEffect)((() => {
            if (!mt) return;
            const tt = tt => {
              if ("Escape" === tt.key) {
                var pt, ht;
                if (null !== (pt = Gt.current) && void 0 !== pt && pt.contains(document.activeElement)) null === (ht = Ut.current) || void 0 === ht || ht.focus();
                Tt(!1)
              }
            };
            return document.addEventListener("keydown", tt), () => {
              document.removeEventListener("keydown", tt)
            }
          }), [mt]), (0, Lt.useEffect)((() => () => {
            clearTimeout(it.current)
          }), []), (0, Lt.useLayoutEffect)((() => {
            if (!mt || !Ut.current || !Gt.current) return void ft(null);
            const tt = Ut.current.getBoundingClientRect(),
              pt = Gt.current.offsetHeight,
              ht = Math.min(lp, window.innerWidth - 32),
              Lt = Math.min(Math.max(16, tt.left), window.innerWidth - ht - 16),
              Rt = tt.bottom + Xp + pt < window.innerHeight;
            ft({
              left: Lt,
              top: Rt ? tt.bottom + Xp : Math.max(16, tt.top - Xp - pt)
            })
          }), [mt]), (0, rt.jsxs)(rt.Fragment, {
            children: [(0, rt.jsx)("button", {
              type: "button",
              ref: Ut,
              className: "DocsTypeLink",
              "aria-expanded": mt,
              "aria-describedby": mt ? ot : void 0,
              onMouseEnter: It,
              onMouseLeave: Qt,
              onFocus: It,
              onBlur: Qt,
              onKeyDown: tt => {
                "Tab" === tt.key && !tt.shiftKey && kt.current && (tt.preventDefault(), kt.current.focus())
              },
              onClick: It,
              children: pt
            }), mt && (0, et.createPortal)((0, rt.jsxs)("span", {
              ref: Gt,
              id: ot,
              className: "DocsTypePopover",
              role: "tooltip",
              style: Ot ? {
                left: Ot.left,
                top: Ot.top,
                maxWidth: lp
              } : {
                visibility: "hidden"
              },
              onMouseEnter: It,
              onMouseLeave: Qt,
              onFocus: It,
              onBlur: Qt,
              children: [(0, rt.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, rt.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: pt
                }), At && (0, rt.jsxs)(bt.c, {
                  ref: kt,
                  className: "DocsTypePopoverLink",
                  to: xt(Rt, nt(At)),
                  onClick: () => {
                    Tt(!1)
                  },
                  onKeyDown: tt => {
                    if ("Tab" === tt.key) {
                      var pt;
                      if (tt.preventDefault(), tt.shiftKey || !Ut.current || ! function(tt, pt) {
                          const ht = [...document.querySelectorAll(rp.d)],
                            Lt = ht.slice(ht.indexOf(tt) + 1).find((tt => tt.getClientRects().length > 0 && !(null !== pt && void 0 !== pt && pt.contains(tt))));
                          return null === Lt || void 0 === Lt || Lt.focus(), void 0 !== Lt
                        }(Ut.current, Gt.current)) null === (pt = Ut.current) || void 0 === pt || pt.focus();
                      tt.shiftKey || Tt(!1)
                    }
                  },
                  children: [nt(At).title, (0, rt.jsx)(Kt, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, rt.jsx)(Bt, {
                lang: "ts",
                code: ht,
                compact: !0
              })]
            }), null !== qt && void 0 !== qt ? qt : document.body)]
          })
        }
        var Wp = ht(864),
          Pp = ht(7119),
          gp = ht(7121),
          Fp = ht(7129);
        const np = {
          progressBar: {
            lR: 30,
            XR: .075,
            sR: 5,
            dR: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            WR: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            PR: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            gR: !0,
            scale: 3,
            rotation: 15,
            FR: !1
          },
          gravityBar: {
            lR: 30,
            vR: .25,
            ZR: 3,
            yR: .8,
            gravity: 1,
            NR: 1.5,
            wR: 8,
            xR: 4,
            dR: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            VR: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            zR: 5,
            aR: 1200,
            ER: .15,
            JR: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var vp = ht(424),
          Zp = ht(2370);

        function yp(tt) {
          return tt.startsWith("fa-")
        }
        const Np = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          wp = {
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

        function xp(tt) {
          return "string" === typeof tt ? "text" : "entityName" in tt || "translationKey" in tt ? "other" : (0, vp.Cb)(tt) ? "progressBar" : (0, vp.Bb)(tt) ? "keyBinding" : "icon" in tt ? "icon" : "str" in tt && "string" === typeof tt.str ? "text" : "other"
        }
        const Hp = [{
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
          Vp = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...Hp],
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
                options: Zp.i
              },
              isRequired: !0
            }, ...Hp],
            other: []
          };

        function cp(tt) {
          return "string" === typeof tt ? {
            str: tt
          } : tt
        }

        function zp(tt, pt) {
          let ht = cp(tt);
          for (const Lt of pt) ht = ht && "object" === typeof ht ? ht[Lt] : void 0;
          return ht
        }

        function ap(tt, pt, ht) {
          const Lt = (tt, Rt) => {
            var At;
            const bt = pt[Rt],
              Ut = {
                ...tt
              };
            if (Rt === pt.length - 1) return void 0 === ht ? delete Ut[bt] : Ut[bt] = ht, Ut;
            const Gt = Lt(null !== (At = tt[bt]) && void 0 !== At ? At : {}, Rt + 1);
            return 0 === Object.keys(Gt).length ? delete Ut[bt] : Ut[bt] = Gt, Ut
          };
          return function(tt) {
            const pt = Object.keys(tt);
            return "string" === typeof tt.str && 1 === pt.length ? tt.str : tt
          }(Lt(cp(tt), 0))
        }

        function Ep(tt, pt) {
          const ht = xp(tt),
            Lt = Vp[ht].find((tt => tt.path.join(".") === pt.join("."))),
            Rt = null !== Lt && void 0 !== Lt && Lt.isRequired && "other" !== ht ? zp(wp[ht], pt) : void 0;
          return ap(tt, pt, Rt)
        }

        function Sp(tt) {
          switch (xp(tt)) {
            case "text":
              return String(zp(tt, ["str"]));
            case "icon":
              return String(zp(tt, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(zp(tt,["progress"])))}%`;
            case "keyBinding":
              return String(zp(tt, ["action"]));
            case "other":
              return JSON.stringify(tt)
          }
        }
        const Jp = /^[A-Za-z_$][\w$]*$/;

        function th(tt) {
          if (Array.isArray(tt)) return `[${tt.map(th).join(", ")}]`;
          if (tt && "object" === typeof tt) {
            const pt = Object.entries(tt).map((tt => {
              let [pt, ht] = tt;
              return `${Jp.test(pt)?pt:JSON.stringify(pt)}: ${th(ht)}`
            }));
            return 0 === pt.length ? "{}" : `{ ${pt.join(", ")} }`
          }
          return JSON.stringify(tt)
        }

        function ph(tt) {
          const pt = tt.map(th),
            ht = `[${pt.join(", ")}]`;
          return ht.length <= 60 ? ht : `[\n${pt.map((tt=>`    ${tt},`)).join("\n")}\n]`
        }
        const hh = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Lh(tt) {
          let pt = "";
          for (let Rt = 0; Rt < tt.length; Rt++) {
            const At = tt[Rt];
            if ("\\" === At) {
              var ht;
              const Lt = null !== (ht = tt[Rt + 1]) && void 0 !== ht ? ht : "";
              pt += "'" === Lt ? "'" : At + Lt, Rt++
            } else if ('"' === At) pt += '\\"';
            else {
              var Lt;
              pt += null !== (Lt = hh[At]) && void 0 !== Lt ? Lt : At
            }
          }
          return `"${pt}"`
        }

        function Rh(tt) {
          if ("string" === typeof tt) return !0;
          if (!tt || "object" !== typeof tt || Array.isArray(tt)) return !1;
          const pt = tt;
          return "ProgressBar" === pt.type ? "number" === typeof pt.progress : "StyledKeyBinding" === pt.type ? Zp.i.includes(pt.action) : "string" === typeof pt.icon || "string" === typeof pt.str || "string" === typeof pt.entityName || "string" === typeof pt.translationKey
        }

        function Ah(tt) {
          let pt;
          try {
            pt = function(tt) {
              let pt = "",
                ht = "",
                Lt = 0;
              const Rt = () => {
                pt += ht.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), ht = ""
              };
              for (; Lt < tt.length;) {
                const At = tt.slice(Lt).search(/["'`]|\/\//);
                if (-1 === At) {
                  ht += tt.slice(Lt);
                  break
                }
                ht += tt.slice(Lt, Lt + At);
                const bt = Lt + At,
                  Ut = tt[bt];
                if ("/" === Ut) {
                  const pt = tt.indexOf("\n", bt);
                  Lt = -1 === pt ? tt.length : pt;
                  continue
                }
                if (Rt(), "`" === Ut) throw new Error("Use quotes rather than template strings.");
                let Gt = bt + 1;
                for (; Gt < tt.length && tt[Gt] !== Ut;) Gt += "\\" === tt[Gt] ? 2 : 1;
                if (Gt >= tt.length) throw new Error("A string is missing its closing quote.");
                const et = tt.slice(bt + 1, Gt);
                pt += Lh(et), Lt = Gt + 1
              }
              return Rt(), JSON.parse(pt)
            }(tt.trim())
          } catch (Lt) {
            return {
              parts: null,
              error: Lt instanceof SyntaxError ? "This isn't a valid array yet." : Lt.message
            }
          }
          if (!Array.isArray(pt)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const ht = pt.findIndex((tt => !Rh(tt)));
          return -1 !== ht ? {
            parts: null,
            error: `Part ${ht+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: pt,
            error: null
          }
        }
        const bh = 1 / Wp.e.clientTicksPerSecond,
          Uh = 700,
          Gh = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          eh = {
            progressBar: np.progressBar.WR,
            timedClick: np.timedClick.icon,
            gravityBar: np.gravityBar.icon,
            precisionBar: np.precisionBar.icon,
            rhythmClick: np.rhythmClick.icon
          };

        function kh(tt) {
          let {
            type: pt
          } = tt;
          const [ht, Rt] = (0, Lt.useState)("ready"), [bt, Ut] = (0, Lt.useState)(1), [Gt, et] = (0, Lt.useState)(!0), kt = (0, Lt.useRef)(null), mt = (0, Lt.useRef)(null), Tt = (0, Lt.useRef)(null), Ot = (0, Lt.useRef)(new Set), ft = (0, Lt.useRef)(!1), it = eh[pt], qt = (0, Lt.useMemo)((() => ({
            getState: () => {
              var tt, pt;
              return null !== (tt = null === (pt = Tt.current) || void 0 === pt ? void 0 : pt.getState()) && void 0 !== tt ? tt : Gh
            },
            onFrame: tt => (Ot.current.add(tt), () => {
              Ot.current.delete(tt)
            })
          })), []);
          (0, Lt.useEffect)((() => {
            const tt = kt.current,
              pt = mt.current;
            if (!tt || !pt) return;
            const ht = new ResizeObserver((() => {
              Ut(tt.clientWidth / Math.max(1, pt.offsetWidth))
            }));
            return ht.observe(tt), () => {
              ht.disconnect()
            }
          }), []), (0, Lt.useEffect)((() => {
            var tt;
            if ("playing" !== ht) return;
            let Lt = !1;
            const At = new Fp.f[pt](np[pt], (tt => {
              Lt = !0, et(!1), Rt(tt ? "succeeded" : "failed")
            }), (() => {}));
            Tt.current = At;
            let bt = 0,
              Ut = performance.now(),
              Gt = requestAnimationFrame((function tt(pt) {
                for (bt += Math.min(.25, (pt - Ut) / 1e3), Ut = pt; bt >= bh && !Lt;) bt -= bh, At.handleTick(bh);
                for (const ht of Ot.current) ht();
                Lt || (Gt = requestAnimationFrame(tt))
              }));
            return null === (tt = kt.current) || void 0 === tt || tt.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(Gt), At.tearDown(), Tt.current = null, ft.current = !1
            }
          }), [ht, pt]), (0, Lt.useEffect)((() => {
            if (Gt) return;
            const tt = setTimeout((() => {
              et(!0)
            }), Uh);
            return () => {
              clearTimeout(tt)
            }
          }), [Gt]);
          const ot = tt => {
            var pt;
            "playing" === ht && ft.current !== tt && (ft.current = tt, null === (pt = Tt.current) || void 0 === pt || pt.handleMouseInput(tt))
          };
          return (0, rt.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, rt.jsxs)("div", {
              ref: kt,
              className: At()("DocsQteStage", {
                Playing: "playing" === ht
              }),
              tabIndex: "playing" === ht ? 0 : -1,
              role: "playing" === ht ? "button" : void 0,
              "aria-label": "playing" === ht ? `${pt} quick time event: click or press Space` : void 0,
              onPointerDown: tt => {
                0 === tt.button && ot(!0)
              },
              onPointerUp: () => {
                ot(!1)
              },
              onPointerLeave: () => {
                ot(!1)
              },
              onPointerCancel: () => {
                ot(!1)
              },
              onKeyDown: tt => {
                "playing" !== ht || " " !== tt.key && "Enter" !== tt.key || (tt.preventDefault(), ot(!0))
              },
              onKeyUp: tt => {
                "playing" !== ht || " " !== tt.key && "Enter" !== tt.key || ot(!1)
              },
              children: [(0, rt.jsx)("div", {
                ref: mt,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${bt})`
                },
                children: "playing" === ht && (0, rt.jsx)(gp.e.Provider, {
                  value: qt,
                  children: (0, rt.jsx)(Pp.d, {
                    qte: {
                      type: pt,
                      parameters: np[pt]
                    }
                  })
                })
              }), "playing" !== ht && (0, rt.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== ht && (0, rt.jsxs)("div", {
                  className: At()("DocsQteResult", "succeeded" === ht ? "Succeeded" : "Failed"),
                  children: [(0, rt.jsx)(Kt, {
                    name: "succeeded" === ht ? "check" : "cross",
                    isTinted: !0
                  }), (0, rt.jsx)("span", {
                    children: "succeeded" === ht ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, rt.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !Gt,
                  onClick: () => {
                    Rt("playing")
                  },
                  children: [(0, rt.jsx)(Kt, {
                    name: "ready" === ht ? "play" : "replay"
                  }), (0, rt.jsx)("span", {
                    children: "ready" === ht ? `Try ${pt}` : "Play again"
                  })]
                })]
              })]
            }), it && !yp(it) && (0, rt.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, rt.jsx)("code", {
                children: it
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function mh(tt) {
          let {
            level: pt,
            text: ht,
            anchor: Lt,
            className: Rt
          } = tt;
          const bt = `h${Math.min(pt,6)}`;
          return (0, rt.jsxs)(bt, {
                id: Lt,
                className: At()("DocsHeading", Rt),
                children: [(0, rt.jsx)(Dp, {
                      text: ht
                    }), (0, rt.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${Lt}`,
                        "aria-label": `Link to ${ht.replace(/`/g,"")}`,children:"#"})]})}function Th(tt){let{items:pt,ordered:ht}=tt;const Lt=ht?"ol":"ul";return(0,rt.jsx)(Lt,{className:"DocsList",children:pt.map(((tt,pt)=>(0,rt.jsxs)("li",{children:[(0,rt.jsx)(Dp,{text:tt.text}),tt.children.length>0&&(0,rt.jsx)(Th,{items:tt.children,ordered:ht})]},pt)))})}function Oh(tt){const pt=tt[0],ht="paragraph"===(null===pt||void 0===pt?void 0:pt.kind)?pt.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(ht)?"warning":/^\*\*(tip|prefer)/.test(ht)?"tip":"note"}function rh(tt){let{block:pt}=tt;switch(pt.kind){case"heading":return(0,rt.jsx)(mh,{level:pt.level,text:pt.text,anchor:pt.anchor});case"paragraph":return(0,rt.jsx)("p",{children:(0,rt.jsx)(Dp,{text:pt.text})});case"code":{const tt="ts"===pt.lang?function(tt){const pt=tt.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return pt&&Object.hasOwn(np,pt[1])?pt[1]:null}(pt.code):null;return(0,rt.jsxs)(rt.Fragment,{children:[(0,rt.jsx)(Bt,{code:pt.code,lang:pt.lang}),tt&&(0,rt.jsx)(kh,{type:tt})]})}case"table":return(0,rt.jsx)("div",{className:"DocsTableScroll",children:(0,rt.jsxs)("table",{className:"DocsTable",children:[(0,rt.jsx)("thead",{children:(0,rt.jsx)("tr",{children:pt.header.map(((tt,pt)=>(0,rt.jsx)("th",{children:(0,rt.jsx)(Dp,{text:tt})},pt)))})}),(0,rt.jsx)("tbody",{children:pt.rows.map(((tt,pt)=>(0,rt.jsx)("tr",{children:tt.map(((tt,pt)=>(0,rt.jsx)("td",{children:(0,rt.jsx)(Dp,{text:tt})},pt)))},pt)))})]})});case"list":return(0,rt.jsx)(Th,{items:pt.items,ordered:pt.ordered});case"quote":return(0,rt.jsx)("aside",{className:At()("DocsCallout",Oh(pt.blocks)),children:(0,rt.jsx)(fh,{blocks:pt.blocks})});case"rule":return(0,rt.jsx)("hr",{className:"DocsRule"})}}function fh(tt){let{blocks:pt}=tt;return(0,rt.jsx)(rt.Fragment,{children:pt.map(((tt,pt)=>(0,rt.jsx)(rh,{block:tt},pt)))})}var Kh=ht(7095),ih=ht(7103);function qh(tt){return"blocks"===tt||"items"===tt}const oh=new Map;function Ih(tt){let pt=oh.get(tt);return pt||(pt=function(tt){const pt={entries:[],legend:[],notes:[],examples:[]};let ht=!1;for(const At of tt.split(/\r?\n/).slice(1)){if(At.startsWith("#")){const tt=At.replace(/^# ?/,""),Lt=tt.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);Lt?pt.legend.push({code:Lt[1],meaning:Lt[2],usage:Lt[3].trim()}):/^Examples:/.test(tt.trim())?ht=!0:ht&&tt.trim()?pt.examples.push(tt.trim()):tt.trim()&&!/^\s/.test(tt)&&pt.notes.push(tt.trim());continue}const tt=At.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var Lt,Rt;tt&&pt.entries.push({name:tt[1],variants:null!==(Lt=null===(Rt=tt[2])||void 0===Rt?void 0:Rt.split(","))&&void 0!==Lt?Lt:[]})}return pt}("blocks"===tt?Kh:ih),oh.set(tt,pt)),pt}function Qh(tt){let{className:pt,value:ht,placeholder:Lt,label:Rt,onChange:At,count:bt,children:Ut}=tt;return(0,rt.jsxs)("div",{className:pt,children:[(0,rt.jsx)(Kt,{name:"magnifying-glass"}),(0,rt.jsx)("input",{type:"search",value:ht,placeholder:Lt,"aria-label":Rt,onChange:tt=>{At(tt.target.value)}}),Ut,bt&&(0,rt.jsxs)("span",{className:"DocsFilterCount",children:[bt.visible," of ",bt.total]})]})}var Yh=ht(1679);function Bh(tt){const pt=tt.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return pt?pt[2]:null}function Dh(tt){return"paragraph"===tt.kind&&""===tt.text.trim()}function Mh(tt){const pt={name:tt.heading.text,description:[],params:[],returns:null};let ht="description";for(const Rt of tt.blocks)if(!Dh(Rt))if("heading"===Rt.kind&&/^Parameters:?$/.test(Rt.text))ht="params";else if("heading"===Rt.kind&&/^Returns:?$/.test(Rt.text))ht="returns",pt.returns={type:"",description:[]};else if("params"!==ht||"table"!==Rt.kind){if("returns"===ht&&"paragraph"===Rt.kind&&""===pt.returns.type){const tt=Bh(Rt.text);if(null!==tt){pt.returns.type=tt.replaceAll("\\|","|");continue}}"returns"===ht?pt.returns.description.push(Rt):pt.description.push(Rt)}else for(const[tt,ht,At]of Rt.rows){var Lt;pt.params.push({name:tt,type:null!==(Lt=Bh(ht))&&void 0!==Lt?Lt:ht,description:null!==At&&void 0!==At?At:""})}return pt}const Ch=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function jh(tt){return tt.filter((tt=>!Dh(tt)))}const lh=/^[\w][\w .'&!:()-]*$/,Xh=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function sh(tt){var pt;if("code"===tt.kind&&"text"===tt.lang){const pt=tt.code.split("\n").map((tt=>tt.trim())).filter(Boolean);return pt.length>0&&pt.every((tt=>lh.test(tt)))?pt.map((tt=>({name:tt}))):null}return"paragraph"===tt.kind&&Xh.test(tt.text.trim())?[...tt.text.matchAll(/`([ ^ `]+)` / g)].flatMap((tt => tt[1].split(/,\s*/).map((tt => ({
                              name: tt.trim()
                            }))))): "table" === tt.kind && null !== (pt = tt.header[0]) && void 0 !== pt && pt.startsWith("Song") ? tt.rows.map((tt => {
                              let [pt, ht] = tt;
                              return {
                                name: pt.replace(/`/g, ""),
                                caption: ht
                              }
                            })) : null
                          }

                          function dh(tt) {
                            const pt = [];
                            for (const ht of tt) {
                              const tt = sh(ht),
                                Lt = pt.at(-1),
                                Rt = "table" === ht.kind;
                              tt ? "names" === (null === Lt || void 0 === Lt ? void 0 : Lt.kind) && Lt.isSongs === Rt ? Lt.names.push(...tt) : pt.push({
                                kind: "names",
                                names: tt,
                                isSongs: Rt
                              }) : pt.push({
                                kind: "block",
                                block: ht
                              })
                            }
                            return pt
                          }
                          const Wh = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function uh(tt, pt) {
                            return `${Wh[tt]}-${(0,Dt.w)(pt)}`
                          }
                          const Ph = new WeakMap;

                          function gh(tt, pt, ht) {
                            let Lt = Ph.get(pt);
                            if (!Lt) {
                              Lt = new Map;
                              const ht = new Set;
                              for (const Rt of (0, Dt.y)(pt)) {
                                const pt = dh(jh(Rt.blocks)).map((pt => {
                                  if ("block" === pt.kind) return pt;
                                  return {
                                    kind: "names",
                                    names: pt.names.map((pt => {
                                      var Lt, At;
                                      const bt = uh(tt, pt.name);
                                      let Ut = bt;
                                      for (let tt = 2; ht.has(Ut); tt++) Ut = `${bt}-${tt}`;
                                      return ht.add(Ut), {
                                        ...pt,
                                        anchor: Ut,
                                        heading: null !== (Lt = null === (At = Rt.heading) || void 0 === At ? void 0 : At.text) && void 0 !== Lt ? Lt : ""
                                      }
                                    })),
                                    isSongs: pt.isSongs
                                  }
                                }));
                                Lt.set(Rt.blocks, pt)
                              }
                              Ph.set(pt, Lt)
                            }
                            const Rt = Lt.get(ht);
                            if (!Rt) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return Rt
                          }
                          const Fh = "/textures/docs/skinPreviews",
                            nh = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var vh = ht(3639),
                            Zh = ht(3658);

                          function yh(tt) {
                            return Object.hasOwn(vh.h, tt) ? vh.h[tt] : null
                          }
                          const Nh = {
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
                            blendMode: Zh.h.Standard
                          };

                          function wh(tt, pt, ht) {
                            return pt + (ht - pt) * tt()
                          }

                          function xh(tt, pt, ht) {
                            return tt + (pt - tt) * ht
                          }

                          function Hh(tt) {
                            return tt.length > 0 && "timeFraction" in tt[0]
                          }

                          function Vh(tt, pt) {
                            if (0 === tt.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Hh(tt.colorGradients)) {
                              const ht = tt.colorGradients,
                                {
                                  color: Lt
                                } = ht[Math.floor(pt() * ht.length) % ht.length];
                              return [{
                                at: 0,
                                colour: [Lt[0] / 255, Lt[1] / 255, Lt[2] / 255, 1]
                              }]
                            }
                            return [...tt.colorGradients].sort(((tt, pt) => tt.timeFraction - pt.timeFraction)).map((tt => {
                              var ht, Lt, Rt;
                              const At = tt.minColor,
                                bt = null !== (ht = tt.maxColor) && void 0 !== ht ? ht : At,
                                Ut = pt(),
                                Gt = [xh(At[0], bt[0], Ut) / 255, xh(At[1], bt[1], Ut) / 255, xh(At[2], bt[2], Ut) / 255, xh(null !== (Lt = At[3]) && void 0 !== Lt ? Lt : 1, null !== (Rt = bt[3]) && void 0 !== Rt ? Rt : 1, Ut)];
                              return {
                                at: tt.timeFraction,
                                colour: Gt
                              }
                            }))
                          }

                          function ch(tt, pt, ht, Lt) {
                            const Rt = wh(Lt, tt.minEmitPower, tt.maxEmitPower),
                              At = pt => wh(Lt, Math.min(tt.dir1[pt], tt.dir2[pt]), Math.max(tt.dir1[pt], tt.dir2[pt])) * Rt,
                              bt = [...tt.velocityGradients].sort(((tt, pt) => tt.timeFraction - pt.timeFraction)).map((tt => ({
                                at: tt.timeFraction,
                                factor: wh(Lt, tt.factor, tt.factor2)
                              })));
                            return {
                              pos: [wh(Lt, pt[0], ht[0]), wh(Lt, pt[1], ht[1]), wh(Lt, pt[2], ht[2])],
                              dir: [At(0), At(1), At(2)],
                              age: 0,
                              life: wh(Lt, tt.minLifeTime, tt.maxLifeTime),
                              size: wh(Lt, tt.minSize, tt.maxSize),
                              colours: Vh(tt, Lt),
                              velocityFactors: bt
                            }
                          }

                          function zh(tt, pt, ht, Lt) {
                            if (pt < tt[0].at) return ht(Math.min(1, tt.length - 1));
                            for (let Rt = 0; Rt < tt.length - 1; Rt++)
                              if (pt <= tt[Rt + 1].at) {
                                const At = tt[Rt + 1].at - tt[Rt].at;
                                return Lt(ht(Rt), ht(Rt + 1), At > 0 ? (pt - tt[Rt].at) / At : 1)
                              } return ht(tt.length - 1)
                          }

                          function ah(tt) {
                            return zh(tt.colours, tt.age / tt.life, (pt => tt.colours[pt].colour), ((tt, pt, ht) => [xh(tt[0], pt[0], ht), xh(tt[1], pt[1], ht), xh(tt[2], pt[2], ht), xh(tt[3], pt[3], ht)]))
                          }

                          function Eh(tt, pt, ht) {
                            if (tt.age += ht, tt.age >= tt.life) return !1;
                            const Lt = function(tt) {
                              return 0 === tt.velocityFactors.length ? 1 : zh(tt.velocityFactors, tt.age / tt.life, (pt => tt.velocityFactors[pt].factor), xh)
                            }(tt) * ht;
                            for (let At = 0; At < 3; At++) {
                              var Rt;
                              tt.pos[At] += tt.dir[At] * Lt, tt.dir[At] += (null !== (Rt = pt[At]) && void 0 !== Rt ? Rt : 0) * ht
                            }
                            return !0
                          }

                          function Sh(tt) {
                            return String(Math.round(1e6 * tt) / 1e6)
                          }

                          function Jh(tt) {
                            return `[${tt.map(Sh).join(", ")}]`
                          }

                          function tL(tt, pt) {
                            const ht = `${pt}    `;
                            return `[\n${(Hh(tt)?tt.map((tt=>{const pt=[`${ht}    timeFraction: ${Sh(tt.timeFraction)},`,`${ht}    minColor: ${Jh(tt.minColor)},`];return tt.maxColor&&pt.push(`${ht}    maxColor: ${Jh(tt.maxColor)},`),`${ht}{\n${pt.join("\n")}\n${ht}},`})):tt.map((tt=>`
                            $ {
                              ht
                            } {
                              color: $ {
                                Jh(tt.color)
                              }
                            }, `))).join("\n")}\n${pt}]`
                          }
                          const pL = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            hL = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const LL = .6;

                          function RL(tt, pt) {
                            return `${pt?"song":"sound"}:${tt}`
                          }
                          let AL = {
                              track: null,
                              volume: LL
                            },
                            bL = null,
                            UL = 0,
                            GL = 0;
                          const eL = new Set;

                          function kL(tt) {
                            AL = {
                              ...AL,
                              ...tt
                            }, eL.forEach((tt => {
                              tt()
                            }))
                          }

                          function mL(tt) {
                            AL.track && kL({
                              track: {
                                ...AL.track,
                                ...tt
                              }
                            })
                          }

                          function TL(tt) {
                            const [pt, ht] = (0, Lt.useState)((() => tt(AL))), Rt = (0, Lt.useRef)(tt);
                            return Rt.current = tt, (0, Lt.useEffect)((() => {
                              const tt = () => {
                                ht((() => Rt.current(AL)))
                              };
                              return eL.add(tt), tt(), () => {
                                eL.delete(tt)
                              }
                            }), []), pt
                          }

                          function OL() {
                            UL++;
                            const tt = bL;
                            bL = null, null === tt || void 0 === tt || tt.stop()
                          }

                          function rL(tt, pt) {
                            let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            OL();
                            const Rt = UL,
                              {
                                track: At
                              } = AL,
                              bt = At && At.name === tt && At.isSong === pt ? At.duration : 0;
                            GL = Lt, kL({
                              track: {
                                name: tt,
                                isSong: pt,
                                status: "loading",
                                duration: bt
                              }
                            }), Promise.all([ht.e(289), ht.e(324)]).then((() => ht(44650))).then((ht => {
                              let {
                                playDocsSound: At
                              } = ht;
                              Rt === UL && (bL = At(tt, pt, AL.volume, Lt, {
                                onPlay: tt => {
                                  Rt === UL && mL({
                                    status: "playing",
                                    duration: tt
                                  })
                                },
                                onEnd: tt => {
                                  var pt, ht;
                                  Rt === UL && (bL = null, tt ? kL({
                                    track: null
                                  }) : (GL = null !== (pt = null === (ht = AL.track) || void 0 === ht ? void 0 : ht.duration) && void 0 !== pt ? pt : 0, mL({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((pt => {
                              console.error(`Could not play docs sound ${tt}`, pt), Rt === UL && kL({
                                track: null
                              })
                            }))
                          }

                          function fL() {
                            const {
                              track: tt
                            } = AL;
                            if (!tt) return;
                            if ("playing" === tt.status && bL) return GL = bL.EY(), bL.pause(), void mL({
                              status: "paused"
                            });
                            if ("loading" === tt.status) return OL(), void mL({
                              status: "paused"
                            });
                            if (bL) return void bL.resume();
                            const pt = tt.duration > 0 && GL >= tt.duration - .05;
                            rL(tt.name, tt.isSong, pt ? 0 : GL)
                          }

                          function KL() {
                            var tt;
                            return bL && "playing" === (null === (tt = AL.track) || void 0 === tt ? void 0 : tt.status) ? bL.EY() : GL
                          }

                          function iL(tt) {
                            var pt;
                            null === (pt = bL) || void 0 === pt || pt.setVolume(tt), kL({
                              volume: tt
                            })
                          }

                          function qL() {
                            OL(), GL = 0, kL({
                              track: null
                            })
                          }
                          const oL = (0, Lt.createContext)(null);
                          let IL = null;

                          function QL() {
                            const [tt, pt] = (0, Lt.useState)(null);
                            return (0, Lt.useEffect)((() => {
                              let tt = !1;
                              return IL ??= Promise.all([ht.e(94), ht.e(98), ht.e(95), ht.e(99), ht.e(96), ht.e(97), ht.e(229), ht.e(39), ht.e(299)]).then((() => ht(44644))), IL.then((ht => {
                                tt || pt(ht)
                              }), (tt => {
                                console.error("Could not load the docs gallery's textures", tt), IL = null
                              })), () => {
                                tt = !0
                              }
                            }), []), tt
                          }
                          const YL = 24,
                            BL = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function DL(tt, pt) {
                            const ht = "skins" === tt ? function(tt, pt) {
                              const ht = nh.find((pt => tt.startsWith(pt.heading)));
                              return ht ? function(tt, pt) {
                                return `${tt}-${pt}`
                              }(ht.prefix, pt) : null
                            }(pt.heading, pt.name) : null;
                            return null === ht ? null : `${Fh}/${ht}.webp`
                          }

                          function ML(tt) {
                            let {
                              kind: pt,
                              entry: ht,
                              assets: Rt,
                              renderedUrl: bt
                            } = tt;
                            const {
                              name: Ut
                            } = ht, [Gt, et] = (0, Lt.useState)(!1);
                            if ("icons" === pt && yp(Ut)) return (0, rt.jsx)(Yh.e, {
                              className: "DocsTileIcon",
                              name: Ut
                            });
                            let kt = null;
                            var mt;
                            if ("icons" === pt) kt = null !== (mt = null === Rt || void 0 === Rt ? void 0 : Rt.getIngameIconUrl(Ut)) && void 0 !== mt ? mt : null;
                            else if ("particles" === pt) {
                              var Tt, Ot, ft;
                              kt = null !== (Tt = null === Rt || void 0 === Rt ? void 0 : Rt.getParticleTextureUrl(null !== (Ot = null === (ft = yh(Ut)) || void 0 === ft ? void 0 : ft.texture) && void 0 !== Ot ? Ot : Ut)) && void 0 !== Tt ? Tt : null
                            } else "skins" === pt && (kt = null !== bt && void 0 !== bt ? bt : BL.test(Ut) ? `/textures/charSkins/previews/${Ut}_preview.png` : null);
                            return !kt || Gt ? (0, rt.jsx)(Kt, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === pt ? "person" : "image"
                            }) : (0, rt.jsx)("img", {
                              className: At()("DocsTileImage", {
                                Pixelated: "skins" !== pt
                              }),
                              src: kt,
                              srcSet: kt === bt ? `${kt} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${kt}`), et(!0)
                              }
                            })
                          }

                          function CL(tt) {
                            let {
                              entry: pt,
                              isSong: ht
                            } = tt;
                            const Lt = TL((tt => {
                                let {
                                  track: Lt
                                } = tt;
                                return (null === Lt || void 0 === Lt ? void 0 : Lt.name) === pt.name && Lt.isSong === ht ? Lt.status : null
                              })),
                              Rt = null !== Lt && "paused" !== Lt;
                            return (0, rt.jsxs)("button", {
                              type: "button",
                              id: pt.anchor,
                              className: At()("DocsSoundTile", {
                                Playing: Rt
                              }),
                              "data-docs-track": RL(pt.name, ht),
                              "aria-label": Rt ? `Pause ${pt.name}` : `Play ${pt.name}`,
                              onClick: () => {
                                null !== Lt ? fL() : rL(pt.name, ht)
                              },
                              children: [(0, rt.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, rt.jsx)(Kt, {
                                  name: Rt ? "pause" : "play"
                                })
                              }), (0, rt.jsx)("code", {
                                className: "DocsSoundName",
                                children: pt.name
                              }), pt.caption && (0, rt.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: pt.caption
                              })]
                            })
                          }

                          function jL(tt) {
                            let {
                              kind: pt,
                              names: ht,
                              isSongs: Rt
                            } = tt;
                            const bt = QL(),
                              [Ut, Gt] = qt(),
                              et = !1 === (null === Ut || void 0 === Ut ? void 0 : Ut.failed) ? Ut.text : null,
                              kt = (0, Lt.useContext)(oL),
                              [mt, Tt] = (0, Lt.useState)(""),
                              Ot = mt.trim().toLowerCase(),
                              ft = Ot ? ht.filter((tt => tt.name.toLowerCase().includes(Ot))) : ht;
                            return (0, rt.jsxs)("div", {
                              className: "DocsGallery",
                              children: [ht.length > YL && (0, rt.jsx)(Qh, {
                                className: "DocsGalleryFilter",
                                value: mt,
                                placeholder: `Filter ${ht.length} names\u2026`,
                                label: "Filter names",
                                onChange: Tt,
                                count: Ot ? {
                                  visible: ft.length,
                                  total: ht.length
                                } : null
                              }), (0, rt.jsx)("div", {
                                className: At()("DocsGalleryGrid", `Kind-${pt}`, {
                                  Songs: Rt
                                }),
                                children: ft.map((tt => {
                                  if ("sounds" === pt) return (0, rt.jsx)(CL, {
                                    entry: tt,
                                    isSong: Rt
                                  }, tt.anchor);
                                  if (kt && "particles" === pt && yh(tt.name)) return (0, rt.jsxs)("button", {
                                    type: "button",
                                    id: tt.anchor,
                                    className: At()("DocsTile Previewable", {
                                      Copied: et === tt.name
                                    }),
                                    title: `Play "${tt.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      kt(tt.name), Gt(tt.name)
                                    },
                                    children: [(0, rt.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, rt.jsx)(ML, {
                                        kind: pt,
                                        entry: tt,
                                        assets: bt,
                                        renderedUrl: null
                                      }), (0, rt.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, rt.jsx)(Kt, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, rt.jsx)("span", {
                                      className: "DocsTileName",
                                      children: et === tt.name ? "Copied!" : tt.name
                                    })]
                                  }, tt.anchor);
                                  const ht = DL(pt, tt);
                                  return (0, rt.jsxs)("button", {
                                    type: "button",
                                    id: tt.anchor,
                                    className: At()("DocsTile", {
                                      Copied: et === tt.name
                                    }),
                                    title: `Copy "${tt.name}"`,
                                    onClick: () => {
                                      Gt(tt.name)
                                    },
                                    children: [(0, rt.jsx)("span", {
                                      className: At()("DocsTilePreview", {
                                        Rendered: null !== ht
                                      }),
                                      children: (0, rt.jsx)(ML, {
                                        kind: pt,
                                        entry: tt,
                                        assets: bt,
                                        renderedUrl: ht
                                      })
                                    }), (0, rt.jsx)("span", {
                                      className: "DocsTileName",
                                      children: et === tt.name ? "Copied!" : tt.name
                                    })]
                                  }, tt.anchor)
                                }))
                              })]
                            })
                          }

                          function lL(tt) {
                            let {
                              kind: pt,
                              content: ht,
                              blocks: Lt
                            } = tt;
                            return (0, rt.jsx)(rt.Fragment, {
                              children: gh(pt, ht, Lt).map(((tt, ht) => "block" === tt.kind ? (0, rt.jsx)(rh, {
                                block: tt.block
                              }, ht) : (0, rt.jsx)(jL, {
                                kind: pt,
                                names: tt.names,
                                isSongs: tt.isSongs
                              }, ht)))
                            })
                          }
                          const XL = [{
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

                          function sL(tt) {
                            let {
                              cards: pt = XL,
                              label: ht = "Start here"
                            } = tt;
                            const Rt = (0, Lt.useContext)(fp);
                            return (0, rt.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": ht,
                              children: pt.map((tt => {
                                let {
                                  pageId: pt,
                                  countNoun: ht
                                } = tt;
                                const Lt = nt(pt);
                                return (0, rt.jsxs)(bt.c, {
                                  to: xt(Rt, Lt),
                                  className: "DocsLandingCard",
                                  children: [(0, rt.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, rt.jsx)(Kt, {
                                      name: Lt.icon
                                    })
                                  }), (0, rt.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: Lt.title
                                  }), (0, rt.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: Lt.summary
                                  }), ht && (0, rt.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Zt(Lt).sections.length, " ", ht]
                                  })]
                                }, pt)
                              }))
                            })
                          }
                          const dL = 240;

                          function WL(tt) {
                            let {
                              faces: pt
                            } = tt;
                            return (0, rt.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, rt.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${pt.top}")`
                                }
                              }), (0, rt.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${pt.left}")`
                                }
                              }), (0, rt.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${pt.right}")`
                                }
                              })]
                            })
                          }

                          function uL(tt) {
                            let {
                              src: pt
                            } = tt;
                            const [ht, Rt] = (0, Lt.useState)(!1);
                            return ht ? null : (0, rt.jsx)("img", {
                              src: pt,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${pt}`), Rt(!0)
                              }
                            })
                          }

                          function PL(tt) {
                            let {
                              kind: pt
                            } = tt;
                            const ht = Ih(pt),
                              Rt = QL(),
                              bt = (0, Ut.p)(),
                              [Gt, et] = (0, Lt.useState)(""),
                              [kt, mt] = (0, Lt.useState)(null),
                              [Tt, Ot] = (0, Lt.useState)(dL),
                              [ft, it] = (0, Lt.useState)(null),
                              qt = (0, Lt.useRef)(null),
                              It = Gt.trim().toLowerCase();
                            (0, Lt.useEffect)((() => {
                              const tt = (0, Dt.t)(bt.hash),
                                Lt = ht.entries.find((ht => uh(pt, ht.name) === tt));
                              if (Lt) qt.current = Lt.name, et(Lt.name), mt(null), it(Lt.name);
                              else if (null !== qt.current) {
                                const tt = qt.current;
                                qt.current = null, et((pt => pt === tt ? "" : pt)), it(null)
                              }
                            }), [ht, pt, bt.hash, bt.key]), (0, Lt.useEffect)((() => {
                              var tt;
                              null !== ft && (null === (tt = document.getElementById(uh(pt, ft))) || void 0 === tt || tt.scrollIntoView({
                                block: "center"
                              }))
                            }), [pt, ft]);
                            const Qt = ht.entries.filter((tt => (!It || tt.name.toLowerCase().includes(It)) && (!kt || tt.variants.includes(kt))));
                            return (0, rt.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [ht.notes.length > 0 && (0, rt.jsx)("div", {
                                className: "DocsProse",
                                children: ht.notes.map((tt => (0, rt.jsx)("p", {
                                  children: tt
                                }, tt)))
                              }), ht.legend.length > 0 && (0, rt.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, rt.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, rt.jsx)("thead", {
                                    children: (0, rt.jsxs)("tr", {
                                      children: [(0, rt.jsx)("th", {
                                        children: "Code"
                                      }), (0, rt.jsx)("th", {
                                        children: "Variant"
                                      }), (0, rt.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, rt.jsx)("tbody", {
                                    children: ht.legend.map((tt => (0, rt.jsxs)("tr", {
                                      children: [(0, rt.jsx)("td", {
                                        children: (0, rt.jsx)("button", {
                                          type: "button",
                                          className: At()("DocsVariantChip", {
                                            Active: kt === tt.code
                                          }),
                                          "aria-pressed": kt === tt.code,
                                          title: `Show only ${pt} with ${tt.meaning} variants`,
                                          onClick: () => {
                                            mt(kt === tt.code ? null : tt.code)
                                          },
                                          children: tt.code
                                        })
                                      }), (0, rt.jsx)("td", {
                                        children: tt.meaning
                                      }), (0, rt.jsx)("td", {
                                        children: (0, rt.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: tt.usage
                                        })
                                      })]
                                    }, tt.code)))
                                  })]
                                })
                              }), ht.examples.length > 0 && (0, rt.jsx)(Bt, {
                                lang: "text",
                                code: ht.examples.join("\n")
                              }), (0, rt.jsx)(Qh, {
                                className: "DocsFilterBar",
                                value: Gt,
                                placeholder: `Search ${ht.entries.length} ${pt}\u2026`,
                                label: `Search ${pt}`,
                                onChange: tt => {
                                  et(tt), Ot(dL)
                                },
                                count: It || kt ? {
                                  visible: Qt.length,
                                  total: ht.entries.length
                                } : null,
                                children: kt && (0, rt.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    mt(null)
                                  },
                                  children: [kt, " ", (0, rt.jsx)(Kt, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, rt.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: Qt.slice(0, Tt).map((tt => {
                                  const ht = "blocks" === pt ? null === Rt || void 0 === Rt ? void 0 : Rt.getBlockFaces(tt.name) : null,
                                    Lt = Rt && !ht ? Rt.getItemTextureUrl(tt.name) : null;
                                  return (0, rt.jsxs)("div", {
                                    id: uh(pt, tt.name),
                                    className: At()("DocsCatalogueTile", {
                                      Linked: tt.name === ft
                                    }),
                                    children: [(0, rt.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [ht && (0, rt.jsx)(WL, {
                                        faces: ht
                                      }), Lt && (0, rt.jsx)(uL, {
                                        src: Lt
                                      })]
                                    }), (0, rt.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: tt.name
                                    }), tt.variants.length > 0 && (0, rt.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: tt.variants.map((tt => (0, rt.jsx)("span", {
                                        children: tt
                                      }, tt)))
                                    }), (0, rt.jsx)(ot, {
                                      text: tt.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, tt.name)
                                }))
                              }), Qt.length > Tt && (0, rt.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Ot(Qt.length)
                                },
                                children: ["Show all ", Qt.length]
                              }), 0 === Qt.length && (0, rt.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", pt, " match."]
                              })]
                            })
                          }
                          var gL = ht(7164),
                            FL = ht(760);
                          const nL = .95 * gL.b;

                          function vL(tt) {
                            return /^\s*```/.test(tt)
                          }

                          function ZL(tt, pt) {
                            const ht = [
                              []
                            ];
                            let Lt = !1;
                            for (const Rt of tt.split("\n")) !Lt && pt(Rt) && ht.at(-1).length > 0 && ht.push([]), vL(Rt) && (Lt = !Lt), ht.at(-1).push(Rt);
                            return ht.map((tt => tt.join("\n").trim())).filter(Boolean)
                          }

                          function yL(tt, pt) {
                            const ht = `${"#".repeat(pt)} `,
                              Lt = [];
                            let Rt = !1;
                            for (const At of tt.split("\n")) vL(At) ? Rt = !Rt : !Rt && At.startsWith(ht) && Lt.push(At.slice(ht.length).trim());
                            return Lt
                          }

                          function NL(tt) {
                            return tt.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class wL {
                            constructor(tt, pt) {
                              this.origin = pt, this.pages = void 0, this.partPaths = new Map;
                              const ht = tt.map((tt => {
                                const pt = pt => this.resolveLinks(tt, pt).length,
                                  ht = function(tt, pt) {
                                    const ht = tt.map((tt => pt(tt.markdown) + 2)),
                                      Lt = ht.reduce(((tt, pt) => tt + pt), 0),
                                      Rt = Lt / Math.ceil(Lt / nL),
                                      At = [];
                                    let bt = 0;
                                    return tt.forEach(((tt, pt) => {
                                      const Lt = ht[pt];
                                      (0 === At.length || bt + Lt > nL || bt + Lt / 2 > Rt) && (At.push([]), bt = 0), At.at(-1).push(tt), bt += Lt
                                    })), At
                                  }(function(tt, pt) {
                                    return ZL(tt, (tt => tt.startsWith("## "))).flatMap((tt => {
                                      var ht;
                                      const Lt = null !== (ht = yL(tt, 2)[0]) && void 0 !== ht ? ht : "";
                                      if (pt(tt) <= nL) return [{
                                        markdown: tt,
                                        section: Lt
                                      }];
                                      let Rt = !1,
                                        At = "";
                                      return ZL(tt, (tt => {
                                        const pt = Rt && "" !== tt.trim();
                                        return Rt = "" === tt.trim(), pt
                                      })).map((tt => {
                                        var pt;
                                        const ht = yL(tt, 3),
                                          Rt = tt.startsWith("### ") ? ht[0] : At;
                                        return At = null !== (pt = ht.at(-1)) && void 0 !== pt ? pt : At, {
                                          markdown: tt,
                                          section: Lt || Rt
                                        }
                                      }))
                                    }))
                                  }(NL(tt), pt), pt);
                                return {
                                  page: tt,
                                  groups: ht.length > 1 ? ht : []
                                }
                              }));
                              for (const {
                                  page: Lt,
                                  groups: Rt
                                }
                                of ht) Rt.forEach(((tt, pt) => {
                                const ht = (0, gL.t)(Lt.slug, pt);
                                for (const Rt of tt.flatMap((tt => [...yL(tt.markdown, 2), ...yL(tt.markdown, 3)]))) {
                                  const tt = `${Lt.id}#${(0,Dt.w)(Rt)}`;
                                  this.partPaths.has(tt) || this.partPaths.set(tt, ht)
                                }
                              }));
                              this.pages = ht.map((tt => {
                                let {
                                  page: pt,
                                  groups: ht
                                } = tt;
                                return {
                                  page: pt,
                                  path: (0, gL.q)(pt.slug),
                                  markdown: `# ${pt.title}\n\n${this.resolveLinks(pt,NL(pt))}\n`,
                                  parts: ht.map(((tt, Lt) => this.renderPart(pt, tt, Lt, ht.length)))
                                }
                              }))
                            }
                            url(tt) {
                              return `${this.origin}${tt}`
                            }
                            getPage(tt) {
                              return this.pages.find((pt => pt.page.id === tt))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((tt => (tt.parts.length > 0 ? tt.parts : [{
                                path: tt.path,
                                label: "",
                                markdown: tt.markdown
                              }]).filter((tt => tt.markdown.length > gL.b))))
                            }
                            markdownUrl(tt, pt) {
                              const ht = pt && this.partPaths.get(`${tt.id}#${pt}`) || (0, gL.q)(tt.slug);
                              return this.url(pt ? `${ht}#${pt}` : ht)
                            }
                            resolveLinks(tt, pt) {
                              return pt.replace(/\]\((#[^)]+)\)/g, ((pt, ht) => {
                                var Lt;
                                const Rt = null !== (Lt = Nt(ht)) && void 0 !== Lt ? Lt : this.samePageTarget(tt, ht);
                                return Rt ? `](${this.markdownUrl(Rt.page,Rt.anchor)})` : pt
                              }))
                            }
                            samePageTarget(tt, pt) {
                              const ht = (0, Dt.w)(pt.slice(1));
                              return yt(tt, ht) ? {
                                page: tt,
                                anchor: ht
                              } : null
                            }
                            renderPart(tt, pt, ht, Lt) {
                              const Rt = function(tt) {
                                  const pt = tt.map((tt => tt.section)).filter(Boolean);
                                  if (0 === pt.length) return "";
                                  const ht = pt[0],
                                    Lt = pt.at(-1);
                                  return ht === Lt ? ht : `${ht} to ${Lt}`
                                }(pt),
                                At = pt.map((tt => tt.markdown)).join("\n\n"),
                                bt = Rt ? `It covers ${Rt}. ` : "",
                                Ut = `Part ${ht+1} of ${Lt} of [${tt.title}](${this.url((0,gL.q)(tt.slug))}). ${bt}[llms.txt](${this.url(gL.g)}) lists every part.`;
                              return {
                                path: (0, gL.t)(tt.slug, ht),
                                label: Rt,
                                markdown: `# ${tt.title}, part ${ht+1} of ${Lt}\n\n${Ut}\n\n${this.resolveLinks(tt,At)}\n`
                              }
                            }
                            llmsTxt(tt) {
                              const pt = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${xL(gL.b)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const ht of Ft) {
                                pt.push("", `## ${ht.title}`, "");
                                for (const tt of ht.pageIds) {
                                  const ht = this.getPage(tt),
                                    {
                                      page: Lt,
                                      parts: Rt
                                    } = ht,
                                    At = `About ${xL(ht.markdown.length)} tokens${Rt.length>0?`, in ${Rt.length} parts:`:"."}`;
                                  pt.push(`- [${Lt.title}](${this.url(ht.path)}): ${Lt.summary} ${At}`), Rt.forEach(((tt, ht) => {
                                    pt.push(`  - [Part ${ht+1}${tt.label?`: ${tt.label}`:""}](${this.url(tt.path)})`)
                                  }))
                                }
                              }
                              return pt.push("", "## Optional", "", `- [Every page in one file](${this.url(gL.f)}): About ${xL(tt.length)} tokens, for a model with a large context window.`, ""), pt.join("\n")
                            }
                            llmsFullTxt() {
                              return Ft.flatMap((tt => tt.pageIds.map((tt => this.getPage(tt).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const tt = this.llmsFullTxt(),
                                pt = this.llmsTxt(tt),
                                ht = new Map([
                                  [gL.m, pt],
                                  [gL.g, pt],
                                  [gL.f, tt]
                                ]);
                              for (const Lt of this.pages) {
                                ht.set(Lt.path, Lt.markdown);
                                for (const tt of Lt.parts) ht.set(tt.path, tt.markdown)
                              }
                              return ht
                            }
                          }

                          function xL(tt) {
                            return `${Math.max(1,Math.round(tt/4e3))}K`
                          }
                          let HL = null;

                          function VL() {
                            return HL ??= new wL(gt, FL.c), HL
                          }
                          var cL = ht(7169);
                          const zL = [cL.e, cL.l];

                          function aL(tt) {
                            return VL().getPage(tt.id).parts.length > 0 ? `Read ${gL.k}, then the parts of the Bloxd Code API's ${tt.title} page it lists, so I can ask questions about it.` : `Read ${FL.c}${(0,gL.q)(tt.slug)} so I can ask questions about it. ${cL.i}`
                          }

                          function EL(tt) {
                            let {
                              page: pt
                            } = tt;
                            const [ht, Lt] = qt();
                            return (0, rt.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, rt.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  Lt(VL().getPage(pt.id).markdown)
                                },
                                children: [(0, rt.jsx)(Kt, {
                                  name: !1 === (null === ht || void 0 === ht ? void 0 : ht.failed) ? "check" : "copy"
                                }), (0, rt.jsx)("span", {
                                  children: ht ? ht.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), zL.map((tt => (0, rt.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, cL.c)(tt, aL(pt)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, rt.jsx)(Kt, {
                                  name: "external-link"
                                }), (0, rt.jsxs)("span", {
                                  children: ["Open in ", tt.name]
                                })]
                              }, tt.name)))]
                            })
                          }
                          var SL = ht(7172);

                          function JL(tt) {
                            let {
                              label: pt,
                              min: ht,
                              max: Lt,
                              step: Rt,
                              low: At,
                              high: bt,
                              onChange: Ut
                            } = tt;
                            return (0, rt.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, rt.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, rt.jsx)("span", {
                                  children: pt
                                }), (0, rt.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: At === bt ? At : `${At}\u2013${bt}`
                                })]
                              }), (0, rt.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, rt.jsx)("input", {
                                  type: "range",
                                  min: ht,
                                  max: Lt,
                                  step: Rt,
                                  value: Math.min(Lt, At),
                                  "aria-label": `Minimum ${pt.toLowerCase()}`,
                                  onChange: tt => {
                                    const pt = Number(tt.target.value);
                                    Ut(pt, Math.max(pt, bt))
                                  }
                                }), (0, rt.jsx)("input", {
                                  type: "range",
                                  min: ht,
                                  max: Lt,
                                  step: Rt,
                                  value: Math.min(Lt, bt),
                                  "aria-label": `Maximum ${pt.toLowerCase()}`,
                                  onChange: tt => {
                                    const pt = Number(tt.target.value);
                                    Ut(Math.min(pt, At), pt)
                                  }
                                })]
                              })]
                            })
                          }

                          function tR(tt) {
                            let {
                              label: pt,
                              min: ht,
                              max: Lt,
                              step: Rt,
                              value: At,
                              onChange: bt,
                              format: Ut = String
                            } = tt;
                            return (0, rt.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, rt.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, rt.jsx)("span", {
                                  children: pt
                                }), (0, rt.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Ut(At)
                                })]
                              }), (0, rt.jsx)("input", {
                                type: "range",
                                min: ht,
                                max: Lt,
                                step: Rt,
                                value: Math.min(Lt, Math.max(ht, At)),
                                "aria-label": pt,
                                onChange: tt => {
                                  bt(Number(tt.target.value))
                                }
                              })]
                            })
                          }

                          function pR(tt) {
                            let {
                              opts: pt,
                              onChange: ht
                            } = tt;
                            const Lt = pt.colorGradients;
                            if (!Hh(Lt)) return (0, rt.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, rt.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, rt.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, rt.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: Lt.map(((tt, pt) => (0, rt.jsx)("input", {
                                  type: "color",
                                  value: (0, SL.g)(tt.color),
                                  "aria-label": `Colour ${pt+1}`,
                                  onChange: tt => {
                                    const Rt = [...Lt];
                                    Rt[pt] = {
                                      color: (0, SL.c)(tt.target.value)
                                    }, ht(Rt)
                                  }
                                }, pt)))
                              })]
                            });
                            const Rt = (tt, pt) => {
                              const Rt = [...Lt];
                              Rt[tt] = pt, ht(Rt)
                            };
                            return (0, rt.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, rt.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, rt.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, rt.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), Lt.map(((tt, pt) => {
                                var ht;
                                const Lt = null !== (ht = tt.maxColor) && void 0 !== ht ? ht : tt.minColor;
                                return (0, rt.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, rt.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * tt.timeFraction), "%"]
                                  }), (0, rt.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,SL.g)(tt.minColor)}, ${(0,SL.g)(Lt)})`
                                    }
                                  }), (0, rt.jsx)("input", {
                                    type: "color",
                                    value: (0, SL.g)(tt.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*tt.timeFraction)}%`,
                                    onChange: ht => {
                                      Rt(pt, {
                                        ...tt,
                                        minColor: [...(0, SL.c)(ht.target.value), tt.minColor[3]]
                                      })
                                    }
                                  }), (0, rt.jsx)("input", {
                                    type: "color",
                                    value: (0, SL.g)(Lt),
                                    "aria-label": `Maximum colour at ${Math.round(100*tt.timeFraction)}%`,
                                    onChange: ht => {
                                      Rt(pt, {
                                        ...tt,
                                        maxColor: [...(0, SL.c)(ht.target.value), Lt[3]]
                                      })
                                    }
                                  })]
                                }, pt)
                              }))]
                            })
                          }
                          const hR = [-.5, -.5, -.5],
                            LR = [.5, .5, .5],
                            RR = [0, 1, 2, 3, 4, 5, 6, 7].map((tt => [1 & tt ? LR[0] : hR[0], 2 & tt ? LR[1] : hR[1], 4 & tt ? LR[2] : hR[2]]));class AR {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(tt, pt, ht, Lt) {
                              const Rt = Math.round(31 * pt),
                                At = Math.round(31 * ht),
                                bt = Math.round(31 * Lt),
                                Ut = `${Rt}|${At}|${bt}`;
                              let Gt = this.tints.get(tt);
                              (!Gt || Gt.size > 2e3) && (Gt = new Map, this.tints.set(tt, Gt));
                              let et = Gt.get(Ut);
                              if (et) return et;
                              et = document.createElement("canvas"), et.width = tt.naturalWidth || 16, et.height = tt.naturalHeight || 16;
                              const kt = et.getContext("2d");
                              return kt ? (kt.imageSmoothingEnabled = !1, kt.drawImage(tt, 0, 0, et.width, et.height), kt.globalCompositeOperation = "multiply", kt.fillStyle = `rgb(${Rt/31*255}, ${At/31*255}, ${bt/31*255})`, kt.fillRect(0, 0, et.width, et.height), kt.globalCompositeOperation = "destination-in", kt.drawImage(tt, 0, 0, et.width, et.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), Gt.set(Ut, et), et
                            }
                          }

                          function bR(tt) {
                            let {
                              opts: pt,
                              textureUrl: ht,
                              burst: Rt,
                              paused: At
                            } = tt;
                            const bt = (0, Lt.useRef)(null),
                              Ut = (0, Lt.useRef)(pt);
                            Ut.current = pt;
                            const Gt = (0, Lt.useRef)(At);
                            Gt.current = At;
                            const et = (0, Lt.useRef)(null),
                              kt = (0, Lt.useRef)(null),
                              mt = (0, Lt.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(tt) {
                                let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const ht = [-.5, -.5, -.5],
                                  Lt = [.5, .5, .5];
                                let Rt = .5;
                                for (let At = 0; At < 40; At++) {
                                  const At = ch(tt, ht, Lt, pt),
                                    bt = Math.max(At.life / 30, .001);
                                  for (; Eh(At, tt.gravity, bt);) Rt = Math.max(Rt, Math.hypot(At.pos[0], At.pos[1], At.pos[2]) + At.size / 2)
                                }
                                return Rt
                              }(pt)))), [pt]),
                              Tt = (0, Lt.useRef)(mt);
                            return Tt.current = mt, (0, Lt.useEffect)((() => {
                              if (et.current = null, !ht) return;
                              const tt = new Image;
                              let pt = !1;
                              return tt.onload = () => {
                                pt || (et.current = tt)
                              }, tt.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${ht}`)
                              }, tt.src = ht, () => {
                                pt = !0
                              }
                            }), [ht]), (0, Lt.useEffect)((() => {
                              var tt;
                              null === (tt = kt.current) || void 0 === tt || tt.call(kt)
                            }), [pt, Rt]), (0, Lt.useEffect)((() => {
                              const tt = bt.current,
                                pt = null === tt || void 0 === tt ? void 0 : tt.getContext("2d");
                              if (!tt || !pt) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const ht = new AR;
                              let Lt = [],
                                Rt = 0,
                                At = -.7,
                                mt = Tt.current,
                                Ot = performance.now(),
                                rt = 0,
                                ft = !0,
                                Kt = null;
                              const it = () => {
                                const tt = Ut.current,
                                  pt = Math.min(400, Math.max(0, Math.ceil(tt.manualEmitCount)));
                                Lt = [];
                                for (let ht = 0; ht < pt; ht++) Lt.push(ch(tt, hR, LR, Math.random));
                                Rt = 0
                              };
                              kt.current = it, it();
                              const qt = bt => {
                                rt = requestAnimationFrame(qt);
                                const kt = Math.min(.05, (bt - Ot) / 1e3);
                                if (Ot = bt, !ft) return;
                                const ot = window.devicePixelRatio || 1,
                                  It = Math.round(tt.clientWidth * ot),
                                  Qt = Math.round(tt.clientHeight * ot);
                                if (0 === It || 0 === Qt) return;
                                tt.width === It && tt.height === Qt || (tt.width = It, tt.height = Qt);
                                const Yt = Ut.current;
                                null === Kt && (At += .18 * kt), mt += (Tt.current - mt) * Math.min(1, 4 * kt);
                                const Bt = .6 * kt;
                                Lt = Lt.filter((tt => Eh(tt, Yt.gravity, Bt))), 0 !== Lt.length || Gt.current || (Rt += kt, Rt > .6 && it());
                                const Dt = function(tt, pt, ht, Lt) {
                                  const Rt = 3.2 * Lt,
                                    At = .44 * Math.min(tt, pt) * Rt / Lt,
                                    bt = Math.cos(ht),
                                    Ut = Math.sin(ht),
                                    Gt = Math.cos(.42),
                                    et = Math.sin(.42);
                                  return (ht, Lt, kt) => {
                                    const mt = ht * Ut + kt * bt,
                                      Tt = Rt - (Lt * et + mt * Gt);
                                    if (Tt < .05) return null;
                                    const Ot = At / Tt;
                                    return {
                                      x: tt / 2 + (ht * bt - kt * Ut) * Ot,
                                      y: pt / 2 - (Lt * Gt - mt * et) * Ot,
                                      scale: Ot,
                                      depth: Tt
                                    }
                                  }
                                }(It, Qt, At, mt);
                                ! function(tt, pt, ht, Lt, Rt) {
                                  const At = tt.createLinearGradient(0, 0, 0, ht);
                                  At.addColorStop(0, "#23262d"), At.addColorStop(1, "#16181c"), tt.globalCompositeOperation = "source-over", tt.globalAlpha = 1, tt.fillStyle = At, tt.fillRect(0, 0, pt, ht);
                                  const bt = (pt, ht) => {
                                      const Rt = Lt(pt[0], pt[1], pt[2]),
                                        At = Lt(ht[0], ht[1], ht[2]);
                                      Rt && At && (tt.beginPath(), tt.moveTo(Rt.x, Rt.y), tt.lineTo(At.x, At.y), tt.stroke())
                                    },
                                    Ut = Math.ceil(Rt) + 1,
                                    Gt = hR[1];
                                  tt.lineWidth = 1, tt.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let et = -Ut; et <= Ut; et++) bt([et + .5, Gt, .5 - Ut], [et + .5, Gt, Ut + .5]), bt([.5 - Ut, Gt, et + .5], [Ut + .5, Gt, et + .5]);
                                  tt.strokeStyle = "rgba(255, 255, 255, 0.28)", tt.setLineDash([4, 4]);
                                  for (const et of RR)
                                    for (const tt of RR) {
                                      const pt = [0, 1, 2].filter((pt => et[pt] !== tt[pt]));
                                      1 === pt.length && et[pt[0]] < tt[pt[0]] && bt(et, tt)
                                    }
                                  tt.setLineDash([])
                                }(pt, It, Qt, Dt, mt);
                                const Mt = et.current,
                                  Ct = Lt.map((tt => ({
                                    particle: tt,
                                    at: Dt(tt.pos[0], tt.pos[1], tt.pos[2])
                                  }))).filter((tt => null !== tt.at)).sort(((tt, pt) => pt.at.depth - tt.at.depth));
                                pt.imageSmoothingEnabled = !1;
                                for (const tt of function(tt) {
                                    switch (tt) {
                                      case Zh.h.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case Zh.h.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case Zh.h.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case Zh.h.MultiplyAdd:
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
                                  }(Yt.blendMode)) {
                                  pt.globalCompositeOperation = tt.operation;
                                  for (const {
                                      particle: Lt,
                                      at: Rt
                                    }
                                    of Ct) {
                                    const [At, bt, Ut, Gt] = ah(Lt), et = Math.max(1, Lt.size * Rt.scale);
                                    pt.globalAlpha = tt.usesAlpha ? Math.min(1, Math.max(0, Gt)) : 1, Mt ? pt.drawImage(ht.get(Mt, At, bt, Ut), Rt.x - et / 2, Rt.y - et / 2, et, et) : (pt.fillStyle = `rgb(${255*At}, ${255*bt}, ${255*Ut})`, pt.fillRect(Rt.x - et / 2, Rt.y - et / 2, et, et))
                                  }
                                }
                                pt.globalCompositeOperation = "source-over", pt.globalAlpha = 1
                              };
                              rt = requestAnimationFrame(qt);
                              const ot = new IntersectionObserver((tt => {
                                let [pt] = tt;
                                ft = pt.isIntersecting
                              }));
                              ot.observe(tt);
                              const It = pt => {
                                  Kt = pt.clientX, tt.setPointerCapture(pt.pointerId)
                                },
                                Qt = tt => {
                                  null !== Kt && (At += .01 * (tt.clientX - Kt), Kt = tt.clientX)
                                },
                                Yt = () => {
                                  Kt = null
                                };
                              return tt.addEventListener("pointerdown", It), tt.addEventListener("pointermove", Qt), tt.addEventListener("pointerup", Yt), tt.addEventListener("pointercancel", Yt), () => {
                                cancelAnimationFrame(rt), ot.disconnect(), kt.current = null, tt.removeEventListener("pointerdown", It), tt.removeEventListener("pointermove", Qt), tt.removeEventListener("pointerup", Yt), tt.removeEventListener("pointercancel", Yt)
                              }
                            }), []), (0, rt.jsx)("canvas", {
                              ref: bt,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${pt.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const UR = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            GR = [{
                              mode: Zh.h.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: Zh.h.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: Zh.h.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: Zh.h.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: Zh.h.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            eR = (0, Lt.forwardRef)((function(tt, pt) {
                              var ht, Rt;
                              let {
                                textures: bt
                              } = tt;
                              const Ut = QL(),
                                Gt = (0, Lt.useRef)(null),
                                [et, kt] = (0, Lt.useState)(Nh),
                                [mt, Tt] = (0, Lt.useState)("example"),
                                [Ot, ft] = (0, Lt.useState)(0),
                                [it, qt] = (0, Lt.useState)(!1),
                                It = tt => {
                                  const pt = "example" === tt ? Nh : yh(tt);
                                  pt && (kt(pt), Tt(tt))
                                };
                              (0, Lt.useImperativeHandle)(pt, (() => ({
                                preview: tt => {
                                  var pt;
                                  It(tt), null === (pt = Gt.current) || void 0 === pt || pt.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const Qt = tt => {
                                  kt({
                                    ...et,
                                    ...tt
                                  }), Tt(null)
                                },
                                Yt = function(tt, pt) {
                                  if (null !== pt) return `${pL}    presetId: "${pt}",\n${hL}\n})`;
                                  const ht = tt.velocityGradients.map((tt => `        {\n            timeFraction: ${Sh(tt.timeFraction)},\n            factor: ${Sh(tt.factor)},\n            factor2: ${Sh(tt.factor2)},\n        },`)),
                                    Lt = [`    dir1: ${Jh(tt.dir1)},`, `    dir2: ${Jh(tt.dir2)},`, hL, `    texture: "${tt.texture}",`, `    minLifeTime: ${Sh(tt.minLifeTime)},`, `    maxLifeTime: ${Sh(tt.maxLifeTime)},`, `    minEmitPower: ${Sh(tt.minEmitPower)},`, `    maxEmitPower: ${Sh(tt.maxEmitPower)},`, `    minSize: ${Sh(tt.minSize)},`, `    maxSize: ${Sh(tt.maxSize)},`, `    manualEmitCount: ${Sh(tt.manualEmitCount)},`, `    gravity: ${Jh(tt.gravity)},`, `    colorGradients: ${tL(tt.colorGradients,"    ")},`, `    velocityGradients: ${ht.length>0?`[\n${ht.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Sh(tt.blendMode)},`];
                                  return void 0 !== tt.hideDist && Lt.push(`    hideDist: ${Sh(tt.hideDist)},`), `${pL}${Lt.join("\n")}\n})`
                                }(et, null === mt || "example" === mt ? null : mt),
                                Dt = bt.includes(et.texture) ? bt : [...bt, et.texture];
                              return (0, rt.jsxs)("section", {
                                ref: Gt,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, rt.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, rt.jsxs)("div", {
                                    children: [(0, rt.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, rt.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, rt.jsx)(ot, {
                                    text: Yt,
                                    label: "Copy code"
                                  })]
                                }), (0, rt.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, rt.jsx)("button", {
                                    type: "button",
                                    className: At()("DocsVariantChip", {
                                      Active: "example" === mt
                                    }),
                                    onClick: () => {
                                      It("example")
                                    },
                                    children: "Example"
                                  }), UR.filter((tt => null !== yh(tt))).map((tt => (0, rt.jsx)("button", {
                                    type: "button",
                                    className: At()("DocsVariantChip", {
                                      Active: mt === tt
                                    }),
                                    onClick: () => {
                                      It(tt)
                                    },
                                    children: tt
                                  }, tt))), (0, rt.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== mt && void 0 !== mt ? mt : "custom",
                                    "aria-label": "Preset",
                                    onChange: tt => {
                                      It(tt.target.value)
                                    },
                                    children: [(0, rt.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === mt && (0, rt.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), vh.e.map((tt => (0, rt.jsx)("option", {
                                      value: tt,
                                      children: tt
                                    }, tt)))]
                                  })]
                                }), (0, rt.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, rt.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, rt.jsx)(bR, {
                                      opts: et,
                                      textureUrl: null !== (ht = null === Ut || void 0 === Ut ? void 0 : Ut.getParticleTextureUrl(et.texture)) && void 0 !== ht ? ht : null,
                                      burst: Ot,
                                      paused: it
                                    }), (0, rt.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, rt.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          ft(Ot + 1)
                                        },
                                        children: [(0, rt.jsx)(Kt, {
                                          name: "replay"
                                        }), (0, rt.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, rt.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": it,
                                        onClick: () => {
                                          qt(!it)
                                        },
                                        children: [(0, rt.jsx)(Kt, {
                                          name: it ? "play" : "pause"
                                        }), (0, rt.jsx)("span", {
                                          children: it ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, rt.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, rt.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, rt.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, rt.jsx)("span", {
                                          children: "Texture"
                                        }), (0, rt.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: et.texture
                                        })]
                                      }), (0, rt.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: Dt.map((tt => {
                                          var pt;
                                          const ht = null !== (pt = null === Ut || void 0 === Ut ? void 0 : Ut.getParticleTextureUrl(tt)) && void 0 !== pt ? pt : null;
                                          return (0, rt.jsx)("button", {
                                            type: "button",
                                            className: At()("DocsParticleTexture", {
                                              Active: et.texture === tt
                                            }),
                                            title: tt,
                                            "aria-label": tt,
                                            "aria-pressed": et.texture === tt,
                                            onClick: () => {
                                              Qt({
                                                texture: tt
                                              })
                                            },
                                            children: ht ? (0, rt.jsx)("img", {
                                              src: ht,
                                              alt: ""
                                            }) : (0, rt.jsx)(Kt, {
                                              name: "image"
                                            })
                                          }, tt)
                                        }))
                                      })]
                                    }), (0, rt.jsx)(tR, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: et.manualEmitCount,
                                      onChange: tt => {
                                        Qt({
                                          manualEmitCount: tt
                                        })
                                      }
                                    }), (0, rt.jsx)(JL, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: et.minLifeTime,
                                      high: et.maxLifeTime,
                                      onChange: (tt, pt) => {
                                        Qt({
                                          minLifeTime: tt,
                                          maxLifeTime: pt
                                        })
                                      }
                                    }), (0, rt.jsx)(JL, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: et.minEmitPower,
                                      high: et.maxEmitPower,
                                      onChange: (tt, pt) => {
                                        Qt({
                                          minEmitPower: tt,
                                          maxEmitPower: pt
                                        })
                                      }
                                    }), (0, rt.jsx)(JL, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: et.minSize,
                                      high: et.maxSize,
                                      onChange: (tt, pt) => {
                                        Qt({
                                          minSize: tt,
                                          maxSize: pt
                                        })
                                      }
                                    }), (0, rt.jsx)(tR, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (Rt = et.gravity[1]) && void 0 !== Rt ? Rt : 0,
                                      onChange: tt => {
                                        var pt, ht;
                                        Qt({
                                          gravity: [null !== (pt = et.gravity[0]) && void 0 !== pt ? pt : 0, tt, null !== (ht = et.gravity[2]) && void 0 !== ht ? ht : 0]
                                        })
                                      }
                                    }), (0, rt.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, rt.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, rt.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, rt.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: et.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: tt => {
                                          Qt({
                                            blendMode: Number(tt.target.value)
                                          })
                                        },
                                        children: GR.map((tt => {
                                          let {
                                            mode: pt,
                                            label: ht
                                          } = tt;
                                          return (0, rt.jsx)("option", {
                                            value: pt,
                                            children: ht
                                          }, pt)
                                        }))
                                      })]
                                    }), (0, rt.jsx)(pR, {
                                      opts: et,
                                      onChange: tt => {
                                        Qt({
                                          colorGradients: tt
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, rt.jsx)(Bt, {
                                  code: Yt,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var kR = ht(6370),
                            mR = ht(2353);

                          function TR(tt, pt) {
                            return tt ? kR.c.includes(pt) ? tt.getIngameIconUrl(pt) : tt.getItemIconUrl(pt) : null
                          }

                          function OR(tt) {
                            var pt, ht, Lt;
                            let {
                              part: Rt,
                              assets: bt
                            } = tt;
                            const Ut = TR(bt, Rt.icon),
                              Gt = null !== (pt = null === (ht = Rt.style) || void 0 === ht ? void 0 : ht.fontSize) && void 0 !== pt ? pt : "1.8em",
                              et = (0, vp.fc)(Rt.style);
                            return (0, rt.jsxs)("span", {
                              className: At()("DocsBloxdTextIcon", {
                                Missing: !Ut
                              }),
                              style: {
                                width: Gt,
                                height: Gt,
                                opacity: null === (Lt = Rt.style) || void 0 === Lt ? void 0 : Lt.opacity
                              },
                              title: Ut ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [Ut && et && (0, rt.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: et,
                                  maskImage: `url("${Ut}")`,
                                  WebkitMaskImage: `url("${Ut}")`
                                }
                              }), Ut ? (0, rt.jsx)("img", {
                                src: Ut,
                                alt: "",
                                className: At()({
                                  Tinted: et
                                })
                              }) : (0, rt.jsx)(Kt, {
                                name: "image"
                              })]
                            })
                          }

                          function rR(tt) {
                            let {
                              parts: pt,
                              className: ht
                            } = tt;
                            const Lt = QL(),
                              Rt = [];
                            let bt = [];
                            const Ut = tt => {
                              bt.length > 0 && (Rt.push((0, rt.jsx)(mR.c, {
                                text: bt
                              }, `run-${tt}`)), bt = [])
                            };
                            return pt.forEach(((tt, pt) => {
                              "icon" !== xp(tt) || yp(tt.icon) ? bt.push(tt) : (Ut(pt), Rt.push((0, rt.jsx)(OR, {
                                part: tt,
                                assets: Lt
                              }, `icon-${pt}`)))
                            })), Ut(pt.length), (0, rt.jsx)("div", {
                              className: At()("DocsStyledTextPreview", ht),
                              children: Rt
                            })
                          }
                          const fR = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let KR = null;

                          function iR(tt) {
                            if (KR ??= document.createElement("canvas").getContext("2d"), !KR) return "#000000";
                            KR.fillStyle = "#000000", KR.fillStyle = tt;
                            const pt = KR.fillStyle;
                            return pt.startsWith("#") ? pt : "#000000"
                          }

                          function qR(tt) {
                            let {
                              value: pt,
                              label: ht,
                              onChange: Lt
                            } = tt;
                            return (0, rt.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, rt.jsx)("input", {
                                type: "color",
                                value: iR(pt),
                                "aria-label": `${ht} picker`,
                                onChange: tt => {
                                  Lt(tt.target.value)
                                }
                              }), (0, rt.jsx)("input", {
                                type: "text",
                                value: pt,
                                placeholder: "#ffb914 or gold",
                                "aria-label": ht,
                                spellCheck: !1,
                                onChange: tt => {
                                  Lt(tt.target.value)
                                }
                              })]
                            })
                          }

                          function oR(tt) {
                            let {
                              value: pt,
                              fontAwesomeIcons: ht,
                              onChange: Rt
                            } = tt;
                            const bt = QL(),
                              [Ut, Gt] = (0, Lt.useState)(yp(pt) ? "fontAwesome" : "bloxd"),
                              [et, kt] = (0, Lt.useState)(""),
                              mt = et.trim().toLowerCase(),
                              Tt = "bloxd" === Ut ? kR.c : ht,
                              Ot = mt ? Tt.filter((tt => tt.toLowerCase().includes(mt))) : Tt;
                            return (0, rt.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, rt.jsx)("input", {
                                type: "text",
                                value: pt,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: tt => {
                                  Rt(tt.target.value)
                                }
                              }), (0, rt.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, rt.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((tt => (0, rt.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": Ut === tt,
                                    className: At()("DocsVariantChip", {
                                      Active: Ut === tt
                                    }),
                                    onClick: () => {
                                      Gt(tt)
                                    },
                                    children: "bloxd" === tt ? `Bloxd icons (${kR.c.length})` : `Font Awesome (${ht.length})`
                                  }, tt))), (0, rt.jsx)("input", {
                                    type: "search",
                                    value: et,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: tt => {
                                      kt(tt.target.value)
                                    }
                                  })
                                ]
                              }), (0, rt.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [Ot.map((tt => {
                                  const ht = "bloxd" === Ut ? TR(bt, tt) : null;
                                  return (0, rt.jsx)("button", {
                                    type: "button",
                                    title: tt,
                                    "aria-label": tt,
                                    "aria-pressed": tt === pt,
                                    className: At()("DocsIconPickerOption", {
                                      Active: tt === pt
                                    }),
                                    onClick: () => {
                                      Rt(tt)
                                    },
                                    children: "fontAwesome" === Ut ? (0, rt.jsx)(Yh.e, {
                                      name: tt
                                    }) : ht ? (0, rt.jsx)("img", {
                                      src: ht,
                                      alt: ""
                                    }) : (0, rt.jsx)(Kt, {
                                      name: "image"
                                    })
                                  }, tt)
                                })), 0 === Ot.length && (0, rt.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", et, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function IR(tt) {
                            let {
                              property: pt,
                              value: ht,
                              fontAwesomeIcons: Lt,
                              onChange: Rt
                            } = tt;
                            const {
                              field: At,
                              label: bt
                            } = pt, Ut = tt => "" !== tt || pt.isRequired ? tt : void 0;
                            switch (At.kind) {
                              case "text":
                                return At.multiline ? (0, rt.jsx)("textarea", {
                                  value: String(null !== ht && void 0 !== ht ? ht : ""),
                                  rows: 2,
                                  "aria-label": bt,
                                  onChange: tt => {
                                    Rt(tt.target.value)
                                  }
                                }) : (0, rt.jsx)("input", {
                                  type: "text",
                                  value: String(null !== ht && void 0 !== ht ? ht : ""),
                                  "aria-label": bt,
                                  onChange: tt => {
                                    Rt(Ut(tt.target.value))
                                  }
                                });
                              case "size":
                                return (0, rt.jsx)("input", {
                                  type: "text",
                                  value: String(null !== ht && void 0 !== ht ? ht : ""),
                                  placeholder: pt.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": bt,
                                  spellCheck: !1,
                                  onChange: tt => {
                                    Rt(Ut(tt.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, rt.jsx)(qR, {
                                  value: String(null !== ht && void 0 !== ht ? ht : ""),
                                  label: bt,
                                  onChange: tt => {
                                    Rt(Ut(tt))
                                  }
                                });
                              case "colours": {
                                const tt = Array.isArray(ht) ? ht : [],
                                  pt = tt => {
                                    Rt(tt.length > 0 ? tt : void 0)
                                  };
                                return (0, rt.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [tt.map(((ht, Lt) => (0, rt.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, rt.jsx)(qR, {
                                      value: ht,
                                      label: `${bt} ${Lt+1}`,
                                      onChange: ht => {
                                        pt(tt.map(((tt, pt) => pt === Lt ? ht : tt)))
                                      }
                                    }), (0, rt.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${Lt+1}`,
                                      onClick: () => {
                                        pt(tt.filter(((tt, pt) => pt !== Lt)))
                                      },
                                      children: (0, rt.jsx)(Kt, {
                                        name: "cross"
                                      })
                                    })]
                                  }, Lt))), (0, rt.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var ht;
                                      pt([...tt, null !== (ht = tt.at(-1)) && void 0 !== ht ? ht : "#ffffff"])
                                    },
                                    children: [(0, rt.jsx)(Kt, {
                                      name: "plus"
                                    }), 0 === tt.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var Gt;
                                const tt = "number" === typeof ht ? ht : Number(null !== (Gt = pt.defaultText) && void 0 !== Gt ? Gt : 0);
                                return (0, rt.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, rt.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: tt,
                                    "aria-label": bt,
                                    onChange: tt => {
                                      Rt(Number(tt.target.value))
                                    }
                                  }), (0, rt.jsx)("output", {
                                    children: tt.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, rt.jsxs)("select", {
                                  value: String(null !== ht && void 0 !== ht ? ht : ""),
                                  "aria-label": bt,
                                  onChange: tt => {
                                    Rt(Ut(tt.target.value))
                                  },
                                  children: [!pt.isRequired && (0, rt.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", pt.defaultText, ")"]
                                  }), At.options.map((tt => (0, rt.jsx)("option", {
                                    value: tt,
                                    children: tt
                                  }, tt)))]
                                });
                              case "icon":
                                return (0, rt.jsx)(oR, {
                                  value: String(null !== ht && void 0 !== ht ? ht : ""),
                                  fontAwesomeIcons: Lt,
                                  onChange: Rt
                                })
                            }
                          }

                          function QR(tt) {
                            let pt;
                            try {
                              pt = JSON.parse(tt)
                            } catch (ht) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${ht.message}`
                              }
                            }
                            return Rh(pt) ? {
                              part: pt,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function YR(tt) {
                            let {
                              parts: pt,
                              index: ht,
                              fontAwesomeIcons: Rt,
                              onChange: At,
                              tV: bt,
                              onClose: Ut
                            } = tt;
                            const Gt = (0, Lt.useContext)(Kp),
                              kt = (0, Lt.useRef)(null),
                              mt = pt[ht],
                              Tt = xp(mt),
                              [Ot, ft] = (0, Lt.useState)((() => JSON.stringify(mt, null, 2))),
                              it = (0, Lt.useMemo)((() => "other" === Tt ? QR(Ot).error : null), [Tt, Ot]);
                            (0, Lt.useEffect)((() => {
                              var tt;
                              null === (tt = kt.current) || void 0 === tt || tt.focus()
                            }), []);
                            const qt = (0, rt.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: tt => {
                                tt.target === tt.currentTarget && Ut()
                              },
                              children: (0, rt.jsxs)("div", {
                                ref: kt,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${ht+1}: ${Np[Tt]}`,
                                tabIndex: -1,
                                onKeyDown: tt => {
                                  "Escape" === tt.key ? (tt.stopPropagation(), Ut()) : "Tab" === tt.key && kt.current && function(tt, pt) {
                                    const ht = Array.from(tt.querySelectorAll(rp.d)),
                                      Lt = ht[0],
                                      Rt = ht.at(-1);
                                    if (!Lt || !Rt) return;
                                    const At = document.activeElement;
                                    !pt.shiftKey || At !== Lt && At !== tt ? pt.shiftKey || At !== Rt || (pt.preventDefault(), Lt.focus()) : (pt.preventDefault(), Rt.focus())
                                  }(kt.current, tt)
                                },
                                children: [(0, rt.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, rt.jsxs)("div", {
                                    children: [(0, rt.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", ht + 1]
                                    }), (0, rt.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Np[Tt]
                                    })]
                                  }), (0, rt.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: Ut,
                                    children: (0, rt.jsx)(Kt, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, rt.jsx)(rR, {
                                  parts: pt,
                                  className: "DocsTextDialogPreview"
                                }), (0, rt.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === Tt ? (0, rt.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, rt.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, rt.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: Ot,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: tt => {
                                        ft(tt.target.value);
                                        const pt = QR(tt.target.value);
                                        null !== pt.part && At(pt.part)
                                      }
                                    }), it && (0, rt.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: it
                                    })]
                                  }) : Vp[Tt].map((tt => {
                                    const pt = zp(mt, tt.path),
                                      ht = tt.isRequired ? JSON.stringify(Ep(mt, tt.path)) === JSON.stringify(mt) : void 0 === pt;
                                    return (0, rt.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, rt.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, rt.jsx)("span", {
                                          children: tt.label
                                        }), (0, rt.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: ht,
                                          "aria-label": `Reset ${tt.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            At(Ep(mt, tt.path))
                                          },
                                          children: [(0, rt.jsx)(Kt, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, rt.jsx)(IR, {
                                        property: tt,
                                        value: pt,
                                        fontAwesomeIcons: Rt,
                                        onChange: pt => {
                                          At(ap(mt, tt.path, pt))
                                        }
                                      }), !tt.isRequired && (0, rt.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", tt.defaultText]
                                      })]
                                    }, tt.path.join("."))
                                  }))
                                }), (0, rt.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, rt.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: bt,
                                    children: [(0, rt.jsx)(Kt, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, rt.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: Ut,
                                    children: "Done"
                                  })]
                                }), (0, rt.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: fR.map((tt => (0, rt.jsx)("option", {
                                    value: tt
                                  }, tt)))
                                })]
                              })
                            });
                            return Gt ? (0, et.createPortal)(qt, Gt) : qt
                          }
                          const BR = [{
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
                            DR = Object.keys(wp);

                          function MR(tt) {
                            let {
                              fontAwesomeIcons: pt
                            } = tt;
                            const [ht, Rt] = (0, Lt.useState)(BR[0].parts), [bt, Ut] = (0, Lt.useState)((() => ph(BR[0].parts))), [Gt, et] = (0, Lt.useState)(null), [kt, mt] = (0, Lt.useState)(!1), [Tt, Ot] = (0, Lt.useState)(null), [ft, it] = (0, Lt.useState)(!1), [qt, ot] = (0, Lt.useState)(null), It = (0, Lt.useRef)(null), Qt = ph(ht);
                            (0, Lt.useLayoutEffect)((() => {
                              var tt;
                              if (!qt) return;
                              const pt = tt => {
                                  var pt;
                                  return null === (pt = It.current) || void 0 === pt ? void 0 : pt.querySelector(`[data-focus-key="${tt}"]`)
                                },
                                ht = pt(qt.key);
                              null === (tt = ht && !ht.disabled ? ht : pt(qt.fallback)) || void 0 === tt || tt.focus(), ot(null)
                            }), [qt]);
                            const Yt = tt => {
                                Rt(tt), Ut(ph(tt)), et(null)
                              },
                              Dt = tt => {
                                Yt(ht.filter(((pt, ht) => ht !== tt))), ot({
                                  key: `edit-${Math.min(tt,ht.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              Mt = (tt, pt) => {
                                const Lt = [...ht],
                                  [Rt] = Lt.splice(tt, 1);
                                Lt.splice(tt + pt, 0, Rt), Yt(Lt);
                                ot({
                                  key: `${pt<0?"up":"down"}-${tt+pt}`,
                                  fallback: `edit-${tt+pt}`
                                })
                              };
                            return (0, rt.jsxs)("section", {
                              ref: It,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, rt.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, rt.jsxs)("div", {
                                  children: [(0, rt.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, rt.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, rt.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: BR.map((tt => (0, rt.jsx)("button", {
                                  type: "button",
                                  className: At()("DocsVariantChip", {
                                    Active: Qt === ph(tt.parts)
                                  }),
                                  onClick: () => {
                                    Yt(tt.parts)
                                  },
                                  children: tt.label
                                }, tt.label)))
                              }), (0, rt.jsx)(rR, {
                                parts: ht,
                                className: "DocsTextEditorPreview"
                              }), (0, rt.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, rt.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, rt.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, rt.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [ht.map(((tt, pt) => {
                                      const Lt = xp(tt);
                                      return (0, rt.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, rt.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${pt}`,
                                          "aria-label": `Edit part ${pt+1}, ${Np[Lt]}`,
                                          onClick: () => {
                                            Ot(pt)
                                          },
                                          children: [(0, rt.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Np[Lt]
                                          }), (0, rt.jsx)(rR, {
                                            parts: [tt],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== Lt && (0, rt.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: Sp(tt)
                                          })]
                                        }), (0, rt.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, rt.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${pt+1} up`,
                                            "data-focus-key": `up-${pt}`,
                                            disabled: 0 === pt,
                                            onClick: () => {
                                              Mt(pt, -1)
                                            },
                                            children: (0, rt.jsx)(Kt, {
                                              name: "chevron-up"
                                            })
                                          }), (0, rt.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${pt+1} down`,
                                            "data-focus-key": `down-${pt}`,
                                            disabled: pt === ht.length - 1,
                                            onClick: () => {
                                              Mt(pt, 1)
                                            },
                                            children: (0, rt.jsx)(Kt, {
                                              name: "chevron-down"
                                            })
                                          }), (0, rt.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${pt+1}`,
                                            onClick: () => {
                                              Dt(pt)
                                            },
                                            children: (0, rt.jsx)(Kt, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, pt)
                                    })), 0 === ht.length && (0, rt.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, rt.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: tt => {
                                      "Escape" === tt.key && ft && (tt.stopPropagation(), it(!1), ot({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, rt.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": ft,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        it(!ft)
                                      },
                                      children: [(0, rt.jsx)(Kt, {
                                        name: "plus"
                                      }), "Add a part", (0, rt.jsx)(Kt, {
                                        name: ft ? "chevron-up" : "chevron-down"
                                      })]
                                    }), ft && (0, rt.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: DR.map((tt => (0, rt.jsx)("li", {
                                        children: (0, rt.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (tt => {
                                              Yt([...ht, wp[tt]]), it(!1), Ot(ht.length)
                                            })(tt)
                                          },
                                          children: Np[tt]
                                        })
                                      }, tt)))
                                    })]
                                  })]
                                }), (0, rt.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, rt.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, rt.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": kt,
                                      onClick: () => {
                                        mt(!kt)
                                      },
                                      children: [(0, rt.jsx)(Kt, {
                                        name: kt ? "check" : "pencil"
                                      }), kt ? "Done" : "Edit"]
                                    })]
                                  }), kt ? (0, rt.jsxs)(rt.Fragment, {
                                    children: [(0, rt.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: bt,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: tt => {
                                        Ut(tt.target.value);
                                        const pt = Ah(tt.target.value);
                                        et(pt.error), pt.parts && Rt(pt.parts)
                                      }
                                    }), Gt && (0, rt.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: Gt
                                    })]
                                  }) : (0, rt.jsx)(Bt, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${Qt})`
                                  })]
                                })]
                              }), null !== Tt && Tt < ht.length && (0, rt.jsx)(YR, {
                                parts: ht,
                                index: Tt,
                                fontAwesomeIcons: pt,
                                onChange: tt => {
                                  ((tt, pt) => {
                                    Yt(ht.map(((ht, Lt) => Lt === tt ? pt : ht)))
                                  })(Tt, tt)
                                },
                                tV: () => {
                                  Dt(Tt), Ot(null)
                                },
                                onClose: () => {
                                  Ot(null), ot({
                                    key: `edit-${Tt}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var CR = ht(7195),
                            jR = ht(7179),
                            lR = ht(7193),
                            XR = ht(7197);
                          const sR = 40,
                            dR = 800,
                            WR = 150,
                            uR = 8e3,
                            PR = 2e3;

                          function gR(tt, pt) {
                            return 12 * Math.log2(pt / tt)
                          }

                          function FR(tt, pt) {
                            return Math.round(tt * 2 ** (pt / 12) * 10) / 10
                          }

                          function nR(tt) {
                            return `${tt} ms`
                          }

                          function vR(tt) {
                            return `${tt} st`
                          }
                          const ZR = [{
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

                          function yR(tt) {
                            let {
                              synth: pt,
                              onChange: ht
                            } = tt;
                            const Lt = (0, CR.l)(pt);
                            return (0, rt.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, rt.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, rt.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, rt.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, rt.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, rt.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, rt.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: CR.g.map((tt => (0, rt.jsx)("button", {
                                      type: "button",
                                      className: At()("DocsVariantChip", {
                                        Active: pt.waveform === tt
                                      }),
                                      "aria-pressed": pt.waveform === tt,
                                      onClick: () => {
                                        ht({
                                          waveform: tt
                                        })
                                      },
                                      children: tt
                                    }, tt)))
                                  })]
                                }), (0, rt.jsx)(tR, {
                                  label: "Pitch",
                                  min: 0,
                                  max: gR(sR, dR),
                                  step: .1,
                                  value: gR(sR, pt.pitchHz),
                                  format: () => `${pt.pitchHz} Hz`,
                                  onChange: tt => {
                                    ht({
                                      pitchHz: FR(sR, tt)
                                    })
                                  }
                                }), (0, rt.jsx)(tR, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: pt.syllableMs,
                                  format: nR,
                                  onChange: tt => {
                                    ht({
                                      syllableMs: tt
                                    })
                                  }
                                }), (0, rt.jsx)(tR, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: pt.volume,
                                  onChange: tt => {
                                    ht({
                                      volume: tt
                                    })
                                  }
                                })]
                              }), (0, rt.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, rt.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, rt.jsx)(tR, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: pt.durationMs,
                                  format: nR,
                                  onChange: tt => {
                                    ht({
                                      durationMs: tt
                                    })
                                  }
                                }), (0, rt.jsx)(tR, {
                                  label: "Fade in",
                                  min: 0,
                                  max: Lt.durationMs,
                                  step: 1,
                                  value: Lt.attackMs,
                                  format: nR,
                                  onChange: tt => {
                                    ht({
                                      attackMs: tt
                                    })
                                  }
                                }), (0, rt.jsx)(tR, {
                                  label: "Fade out",
                                  min: 0,
                                  max: Lt.durationMs - Lt.attackMs,
                                  step: 1,
                                  value: Lt.releaseMs,
                                  format: nR,
                                  onChange: tt => {
                                    ht({
                                      releaseMs: tt
                                    })
                                  }
                                }), (0, rt.jsx)(tR, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: pt.glideSemitones,
                                  format: vR,
                                  onChange: tt => {
                                    ht({
                                      glideSemitones: tt
                                    })
                                  }
                                }), (0, rt.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, rt.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== pt.lowpassHz,
                                    onChange: tt => {
                                      ht({
                                        lowpassHz: tt.target.checked ? PR : null
                                      })
                                    }
                                  }), (0, rt.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== pt.lowpassHz && (0, rt.jsx)(tR, {
                                  label: "Filter",
                                  min: 0,
                                  max: gR(WR, uR),
                                  step: .1,
                                  value: gR(WR, pt.lowpassHz),
                                  format: () => `${pt.lowpassHz} Hz`,
                                  onChange: tt => {
                                    ht({
                                      lowpassHz: FR(WR, tt)
                                    })
                                  }
                                })]
                              }), (0, rt.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, rt.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), ZR.map((tt => {
                                  let {
                                    key: Lt,
                                    label: Rt,
                                    max: At
                                  } = tt;
                                  return (0, rt.jsx)(tR, {
                                    label: Rt,
                                    min: 0,
                                    max: At,
                                    step: .1,
                                    value: pt.intonation[Lt],
                                    format: vR,
                                    onChange: tt => {
                                      ht({
                                        intonation: {
                                          ...pt.intonation,
                                          [Lt]: tt
                                        }
                                      })
                                    }
                                  }, Lt)
                                }))]
                              })]
                            })
                          }
                          const NR = Object.keys(CR.k),
                            wR = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function xR(tt) {
                            var pt;
                            const ht = JSON.stringify((0, CR.l)(tt));
                            return null !== (pt = NR.find((tt => JSON.stringify((0, CR.l)(CR.k[tt])) === ht))) && void 0 !== pt ? pt : null
                          }

                          function HR(tt) {
                            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof tt || null === tt) return JSON.stringify(tt);
                            return `{\n${Object.entries(tt).map((tt=>{let[ht,Lt]=tt;return`${pt}    ${ht}: ${HR(Lt,`${pt}    `)},`})).join("\n")}\n${pt}}`
                          }

                          function VR(tt, pt, ht) {
                            const Lt = xR(tt),
                              Rt = [`    line: ${JSON.stringify(pt)},`];
                            return ht && Rt.push(`    speakerName: ${JSON.stringify(ht)},`), Rt.push("    voice,"), `const voice = ${Lt?JSON.stringify(Lt):HR((0,CR.l)(tt))}\n\napi.setClientOption(playerId, "dialogue", {\n${Rt.join("\n")}\n})`
                          }
                          const cR = 400,
                            zR = 90;
                          let aR = null;

                          function ER(tt, pt, ht) {
                            return aR ??= new AudioContext, aR.resume(), (0, XR.b)(aR, aR.destination, tt, pt, ht, (() => {}))
                          }

                          function SR() {
                            const [tt, pt] = (0, Lt.useState)(CR.k.regular), [ht, Rt] = (0, Lt.useState)(wR[0]), [bt, Ut] = (0, Lt.useState)("Innkeeper"), [Gt, et] = (0, Lt.useState)(0), kt = TL((tt => tt.volume)), mt = (0, Lt.useRef)(null), Tt = (0, Lt.useRef)(0), Ot = (0, Lt.useRef)(0), ft = () => {
                              var tt;
                              null === (tt = mt.current) || void 0 === tt || tt.call(mt), mt.current = null
                            };
                            (0, Lt.useEffect)((() => () => {
                              var tt;
                              null === (tt = mt.current) || void 0 === tt || tt.call(mt), window.clearTimeout(Tt.current)
                            }), []);
                            const it = (0, Lt.useMemo)((() => ({
                                line: ht,
                                speakerName: bt || void 0,
                                voice: tt
                              })), [ht, bt, tt]),
                              qt = (0, Lt.useRef)(it);
                            qt.current = it;
                            const It = xR(tt),
                              Qt = tt => {
                                window.clearTimeout(Tt.current), ft();
                                const {
                                  plan: pt,
                                  synth: ht
                                } = (0, lR.e)(tt);
                                ht && (mt.current = ER(ht, pt.blips, kt)), et((tt => tt + 1))
                              },
                              Yt = VR(tt, ht, bt);
                            return (0, rt.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, rt.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, rt.jsxs)("div", {
                                  children: [(0, rt.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, rt.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, rt.jsx)(ot, {
                                  text: Yt,
                                  label: "Copy code"
                                })]
                              }), (0, rt.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [NR.map((tt => (0, rt.jsx)("button", {
                                  type: "button",
                                  className: At()("DocsVariantChip", {
                                    Active: It === tt
                                  }),
                                  "aria-pressed": It === tt,
                                  onClick: () => {
                                    (tt => {
                                      const ht = CR.k[tt];
                                      pt(ht), Qt({
                                        ...it,
                                        voice: ht
                                      })
                                    })(tt)
                                  },
                                  children: tt
                                }, tt))), !It && (0, rt.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, rt.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, rt.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, rt.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, rt.jsx)(jR.e, {
                                      display: it
                                    }, Gt)
                                  }), (0, rt.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: tt => {
                                      tt.preventDefault(), Qt(it)
                                    },
                                    children: [(0, rt.jsx)("input", {
                                      value: ht,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: tt => {
                                        Rt(tt.target.value)
                                      }
                                    }), (0, rt.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, rt.jsx)(Kt, {
                                        name: "play"
                                      }), (0, rt.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, rt.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: wR.map((tt => (0, rt.jsx)("button", {
                                      type: "button",
                                      className: At()("DocsVariantChip", {
                                        Active: ht === tt
                                      }),
                                      onClick: () => {
                                        var pt;
                                        Rt(pt = tt), Qt({
                                          ...it,
                                          line: pt
                                        })
                                      },
                                      children: tt
                                    }, tt)))
                                  }), (0, rt.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, rt.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, rt.jsx)("input", {
                                      value: bt,
                                      placeholder: "No name",
                                      onChange: tt => {
                                        Ut(tt.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, rt.jsx)(yR, {
                                  synth: tt,
                                  onChange: ht => {
                                    const Lt = {
                                      ...tt,
                                      ...ht
                                    };
                                    pt(Lt);
                                    const Rt = {
                                        ...it,
                                        voice: Lt
                                      },
                                      At = performance.now();
                                    if (At - Ot.current >= zR) {
                                      Ot.current = At, ft();
                                      const tt = (0, lR.e)(Rt).plan.blips[0];
                                      tt && (mt.current = ER((0, CR.l)(Lt), [{
                                        ...tt,
                                        atMs: 0
                                      }], kt))
                                    }
                                    window.clearTimeout(Tt.current), Tt.current = window.setTimeout((() => {
                                      Qt(qt.current)
                                    }), cR)
                                  }
                                })]
                              }), (0, rt.jsx)(Bt, {
                                code: Yt,
                                lang: "ts"
                              })]
                            })
                          }
                          var JR = ht(7212);
                          const tA = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            pA = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            hA = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${pA}`, "g"), JR.l],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, JR.l]
                            ];

                          function LA(tt) {
                            return `${tt.pageId}#${tt.anchor}`
                          }
                          let RA, AA, bA;

                          function UA(tt) {
                            const pt = (0, Dt.j)(tt),
                              ht = new Set;
                            for (const [, , Lt] of pt.matchAll(Dt.e)) {
                              const tt = Lt.startsWith("#") ? Nt(Lt) : null,
                                pt = tt ? LA({
                                  pageId: tt.page.id,
                                  anchor: tt.anchor
                                }) : null;
                              null !== pt && (RA || (RA = new Set(gt.flatMap((tt => lt(tt.layout) ? Zt(tt).sections.map((pt => LA({
                                pageId: tt.id,
                                anchor: pt.heading.anchor
                              }))) : [])))), RA).has(pt) && ht.add(pt)
                            }
                            for (const [, , Lt] of pt.matchAll(tA)) {
                              const tt = Op(Lt);
                              tt && ht.add(LA(tt))
                            }
                            return ht
                          }

                          function GA(tt, pt) {
                            const ht = new Set,
                              Lt = function(tt) {
                                return tt.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(tt);
                            for (const [, Rt] of Lt.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) ht.add(Rt);
                            for (const [Rt, At] of hA)
                              for (const [, tt] of(0, JR.g)(Lt, Rt, At)) pt.has(tt) && ht.add(tt);
                            return ht
                          }

                          function eA(tt, pt, ht, Lt) {
                            const Rt = tt.get(pt);
                            Rt ? !Lt && Rt.some((tt => tt.pageId === ht.pageId)) || Rt.push(ht) : tt.set(pt, [ht])
                          }
                          const kA = /^[A-Za-z_$][\w$]*$/;

                          function mA(tt) {
                            return kA.test(tt.name) ? tt.name : "options"
                          }

                          function TA(tt, pt) {
                            const ht = tt.params.map(mA).join(", ");
                            return pt ? `${tt.name} = (${ht}) => {\n\t\n}` : `api.${tt.name}(${ht})`
                          }

                          function OA(tt) {
                            let {
                              method: pt,
                              isCallback: ht
                            } = tt;
                            return (0, rt.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, rt.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [ht ? (0, rt.jsxs)(rt.Fragment, {
                                  children: [(0, rt.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: pt.name
                                  }), (0, rt.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, rt.jsxs)(rt.Fragment, {
                                  children: [(0, rt.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, rt.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: pt.name
                                  }), (0, rt.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), pt.params.map(((tt, ht) => (0, rt.jsxs)(Lt.Fragment, {
                                  children: [ht > 0 && (0, rt.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, rt.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${pt.name}-${mA(tt)}`,
                                    children: tt.name
                                  })]
                                }, tt.name))), (0, rt.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: ht ? ") => " : ")"
                                }), ht && !pt.returns && (0, rt.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), pt.returns && pt.returns.type && (0, rt.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!ht && (0, rt.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, rt.jsx)(jp, {
                                  type: pt.returns.type
                                })]
                              })]
                            })
                          }

                          function rA(tt) {
                            let {
                              title: pt,
                              references: ht
                            } = tt;
                            const Rt = (0, Lt.useContext)(fp);
                            return (0, rt.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, rt.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: pt
                              }), ht.map((tt => (0, rt.jsx)(bt.c, {
                                to: xt(Rt, nt(tt.pageId), tt.anchor),
                                children: tt.label
                              }, `${tt.pageId}#${tt.anchor}`)))]
                            })
                          }

                          function fA(tt) {
                            var pt, ht;
                            let {
                              pageId: Lt,
                              anchor: Rt
                            } = tt;
                            const At = LA({
                                pageId: Lt,
                                anchor: Rt
                              }),
                              bt = null !== (pt = function() {
                                if (!bA) {
                                  bA = new Map;
                                  const Lt = new Set(gt.filter((tt => "callbacks" === tt.layout)).flatMap((tt => Zt(tt).sections.map((tt => tt.heading.text)))));
                                  for (const Rt of gt)
                                    if ("article" === Rt.layout || "snippets" === Rt.layout)
                                      for (const At of (0, Dt.y)(Zt(Rt)))
                                        for (const {
                                            code: bt
                                          }
                                          of(0, Dt.n)(At.blocks))
                                          for (const Ut of GA(bt, Lt)) {
                                            const Lt = Tp().get(Ut);
                                            if (Lt) {
                                              var tt, pt, ht;
                                              const bt = {
                                                pageId: Rt.id,
                                                anchor: null !== (tt = null === (pt = At.heading) || void 0 === pt ? void 0 : pt.anchor) && void 0 !== tt ? tt : "",
                                                label: null !== (ht = Rt.navTitle) && void 0 !== ht ? ht : Rt.title
                                              };
                                              eA(bA, LA(Lt), bt, !1)
                                            }
                                          }
                                }
                                return bA
                              }().get(At)) && void 0 !== pt ? pt : [],
                              Ut = null !== (ht = function() {
                                if (!AA) {
                                  AA = new Map;
                                  const tt = nt("changelog");
                                  for (const pt of Zt(tt).sections) {
                                    const ht = new Set(pt.blocks.flatMap((tt => [...UA(tt)])));
                                    for (const Lt of ht) {
                                      const ht = {
                                        pageId: tt.id,
                                        anchor: pt.heading.anchor,
                                        label: pt.heading.text
                                      };
                                      eA(AA, Lt, ht, !0)
                                    }
                                  }
                                }
                                return AA
                              }().get(At)) && void 0 !== ht ? ht : [];
                            return 0 === bt.length && 0 === Ut.length ? null : (0, rt.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [bt.length > 0 && (0, rt.jsx)(rA, {
                                title: "Used in",
                                references: bt
                              }), Ut.length > 0 && (0, rt.jsx)(rA, {
                                title: "Changelog",
                                references: Ut
                              })]
                            })
                          }

                          function KA(tt) {
                            let {
                              method: pt,
                              pageId: ht,
                              anchor: Lt,
                              isCallback: Rt
                            } = tt;
                            const At = Rt ? void 0 : Gp().get(pt.name),
                              bt = pt.description.length > 0 || null === At || void 0 === At || !At.description ? pt.description : (0, Dt.F)(At.description);
                            return (0, rt.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, rt.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, rt.jsx)(mh, {
                                  level: 2,
                                  text: pt.name,
                                  anchor: Lt,
                                  className: "DocsCardTitle"
                                }), (0, rt.jsx)(ot, {
                                  text: TA(pt, Rt),
                                  label: Rt ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, rt.jsx)(OA, {
                                method: pt,
                                isCallback: Rt
                              }), At && null !== At.deprecation && (0, rt.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, rt.jsx)("strong", {
                                  children: "Deprecated"
                                }), At.deprecation && (0, rt.jsxs)(rt.Fragment, {
                                  children: [": ", (0, rt.jsx)(Dp, {
                                    text: (Ut = At.deprecation, (0, JR.v)(Ut, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, JR.k)("`\\w"), (tt => {
                                      let [pt] = tt;
                                      return Tp().has(pt) ? `\`${pt}\`` : pt
                                    })))
                                  })]
                                })]
                              }), bt.length > 0 && (0, rt.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, rt.jsx)(fh, {
                                  blocks: bt
                                })
                              }), pt.params.length > 0 && (0, rt.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, rt.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, rt.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: pt.params.map((tt => (0, rt.jsxs)("div", {
                                    id: `${pt.name}-${mA(tt)}`,
                                    className: "DocsParam",
                                    children: [(0, rt.jsxs)("dt", {
                                      children: [(0, rt.jsx)("code", {
                                        className: "DocsParamName",
                                        children: tt.name
                                      }), (0, rt.jsx)(jp, {
                                        type: tt.type
                                      })]
                                    }), tt.description && (0, rt.jsx)("dd", {
                                      children: (0, rt.jsx)(Dp, {
                                        text: tt.description
                                      })
                                    })]
                                  }, tt.name)))
                                })]
                              }), pt.returns && (pt.returns.type || pt.returns.description.length > 0) && (0, rt.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, rt.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, rt.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [pt.returns.type && (0, rt.jsx)(jp, {
                                    type: pt.returns.type
                                  }), pt.returns.description.length > 0 && (0, rt.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, rt.jsx)(fh, {
                                      blocks: pt.returns.description
                                    })
                                  })]
                                })]
                              }), (0, rt.jsx)(fA, {
                                pageId: ht,
                                anchor: Lt
                              })]
                            });
                            var Ut
                          }

                          function iA(tt) {
                            var pt;
                            return null !== tt.defaultValue && "undefined" !== tt.defaultValue ? tt.defaultValue : null !== (pt = tt.example) && void 0 !== pt ? pt : "value"
                          }

                          function qA(tt) {
                            let {
                              setting: pt,
                              pageId: ht,
                              anchor: Lt,
                              setterSnippet: Rt
                            } = tt;
                            const At = null === pt.defaultValue ? null : op(pt.defaultValue);
                            return (0, rt.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, rt.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, rt.jsx)(mh, {
                                  level: 2,
                                  text: pt.name,
                                  anchor: Lt,
                                  className: "DocsCardTitle"
                                }), (0, rt.jsx)(ot, {
                                  text: Rt(pt.name, iA(pt)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, rt.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, rt.jsxs)("div", {
                                  children: [(0, rt.jsx)("dt", {
                                    children: "Type"
                                  }), (0, rt.jsx)("dd", {
                                    children: (0, rt.jsx)(jp, {
                                      type: pt.type
                                    })
                                  })]
                                }), null !== pt.defaultValue && (0, rt.jsxs)("div", {
                                  children: [(0, rt.jsx)("dt", {
                                    children: "Default"
                                  }), (0, rt.jsx)("dd", {
                                    children: (0, rt.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [At && (0, rt.jsx)(Ip, {
                                        colour: At
                                      }), pt.defaultValue]
                                    })
                                  })]
                                }), null !== pt.example && (0, rt.jsxs)("div", {
                                  children: [(0, rt.jsx)("dt", {
                                    children: "Example"
                                  }), (0, rt.jsx)("dd", {
                                    children: (0, rt.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: pt.example
                                    })
                                  })]
                                })]
                              }), pt.description.length > 0 && (0, rt.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, rt.jsx)(fh, {
                                  blocks: pt.description
                                })
                              }), (0, rt.jsx)(fA, {
                                pageId: ht,
                                anchor: Lt
                              })]
                            })
                          }

                          function oA(tt) {
                            let {
                              section: pt
                            } = tt;
                            return (0, rt.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, rt.jsx)(mh, {
                                level: 2,
                                text: pt.heading.text,
                                anchor: pt.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, rt.jsx)("div", {
                                className: "DocsProse",
                                children: (0, rt.jsx)(fh, {
                                  blocks: pt.blocks
                                })
                              })]
                            })
                          }

                          function IA(tt) {
                            let {
                              section: pt
                            } = tt;
                            return (0, rt.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, rt.jsx)(mh, {
                                level: pt.heading.level,
                                text: pt.heading.text,
                                anchor: pt.heading.anchor
                              }), (0, rt.jsx)(fh, {
                                blocks: pt.blocks
                              })]
                            })
                          }
                          const QA = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function YA(tt) {
                            let {
                              page: pt,
                              section: ht
                            } = tt;
                            if ("methods" === pt.layout || "callbacks" === pt.layout) return (0, rt.jsx)(KA, {
                              method: Mh(ht),
                              pageId: pt.id,
                              anchor: ht.heading.anchor,
                              isCallback: "callbacks" === pt.layout
                            });
                            if ("settings" === pt.layout) {
                              const tt = function(tt) {
                                const pt = {
                                  name: tt.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const Lt of tt.blocks) {
                                  var ht;
                                  if (Dh(Lt)) continue;
                                  const tt = "paragraph" === Lt.kind ? Lt.text.match(Ch) : null;
                                  if (!tt) {
                                    pt.description.push(Lt);
                                    continue
                                  }
                                  const Rt = null !== (ht = Bh(tt[2])) && void 0 !== ht ? ht : tt[2];
                                  "Type" === tt[1] ? pt.type = Rt : "Default" === tt[1] ? pt.defaultValue = Rt : "" !== Rt && (pt.example = Rt)
                                }
                                return pt.type ? pt : null
                              }(ht);
                              if (tt) return (0, rt.jsx)(qA, {
                                setting: tt,
                                pageId: pt.id,
                                anchor: ht.heading.anchor,
                                setterSnippet: pt.setterSnippet
                              })
                            }
                            return "snippets" === pt.layout ? (0, rt.jsx)(oA, {
                              section: ht
                            }) : "changelog" === pt.layout ? (0, rt.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, rt.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, rt.jsx)(mh, {
                                  level: 2,
                                  text: ht.heading.text,
                                  anchor: ht.heading.anchor
                                })
                              }), (0, rt.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, rt.jsx)(fh, {
                                  blocks: jh(ht.blocks)
                                })
                              })]
                            }) : pt.gallery ? (0, rt.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, rt.jsx)(mh, {
                                level: ht.heading.level,
                                text: ht.heading.text,
                                anchor: ht.heading.anchor
                              }), (0, rt.jsx)(lL, {
                                kind: pt.gallery,
                                content: Zt(pt),
                                blocks: ht.blocks
                              })]
                            }) : (0, rt.jsx)(IA, {
                              section: ht
                            })
                          }

                          function BA(tt) {
                            let {
                              page: pt,
                              onTocChange: ht
                            } = tt;
                            const Rt = Zt(pt),
                              [At, bt] = (0, Lt.useState)(""),
                              Ut = "article" !== pt.layout,
                              Gt = qh(pt.gallery) ? pt.gallery : null,
                              et = null !== Gt,
                              kt = At.trim().toLowerCase(),
                              mt = (0, Lt.useRef)(null),
                              Tt = (0, Lt.useCallback)((tt => {
                                var pt;
                                null === (pt = mt.current) || void 0 === pt || pt.preview(tt)
                              }), []),
                              Ot = (0, Lt.useMemo)((() => {
                                if (!pt.hasParticlePlayground) return [];
                                const tt = dh(Rt.intro).find((tt => "names" === tt.kind && !tt.names.some((tt => null !== yh(tt.name)))));
                                return "names" === (null === tt || void 0 === tt ? void 0 : tt.kind) ? tt.names.map((tt => tt.name)) : []
                              }), [pt, Rt]),
                              ft = (0, Lt.useMemo)((() => {
                                if (!pt.hasTextPlayground) return [];
                                const tt = Rt.sections.flatMap((tt => tt.blocks.flatMap((tt => {
                                  var pt;
                                  return (null !== (pt = sh(tt)) && void 0 !== pt ? pt : []).flatMap((tt => yp(tt.name) ? [tt.name] : []))
                                }))));
                                return [...new Set(tt)]
                              }), [pt, Rt]),
                              Kt = (0, Lt.useMemo)((() => kt ? Rt.sections.filter((tt => function(tt, pt) {
                                return !!tt.heading.text.toLowerCase().includes(pt) || tt.blocks.some((tt => (0, Dt.j)(tt).toLowerCase().includes(pt)))
                              }(tt, kt))) : Rt.sections), [Rt, kt]),
                              it = (0, Lt.useMemo)((() => function(tt, pt) {
                                return "article" !== tt.layout ? pt.map((tt => ({
                                  anchor: tt.heading.anchor,
                                  text: tt.heading.text,
                                  level: 2
                                }))) : pt.flatMap((tt => {
                                  const pt = tt.blocks.flatMap((tt => "heading" === tt.kind && 3 === tt.level ? [{
                                    anchor: tt.anchor,
                                    text: tt.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: tt.heading.anchor,
                                    text: tt.heading.text,
                                    level: 2
                                  }, ...pt]
                                }))
                              }(pt, Kt)), [pt, Kt]);
                            return (0, Lt.useEffect)((() => {
                              ht(it)
                            }), [it, ht]), (0, rt.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, rt.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, rt.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: Rt.title || pt.title
                                }), (0, rt.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: pt.summary
                                }), (0, rt.jsx)(EL, {
                                  page: pt
                                }), Ut && (0, rt.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, rt.jsxs)("span", {
                                    children: [(0, rt.jsx)("strong", {
                                      children: Rt.sections.length
                                    }), " ", QA[pt.layout]]
                                  })
                                })]
                              }), "" === pt.slug && (0, rt.jsx)(sL, {}), Gt && (0, rt.jsx)(PL, {
                                kind: Gt
                              }, Gt), pt.hasParticlePlayground && (0, rt.jsx)(eR, {
                                ref: mt,
                                textures: Ot
                              }), !et && Rt.intro.length > 0 && (0, rt.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: pt.gallery ? (0, rt.jsx)(oL.Provider, {
                                  value: pt.hasParticlePlayground ? Tt : null,
                                  children: (0, rt.jsx)(lL, {
                                    kind: pt.gallery,
                                    content: Rt,
                                    blocks: Rt.intro
                                  })
                                }) : (0, rt.jsx)(fh, {
                                  blocks: jh(Rt.intro)
                                })
                              }), pt.hasTextPlayground && (0, rt.jsx)(MR, {
                                fontAwesomeIcons: ft
                              }), pt.hasVoicePlayground && (0, rt.jsx)(SR, {}), pt.childPageIds && (0, rt.jsx)(sL, {
                                cards: pt.childPageIds.map((tt => ({
                                  pageId: tt
                                }))),
                                label: pt.title
                              }), Ut && (0, rt.jsx)(Qh, {
                                className: "DocsFilterBar",
                                value: At,
                                placeholder: `Filter ${Rt.sections.length} ${QA[pt.layout]}\u2026`,
                                label: `Filter ${QA[pt.layout]}`,
                                onChange: bt,
                                count: kt ? {
                                  visible: Kt.length,
                                  total: Rt.sections.length
                                } : null
                              }), !et && (0, rt.jsxs)("div", {
                                className: `DocsSections Layout-${pt.layout}`,
                                children: [Kt.map((tt => (0, rt.jsx)(YA, {
                                  page: pt,
                                  section: tt
                                }, tt.heading.anchor))), 0 === Kt.length && (0, rt.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", QA[pt.layout], " match \u201c", At, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const DA = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function MA(tt) {
                            let {
                              entry: pt,
                              isActive: ht,
                              onNavigate: Lt,
                              label: Rt,
                              children: bt
                            } = tt;
                            return (0, rt.jsx)("a", {
                              href: `#${pt.anchor}`,
                              "aria-label": Rt,
                              className: At()(`Level${pt.level}`, {
                                Active: ht
                              }),
                              "aria-current": ht ? "location" : void 0,
                              onClick: tt => {
                                tt.preventDefault(), Lt(pt.anchor)
                              },
                              children: bt
                            })
                          }

                          function CA(tt) {
                            let {
                              toc: pt,
                              activeAnchor: ht,
                              onNavigate: Rt
                            } = tt;
                            const bt = Math.max(0, pt.findIndex((tt => tt.anchor === ht))),
                              Ut = (0, Lt.useRef)(null),
                              Gt = (0, Lt.useRef)(!1);
                            (0, Lt.useEffect)((() => {
                              var tt, ht;
                              const Lt = null === (tt = Ut.current) || void 0 === tt ? void 0 : tt.closest(".DocsToc"),
                                Rt = null === (ht = Ut.current) || void 0 === ht ? void 0 : ht.querySelector(".DocsTimelineNotch.Active");
                              if (!Lt || !Rt) return;
                              let At = 0;
                              if (bt === pt.length - 1) At = Lt.scrollHeight;
                              else if (bt > 0) {
                                const tt = Lt.getBoundingClientRect(),
                                  pt = Rt.getBoundingClientRect();
                                At = Lt.scrollTop + pt.top + pt.height / 2 - (tt.top + Lt.clientHeight / 2)
                              }
                              Lt.scrollTo({
                                top: At,
                                behavior: Gt.current ? "smooth" : "auto"
                              }), Gt.current = !0
                            }), [bt, pt.length]);
                            const et = [];
                            return pt.forEach(((tt, pt) => {
                              var ht, Lt, Rt;
                              const At = function(tt) {
                                  const pt = tt.trim().match(DA);
                                  return pt ? {
                                    day: pt[1],
                                    month: `${pt[2]} ${pt[3]}`
                                  } : null
                                }(tt.text),
                                bt = null !== (ht = null === At || void 0 === At ? void 0 : At.month) && void 0 !== ht ? ht : null;
                              null !== bt && (null === (Lt = et.at(-1)) || void 0 === Lt ? void 0 : Lt.month) === bt || et.push({
                                month: bt,
                                entries: []
                              }), et.at(-1).entries.push({
                                entry: tt,
                                day: null !== (Rt = null === At || void 0 === At ? void 0 : At.day) && void 0 !== Rt ? Rt : null,
                                index: pt
                              })
                            })), (0, rt.jsx)("ol", {
                              ref: Ut,
                              className: "DocsTimeline",
                              children: et.map((tt => {
                                let {
                                  month: pt,
                                  entries: ht
                                } = tt;
                                return (0, rt.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [pt && (0, rt.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: pt
                                  }), (0, rt.jsx)("ol", {
                                    children: ht.map((tt => {
                                      let {
                                        entry: pt,
                                        day: ht,
                                        index: Lt
                                      } = tt;
                                      return (0, rt.jsx)("li", {
                                        className: At()("DocsTimelineNotch", {
                                          Passed: Lt < bt,
                                          Active: Lt === bt
                                        }),
                                        children: (0, rt.jsx)(MA, {
                                          entry: pt,
                                          isActive: Lt === bt,
                                          onNavigate: Rt,
                                          label: pt.text,
                                          children: (0, rt.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== ht && void 0 !== ht ? ht : pt.text
                                          })
                                        })
                                      }, pt.anchor)
                                    }))
                                  })]
                                }, ht[0].entry.anchor)
                              }))
                            })
                          }

                          function jA(tt) {
                            let {
                              isChangelog: pt,
                              toc: ht,
                              activeAnchor: Lt,
                              onNavigate: Rt
                            } = tt;
                            return 0 === ht.length ? null : (0, rt.jsxs)(rt.Fragment, {
                              children: [(0, rt.jsx)("div", {
                                className: "DocsTocTitle",
                                children: pt ? "Updates" : "On this page"
                              }), pt ? (0, rt.jsx)(CA, {
                                toc: ht,
                                activeAnchor: Lt,
                                onNavigate: Rt
                              }) : (0, rt.jsx)("ul", {
                                children: ht.map((tt => (0, rt.jsx)("li", {
                                  children: (0, rt.jsx)(MA, {
                                    entry: tt,
                                    isActive: tt.anchor === Lt,
                                    onNavigate: Rt,
                                    children: tt.text.replace(/`/g, "")
                                  })
                                }, tt.anchor)))
                              })]
                            })
                          }
                          const lA = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            XA = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            sA = 20,
                            dA = 10,
                            WA = 40,
                            uA = 120;
                          let PA;

                          function gA(tt) {
                            const pt = tt.gallery;
                            if (!pt) return [];
                            if (qh(pt)) return function(tt) {
                              return Ih(tt).entries.map((tt => tt.name))
                            }(pt).map((ht => ({
                              page: tt,
                              anchor: uh(pt, ht),
                              title: ht,
                              kind: XA[pt],
                              text: "",
                              listedUnder: tt.title
                            })));
                            const ht = Zt(tt);
                            return (0, Dt.y)(ht).flatMap((Lt => {
                              const Rt = Lt.heading ? `${tt.title} \u203a ${Lt.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : tt.title;
                              return gh(pt, ht, Lt.blocks).flatMap((ht => "names" !== ht.kind ? [] : ht.names.map((Lt => {
                                const At = ht.isSongs ? "Song" : XA[pt];
                                return {
                                  page: tt,
                                  anchor: Lt.anchor,
                                  title: Lt.name,
                                  kind: At,
                                  text: "",
                                  listedUnder: Rt
                                }
                              }))))
                            }))
                          }

                          function FA(tt, pt, ht) {
                            const Lt = tt.title.toLowerCase();
                            let Rt = 0;
                            if (Lt === pt) Rt = 100;
                            else if (Lt.startsWith(pt)) Rt = 80;
                            else if (Lt.includes(pt)) Rt = 60;
                            else if (ht.every((tt => Lt.includes(tt)))) Rt = 45;
                            else {
                              if (!tt.text.toLowerCase().includes(pt)) return 0;
                              Rt = 20
                            }
                            return Rt - Math.min(Lt.length / 10, 9) + ("Page" === tt.kind ? 8 : "Method" === tt.kind ? 3 : 0) - (tt.listedUnder ? sA : 0)
                          }

                          function nA(tt, pt) {
                            const ht = tt.toLowerCase().indexOf(pt),
                              Lt = Math.max(0, ht - uA / 3);
                            return `${Lt>0?"\u2026":""}${tt.slice(Lt,Lt+uA)}${Lt+uA<tt.length?"\u2026":""}`
                          }

                          function vA(tt) {
                            let {
                              text: pt,
                              query: ht
                            } = tt;
                            const Lt = ht ? pt.toLowerCase().indexOf(ht) : -1;
                            return -1 === Lt ? (0, rt.jsx)(rt.Fragment, {
                              children: pt
                            }) : (0, rt.jsxs)(rt.Fragment, {
                              children: [pt.slice(0, Lt), (0, rt.jsx)("mark", {
                                children: pt.slice(Lt, Lt + ht.length)
                              }), pt.slice(Lt + ht.length)]
                            })
                          }

                          function ZA(tt) {
                            let {
                              basePath: pt,
                              onClose: ht
                            } = tt;
                            const Rt = (0, Ut.q)(),
                              [bt, Gt] = (0, Lt.useState)(""),
                              [et, kt] = (0, Lt.useState)(0),
                              mt = (0, Lt.useRef)(null),
                              Tt = (0, Lt.useRef)(null),
                              Ot = bt.trim().toLowerCase(),
                              ft = (0, Lt.useMemo)((() => {
                                const tt = (PA || (PA = gt.flatMap((tt => {
                                  const pt = Zt(tt);
                                  return [{
                                    page: tt,
                                    anchor: "",
                                    title: tt.title,
                                    kind: "Page",
                                    text: tt.summary
                                  }, ...pt.sections.flatMap((pt => {
                                    const ht = pt.blocks.filter((tt => "paragraph" === tt.kind)).map(Dt.j).join(" ").replace(/[`*]/g, ""),
                                      Lt = {
                                        page: tt,
                                        anchor: pt.heading.anchor,
                                        title: pt.heading.text.replace(/`/g, ""),
                                        kind: lA[tt.layout],
                                        text: ht
                                      },
                                      Rt = pt.blocks.flatMap((pt => "article" === tt.layout && "heading" === pt.kind && 3 === pt.level ? [{
                                        page: tt,
                                        anchor: pt.anchor,
                                        title: pt.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: Lt.title
                                      }] : []));
                                    return [Lt, ...Rt]
                                  })), ...gA(tt)]
                                }))), PA);
                                if (!Ot) return tt.filter((tt => "Page" === tt.kind));
                                const pt = Ot.split(/\s+/);
                                let ht = 0;
                                return tt.map((tt => ({
                                  entry: tt,
                                  score: FA(tt, Ot, pt)
                                }))).filter((tt => tt.score > 0)).sort(((tt, pt) => pt.score - tt.score)).filter((tt => !tt.entry.listedUnder || (ht++, ht <= dA))).slice(0, WA).map((tt => tt.entry))
                              }), [Ot]);
                            (0, Lt.useEffect)((() => {
                              kt(0)
                            }), [Ot]), (0, Lt.useEffect)((() => {
                              const tt = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === tt || void 0 === tt || tt.focus()
                              }
                            }), []), (0, Lt.useEffect)((() => {
                              var tt, pt;
                              null === (tt = mt.current) || void 0 === tt || null === (pt = tt.querySelector(".Active")) || void 0 === pt || pt.scrollIntoView({
                                block: "nearest"
                              })
                            }), [et]);
                            const it = tt => {
                              Rt(xt(pt, tt.page, tt.anchor)), ht()
                            };
                            return (0, rt.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: tt => {
                                tt.target === tt.currentTarget && ht()
                              },
                              children: (0, rt.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: tt => {
                                  tt.target !== Tt.current && tt.preventDefault()
                                },
                                onKeyDown: tt => {
                                  if ("Escape" === tt.key) ht();
                                  else if ("Tab" === tt.key) {
                                    var pt;
                                    tt.preventDefault(), null === (pt = Tt.current) || void 0 === pt || pt.focus()
                                  }
                                },
                                children: [(0, rt.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, rt.jsx)(Kt, {
                                    name: "magnifying-glass"
                                  }), (0, rt.jsx)("input", {
                                    ref: Tt,
                                    autoFocus: !0,
                                    value: bt,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": ft.length > 0 ? `DocsSearchResult-${et}` : void 0,
                                    onChange: tt => {
                                      Gt(tt.target.value)
                                    },
                                    onKeyDown: tt => {
                                      if ("ArrowDown" === tt.key || "ArrowUp" === tt.key) {
                                        tt.preventDefault();
                                        const pt = "ArrowDown" === tt.key ? 1 : -1;
                                        kt((et + pt + ft.length) % Math.max(ft.length, 1))
                                      } else "Enter" === tt.key && ft[et] && it(ft[et])
                                    }
                                  }), (0, rt.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, rt.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: mt,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!Ot && (0, rt.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), ft.map(((tt, pt) => {
                                    var ht;
                                    return (0, rt.jsxs)("li", {
                                      id: `DocsSearchResult-${pt}`,
                                      role: "option",
                                      "aria-selected": pt === et,
                                      className: At()("DocsSearchResult", {
                                        Active: pt === et
                                      }),
                                      onMouseMove: () => {
                                        kt(pt)
                                      },
                                      onClick: () => {
                                        it(tt)
                                      },
                                      children: [(0, rt.jsx)(Kt, {
                                        name: tt.page.icon
                                      }), (0, rt.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, rt.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, rt.jsx)(vA, {
                                            text: tt.title,
                                            query: Ot
                                          })
                                        }), tt.text && (0, rt.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, rt.jsx)(vA, {
                                            text: nA(tt.text, Ot),
                                            query: Ot
                                          })
                                        })]
                                      }), (0, rt.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === tt.kind ? "Page" : null !== (ht = tt.listedUnder) && void 0 !== ht ? ht : `${tt.kind} \xb7 ${tt.page.title}`
                                      })]
                                    }, `${tt.page.id}#${tt.anchor}`)
                                  })), Ot && 0 === ft.length && (0, rt.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", bt, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function yA(tt, pt) {
                            if (pt < 10) return `${tt.toFixed(1)}s`;
                            const ht = Math.floor(tt);
                            return `${Math.floor(ht/60)}:${String(ht%60).padStart(2,"0")}`
                          }

                          function NA() {
                            const tt = TL((tt => tt.track)),
                              pt = TL((tt => tt.volume)),
                              [ht, Rt] = (0, Lt.useState)(0),
                              bt = (0, Lt.useRef)(LL);
                            if ((0, Lt.useEffect)((() => {
                                if (!tt) return;
                                if (Rt(KL()), "playing" !== tt.status) return;
                                let pt = 0;
                                const ht = () => {
                                  Rt(KL()), pt = requestAnimationFrame(ht)
                                };
                                return pt = requestAnimationFrame(ht), () => {
                                  cancelAnimationFrame(pt)
                                }
                              }), [tt]), !tt) return null;
                            const Ut = "paused" !== tt.status,
                              Gt = Math.min(ht, tt.duration);
                            return (0, rt.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, rt.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, rt.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": Ut ? `Pause ${tt.name}` : `Play ${tt.name}`,
                                  onClick: fL,
                                  children: (0, rt.jsx)(Kt, {
                                    name: Ut ? "pause" : "play"
                                  })
                                }), (0, rt.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, rt.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, rt.jsx)("code", {
                                      children: tt.name
                                    }), (0, rt.jsx)("span", {
                                      children: tt.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, rt.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, rt.jsx)("span", {
                                      children: yA(Gt, tt.duration)
                                    }), (0, rt.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: tt.duration || 1,
                                      step: .01,
                                      value: Gt,
                                      disabled: 0 === tt.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${yA(Gt,tt.duration)} of ${yA(tt.duration,tt.duration)}`,
                                      onChange: tt => {
                                        const pt = Number(tt.target.value);
                                        ! function(tt) {
                                          var pt;
                                          GL = tt, null === (pt = bL) || void 0 === pt || pt.seek(tt)
                                        }(pt), Rt(pt)
                                      }
                                    }), (0, rt.jsx)("span", {
                                      children: tt.duration > 0 ? yA(tt.duration, tt.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, rt.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, rt.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === pt ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === pt ? iL(bt.current) : (bt.current = pt, iL(0))
                                    },
                                    children: (0, rt.jsx)(Kt, {
                                      name: "volume",
                                      className: At()({
                                        Muted: 0 === pt
                                      })
                                    })
                                  }), (0, rt.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: pt,
                                    "aria-label": "Volume",
                                    onChange: tt => {
                                      iL(Number(tt.target.value))
                                    }
                                  })]
                                }), (0, rt.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var pt;
                                    null === (pt = document.querySelector(`[data-docs-track="${CSS.escape(RL(tt.name,tt.isSong))}"]`)) || void 0 === pt || pt.focus(), qL()
                                  },
                                  children: (0, rt.jsx)(Kt, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var wA = ht(39);
                          const xA = "docsTheme",
                            HA = window.matchMedia("(prefers-color-scheme: light)");

                          function VA(tt) {
                            let {
                              theme: pt,
                              onChange: ht
                            } = tt;
                            const Lt = "dark" === pt ? "light" : "dark";
                            return (0, rt.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${Lt} theme`,
                              title: `Switch to ${Lt} theme`,
                              onClick: () => {
                                ht(Lt)
                              },
                              children: (0, rt.jsx)(Kt, {
                                name: "dark" === pt ? "moon" : "sun"
                              })
                            })
                          }
                          const cA = "https://github.com/Bloxdy/code-api",
                            zA = "https://discord.gg/playbloxd",
                            aA = 180,
                            EA = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function SA(tt) {
                            let {
                              basePath: pt,
                              activePageId: ht,
                              onNavigate: Lt
                            } = tt;
                            return (0, rt.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: Ft.map((tt => (0, rt.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, rt.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: tt.title
                                }), tt.pageIds.map((tt => {
                                  var Rt;
                                  const Ut = nt(tt);
                                  return (0, rt.jsxs)(bt.c, {
                                    to: xt(pt, Ut),
                                    className: At()("DocsNavLink", {
                                      Active: Ut.id === ht
                                    }),
                                    "aria-current": Ut.id === ht ? "page" : void 0,
                                    onClick: Lt,
                                    children: [(0, rt.jsx)(Kt, {
                                      name: Ut.icon
                                    }), (0, rt.jsx)("span", {
                                      children: null !== (Rt = Ut.navTitle) && void 0 !== Rt ? Rt : Ut.title
                                    })]
                                  }, Ut.id)
                                }))]
                              }, tt.title)))
                            })
                          }

                          function JA(tt) {
                            let {
                              basePath: pt,
                              pageId: ht
                            } = tt;
                            const Lt = Ft.flatMap((tt => tt.pageIds)),
                              Rt = Lt.indexOf(ht),
                              At = Rt > 0 ? nt(Lt[Rt - 1]) : null,
                              Ut = Rt < Lt.length - 1 ? nt(Lt[Rt + 1]) : null;
                            return (0, rt.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [At ? (0, rt.jsxs)(bt.c, {
                                className: "DocsPagerLink Previous",
                                to: xt(pt, At),
                                children: [(0, rt.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, rt.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: At.title
                                })]
                              }) : (0, rt.jsx)("span", {}), Ut && (0, rt.jsxs)(bt.c, {
                                className: "DocsPagerLink Next",
                                to: xt(pt, Ut),
                                children: [(0, rt.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, rt.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Ut.title
                                })]
                              })]
                            })
                          }

                          function tb(tt) {
                            let {
                              basePath: pt,
                              embedded: ht = !1
                            } = tt;
                            const {
                              pageSlug: Rt = ""
                            } = (0, Ut.w)(), et = (0, Ut.p)(), kt = (0, Ut.q)(), mt = (Tt = Rt, gt.find((tt => tt.slug === Tt)));
                            var Tt;
                            const [Ot, ft] = function() {
                              const [tt, pt] = (0, Lt.useState)((() => {
                                const tt = wA.g.getItem(xA);
                                return "dark" === tt || "light" === tt ? tt : null
                              })), [ht, Rt] = (0, Lt.useState)(HA.matches ? "light" : "dark");
                              return (0, Lt.useEffect)((() => {
                                const tt = () => {
                                  Rt(HA.matches ? "light" : "dark")
                                };
                                return HA.addEventListener("change", tt), () => {
                                  HA.removeEventListener("change", tt)
                                }
                              }), []), [null !== tt && void 0 !== tt ? tt : ht, tt => {
                                wA.g.setItem(xA, tt), pt(tt)
                              }]
                            }(), [it, qt] = (0, Lt.useState)(null), [ot, It] = (0, Lt.useState)(!1), [Qt, Yt] = (0, Lt.useState)(!1), [Bt, Mt] = (0, Lt.useState)([]), Ct = function(tt, pt) {
                              const [ht, Rt] = (0, Lt.useState)("");
                              return (0, Lt.useEffect)((() => {
                                if (!pt) return;
                                let ht = 0;
                                const Lt = () => {
                                    var Lt, At;
                                    ht = 0;
                                    const bt = pt.getBoundingClientRect().top + aA;
                                    let Ut = null !== (Lt = null === (At = tt[0]) || void 0 === At ? void 0 : At.anchor) && void 0 !== Lt ? Lt : "";
                                    for (const pt of tt) {
                                      const tt = document.getElementById(pt.anchor);
                                      tt && tt.getBoundingClientRect().top <= bt && (Ut = pt.anchor)
                                    }
                                    pt.scrollTop + pt.clientHeight >= pt.scrollHeight - 2 && pt.scrollTop > 0 && tt.length > 0 && (Ut = tt[tt.length - 1].anchor), Rt(Ut)
                                  },
                                  At = () => {
                                    ht || (ht = requestAnimationFrame(Lt))
                                  };
                                return Lt(), pt.addEventListener("scroll", At, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(ht), pt.removeEventListener("scroll", At)
                                }
                              }), [tt, pt]), ht
                            }(Bt, it), jt = "" === Rt && et.hash ? function(tt) {
                              const pt = (0, Dt.t)(tt);
                              if (yt(nt("welcome"), pt)) return null;
                              const ht = Object.hasOwn(wt, pt) ? wt[pt] : null;
                              if (ht) return {
                                page: nt(ht.pageId),
                                anchor: ht.anchor
                              };
                              const Lt = nt("readme");
                              return yt(Lt, pt) ? {
                                page: Lt,
                                anchor: pt
                              } : Nt(`#${pt}`)
                            }(et.hash) : null;
                            (0, Lt.useEffect)((() => (Gt.b.set({
                              musicOnFromPage: !1
                            }), () => {
                              Gt.b.set({
                                musicOnFromPage: !0
                              }), qL()
                            })), []), (0, Lt.useEffect)((() => {
                              const tt = tt => {
                                const pt = tt.target;
                                if (pt.closest(".DocsTextDialog")) return;
                                const ht = pt.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(pt.tagName);
                                "k" === tt.key && (tt.metaKey || tt.ctrlKey) || "/" === tt.key && !ht ? (tt.preventDefault(), Yt(!0)) : "Escape" === tt.key && It(!1)
                              };
                              return window.addEventListener("keydown", tt), () => {
                                window.removeEventListener("keydown", tt)
                              }
                            }), []);
                            const lt = (0, Lt.useRef)(null);
                            (0, Lt.useLayoutEffect)((() => {
                              var tt, pt;
                              if (!it) return;
                              const ht = lt.current === et.pathname;
                              lt.current = et.pathname;
                              const Lt = (0, Dt.t)(et.hash),
                                Rt = Lt ? document.getElementById(Lt) : null;
                              if (null === (tt = it.querySelector(".DocsTargeted")) || void 0 === tt || tt.classList.remove("DocsTargeted"), null === Rt || void 0 === Rt || null === (pt = Rt.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === pt || pt.classList.add("DocsTargeted"), Rt) {
                                var At;
                                const tt = Rt.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (At = Rt.closest(".DocsChangelogEntry")) && void 0 !== At ? At : Rt).scrollIntoView({
                                  block: tt ? "center" : "start",
                                  behavior: ht ? "smooth" : "auto"
                                })
                              } else ht || it.scrollTo({
                                top: 0
                              })
                            }), [it, et.pathname, et.hash, et.key]);
                            const Xt = (0, Lt.useCallback)((() => {
                                It(!1)
                              }), []),
                              st = (0, Lt.useCallback)((tt => {
                                kt({
                                  hash: tt
                                })
                              }), [kt]);
                            if (jt) return (0, rt.jsx)(Ut.b, {
                              replace: !0,
                              to: xt(pt, jt.page, jt.anchor)
                            });
                            if (!mt) return (0, rt.jsx)(Ut.b, {
                              replace: !0,
                              to: pt
                            });
                            const dt = ht ? "div" : "main";
                            return (0, rt.jsx)(fp.Provider, {
                              value: pt,
                              children: (0, rt.jsx)(Kp.Provider, {
                                value: it,
                                children: (0, rt.jsxs)("div", {
                                  ref: qt,
                                  className: At()("DocsSite", {
                                    Embedded: ht,
                                    NavOpen: ot
                                  }),
                                  "data-theme": Ot,
                                  children: [(0, rt.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, rt.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": ot ? "Close menu" : "Open menu",
                                      "aria-expanded": ot,
                                      onClick: () => {
                                        It(!ot)
                                      },
                                      children: (0, rt.jsx)(Kt, {
                                        name: ot ? "cross" : "menu"
                                      })
                                    }), (0, rt.jsxs)(bt.c, {
                                      to: pt,
                                      className: "DocsBrand",
                                      children: [(0, rt.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, rt.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, rt.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, rt.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        Yt(!0)
                                      },
                                      children: [(0, rt.jsx)(Kt, {
                                        name: "magnifying-glass"
                                      }), (0, rt.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, rt.jsxs)("kbd", {
                                        children: [EA ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, rt.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, rt.jsxs)("a", {
                                        href: zA,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, rt.jsx)(Kt, {
                                          name: "discord"
                                        }), (0, rt.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, rt.jsxs)("a", {
                                        href: cA,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, rt.jsx)(Kt, {
                                          name: "external-link"
                                        }), (0, rt.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !ht && (0, rt.jsxs)(bt.c, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, rt.jsx)(Kt, {
                                          name: "play"
                                        }), (0, rt.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, rt.jsx)(VA, {
                                        theme: Ot,
                                        onChange: ft
                                      })]
                                    })]
                                  }), (0, rt.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, rt.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, rt.jsx)(SA, {
                                        basePath: pt,
                                        activePageId: mt.id,
                                        onNavigate: Xt
                                      })
                                    }), (0, rt.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: Xt
                                    }), (0, rt.jsxs)(dt, {
                                      className: "DocsMain",
                                      children: [(0, rt.jsx)(BA, {
                                        page: mt,
                                        onTocChange: Mt
                                      }, mt.id), (0, rt.jsx)(JA, {
                                        basePath: pt,
                                        pageId: mt.id
                                      })]
                                    }), (0, rt.jsx)("aside", {
                                      className: At()("DocsToc", {
                                        Timeline: "changelog" === mt.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, rt.jsx)(jA, {
                                        isChangelog: "changelog" === mt.layout,
                                        toc: Bt,
                                        activeAnchor: Ct,
                                        onNavigate: st
                                      })
                                    })]
                                  }), (0, rt.jsx)(NA, {}), Qt && (0, rt.jsx)(ZA, {
                                    basePath: pt,
                                    onClose: () => {
                                      Yt(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7186: (tt, pt, ht) => {
                          ht.d(pt, {
                            b: () => Ut
                          });
                          var Lt = ht(64),
                            Rt = ht(424),
                            At = ht(2509),
                            bt = ht(1504);

                          function Ut(tt) {
                            let {
                              text: pt
                            } = tt;
                            const ht = [];
                            let Ut = "";
                            return (0, Rt.mc)(pt).forEach(((tt, pt) => {
                              if ("string" === typeof tt || !(0, At.f)(tt.icon)) return void(Ut += "string" === typeof tt ? tt : tt.icon);
                              const Rt = Math.max(0, Ut.trimEnd().search(/\S{1,12}$/));
                              ht.push((0, bt.jsxs)(Lt.Fragment, {
                                children: [Ut.slice(0, Rt), (0, bt.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [Ut.slice(Rt), (0, bt.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": tt.icon,
                                    children: (0, bt.jsx)(At.e, {
                                      itemName: tt.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, pt)), Ut = ""
                            })), ht.push(Ut), (0, bt.jsx)(bt.Fragment, {
                              children: ht
                            })
                          }
                        }, 7119: (tt, pt, ht) => {
                          ht.d(pt, {
                            g: () => qt,
                            d: () => it
                          });
                          var Lt = ht(64),
                            Rt = ht(1760),
                            At = ht(2353),
                            bt = ht(7121),
                            Ut = ht(1504);
                          const Gt = (0, Lt.memo)((function(tt) {
                            let {
                              initialParameters: pt
                            } = tt;
                            const ht = (0, Lt.useRef)(null),
                              Rt = (0, Lt.useRef)(null),
                              Gt = (0, Lt.useRef)(0),
                              et = (0, Lt.useRef)(null),
                              kt = pt.description,
                              mt = pt.WR,
                              {
                                scale: Tt,
                                rotation: Ot
                              } = null !== pt && void 0 !== pt ? pt : {},
                              rt = (0, bt.h)();
                            return (0, Lt.useEffect)((() => {
                              const tt = rt.onFrame((() => {
                                const tt = rt.getState();
                                if (!tt.isActive || !ht.current || !Rt.current) return;
                                const pt = tt.state;
                                if (ht.current.value = pt.progress, pt.clickCount > Gt.current) {
                                  Gt.current = pt.clickCount;
                                  const tt = Rt.current;
                                  tt.classList.add("pulse"), et.current = setTimeout((() => {
                                    tt.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(et.current), tt()
                              }
                            }), [rt]), (0, Ut.jsx)(Ut.Fragment, {
                              children: (0, Ut.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== Tt && {
                                    "--scale": Tt
                                  },
                                  ...null !== Ot && {
                                    "--rotation": `${Ot}deg`
                                  }
                                },
                                children: [(0, Ut.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: ht
                                }), (0, Ut.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: Rt,
                                  children: (0, Ut.jsx)(At.c, {
                                    text: [{
                                      icon: mt
                                    }]
                                  })
                                }), (0, Ut.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, Ut.jsx)(At.c, {
                                    text: kt
                                  })
                                })]
                              })
                            })
                          }));
                          var et = ht(1330),
                            kt = ht.n(et);
                          const mt = 2 * Math.PI * 90,
                            Tt = (0, Lt.memo)((function(tt) {
                              let {
                                initialParameters: pt
                              } = tt;
                              const ht = (0, Lt.useRef)(null),
                                Rt = (0, Lt.useRef)(null),
                                Gt = (0, Lt.useRef)(null),
                                et = pt.label,
                                Tt = pt.icon,
                                Ot = pt.gR,
                                {
                                  scale: rt,
                                  rotation: ft,
                                  FR: Kt
                                } = null !== pt && void 0 !== pt ? pt : {},
                                it = (0, bt.h)();
                              return (0, Lt.useEffect)((() => {
                                const tt = it.onFrame((() => {
                                  var tt, pt;
                                  const Lt = it.getState();
                                  if (!Lt.isActive || !Rt.current) return;
                                  const At = Lt.state,
                                    bt = null !== (tt = At.timeRemaining) && void 0 !== tt ? tt : 0,
                                    Ut = null !== (pt = At.PR) && void 0 !== pt ? pt : 1,
                                    et = mt * (1 - bt / Ut);
                                  Rt.current.style.strokeDashoffset = `${et}`, ht.current && (ht.current.style.opacity = bt > 0 ? "1" : "0"), Gt.current && Ot && (Gt.current.textContent = `${(bt/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  tt()
                                }
                              }), [it, Ot]), (0, Ut.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: ht,
                                style: {
                                  ...null !== rt && {
                                    "--scale": rt
                                  },
                                  ...null !== ft && {
                                    "--rotation": `${ft}deg`
                                  }
                                },
                                children: [(0, Ut.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, Ut.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, Ut.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, Ut.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: mt,
                                      ref: Rt
                                    })]
                                  }), (0, Ut.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, Ut.jsx)(At.c, {
                                      text: [{
                                        icon: Tt
                                      }],
                                      className: kt()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: Kt
                                      })
                                    })
                                  })]
                                }), (0, Ut.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, Ut.jsx)(At.c, {
                                    text: et,
                                    className: "QTETimedClickLabelText"
                                  }), Ot && (0, Ut.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: Gt
                                  })]
                                })]
                              })
                            })),
                            Ot = (0, Lt.memo)((function(tt) {
                              let {
                                initialParameters: pt
                              } = tt;
                              const ht = (0, Lt.useRef)(null),
                                Rt = (0, Lt.useRef)(null),
                                Gt = (0, Lt.useRef)(null),
                                et = (0, Lt.useRef)(!1),
                                kt = pt.description,
                                mt = null === pt || void 0 === pt ? void 0 : pt.icon,
                                Tt = (0, bt.h)();
                              return (0, Lt.useEffect)((() => {
                                const tt = Tt.onFrame((() => {
                                  const tt = Tt.getState();
                                  if (!tt.isActive) return;
                                  const pt = tt.state;
                                  if (ht.current) {
                                    const tt = 100 * (pt.catchZonePosition - pt.vR / 2);
                                    ht.current.style.left = `${tt}%`, ht.current.style.width = 100 * pt.vR + "%", pt.isCatching !== et.current && (et.current = pt.isCatching, pt.isCatching ? ht.current.classList.add("catching") : ht.current.classList.remove("catching"))
                                  }
                                  Rt.current && (Rt.current.style.left = 100 * pt.moverPosition + "%"), Gt.current && (Gt.current.value = pt.progress)
                                }));
                                return () => {
                                  tt()
                                }
                              }), [Tt]), (0, Ut.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, Ut.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, Ut.jsx)(At.c, {
                                    text: kt
                                  })
                                }), (0, Ut.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: Gt
                                }), (0, Ut.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, Ut.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: ht
                                  }), (0, Ut.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: Rt,
                                    children: (0, Ut.jsx)("span", {
                                      children: mt && (0, Ut.jsx)(At.c, {
                                        text: [{
                                          icon: mt,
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
                          var rt = ht(723);
                          const ft = (0, Lt.memo)((function(tt) {
                              let {
                                initialParameters: pt
                              } = tt;
                              const ht = (0, Lt.useRef)(null),
                                Rt = pt.label,
                                Gt = pt.VR,
                                {
                                  icon: et,
                                  scale: kt,
                                  rotation: mt
                                } = null !== pt && void 0 !== pt ? pt : {},
                                Tt = 100 * (.5 - Gt / 2),
                                Ot = 100 * Gt,
                                ft = (0, bt.h)();
                              return (0, Lt.useEffect)((() => {
                                const tt = ft.onFrame((() => {
                                  const tt = ft.getState();
                                  if (!tt.isActive || !ht.current) return;
                                  const pt = tt.state;
                                  ht.current.style.left = 100 * pt.markerPosition + "%"
                                }));
                                return () => {
                                  tt()
                                }
                              }), [ft]), (0, Ut.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, rt.I)(kt) && {
                                    "--scale": kt
                                  },
                                  ...!(0, rt.I)(mt) && {
                                    "--rotation": `${mt}deg`
                                  }
                                },
                                children: [et && (0, Ut.jsx)(At.c, {
                                  text: [{
                                    icon: et
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, Ut.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, Ut.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${Tt}%`,
                                      width: `${Ot}%`
                                    }
                                  }), (0, Ut.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: ht
                                  })]
                                }), (0, Ut.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, Ut.jsx)(At.c, {
                                    text: Rt
                                  })
                                })]
                              })
                            })),
                            Kt = (0, Lt.memo)((function(tt) {
                              let {
                                initialParameters: pt
                              } = tt;
                              const ht = (0, Lt.useRef)(null),
                                [Rt, Gt] = (0, Lt.useState)((() => new Array(pt.zR).fill("pending"))),
                                [et, kt] = (0, Lt.useState)((() => {
                                  const tt = pt.JR;
                                  return (0, rt.I)(tt) || tt <= 0 ? [] : new Array(tt).fill("pending")
                                })),
                                mt = pt.label,
                                {
                                  icon: Tt
                                } = pt,
                                Ot = (0, Lt.useRef)(0),
                                ft = (0, Lt.useRef)(0),
                                Kt = (0, Lt.useRef)([]),
                                it = (0, bt.h)();
                              return (0, Lt.useEffect)((() => {
                                const tt = it.onFrame((() => {
                                  const tt = it.getState();
                                  if (!tt.isActive || !ht.current) return;
                                  const pt = tt.state,
                                    Lt = 30 + 60 * pt.outerCircleProgress;
                                  if (ht.current.setAttribute("r", String(Lt)), !0 === pt.lastClickResult && pt.successes > Ot.current) {
                                    ht.current.classList.remove("QTERhythmClickOuterCircle--miss"), ht.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const tt = setTimeout((() => {
                                      var tt;
                                      null === (tt = ht.current) || void 0 === tt || tt.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    Kt.current.push(tt)
                                  } else if (!1 === pt.lastClickResult && pt.misses > ft.current) {
                                    ht.current.classList.remove("QTERhythmClickOuterCircle--hit"), ht.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const tt = setTimeout((() => {
                                      var tt;
                                      null === (tt = ht.current) || void 0 === tt || tt.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    Kt.current.push(tt)
                                  }
                                  pt.successes === Ot.current && pt.misses === ft.current || (Ot.current = pt.successes, ft.current = pt.misses, Gt((tt => {
                                    const ht = [...tt];
                                    for (let Lt = 0; Lt < pt.zR; Lt++) ht[Lt] = Lt < pt.successes ? "success" : "pending";
                                    return ht
                                  })), kt((tt => {
                                    if (0 === tt.length) return tt;
                                    const ht = [...tt];
                                    for (let Lt = 0; Lt < ht.length; Lt++) ht[Lt] = Lt < pt.misses ? "miss" : "pending";
                                    return ht
                                  })))
                                }));
                                return () => {
                                  tt();
                                  for (const tt of Kt.current) clearTimeout(tt);
                                  Kt.current = []
                                }
                              }), [it]), (0, Ut.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, Ut.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: Rt.map(((tt, pt) => (0, Ut.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === tt ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, pt)))
                                }), (0, Ut.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, Ut.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, Ut.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, Ut.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: ht
                                    })]
                                  }), Tt && (0, Ut.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, Ut.jsx)(At.c, {
                                      text: [{
                                        icon: Tt
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), et.length > 0 && (0, Ut.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: et.map(((tt, pt) => (0, Ut.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === tt ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, pt)))
                                }), (0, Ut.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, Ut.jsx)(At.c, {
                                    text: mt
                                  })
                                })]
                              })
                            }));

                          function it(tt) {
                            let {
                              qte: pt
                            } = tt;
                            switch (pt.type) {
                              case "progressBar":
                                return (0, Ut.jsx)(Gt, {
                                  initialParameters: pt.parameters
                                });
                              case "timedClick":
                                return (0, Ut.jsx)(Tt, {
                                  initialParameters: pt.parameters
                                });
                              case "gravityBar":
                                return (0, Ut.jsx)(Ot, {
                                  initialParameters: pt.parameters
                                });
                              case "precisionBar":
                                return (0, Ut.jsx)(ft, {
                                  initialParameters: pt.parameters
                                });
                              case "rhythmClick":
                                return (0, Ut.jsx)(Kt, {
                                  initialParameters: pt.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const qt = (0, Lt.memo)((function() {
                            const [tt, pt] = (0, Lt.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, Rt.e)("qteStateUpdated", (tt => {
                              pt(tt)
                            })), tt.isActive && tt.type ? (0, Ut.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, Ut.jsx)(it, {
                                qte: tt
                              })
                            }) : null
                          }))
                        }, 7121: (tt, pt, ht) => {
                          ht.d(pt, {
                            e: () => Ut,
                            h: () => Gt
                          });
                          var Lt = ht(64),
                            Rt = ht(1526),
                            At = ht(7129);
                          const bt = {
                              getState: () => At.d.getCurrentState(),
                              onFrame: Rt.E
                            },
                            Ut = (0, Lt.createContext)(bt);

                          function Gt() {
                            return (0, Lt.useContext)(Ut)
                          }
                        }, 7193: (tt, pt, ht) => {
                          ht.d(pt, {
                            b: () => ut,
                            e: () => Wt
                          });
                          var Lt = ht(7195),
                            Rt = ht(424);
                          const At = 120,
                            bt = 260,
                            Ut = 1.15,
                            Gt = 1.2,
                            et = 2,
                            kt = 1.08,
                            mt = .8,
                            Tt = .95,
                            Ot = 8,
                            rt = "[\"')\\]\u300d\u300f\uff09]*",
                            ft = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${rt}$`),
                            Kt = new RegExp(`[?\uff1f]${rt}$`),
                            it = new RegExp(`[!\uff01]${rt}$`),
                            qt = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            ot = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            It = new RegExp(`[${ot}]`),
                            Qt = new RegExp(`[${ot}]|[^${ot}]+`, "g"),
                            Yt = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function Bt(tt) {
                            let pt = 2166136261;
                            for (let ht = 0; ht < tt.length; ht++) pt ^= tt.charCodeAt(ht), pt = Math.imul(pt, 16777619);
                            return (pt >>> 0) / 4294967295 * 2 - 1
                          }

                          function Dt(tt) {
                            var pt;
                            if (It.test(tt)) return 1;
                            const ht = tt.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              Lt = ht.replace(/[^0-9]/g, "");
                            if (Lt.length > 0 && !/\p{L}/u.test(ht)) return Math.min(Lt.length, 4);
                            const Rt = null !== (pt = ht.match(Yt)) && void 0 !== pt ? pt : [];
                            if (0 === Rt.length) {
                              var At, bt;
                              const tt = null !== (At = null === (bt = ht.match(/\p{L}/gu)) || void 0 === bt ? void 0 : bt.length) && void 0 !== At ? At : 0;
                              return 0 === tt ? 0 : Math.min(Math.max(1, Math.round(tt / 2.5)), Ot)
                            }
                            const Ut = ht.replace(/[^\p{L}]/gu, ""),
                              Gt = Rt.length > 1 && "e" === Rt.at(-1) && Ut.endsWith("e") && !Ut.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(tt.replace(/[^\p{L}]/gu, ""));
                            return Math.min(Rt.length - (Gt ? 1 : 0), Ot)
                          }

                          function Mt(tt) {
                            return tt.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function Ct(tt) {
                            const pt = tt.replace(/[^\p{L}]/gu, "");
                            return pt.length >= 2 && pt === pt.toUpperCase() && pt !== pt.toLowerCase()
                          }

                          function jt(tt, pt) {
                            var ht;
                            const Ot = pt && (0, Lt.l)(pt),
                              rt = null !== (ht = null === Ot || void 0 === Ot ? void 0 : Ot.syllableMs) && void 0 !== ht ? ht : Lt.d,
                              ot = function(tt) {
                                const pt = [];
                                for (const Lt of (0, Rt.mc)(tt))
                                  if ("string" === typeof Lt)
                                    for (const tt of Lt.split(/(\s+)/)) {
                                      if ("" === tt) continue;
                                      if (/^\s+$/.test(tt)) {
                                        pt.push({
                                          kind: "space",
                                          text: tt
                                        });
                                        continue
                                      }
                                      if (!It.test(tt)) {
                                        pt.push({
                                          kind: "word",
                                          text: tt,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let Lt = !0;
                                      for (const Rt of null !== (ht = tt.match(Qt)) && void 0 !== ht ? ht : []) {
                                        var ht;
                                        const tt = pt.at(-1);
                                        Lt || "word" !== (null === tt || void 0 === tt ? void 0 : tt.kind) || It.test(Rt) || /[\p{L}\p{N}]/u.test(Rt) ? (Lt || pt.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), pt.push({
                                          kind: "word",
                                          text: Rt,
                                          delayMs: 0
                                        }), Lt = !1) : tt.text += Rt
                                      }
                                    } else pt.push({
                                      kind: "icon",
                                      text: Lt.icon,
                                      delayMs: 0
                                    });
                                return pt
                              }(tt),
                              Yt = [];
                            let jt = [];
                            for (const Lt of ot) "space" !== Lt.kind && (jt.push(Lt), ft.test(Lt.text) && (Yt.push(jt), jt = []));
                            Yt.push(jt);
                            const lt = [];
                            let Xt = 0;
                            for (const Lt of Yt) {
                              var st, dt;
                              const tt = null !== (st = null === (dt = Lt.at(-1)) || void 0 === dt ? void 0 : dt.text) && void 0 !== st ? st : "",
                                pt = Kt.test(tt),
                                ht = it.test(tt),
                                Rt = Lt.map((tt => "word" === tt.kind ? Dt(tt.text) : 1)),
                                ot = Rt.findLastIndex((tt => tt > 0));
                              for (const [Kt, it] of Lt.entries()) {
                                const tt = "word" === it.kind,
                                  Lt = Rt[Kt];
                                it.delayMs = Xt;
                                for (let Rt = 0; Ot && Rt < Lt; Rt++) {
                                  const {
                                    intonation: At
                                  } = Ot;
                                  let bt = ot > 0 ? -At.declineSemitones * (Kt / ot) : 0;
                                  bt += Bt(`${Mt(it.text)}|${Rt}`) * At.variationSemitones;
                                  const ft = Math.min(1, At.variationSemitones);
                                  let qt = Ot.glideSemitones,
                                    It = 1;
                                  ht && (bt += At.exclaimLiftSemitones, It *= Ut), pt && Kt === ot && (bt += At.questionRiseSemitones * (Lt > 1 ? .5 + .5 * Rt / (Lt - 1) : 1), Rt === Lt - 1 && (qt = Math.abs(qt) + At.questionRiseSemitones / 2)), tt && Ct(it.text) && (bt += et * ft, It *= Gt), Lt > 1 && 0 === Rt && (bt += mt * ft, It *= kt), lt.push({
                                    atMs: Xt + Rt * rt,
                                    semitones: bt,
                                    glideSemitones: qt,
                                    durationMs: Rt < Lt - 1 ? Math.min(Ot.durationMs, rt * Tt) : Ot.durationMs,
                                    level: It
                                  })
                                }
                                Xt += Lt * rt + (ft.test(it.text) ? bt : qt.test(it.text) ? At : 0)
                              }
                            }
                            return {
                              pieces: ot.map((tt => "space" === tt.kind ? tt : "icon" === tt.kind ? {
                                kind: "icon",
                                icon: tt.text,
                                delayMs: tt.delayMs
                              } : {
                                kind: "word",
                                text: tt.text,
                                delayMs: tt.delayMs
                              })),
                              blips: lt
                            }
                          }
                          var lt = ht(1418),
                            Xt = ht(1460),
                            st = ht(2395);

                          function dt(tt) {
                            if ("string" === typeof tt) return tt;
                            const pt = Xt.f.get().getCurrentLanguageCode();
                            return (0, lt.r)(pt, tt.translationKey, (0, lt.q)(tt.params, st.e.shown))
                          }

                          function Wt(tt) {
                            const pt = void 0 === tt.voice ? null : (0, Lt.n)(tt.voice),
                              ht = pt && (0, Lt.l)(pt);
                            return {
                              plan: jt(dt(tt.line), ht),
                              synth: ht
                            }
                          }

                          function ut(tt) {
                            const pt = [];
                            let ht = [];
                            for (const [Rt, At] of tt.entries()) {
                              var Lt;
                              "space" === At.kind && (" " !== At.text || "icon" !== (null === (Lt = tt[Rt + 1]) || void 0 === Lt ? void 0 : Lt.kind)) ? (ht.length > 0 && pt.push(ht), pt.push([At]), ht = []) : ht.push(At)
                            }
                            return ht.length > 0 && pt.push(ht), pt
                          }
                        }, 7197: (tt, pt, ht) => {
                          ht.d(pt, {
                            b: () => kt,
                            d: () => mt
                          });
                          var Lt = ht(7199),
                            Rt = ht(22);
                          const At = .25,
                            bt = .85,
                            Ut = .02,
                            Gt = .01;

                          function et(tt, pt, ht, Lt, Rt, At, Ut) {
                            const {
                              waveform: Gt,
                              pitchHz: et,
                              attackMs: kt,
                              releaseMs: mt,
                              lowpassHz: Tt
                            } = ht, Ot = Rt + Lt.durationMs / 1e3, rt = et * 2 ** (Lt.semitones / 12), ft = tt.createOscillator();
                            ft.type = Gt, ft.frequency.setValueAtTime(rt, Rt), ft.frequency.exponentialRampToValueAtTime(rt * 2 ** (Lt.glideSemitones / 12), Ot);
                            const Kt = Rt + Math.min(kt, Lt.durationMs) / 1e3,
                              it = tt.createGain();
                            it.gain.setValueAtTime(0, Rt), it.gain.linearRampToValueAtTime(At, Kt), it.gain.linearRampToValueAtTime(At * bt, Math.max(Kt, Ot - mt / 1e3)), it.gain.linearRampToValueAtTime(0, Ot);
                            const qt = [ft];
                            if (null !== Tt) {
                              const pt = tt.createBiquadFilter();
                              pt.type = "lowpass", pt.frequency.value = Tt, qt.push(pt)
                            }
                            qt.push(it, pt);
                            for (let bt = 1; bt < qt.length; bt++) qt[bt - 1].connect(qt[bt]);
                            return ft.onended = () => {
                              for (const tt of qt.slice(0, -1)) tt.disconnect();
                              Ut()
                            }, ft.start(Rt), ft.stop(Ot), ft
                          }

                          function kt(tt, pt, ht, Lt, Rt, bt) {
                            if (0 === Lt.length) return bt(), () => {};
                            const kt = At * ht.volume * Rt,
                              mt = tt.createGain();
                            mt.connect(pt);
                            const Tt = tt.currentTime + Ut,
                              Ot = new Set;
                            for (const At of Lt) {
                              const pt = et(tt, mt, ht, At, Tt + At.atMs / 1e3, kt * At.level, (() => {
                                Ot.delete(pt), 0 === Ot.size && (mt.disconnect(), bt())
                              }));
                              Ot.add(pt)
                            }
                            return () => {
                              const pt = tt.currentTime;
                              mt.gain.setTargetAtTime(0, pt, Gt);
                              for (const tt of Ot) try {
                                tt.stop(pt + 5 * Gt)
                              } catch {}
                            }
                          }

                          function mt(tt, pt) {
                            var ht;
                            const At = Lt.Howler.ctx,
                              bt = Lt.Howler.masterGain;
                            if (!At || !bt || !Rt.b.get("soundOnFromAd")) return () => {};
                            const Ut = Lt.Howler;
                            return null === (ht = Ut._autoResume) || void 0 === ht || ht.call(Ut), kt(At, bt, tt, pt, Rt.b.get("soundVolume"), (() => {
                              var tt;
                              null === (tt = Ut._autoSuspend) || void 0 === tt || tt.call(Ut)
                            }))
                          }
                        }, 7169: (tt, pt, ht) => {
                          ht.d(pt, {
                            c: () => Ut,
                            e: () => Rt,
                            g: () => Gt,
                            i: () => bt,
                            l: () => At
                          });
                          var Lt = ht(7164);
                          const Rt = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            At = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            bt = `${Lt.k} lists every page of the Bloxd Code API docs.`;

                          function Ut(tt, pt) {
                            return `${tt.url}${encodeURIComponent(pt.toWellFormed())}`
                          }

                          function Gt(tt) {
                            const pt = Ut(Rt, tt);
                            return pt.length <= 3e4 ? {
                              url: pt,
                              sendsPrompt: !0
                            } : {
                              url: new URL(Rt.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7172: (tt, pt, ht) => {
                          function Lt(tt) {
                            return `#${[0,1,2].map((pt=>Math.round(Math.min(255,Math.max(0,tt[pt]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function Rt(tt) {
                            return [parseInt(tt.slice(1, 3), 16), parseInt(tt.slice(3, 5), 16), parseInt(tt.slice(5, 7), 16)]
                          }
                          ht.d(pt, {
                            c: () => Rt,
                            g: () => Lt
                          })
                        }, 7199: (tt, pt, ht) => {
                          ht.r(pt), ht.d(pt, {
                            Howl: () => Rt.Howl,
                            Howler: () => Rt.Howler,
                            howlerOutput: () => Gt,
                            howlerResumed: () => Bt,
                            musicOutput: () => It,
                            readyAudioContext: () => Mt,
                            resumeHowler: () => Yt,
                            whenAudioOutput: () => Kt
                          });
                          var Lt, Rt = ht(7203),
                            At = ht(5821),
                            bt = ht(6644);
                          const Ut = Rt.Howler,
                            Gt = Ut;

                          function et() {
                            var tt, pt;
                            if (Ut.ctx || !Ut.usingWebAudio || "undefined" === typeof AudioContext || !(0, bt.g)()) return;
                            const ht = navigator.audioSession;
                            let Lt;
                            "auto" === (null === ht || void 0 === ht ? void 0 : ht.type) && (ht.type = "ambient");
                            try {
                              Lt = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const Rt = Lt.createGain();
                            Rt.gain.setValueAtTime(Ut._muted ? 0 : null !== (tt = Ut._volume) && void 0 !== tt ? tt : 1, Lt.currentTime), Rt.connect(Lt.destination), Ut.ctx = Lt, Ut.masterGain = Rt, null === (pt = Ut._setup) || void 0 === pt || pt.call(Ut)
                          }
                          Ut._mobileUnloaded = !0;
                          const kt = Ut.volume.bind(Rt.Howler);
                          Ut.volume = function() {
                            return et(), kt(...arguments)
                          };
                          const mt = Ut.mute.bind(Rt.Howler);
                          Ut.mute = tt => (et(), mt(tt));
                          const Tt = Rt.Howl.prototype,
                            Ot = Tt.init;
                          Tt.init = function(tt) {
                            return et(), Ot.call(this, tt)
                          };
                          let rt = [];
                          const ft = Ut._setup;

                          function Kt(tt) {
                            Ut.ctx && Ut.masterGain ? tt() : rt.push(tt)
                          }

                          function it() {
                            for (; Ut._html5AudioPool.length < Ut.html5PoolSize;) {
                              const tt = new Audio;
                              tt._unlocked = !0, Ut._releaseHtml5Audio(tt)
                            }
                            for (const pt of Ut._howls)
                              if (!pt._webAudio)
                                for (const ht of pt._getSoundIds()) {
                                  var tt;
                                  const Lt = null === (tt = pt._soundById(ht)) || void 0 === tt ? void 0 : tt._node;
                                  Lt && !Lt._unlocked && (Lt._unlocked = !0, Lt.load())
                                }
                          }
                          Ut._setup = function() {
                            if (null === ft || void 0 === ft || ft.call(this), Ut.ctx && Ut.masterGain && rt.length > 0) {
                              const pt = rt;
                              rt = [];
                              for (const ht of pt) try {
                                ht()
                              } catch (tt) {
                                console.error("Audio output waiter failed", tt)
                              }
                            }
                          }, (0, bt.g)() && (Ut._unlockAudio = () => {
                            const tt = Ut.ctx;
                            if (Ut._audioUnlocked || !tt) return;
                            Ut.autoUnlock = !1;
                            const pt = tt.createBuffer(1, 1, 22050);
                            Ut._scratchBuffer = pt;
                            const ht = new AbortController;
                            let Lt = "afterPaint";
                            const Rt = () => {
                                var Lt;
                                if (Ut._audioUnlocked) return;
                                null === (Lt = Ut._autoResume) || void 0 === Lt || Lt.call(Ut);
                                const Rt = tt.createBufferSource();
                                Rt.buffer = pt, Rt.connect(tt.destination), Rt.start(0), tt.resume().catch((() => {})), Rt.onended = () => {
                                  Rt.disconnect(0), Ut._audioUnlocked = !0, ht.abort();
                                  for (const tt of Ut._howls) tt._emit("unlock")
                                }
                              },
                              Gt = () => {
                                it(), Rt()
                              },
                              et = pt => {
                                if (it(), "inTap" === Lt) {
                                  if ("running" === tt.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Rt()
                                } else "afterPaint" === Lt && (Lt = "queued", (0, At.c)(pt.timeStamp, (() => {
                                  Lt = "inTap", Rt()
                                })))
                              };
                            for (const At of ["touchstart", "touchend"]) document.addEventListener(At, Gt, {
                              capture: !0,
                              signal: ht.signal
                            });
                            for (const At of bt.c) document.addEventListener(At, et, {
                              capture: !0,
                              signal: ht.signal
                            })
                          });
                          let qt = 0;
                          const ot = null === (Lt = Ut._autoSuspend) || void 0 === Lt ? void 0 : Lt.bind(Rt.Howler);

                          function It() {
                            Mt();
                            const {
                              ctx: tt,
                              masterGain: pt
                            } = Ut;
                            return tt && pt ? {
                              ctx: tt,
                              destination: pt,
                              holdAwake: tt => {
                                var pt, ht;
                                (qt += tt ? 1 : -1, tt) ? null === (pt = Ut._autoResume) || void 0 === pt || pt.call(Ut): null === (ht = Ut._autoSuspend) || void 0 === ht || ht.call(Ut)
                              },
                              sleep: () => {
                                var pt;
                                if (qt > 0 || "suspending" === Ut.state || "running" !== tt.state) return;
                                Qt(), null === (pt = Ut._autoSuspend) || void 0 === pt || pt.call(Ut);
                                const ht = Ut._suspendTimer;
                                if (null === ht || void 0 === ht) return;
                                clearTimeout(ht), Ut._suspendTimer = null, Ut.state = "suspending";
                                const Lt = () => {
                                  var tt, pt;
                                  (Ut.state = "suspended", Ut._resumeAfterSuspend) && (delete Ut._resumeAfterSuspend, null === (tt = Ut._autoResume) || void 0 === tt || tt.call(Ut), null === (pt = Ut._autoSuspend) || void 0 === pt || pt.call(Ut))
                                };
                                tt.suspend().then(Lt, Lt)
                              },
                              wake: Yt
                            } : null
                          }

                          function Qt() {
                            Ut._suspendTimer && (clearTimeout(Ut._suspendTimer), Ut._suspendTimer = null)
                          }

                          function Yt() {
                            const tt = Ut.ctx;
                            if (tt && "running" !== tt.state) {
                              if ("suspending" === Ut.state) return Ut._resumeAfterSuspend = !0, void tt.resume().catch((() => {}));
                              Qt(), tt.resume().then(Dt, (() => {}))
                            }
                          }

                          function Bt() {
                            "suspending" !== Ut.state ? Dt() : Ut._resumeAfterSuspend = !0
                          }

                          function Dt() {
                            var tt;
                            Ut.state = "running";
                            for (const pt of Ut._howls) pt._emit("resume");
                            null === (tt = Ut._autoSuspend) || void 0 === tt || tt.call(Ut)
                          }

                          function Mt() {
                            var tt;
                            (Ut.volume(), Ut.ctx && Ut.autoUnlock) && (null === (tt = Ut._unlockAudio) || void 0 === tt || tt.call(Ut))
                          }
                          ot && (Ut._autoSuspend = () => qt > 0 ? Rt.Howler : ot())
                        }, 7107: (tt, pt, ht) => {
                          ht.d(pt, {
                            B: () => Ot,
                            F: () => Tt,
                            e: () => Lt,
                            i: () => bt,
                            j: () => Kt,
                            n: () => ft,
                            q: () => Ut,
                            t: () => Rt,
                            w: () => At,
                            y: () => rt
                          });
                          const Lt = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function Rt(tt) {
                            try {
                              return decodeURIComponent(tt.slice(1))
                            } catch {
                              return tt.slice(1)
                            }
                          }

                          function At(tt) {
                            return tt.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const bt = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${Lt.source}`, "g");

                          function Ut(tt, pt) {
                            return 2 === tt.length ? pt.replace(/^ (.*) $/, "$1") : pt
                          }

                          function Gt(tt) {
                            return "" === tt.trim()
                          }

                          function et(tt) {
                            const pt = [];
                            for (const ht of tt.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) pt.length > 0 && pt[pt.length - 1].endsWith("\\") ? pt[pt.length - 1] += `|${ht}` : pt.push(ht);
                            return pt.map((tt => tt.trim().replaceAll("\\|", "|")))
                          }
                          const kt = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function mt(tt) {
                            const pt = [],
                              ht = [{
                                indent: -1,
                                items: pt
                              }];
                            let Lt = null;
                            for (const Rt of tt) {
                              const tt = Rt.match(kt);
                              if (!tt) {
                                Lt && (Lt.text += ` ${Rt.trim()}`);
                                continue
                              }
                              const pt = tt[1].replace(/\t/g, "  ").length;
                              for (; pt <= ht[ht.length - 1].indent;) ht.pop();
                              Lt = {
                                text: tt[3].trim(),
                                children: []
                              }, ht[ht.length - 1].items.push(Lt), ht.push({
                                indent: pt,
                                items: Lt.children
                              })
                            }
                            return pt
                          }

                          function Tt(tt) {
                            const pt = tt.replace(/\r\n/g, "\n").split("\n"),
                              ht = [];
                            let Lt = 0;
                            for (; Lt < pt.length;) {
                              const tt = pt[Lt];
                              if (Gt(tt)) {
                                Lt++;
                                continue
                              }
                              const Rt = tt.match(/^\s*```\s*(\w*)\s*$/);
                              if (Rt) {
                                const tt = [];
                                for (Lt++; Lt < pt.length && !/^\s*```\s*$/.test(pt[Lt]);) tt.push(pt[Lt]), Lt++;
                                Lt++, ht.push({
                                  kind: "code",
                                  lang: Rt[1] || "text",
                                  code: tt.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const bt = tt.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (bt) {
                                const tt = bt[2].trim();
                                ht.push({
                                  kind: "heading",
                                  level: bt[1].length,
                                  text: tt,
                                  anchor: At(tt)
                                }), Lt++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(tt)) {
                                ht.push({
                                  kind: "rule"
                                }), Lt++;
                                continue
                              }
                              if (tt.trim().startsWith("|") && Lt + 1 < pt.length && /^\s*\|[\s:|-]+\|\s*$/.test(pt[Lt + 1])) {
                                const Rt = et(tt),
                                  At = [];
                                for (Lt += 2; Lt < pt.length && pt[Lt].trim().startsWith("|");) At.push(et(pt[Lt])), Lt++;
                                ht.push({
                                  kind: "table",
                                  header: Rt,
                                  rows: At
                                });
                                continue
                              }
                              if (tt.startsWith(">")) {
                                const tt = [];
                                for (; Lt < pt.length && pt[Lt].startsWith(">");) tt.push(pt[Lt].replace(/^>\s?/, "")), Lt++;
                                ht.push({
                                  kind: "quote",
                                  blocks: Tt(tt.join("\n"))
                                });
                                continue
                              }
                              if (kt.test(tt)) {
                                const Rt = [],
                                  At = /^\s*\d+\./.test(tt);
                                for (; Lt < pt.length && !Gt(pt[Lt]) && (kt.test(pt[Lt]) || /^\s+\S/.test(pt[Lt]));) Rt.push(pt[Lt]), Lt++;
                                ht.push({
                                  kind: "list",
                                  ordered: At,
                                  items: mt(Rt)
                                });
                                continue
                              }
                              const Ut = [];
                              for (; Lt < pt.length && !Gt(pt[Lt]) && !/^\s*```/.test(pt[Lt]) && !/^#{1,6}\s/.test(pt[Lt]) && !pt[Lt].startsWith(">") && !kt.test(pt[Lt]) && (!pt[Lt].trim().startsWith("|") || 0 !== Ut.length);) Ut.push(pt[Lt].trim()), Lt++;
                              0 === Ut.length && (Ut.push(pt[Lt].trim()), Lt++), ht.push({
                                kind: "paragraph",
                                text: Ut.join(" ")
                              })
                            }
                            return ht
                          }

                          function Ot(tt) {
                            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const ht = Tt(tt);
                            let Lt = "";
                            const Rt = [],
                              At = [],
                              bt = new Map;
                            for (const et of ht) {
                              if ("heading" === et.kind) {
                                var Ut;
                                const tt = (null !== (Ut = bt.get(et.anchor)) && void 0 !== Ut ? Ut : 0) + 1;
                                bt.set(et.anchor, tt), tt > 1 && (et.anchor = `${et.anchor}-${tt}`)
                              }
                              if ("heading" === et.kind && 1 === et.level && !Lt) {
                                Lt = et.text;
                                continue
                              }
                              if ("heading" === et.kind && et.level <= pt) {
                                At.push({
                                  heading: et,
                                  blocks: []
                                });
                                continue
                              }
                              const tt = At.at(-1);
                              tt ? tt.blocks.push(et) : Rt.push(et)
                            }
                            const Gt = tt => {
                              for (;
                                "rule" === (null === (pt = tt.at(-1)) || void 0 === pt ? void 0 : pt.kind);) {
                                var pt;
                                tt.pop()
                              }
                            };
                            Gt(Rt);
                            for (const et of At) Gt(et.blocks);
                            return {
                              title: Lt,
                              intro: Rt,
                              sections: At
                            }
                          }

                          function rt(tt) {
                            return [{
                              heading: null,
                              blocks: tt.intro
                            }, ...tt.sections.map((tt => ({
                              heading: tt.heading,
                              blocks: tt.blocks
                            })))]
                          }

                          function ft(tt) {
                            return tt.flatMap((tt => "code" === tt.kind ? [tt] : "quote" === tt.kind ? ft(tt.blocks) : []))
                          }

                          function Kt(tt) {
                            switch (tt.kind) {
                              case "heading":
                              case "paragraph":
                                return tt.text;
                              case "code":
                                return tt.code;
                              case "table":
                                return [tt.header, ...tt.rows].map((tt => tt.join(" "))).join(" ");
                              case "list": {
                                const pt = tt => tt.map((tt => `${tt.text} ${pt(tt.children)}`)).join(" ");
                                return pt(tt.items)
                              }
                              case "quote":
                                return tt.blocks.map(Kt).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 7164: (tt, pt, ht) => {
                          ht.d(pt, {
                            b: () => Rt,
                            f: () => Gt,
                            g: () => At,
                            k: () => bt,
                            m: () => Ut,
                            n: () => Kt,
                            q: () => kt,
                            t: () => mt,
                            w: () => ft,
                            x: () => Ot
                          });
                          var Lt = ht(760);
                          const Rt = 24e3,
                            At = "/docs/llms.txt",
                            bt = `${Lt.c}${At}`,
                            Ut = "/llms.txt",
                            Gt = "/docs/llms-full.txt";

                          function et(tt) {
                            return tt || "index"
                          }

                          function kt(tt) {
                            return `/docs/${et(tt)}.md`
                          }

                          function mt(tt, pt) {
                            return `/docs/${et(tt)}/${pt+1}.md`
                          }
                          const Tt = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function Ot(tt) {
                            const pt = Tt.exec(tt);
                            return null === pt ? null : {
                              name: pt[1],
                              part: void 0 === pt[2] ? null : Number(pt[2])
                            }
                          }
                          const rt = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function ft(tt) {
                            const pt = rt.exec(tt);
                            if (null === pt) return null;
                            const [, ht = "", Lt] = pt;
                            return void 0 === Lt ? kt(ht) : mt(ht, Number(Lt) - 1)
                          }

                          function Kt(tt) {
                            return `/docsHtml/${et(tt)}.html`
                          }
                        }, 7212: (tt, pt, ht) => {
                          function Lt(tt) {
                            return {
                              notAfter: tt
                            }
                          }
                          ht.d(pt, {
                            d: () => Gt,
                            g: () => et,
                            h: () => Ut,
                            k: () => Lt,
                            l: () => Rt,
                            p: () => At,
                            r: () => bt,
                            v: () => kt,
                            w: () => mt
                          });
                          const Rt = Lt("\\w$."),
                            At = Lt("\\w.,");

                          function bt(tt) {
                            return pt => Gt(pt, tt)
                          }

                          function Ut(tt) {
                            return pt => !tt.test(pt.input.slice(0, pt.index))
                          }

                          function Gt(tt, pt) {
                            return tt.index > 0 && new RegExp(`[${pt}]`).test(tt.input[tt.index - 1])
                          }

                          function et(tt, pt, ht) {
                            return function(tt) {
                              return void 0 !== tt && "function" !== typeof tt
                            }(ht) ? function(tt, pt, ht) {
                              const Lt = pt.flags.replace(/[gy]/g, ""),
                                Rt = new RegExp(`[^${ht}](?:${pt.source})`, `${Lt}g`),
                                At = [],
                                bt = ht => {
                                  const Lt = ht.index + ht[0].length;
                                  return ("" === ht[0] ? Tt(tt, pt, Lt) : Lt) - 1
                                },
                                Ut = new RegExp(`(?:${pt.source})`, `${Lt}y`).exec(tt);
                              if (Ut) {
                                if (At.push(Ut), !pt.global) return At;
                                Rt.lastIndex = bt(Ut)
                              }
                              for (let Gt = Rt.exec(tt); Gt; Gt = Rt.exec(tt)) {
                                const ht = Tt(tt, pt, Gt.index) - Gt.index;
                                if (Gt[0] = Gt[0].slice(ht), Gt.index += ht, At.push(Gt), !pt.global) break;
                                Rt.lastIndex = bt(Gt)
                              }
                              return At
                            }(tt, pt, ht.notAfter) : function(tt, pt, ht) {
                              const Lt = new RegExp(pt.source, `${pt.flags.replace(/[gy]/g,"")}g`),
                                Rt = [];
                              for (let At = Lt.exec(tt); At; At = Lt.exec(tt))
                                if (!ht || ht(At)) {
                                  if (Rt.push(At), !pt.global) break;
                                  "" === At[0] && (Lt.lastIndex = Tt(tt, pt, Lt.lastIndex))
                                } else Lt.lastIndex = Tt(tt, pt, At.index);
                              return Rt
                            }(tt, pt, ht)
                          }

                          function kt(tt, pt, ht, Lt) {
                            let Rt = "",
                              At = 0;
                            for (const bt of et(tt, pt, ht)) Rt += tt.slice(At, bt.index) + Lt(bt), At = bt.index + bt[0].length;
                            return Rt + tt.slice(At)
                          }

                          function mt(tt, pt, ht) {
                            const Lt = [];
                            let Rt = 0;
                            for (const At of et(tt, pt, ht)) Lt.push(tt.slice(Rt, At.index)), Rt = At.index + At[0].length;
                            return [...Lt, tt.slice(Rt)]
                          }

                          function Tt(tt, pt, ht) {
                            var Lt;
                            return ht + (pt.unicode && (null !== (Lt = tt.codePointAt(ht)) && void 0 !== Lt ? Lt : 0) > 65535 ? 2 : 1)
                          }
                        }, 7195: (tt, pt, ht) => {
                          ht.d(pt, {
                            d: () => Rt,
                            g: () => Lt,
                            k: () => At,
                            l: () => Gt,
                            n: () => bt
                          });
                          const Lt = ["sine", "triangle", "square", "sawtooth"],
                            Rt = 55,
                            At = {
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

                          function bt(tt) {
                            return "string" !== typeof tt ? tt : Object.hasOwn(At, tt) ? At[tt] : null
                          }

                          function Ut(tt, pt, ht) {
                            return Math.min(ht, Math.max(pt, tt))
                          }

                          function Gt(tt) {
                            const pt = Ut(tt.durationMs, 10, 500),
                              ht = Ut(tt.attackMs, 0, pt),
                              {
                                intonation: Rt
                              } = tt;
                            return {
                              waveform: Lt.includes(tt.waveform) ? tt.waveform : "sine",
                              pitchHz: Ut(tt.pitchHz, 20, 4e3),
                              glideSemitones: Ut(tt.glideSemitones, -24, 24),
                              durationMs: pt,
                              attackMs: ht,
                              releaseMs: Ut(tt.releaseMs, 0, pt - ht),
                              lowpassHz: null === tt.lowpassHz ? null : Ut(tt.lowpassHz, 20, 2e4),
                              volume: Ut(tt.volume, 0, 2),
                              intonation: {
                                variationSemitones: Ut(Rt.variationSemitones, 0, 6),
                                declineSemitones: Ut(Rt.declineSemitones, 0, 12),
                                questionRiseSemitones: Ut(Rt.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: Ut(Rt.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: Ut(tt.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const tt in modules) Object.freeze(modules[tt]);