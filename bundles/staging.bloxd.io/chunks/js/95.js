export const id = 95;
export const ids = [95, 111];
export const modules = {
    5997: (xx, Hx, Ox) => {
      Ox.d(Hx, {
        d: () => Nx,
        h: () => Ax
      });
      var rx = Ox(1271),
        Kx = Ox.n(rx),
        hx = Ox(64),
        cx = Ox(1360),
        Jx = Ox(6003),
        tx = Ox(2290),
        Sx = Ox(3633),
        Dx = Ox(6011),
        ox = Ox(1484);
      const ix = new WeakMap;
      let Xx = 0;

      function Ix(xx) {
        let Hx = ix.get(xx);
        return void 0 === Hx && (Hx = Xx++, ix.set(xx, Hx)), Hx
      }

      function jx(xx) {
        let {
          piece: Hx
        } = xx;
        return "space" === Hx.kind ? (0, ox.jsx)(ox.Fragment, {
          children: Hx.text
        }) : (0, ox.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${Hx.delayMs}ms`
          },
          children: (0, ox.jsx)(Jx.d, {
            text: "icon" === Hx.kind ? `[[${Hx.icon}]]` : Hx.text
          })
        })
      }

      function Nx(xx) {
        let {
          display: Hx
        } = xx;
        const {
          selectedLanguage: Ox
        } = (0, cx.D)(), rx = (0, hx.useMemo)((() => (0, Dx.c)((0, Dx.e)(Hx).plan.pieces)), [Hx, Ox.code]);
        return (0, ox.jsxs)("div", {
          className: Kx()("Dialogue", {
            DialogueAnimateIn: !1 !== Hx.animateIn
          }),
          children: [Hx.speakerName && (0, ox.jsx)(tx.e, {
            text: Hx.speakerName,
            className: "DialogueSpeaker"
          }), (0, ox.jsx)("p", {
            className: "DialogueLine",
            children: rx.map(((xx, Hx) => 1 === xx.length && "space" === xx[0].kind ? xx[0].text : (0, ox.jsx)("span", {
              className: "DialogueGlue",
              children: xx.map(((xx, Hx) => (0, ox.jsx)(jx, {
                piece: xx
              }, Hx)))
            }, Hx)))
          })]
        })
      }
      const Ax = (0, hx.memo)((function() {
        const xx = (0, Sx.k)("dialogue");
        return (0, ox.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: xx && (0, ox.jsx)(Nx, {
            display: xx
          }, Ix(xx))
        })
      }))
    },
    5872: (xx, Hx, Ox) => {
        Ox.r(Hx), Ox.d(Hx, {
          default: () => vh
        });
        var rx = Ox(64),
          Kx = Ox(1271),
          hx = Ox.n(Kx),
          cx = Ox(1848),
          Jx = Ox(1857),
          tx = Ox(17),
          Sx = Ox(83),
          Dx = Ox(5877),
          ox = Ox(5893),
          ix = Ox(5895),
          Xx = Ox(5412),
          Ix = Ox(1484);
        const jx = "/textures/docs/icons";

        function Nx(xx) {
          let {
            name: Hx,
            isTinted: Ox,
            className: rx,
            style: Kx
          } = xx;
          const cx = `${jx}/${Hx}.png`;
          return Ox ? (0, Ix.jsxs)("span", {
            className: hx()("DocsPixelIcon", "Tinted", rx),
            "aria-hidden": "true",
            style: Kx,
            children: [(0, Ix.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${cx}")`,
                WebkitMaskImage: `url("${cx}")`
              }
            }), (0, Ix.jsx)("img", {
              src: cx,
              alt: ""
            })]
          }) : (0, Ix.jsx)("img", {
            className: hx()("DocsPixelIcon", rx),
            src: cx,
            alt: "",
            "aria-hidden": "true",
            style: Kx
          })
        }
        const Ax = 1500;

        function fx() {
          const [xx, Hx] = (0, rx.useState)(null);
          (0, rx.useEffect)((() => {
            if (null === xx) return;
            const Ox = setTimeout((() => {
              Hx(null)
            }), Ax);
            return () => {
              clearTimeout(Ox)
            }
          }), [xx]);
          return [xx, xx => {
            (0, Xx.b)(xx).then((() => {
              Hx({
                text: xx,
                failed: !1
              })
            }), (Ox => {
              console.error("Could not copy to the clipboard", Ox), Hx({
                text: xx,
                failed: !0
              })
            }))
          }]
        }

        function Tx(xx) {
          let {
            text: Hx,
            label: Ox,
            className: rx
          } = xx;
          const [Kx, cx] = fx(), Jx = !1 === (null === Kx || void 0 === Kx ? void 0 : Kx.failed);
          return (0, Ix.jsxs)("button", {
            type: "button",
            className: hx()("DocsCopyButton", rx, {
              Copied: Jx
            }),
            title: "Copy to clipboard",
            "aria-label": Ox ? void 0 : `Copy ${Hx}`,
            onClick: xx => {
              xx.stopPropagation(), cx(Hx)
            },
            children: [(0, Ix.jsx)(Nx, {
              name: Jx ? "check" : "copy"
            }), Ox && (0, Ix.jsx)("span", {
              children: Jx ? "Copied" : null !== Kx && void 0 !== Kx && Kx.failed ? "Copy failed" : Ox
            })]
          })
        }
        Dx.e.registerLanguage("javascript", ox.e), Dx.e.registerLanguage("typescript", ix.d);
        const ax = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          Px = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          zx = 24;

        function Wx(xx) {
          let {
            code: Hx,
            lang: Ox,
            compact: Kx = !1
          } = xx;
          const cx = (0, rx.useMemo)((() => function(xx, Hx) {
              const Ox = ax[Hx];
              return Ox ? Dx.e.highlight(xx, {
                language: Ox
              }).value : xx.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(Hx, Ox)), [Hx, Ox]),
            Jx = Hx.split("\n").length,
            tx = !Kx && Jx > zx + 6,
            [Sx, ox] = (0, rx.useState)(!1),
            ix = ax[Ox];
          return (0, Ix.jsxs)("div", {
            className: hx()("DocsCodeBlock", {
              Compact: Kx,
              Collapsed: tx && !Sx
            }),
            children: [!Kx && (0, Ix.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Ix.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: ix ? Px[ix] : "Text"
              }), (0, Ix.jsx)(Tx, {
                text: Hx,
                label: "Copy"
              })]
            }), (0, Ix.jsx)("pre", {
              children: (0, Ix.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: cx
                }
              })
            }), tx && (0, Ix.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": Sx,
              onClick: () => {
                ox(!Sx)
              },
              children: [(0, Ix.jsx)(Nx, {
                name: Sx ? "chevron-up" : "chevron-down"
              }), Sx ? "Show less" : `Show all ${Jx} lines`]
            })]
          })
        }
        var Yx = Ox(5901);
        var Fx = Ox(5906);
        const ux = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function dx(xx) {
          const Hx = new Map;
          let Ox, rx = [],
            Kx = !1;
          const hx = () => {
            Ox && Hx.set(Ox.name, Ox.lines.join("\n").trimEnd())
          };
          for (const cx of xx.split("\n")) {
            const xx = cx.match(ux);
            Kx || cx.startsWith("/*") ? (Kx || (hx(), Ox = void 0), rx.push(cx), Kx = !cx.includes("*/")) : xx ? (hx(), Ox = {
              name: xx[1],
              lines: [...rx, cx]
            }, rx = []) : Ox && (cx.startsWith(" ") || cx.startsWith("\t") || /^[}\])|]/.test(cx)) ? Ox.lines.push(cx) : Ox && "" !== cx.trim() && (hx(), Ox = void 0)
          }
          return hx(), Hx
        }

        function Gx(xx) {
          return "methods" === xx || "callbacks" === xx || "settings" === xx
        }
        const bx = {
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
              setterSnippet: (xx, Hx) => `api.setClientOption(playerId, "${xx}", ${Hx})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (xx, Hx) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${xx}", ${Hx})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (xx, Hx) => `api.setMobSetting(mobId, "${xx}", ${Hx})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (xx, Hx) => `api.setVehicleSetting(vehicleId, "${xx}", ${Hx})`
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
          Mx = {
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

        function Qx(xx) {
          return xx.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function mx(xx) {
          let Hx = !1;
          return xx.split("\n").map((xx => (xx.startsWith("```") && (Hx = !Hx), !Hx && /^#{3,} /.test(xx) ? xx.slice(1) : xx))).join("\n")
        }

        function sx(xx) {
          return "readme" === xx ? "getting-started" : Qx(xx)
        }
        const nx = "## Glossary of Referenced Types";
        const lx = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...Fx.c.flatMap((xx => {
            const Hx = {
              id: xx.id,
              slug: sx(xx.id),
              title: xx.title,
              markdown: xx.content,
              ...bx[xx.id]
            };
            if ("readme" === xx.id) return function(xx) {
              const Hx = xx.markdown.indexOf(nx),
                Ox = xx.markdown.indexOf("\n```", Hx),
                rx = xx.markdown.indexOf("\n```", Ox + 1);
              if (-1 === Hx || -1 === Ox || -1 === rx) throw new Error(`Getting started has no "${nx}" section with a code block`);
              const Kx = xx.markdown.slice(Hx + 31, Ox).trim(),
                hx = [...dx(xx.markdown.slice(xx.markdown.indexOf("\n", Ox + 1) + 1, rx))].map((xx => {
                  let [Hx, Ox] = xx;
                  return `## ${Hx}\n\n\`\`\`ts\n${Ox}\n\`\`\`\n`
                })),
                cx = xx.markdown.slice(xx.markdown.indexOf("\n", rx + 1) + 1);
              return [{
                ...xx,
                markdown: `${xx.markdown.slice(0,Hx)}${cx}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${Kx}\n\n${hx.join("\n")}`
              }]
            }(Hx);
            if ("howTo" === xx.id) {
              const {
                parent: xx,
                guides: Ox
              } = function(xx) {
                const [Hx, ...Ox] = xx.markdown.split(/^(?=## )/m), rx = [Hx], Kx = [];
                for (const cx of Ox) {
                  var hx;
                  const Hx = cx.indexOf("\n"),
                    Ox = cx.slice(3, Hx).trim(),
                    Jx = cx.slice(Hx + 1);
                  if (!Jx.includes("```")) {
                    rx.push(cx);
                    continue
                  }
                  const tx = null !== (hx = Mx[Ox]) && void 0 !== hx ? hx : {
                    icon: "lightbulb",
                    summary: `How to use ${Ox.toLowerCase()} in World Code.`
                  };
                  Kx.push({
                    id: `${xx.id}${Ox.split(/[^A-Za-z0-9]+/).map((xx=>xx.charAt(0).toUpperCase()+xx.slice(1))).join("")}`,
                    slug: `${xx.slug}-${Qx(Ox)}`,
                    title: Ox,
                    layout: "article",
                    sourceAnchor: (0, Yx.s)(Ox),
                    markdown: `# ${Ox}\n\n${mx(Jx)}`,
                    ...tx
                  })
                }
                return {
                  parent: {
                    ...xx,
                    markdown: rx.join(""),
                    childPageIds: Kx.map((xx => xx.id))
                  },
                  guides: Kx
                }
              }(Hx);
              return [xx, ...Ox]
            }
            return [Hx]
          }))],
          ex = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...lx.filter((xx => void 0 !== xx.sourceAnchor)).map((xx => xx.id))]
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

        function px(xx) {
          return lx.find((Hx => Hx.id === xx))
        }
        const Ex = new Map;

        function Rx(xx) {
          let Hx = Ex.get(xx.id);
          return Hx || (Hx = (0, Yx.u)(xx.markdown, "changelog" === xx.layout ? 3 : 2), Ex.set(xx.id, Hx)), Hx
        }

        function Ux(xx, Hx) {
          return Rx(xx).sections.some((xx => xx.heading.anchor === Hx || xx.blocks.some((xx => "heading" === xx.kind && xx.anchor === Hx))))
        }

        function qx(xx) {
          const [Hx, ...Ox] = xx.replace(/^#/, "").split("-"), rx = lx.find((xx => xx.id === Hx));
          if (!rx) return null;
          const Kx = Ox.length > 0 ? (0, Yx.s)(Ox.join("-")) : "";
          for (const cx of null !== (hx = rx.childPageIds) && void 0 !== hx ? hx : []) {
            var hx;
            const xx = px(cx);
            if (xx.sourceAnchor === Kx) return {
              page: xx,
              anchor: ""
            };
            if (Ux(xx, Kx)) return {
              page: xx,
              anchor: Kx
            }
          }
          return {
            page: rx,
            anchor: Kx
          }
        }
        const Lx = {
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

        function Vx(xx, Hx) {
          let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const rx = Hx.slug ? `${xx}/${Hx.slug}` : xx;
          return Ox ? `${rx}#${Ox}` : rx
        }
        var wx = Ox(5919);
        const Bx = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          Zx = new Set(["GameApi", "Console", "_TypeOf"]),
          gx = 4;

        function Cx(xx) {
          let Hx = xx.length;
          for (; Hx > 0 && "" === xx[Hx - 1].trim();) Hx--;
          return xx.slice(0, Hx)
        }

        function kx(xx) {
          var Hx;
          const Ox = Cx(xx);
          if (null === (Hx = Ox.at(-1)) || void 0 === Hx || !Hx.trimEnd().endsWith("*/")) return {
            lines: Ox,
            doc: ""
          };
          const rx = Ox.findLastIndex((xx => xx.startsWith("/**")));
          return -1 === rx ? {
            lines: Ox,
            doc: ""
          } : {
            lines: Cx(Ox.slice(0, rx)),
            doc: Ox.slice(rx).join("\n")
          }
        }

        function yx(xx) {
          var Hx;
          const Ox = xx.split("\n"),
            rx = Ox.flatMap(((xx, Hx) => Bx.test(xx) ? [Hx] : []));
          let Kx = kx(Ox.slice(0, null !== (Hx = rx[0]) && void 0 !== Hx ? Hx : Ox.length)).doc;
          return rx.map(((xx, Hx) => {
            var hx;
            const cx = kx(Ox.slice(xx, null !== (hx = rx[Hx + 1]) && void 0 !== hx ? hx : Ox.length)),
              Jx = {
                name: Ox[xx].match(Bx)[1],
                doc: Kx,
                lines: cx.lines
              };
            return Kx = cx.doc, Jx
          }))
        }

        function vx(xx) {
          var Hx;
          const Ox = xx.match(/^readonly \[([\s\S]*)\]$/);
          return Ox ? null !== (Hx = Ox[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== Hx ? Hx : [] : null
        }

        function xH(xx) {
          if (!xx.startsWith("{") || !xx.endsWith("}")) return null;
          const Hx = {
              keys: [],
              values: []
            },
            Ox = xx => {
              const Ox = xx.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              Ox && (Hx.keys.push(Ox[1].startsWith('"') ? Ox[1] : `"${Ox[1]}"`), Hx.values.push(Ox[2].trim()))
            };
          let rx = 0,
            Kx = "";
          for (const hx of xx.slice(1, -1)) "{[(".includes(hx) ? rx++ : "}])".includes(hx) && rx--, ";" === hx && 0 === rx ? (Ox(Kx), Kx = "") : Kx += hx;
          return Ox(Kx), Hx
        }

        function HH(xx) {
          return xx.length > gx ? `\n\t| ${xx.join("\n\t| ")}` : xx.join(" | ")
        }

        function OH(xx, Hx) {
          const Ox = function(xx, Hx) {
            return xx.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((xx, Ox) => {
              var rx;
              const Kx = null === (rx = Hx.get(Ox)) || void 0 === rx ? void 0 : rx.object;
              return Kx ? HH(Kx.values) : xx
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((xx, Ox) => {
              var rx, Kx;
              const hx = null === (rx = Hx.get(Ox)) || void 0 === rx || null === (Kx = rx.object) || void 0 === Kx ? void 0 : Kx.values.map(vx);
              return null !== hx && void 0 !== hx && hx.every((xx => null !== xx)) ? HH([...new Set(hx.flat())]) : xx
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((xx, Ox) => {
              var rx;
              const Kx = null === (rx = Hx.get(Ox)) || void 0 === rx ? void 0 : rx.members;
              return Kx ? HH(Kx) : xx
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((xx, Ox) => {
              var rx;
              const Kx = null === (rx = Hx.get(Ox)) || void 0 === rx ? void 0 : rx.object;
              return Kx ? HH(Kx.keys) : xx
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((xx, Ox) => {
              var rx, Kx;
              return null !== (rx = null === (Kx = Hx.get(Ox)) || void 0 === Kx ? void 0 : Kx.text) && void 0 !== rx ? rx : xx
            }))
          }(xx.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), Hx);
          return [xx.doc, Ox].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function rH(xx) {
          const Hx = yx(xx),
            Ox = function(xx) {
              const Hx = new Map,
                Ox = xx.find((xx => "_TypeOf" === xx.name));
              let rx = null;
              const Kx = () => {
                if (rx) {
                  const xx = rx.lines.join("\n");
                  Hx.set(rx.name, {
                    text: xx,
                    members: vx(xx),
                    object: xH(xx)
                  })
                }
              };
              for (const hx of Ox.lines.slice(1, -1)) {
                const xx = hx.match(/^\t([\w$]+): (.+)$/);
                xx ? (Kx(), rx = {
                  name: xx[1],
                  lines: [xx[2]]
                }) : rx && rx.lines.push(hx.replace(/^\t/, ""))
              }
              return Kx(), Hx
            }(Hx),
            rx = new Map;
          for (const Kx of Hx) Zx.has(Kx.name) || rx.has(Kx.name) || rx.set(Kx.name, OH(Kx, Ox));
          return rx
        }
        let KH, hH, cH;

        function JH() {
          return hH ??= function(xx) {
            const Hx = yx(xx).find((xx => "GameApi" === xx.name)),
              Ox = new Map,
              rx = Hx.lines;
            for (let hx = 0; hx < rx.length; hx++) {
              var Kx;
              if (!rx[hx].trimStart().startsWith("/**")) continue;
              const xx = hx;
              for (; hx < rx.length && !rx[hx].includes("*/");) hx++;
              const Hx = null === (Kx = rx[hx + 1]) || void 0 === Kx ? void 0 : Kx.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!Hx) continue;
              let cx = null;
              const Jx = [];
              let tx = "description",
                Sx = !1;
              for (const Ox of rx.slice(xx, hx + 1).join("\n").split("\n").map((xx => xx.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const xx = Ox.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                xx ? (cx = xx[1].trim(), tx = "deprecation") : Ox.startsWith("@") ? (tx = "otherTag", Sx = !0) : "" === Ox.trim() ? Sx || (tx = "description", Jx.push(Ox)) : "deprecation" !== tx || /^[A-Z]/.test(Ox.trim()) ? "otherTag" !== tx && (tx = "description", Jx.push(Ox)) : cx = `${cx} ${Ox.trim()}`.trim()
              }
              Ox.set(Hx[1], {
                deprecation: cx,
                description: Jx.join("\n").trim()
              })
            }
            return Ox
          }(wx.default), hH
        }

        function tH() {
          if (!cH) {
            cH = new Map;
            for (const xx of lx) {
              const Hx = (0, Yx.t)(Rx(xx)).flatMap((xx => xx.blocks));
              for (const xx of (0, Yx.k)(Hx))
                if ("ts" === xx.lang || "typescript" === xx.lang)
                  for (const [Hx, Ox] of dx(xx.code)) cH.set(Hx, Ox)
            }
            for (const [xx, Hx] of(KH ??= rH(wx.default), KH)) cH.has(xx) || cH.set(xx, Hx)
          }
          return cH
        }
        const SH = {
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
        let DH;

        function oH() {
          if (!DH) {
            DH = new Map;
            for (const xx of lx)
              if (Gx(xx.layout))
                for (const Hx of Rx(xx).sections) DH.has(Hx.heading.text) || DH.set(Hx.heading.text, {
                  pageId: xx.id,
                  anchor: Hx.heading.anchor
                })
          }
          return DH
        }

        function iH(xx) {
          const Hx = xx.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return Hx ? oH().get(Hx[1]) : void 0
        }
        var XH = Ox(1480);
        const IH = (0, rx.createContext)("/docs"),
          jH = (0, rx.createContext)(null),
          NH = (0, rx.createContext)(!1),
          AH = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function fH(xx) {
          const Hx = xx.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return Hx ? Hx[1] : null
        }

        function TH(xx) {
          let {
            colour: Hx
          } = xx;
          return (0, Ix.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: Hx
            },
            "aria-hidden": "true"
          })
        }

        function aH(xx) {
          const Hx = [];
          let Ox = 0;
          for (const rx of xx.matchAll(AH)) Hx.push(xx.slice(Ox, rx.index), (0, Ix.jsx)(TH, {
            colour: rx[0]
          }), rx[0]), Ox = rx.index + rx[0].length;
          return Hx.push(xx.slice(Ox)), Hx
        }

        function PH(xx) {
          let {
            href: Hx,
            children: Ox
          } = xx;
          const Kx = (0, rx.useContext)(IH);
          if (Hx.startsWith("#")) {
            const xx = qx(Hx);
            if (xx) return (0, Ix.jsx)(cx.b, {
              to: Vx(Kx, xx.page, xx.anchor),
              children: (0, Ix.jsx)(NH.Provider, {
                value: !0,
                children: Ox
              })
            })
          }
          return (0, Ix.jsx)("a", {
            href: Hx,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Ix.jsx)(NH.Provider, {
              value: !0,
              children: Ox
            })
          })
        }

        function zH(xx) {
          let {
            code: Hx
          } = xx;
          const Ox = (0, rx.useContext)(IH);
          if ((0, rx.useContext)(NH)) return (0, Ix.jsx)("code", {
            className: "DocsInlineCode",
            children: Hx
          });
          if (tH().has(Hx)) return (0, Ix.jsx)(uH, {
            type: Hx
          });
          const Kx = iH(Hx);
          if (Kx) return (0, Ix.jsx)(cx.b, {
            className: "DocsInlineCode DocsSymbolLink",
            to: Vx(Ox, px(Kx.pageId), Kx.anchor),
            children: Hx
          });
          const hx = fH(Hx);
          return (0, Ix.jsxs)("code", {
            className: "DocsInlineCode",
            children: [hx && (0, Ix.jsx)(TH, {
              colour: hx
            }), Hx]
          })
        }

        function WH(xx) {
          let {
            text: Hx
          } = xx;
          const Ox = [];
          let Kx = 0;
          for (const rx of Hx.matchAll(Yx.g)) {
            rx.index > Kx && Ox.push(...aH(Hx.slice(Kx, rx.index)));
            const [, xx, hx, cx, Jx, tx] = rx;
            xx ? Ox.push((0, Ix.jsx)(zH, {
              code: (0, Yx.l)(xx, hx)
            })) : cx ? Ox.push((0, Ix.jsx)("strong", {
              children: (0, Ix.jsx)(WH, {
                text: cx
              })
            })) : Ox.push((0, Ix.jsx)(PH, {
              href: tx,
              children: (0, Ix.jsx)(WH, {
                text: Jx
              })
            })), Kx = rx.index + rx[0].length
          }
          return Kx < Hx.length && Ox.push(...aH(Hx.slice(Kx))), (0, Ix.jsx)(Ix.Fragment, {
            children: Ox.map(((xx, Hx) => (0, Ix.jsx)(rx.Fragment, {
              children: xx
            }, Hx)))
          })
        }
        const YH = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          FH = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function uH(xx) {
          let {
            type: Hx
          } = xx;
          const Ox = tH(),
            Kx = [];
          for (const rx of Hx.trim().matchAll(YH)) {
            const [xx, Hx, hx, cx, Jx] = rx;
            Hx ? Kx.push((0, Ix.jsx)("span", {
              className: "DocsTypeString",
              children: xx
            })) : hx && Ox.has(hx) ? Kx.push((0, Ix.jsx)(MH, {
              name: hx,
              definition: Ox.get(hx)
            })) : hx ? Kx.push((0, Ix.jsx)("span", {
              className: FH.has(hx) ? "DocsTypeKeyword" : "DocsTypeName",
              children: xx
            })) : cx ? Kx.push((0, Ix.jsx)("span", {
              className: "DocsTypeNumber",
              children: xx
            })) : Jx ? Kx.push(" ") : Kx.push((0, Ix.jsx)("span", {
              className: "DocsTypePunctuation",
              children: xx
            }))
          }
          return (0, Ix.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: Kx.map(((xx, Hx) => (0, Ix.jsx)(rx.Fragment, {
              children: xx
            }, Hx)))
          })
        }
        const dH = 480,
          GH = 6;
        let bH = 0;

        function MH(xx) {
          let {
            name: Hx,
            definition: Ox
          } = xx;
          const Kx = (0, rx.useContext)(IH),
            hx = SH[Hx],
            Jx = (0, rx.useRef)(null),
            tx = (0, rx.useRef)(null),
            Dx = (0, rx.useRef)(null),
            [ox, ix] = (0, rx.useState)(!1),
            [Xx, jx] = (0, rx.useState)(null),
            Ax = (0, rx.useRef)(),
            fx = (0, rx.useContext)(jH),
            [Tx] = (0, rx.useState)((() => "DocsTypePopover-" + bH++)),
            ax = () => {
              clearTimeout(Ax.current), ix(!0)
            },
            Px = () => {
              clearTimeout(Ax.current), Ax.current = setTimeout((() => {
                ix(!1)
              }), 120)
            };
          return (0, rx.useEffect)((() => {
            if (!ox) return;
            const xx = xx => {
              if ("Escape" === xx.key) {
                var Hx, Ox;
                if (null !== (Hx = tx.current) && void 0 !== Hx && Hx.contains(document.activeElement)) null === (Ox = Jx.current) || void 0 === Ox || Ox.focus();
                ix(!1)
              }
            };
            return document.addEventListener("keydown", xx), () => {
              document.removeEventListener("keydown", xx)
            }
          }), [ox]), (0, rx.useEffect)((() => () => {
            clearTimeout(Ax.current)
          }), []), (0, rx.useLayoutEffect)((() => {
            if (!ox || !Jx.current || !tx.current) return void jx(null);
            const xx = Jx.current.getBoundingClientRect(),
              Hx = tx.current.offsetHeight,
              Ox = Math.min(dH, window.innerWidth - 32),
              rx = Math.min(Math.max(16, xx.left), window.innerWidth - Ox - 16),
              Kx = xx.bottom + GH + Hx < window.innerHeight;
            jx({
              left: rx,
              top: Kx ? xx.bottom + GH : Math.max(16, xx.top - GH - Hx)
            })
          }), [ox]), (0, Ix.jsxs)(Ix.Fragment, {
            children: [(0, Ix.jsx)("button", {
              type: "button",
              ref: Jx,
              className: "DocsTypeLink",
              "aria-expanded": ox,
              "aria-describedby": ox ? Tx : void 0,
              onMouseEnter: ax,
              onMouseLeave: Px,
              onFocus: ax,
              onBlur: Px,
              onKeyDown: xx => {
                "Tab" === xx.key && !xx.shiftKey && Dx.current && (xx.preventDefault(), Dx.current.focus())
              },
              onClick: ax,
              children: Hx
            }), ox && (0, Sx.createPortal)((0, Ix.jsxs)("span", {
              ref: tx,
              id: Tx,
              className: "DocsTypePopover",
              role: "tooltip",
              style: Xx ? {
                left: Xx.left,
                top: Xx.top,
                maxWidth: dH
              } : {
                visibility: "hidden"
              },
              onMouseEnter: ax,
              onMouseLeave: Px,
              onFocus: ax,
              onBlur: Px,
              children: [(0, Ix.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Ix.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: Hx
                }), hx && (0, Ix.jsxs)(cx.b, {
                  ref: Dx,
                  className: "DocsTypePopoverLink",
                  to: Vx(Kx, px(hx)),
                  onClick: () => {
                    ix(!1)
                  },
                  onKeyDown: xx => {
                    if ("Tab" === xx.key) {
                      var Hx;
                      if (xx.preventDefault(), xx.shiftKey || !Jx.current || ! function(xx, Hx) {
                          const Ox = [...document.querySelectorAll(XH.b)],
                            rx = Ox.slice(Ox.indexOf(xx) + 1).find((xx => xx.getClientRects().length > 0 && !(null !== Hx && void 0 !== Hx && Hx.contains(xx))));
                          return null === rx || void 0 === rx || rx.focus(), void 0 !== rx
                        }(Jx.current, tx.current)) null === (Hx = Jx.current) || void 0 === Hx || Hx.focus();
                      xx.shiftKey || ix(!1)
                    }
                  },
                  children: [px(hx).title, (0, Ix.jsx)(Nx, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Ix.jsx)(Wx, {
                lang: "ts",
                code: Ox,
                compact: !0
              })]
            }), null !== fx && void 0 !== fx ? fx : document.body)]
          })
        }
        var QH = Ox(212),
          mH = Ox(5925),
          sH = Ox(5928),
          nH = Ox(5930);
        const lH = {
          progressBar: {
            LO: 30,
            VO: .075,
            wO: 5,
            BO: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            ZO: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            CO: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            kO: !0,
            scale: 3,
            rotation: 15,
            yO: !1
          },
          gravityBar: {
            LO: 30,
            Hr: .25,
            rr: 3,
            Kr: .8,
            gravity: 1,
            hr: 1.5,
            cr: 8,
            Jr: 4,
            BO: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Sr: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            ir: 5,
            Xr: 1200,
            Ir: .15,
            jr: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var eH = Ox(390),
          pH = Ox(2389);

        function EH(xx) {
          return xx.startsWith("fa-")
        }
        const RH = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          UH = {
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

        function qH(xx) {
          return "string" === typeof xx ? "text" : "entityName" in xx || "translationKey" in xx ? "other" : (0, eH.xb)(xx) ? "progressBar" : (0, eH.tb)(xx) ? "keyBinding" : "icon" in xx ? "icon" : "str" in xx && "string" === typeof xx.str ? "text" : "other"
        }
        const LH = [{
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
          VH = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...LH],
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
                options: pH.i
              },
              isRequired: !0
            }, ...LH],
            other: []
          };

        function wH(xx) {
          return "string" === typeof xx ? {
            str: xx
          } : xx
        }

        function BH(xx, Hx) {
          let Ox = wH(xx);
          for (const rx of Hx) Ox = Ox && "object" === typeof Ox ? Ox[rx] : void 0;
          return Ox
        }

        function ZH(xx, Hx, Ox) {
          const rx = (xx, Kx) => {
            var hx;
            const cx = Hx[Kx],
              Jx = {
                ...xx
              };
            if (Kx === Hx.length - 1) return void 0 === Ox ? delete Jx[cx] : Jx[cx] = Ox, Jx;
            const tx = rx(null !== (hx = xx[cx]) && void 0 !== hx ? hx : {}, Kx + 1);
            return 0 === Object.keys(tx).length ? delete Jx[cx] : Jx[cx] = tx, Jx
          };
          return function(xx) {
            const Hx = Object.keys(xx);
            return "string" === typeof xx.str && 1 === Hx.length ? xx.str : xx
          }(rx(wH(xx), 0))
        }

        function gH(xx, Hx) {
          const Ox = qH(xx),
            rx = VH[Ox].find((xx => xx.path.join(".") === Hx.join("."))),
            Kx = null !== rx && void 0 !== rx && rx.isRequired && "other" !== Ox ? BH(UH[Ox], Hx) : void 0;
          return ZH(xx, Hx, Kx)
        }

        function CH(xx) {
          switch (qH(xx)) {
            case "text":
              return String(BH(xx, ["str"]));
            case "icon":
              return String(BH(xx, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(BH(xx,["progress"])))}%`;
            case "keyBinding":
              return String(BH(xx, ["action"]));
            case "other":
              return JSON.stringify(xx)
          }
        }
        const kH = /^[A-Za-z_$][\w$]*$/;

        function yH(xx) {
          if (Array.isArray(xx)) return `[${xx.map(yH).join(", ")}]`;
          if (xx && "object" === typeof xx) {
            const Hx = Object.entries(xx).map((xx => {
              let [Hx, Ox] = xx;
              return `${kH.test(Hx)?Hx:JSON.stringify(Hx)}: ${yH(Ox)}`
            }));
            return 0 === Hx.length ? "{}" : `{ ${Hx.join(", ")} }`
          }
          return JSON.stringify(xx)
        }

        function vH(xx) {
          const Hx = xx.map(yH),
            Ox = `[${Hx.join(", ")}]`;
          return Ox.length <= 60 ? Ox : `[\n${Hx.map((xx=>`    ${xx},`)).join("\n")}\n]`
        }
        const xO = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function HO(xx) {
          let Hx = "";
          for (let Kx = 0; Kx < xx.length; Kx++) {
            const hx = xx[Kx];
            if ("\\" === hx) {
              var Ox;
              const rx = null !== (Ox = xx[Kx + 1]) && void 0 !== Ox ? Ox : "";
              Hx += "'" === rx ? "'" : hx + rx, Kx++
            } else if ('"' === hx) Hx += '\\"';
            else {
              var rx;
              Hx += null !== (rx = xO[hx]) && void 0 !== rx ? rx : hx
            }
          }
          return `"${Hx}"`
        }

        function OO(xx) {
          if ("string" === typeof xx) return !0;
          if (!xx || "object" !== typeof xx || Array.isArray(xx)) return !1;
          const Hx = xx;
          return "ProgressBar" === Hx.type ? "number" === typeof Hx.progress : "StyledKeyBinding" === Hx.type ? pH.i.includes(Hx.action) : "string" === typeof Hx.icon || "string" === typeof Hx.str || "string" === typeof Hx.entityName || "string" === typeof Hx.translationKey
        }

        function rO(xx) {
          let Hx;
          try {
            Hx = function(xx) {
              let Hx = "",
                Ox = "",
                rx = 0;
              const Kx = () => {
                Hx += Ox.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), Ox = ""
              };
              for (; rx < xx.length;) {
                const hx = xx.slice(rx).search(/["'`]|\/\//);
                if (-1 === hx) {
                  Ox += xx.slice(rx);
                  break
                }
                Ox += xx.slice(rx, rx + hx);
                const cx = rx + hx,
                  Jx = xx[cx];
                if ("/" === Jx) {
                  const Hx = xx.indexOf("\n", cx);
                  rx = -1 === Hx ? xx.length : Hx;
                  continue
                }
                if (Kx(), "`" === Jx) throw new Error("Use quotes rather than template strings.");
                let tx = cx + 1;
                for (; tx < xx.length && xx[tx] !== Jx;) tx += "\\" === xx[tx] ? 2 : 1;
                if (tx >= xx.length) throw new Error("A string is missing its closing quote.");
                const Sx = xx.slice(cx + 1, tx);
                Hx += HO(Sx), rx = tx + 1
              }
              return Kx(), JSON.parse(Hx)
            }(xx.trim())
          } catch (rx) {
            return {
              parts: null,
              error: rx instanceof SyntaxError ? "This isn't a valid array yet." : rx.message
            }
          }
          if (!Array.isArray(Hx)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const Ox = Hx.findIndex((xx => !OO(xx)));
          return -1 !== Ox ? {
            parts: null,
            error: `Part ${Ox+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: Hx,
            error: null
          }
        }
        const KO = 1 / QH.i.clientTicksPerSecond,
          hO = 700,
          cO = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          JO = {
            progressBar: lH.progressBar.ZO,
            timedClick: lH.timedClick.icon,
            gravityBar: lH.gravityBar.icon,
            precisionBar: lH.precisionBar.icon,
            rhythmClick: lH.rhythmClick.icon
          };

        function tO(xx) {
          let {
            type: Hx
          } = xx;
          const [Ox, Kx] = (0, rx.useState)("ready"), [cx, Jx] = (0, rx.useState)(1), [tx, Sx] = (0, rx.useState)(!0), Dx = (0, rx.useRef)(null), ox = (0, rx.useRef)(null), ix = (0, rx.useRef)(null), Xx = (0, rx.useRef)(new Set), jx = (0, rx.useRef)(!1), Ax = JO[Hx], fx = (0, rx.useMemo)((() => ({
            getState: () => {
              var xx, Hx;
              return null !== (xx = null === (Hx = ix.current) || void 0 === Hx ? void 0 : Hx.getState()) && void 0 !== xx ? xx : cO
            },
            onFrame: xx => (Xx.current.add(xx), () => {
              Xx.current.delete(xx)
            })
          })), []);
          (0, rx.useEffect)((() => {
            const xx = Dx.current,
              Hx = ox.current;
            if (!xx || !Hx) return;
            const Ox = new ResizeObserver((() => {
              Jx(xx.clientWidth / Math.max(1, Hx.offsetWidth))
            }));
            return Ox.observe(xx), () => {
              Ox.disconnect()
            }
          }), []), (0, rx.useEffect)((() => {
            var xx;
            if ("playing" !== Ox) return;
            let rx = !1;
            const hx = new nH.f[Hx](lH[Hx], (xx => {
              rx = !0, Sx(!1), Kx(xx ? "succeeded" : "failed")
            }), (() => {}));
            ix.current = hx;
            let cx = 0,
              Jx = performance.now(),
              tx = requestAnimationFrame((function xx(Hx) {
                for (cx += Math.min(.25, (Hx - Jx) / 1e3), Jx = Hx; cx >= KO && !rx;) cx -= KO, hx.handleTick(KO);
                for (const Ox of Xx.current) Ox();
                rx || (tx = requestAnimationFrame(xx))
              }));
            return null === (xx = Dx.current) || void 0 === xx || xx.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(tx), hx.tearDown(), ix.current = null, jx.current = !1
            }
          }), [Ox, Hx]), (0, rx.useEffect)((() => {
            if (tx) return;
            const xx = setTimeout((() => {
              Sx(!0)
            }), hO);
            return () => {
              clearTimeout(xx)
            }
          }), [tx]);
          const Tx = xx => {
            var Hx;
            "playing" === Ox && jx.current !== xx && (jx.current = xx, null === (Hx = ix.current) || void 0 === Hx || Hx.handleMouseInput(xx))
          };
          return (0, Ix.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Ix.jsxs)("div", {
              ref: Dx,
              className: hx()("DocsQteStage", {
                Playing: "playing" === Ox
              }),
              tabIndex: "playing" === Ox ? 0 : -1,
              role: "playing" === Ox ? "button" : void 0,
              "aria-label": "playing" === Ox ? `${Hx} quick time event: click or press Space` : void 0,
              onPointerDown: xx => {
                0 === xx.button && Tx(!0)
              },
              onPointerUp: () => {
                Tx(!1)
              },
              onPointerLeave: () => {
                Tx(!1)
              },
              onPointerCancel: () => {
                Tx(!1)
              },
              onKeyDown: xx => {
                "playing" !== Ox || " " !== xx.key && "Enter" !== xx.key || (xx.preventDefault(), Tx(!0))
              },
              onKeyUp: xx => {
                "playing" !== Ox || " " !== xx.key && "Enter" !== xx.key || Tx(!1)
              },
              children: [(0, Ix.jsx)("div", {
                ref: ox,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${cx})`
                },
                children: "playing" === Ox && (0, Ix.jsx)(sH.d.Provider, {
                  value: fx,
                  children: (0, Ix.jsx)(mH.e, {
                    qte: {
                      type: Hx,
                      parameters: lH[Hx]
                    }
                  })
                })
              }), "playing" !== Ox && (0, Ix.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== Ox && (0, Ix.jsxs)("div", {
                  className: hx()("DocsQteResult", "succeeded" === Ox ? "Succeeded" : "Failed"),
                  children: [(0, Ix.jsx)(Nx, {
                    name: "succeeded" === Ox ? "check" : "cross",
                    isTinted: !0
                  }), (0, Ix.jsx)("span", {
                    children: "succeeded" === Ox ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Ix.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !tx,
                  onClick: () => {
                    Kx("playing")
                  },
                  children: [(0, Ix.jsx)(Nx, {
                    name: "ready" === Ox ? "play" : "replay"
                  }), (0, Ix.jsx)("span", {
                    children: "ready" === Ox ? `Try ${Hx}` : "Play again"
                  })]
                })]
              })]
            }), Ax && !EH(Ax) && (0, Ix.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Ix.jsx)("code", {
                children: Ax
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function SO(xx) {
          let {
            level: Hx,
            text: Ox,
            anchor: rx,
            className: Kx
          } = xx;
          const cx = `h${Math.min(Hx,6)}`;
          return (0, Ix.jsxs)(cx, {
                id: rx,
                className: hx()("DocsHeading", Kx),
                children: [(0, Ix.jsx)(WH, {
                      text: Ox
                    }), (0, Ix.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${rx}`,
                        "aria-label": `Link to ${Ox.replace(/`/g,"")}`,children:"#"})]})}function DO(xx){let{items:Hx,ordered:Ox}=xx;const rx=Ox?"ol":"ul";return(0,Ix.jsx)(rx,{className:"DocsList",children:Hx.map(((xx,Hx)=>(0,Ix.jsxs)("li",{children:[(0,Ix.jsx)(WH,{text:xx.text}),xx.children.length>0&&(0,Ix.jsx)(DO,{items:xx.children,ordered:Ox})]},Hx)))})}function oO(xx){const Hx=xx[0],Ox="paragraph"===(null===Hx||void 0===Hx?void 0:Hx.kind)?Hx.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(Ox)?"warning":/^\*\*(tip|prefer)/.test(Ox)?"tip":"note"}function iO(xx){let{block:Hx}=xx;switch(Hx.kind){case"heading":return(0,Ix.jsx)(SO,{level:Hx.level,text:Hx.text,anchor:Hx.anchor});case"paragraph":return(0,Ix.jsx)("p",{children:(0,Ix.jsx)(WH,{text:Hx.text})});case"code":{const xx="ts"===Hx.lang?function(xx){const Hx=xx.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return Hx&&Object.hasOwn(lH,Hx[1])?Hx[1]:null}(Hx.code):null;return(0,Ix.jsxs)(Ix.Fragment,{children:[(0,Ix.jsx)(Wx,{code:Hx.code,lang:Hx.lang}),xx&&(0,Ix.jsx)(tO,{type:xx})]})}case"table":return(0,Ix.jsx)("div",{className:"DocsTableScroll",children:(0,Ix.jsxs)("table",{className:"DocsTable",children:[(0,Ix.jsx)("thead",{children:(0,Ix.jsx)("tr",{children:Hx.header.map(((xx,Hx)=>(0,Ix.jsx)("th",{children:(0,Ix.jsx)(WH,{text:xx})},Hx)))})}),(0,Ix.jsx)("tbody",{children:Hx.rows.map(((xx,Hx)=>(0,Ix.jsx)("tr",{children:xx.map(((xx,Hx)=>(0,Ix.jsx)("td",{children:(0,Ix.jsx)(WH,{text:xx})},Hx)))},Hx)))})]})});case"list":return(0,Ix.jsx)(DO,{items:Hx.items,ordered:Hx.ordered});case"quote":return(0,Ix.jsx)("aside",{className:hx()("DocsCallout",oO(Hx.blocks)),children:(0,Ix.jsx)(XO,{blocks:Hx.blocks})});case"rule":return(0,Ix.jsx)("hr",{className:"DocsRule"})}}function XO(xx){let{blocks:Hx}=xx;return(0,Ix.jsx)(Ix.Fragment,{children:Hx.map(((xx,Hx)=>(0,Ix.jsx)(iO,{block:xx},Hx)))})}var IO=Ox(5908),jO=Ox(5917);function NO(xx){return"blocks"===xx||"items"===xx}const AO=new Map;function fO(xx){let Hx=AO.get(xx);return Hx||(Hx=function(xx){const Hx={entries:[],legend:[],notes:[],examples:[]};let Ox=!1;for(const hx of xx.split(/\r?\n/).slice(1)){if(hx.startsWith("#")){const xx=hx.replace(/^# ?/,""),rx=xx.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);rx?Hx.legend.push({code:rx[1],meaning:rx[2],usage:rx[3].trim()}):/^Examples:/.test(xx.trim())?Ox=!0:Ox&&xx.trim()?Hx.examples.push(xx.trim()):xx.trim()&&!/^\s/.test(xx)&&Hx.notes.push(xx.trim());continue}const xx=hx.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var rx,Kx;xx&&Hx.entries.push({name:xx[1],variants:null!==(rx=null===(Kx=xx[2])||void 0===Kx?void 0:Kx.split(","))&&void 0!==rx?rx:[]})}return Hx}("blocks"===xx?IO:jO),AO.set(xx,Hx)),Hx}function TO(xx){let{className:Hx,value:Ox,placeholder:rx,label:Kx,onChange:hx,count:cx,children:Jx}=xx;return(0,Ix.jsxs)("div",{className:Hx,children:[(0,Ix.jsx)(Nx,{name:"magnifying-glass"}),(0,Ix.jsx)("input",{type:"search",value:Ox,placeholder:rx,"aria-label":Kx,onChange:xx=>{hx(xx.target.value)}}),Jx,cx&&(0,Ix.jsxs)("span",{className:"DocsFilterCount",children:[cx.visible," of ",cx.total]})]})}var aO=Ox(1641);function PO(xx){const Hx=xx.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return Hx?Hx[2]:null}function zO(xx){return"paragraph"===xx.kind&&""===xx.text.trim()}function WO(xx){const Hx={name:xx.heading.text,description:[],params:[],returns:null};let Ox="description";for(const Kx of xx.blocks)if(!zO(Kx))if("heading"===Kx.kind&&/^Parameters:?$/.test(Kx.text))Ox="params";else if("heading"===Kx.kind&&/^Returns:?$/.test(Kx.text))Ox="returns",Hx.returns={type:"",description:[]};else if("params"!==Ox||"table"!==Kx.kind){if("returns"===Ox&&"paragraph"===Kx.kind&&""===Hx.returns.type){const xx=PO(Kx.text);if(null!==xx){Hx.returns.type=xx.replaceAll("\\|","|");continue}}"returns"===Ox?Hx.returns.description.push(Kx):Hx.description.push(Kx)}else for(const[xx,Ox,hx]of Kx.rows){var rx;Hx.params.push({name:xx,type:null!==(rx=PO(Ox))&&void 0!==rx?rx:Ox,description:null!==hx&&void 0!==hx?hx:""})}return Hx}const YO=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function FO(xx){return xx.filter((xx=>!zO(xx)))}const uO=/^[\w][\w .'&!:()-]*$/,dO=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function GO(xx){var Hx;if("code"===xx.kind&&"text"===xx.lang){const Hx=xx.code.split("\n").map((xx=>xx.trim())).filter(Boolean);return Hx.length>0&&Hx.every((xx=>uO.test(xx)))?Hx.map((xx=>({name:xx}))):null}return"paragraph"===xx.kind&&dO.test(xx.text.trim())?[...xx.text.matchAll(/`([ ^ `]+)` / g)].flatMap((xx => xx[1].split(/,\s*/).map((xx => ({
                              name: xx.trim()
                            }))))): "table" === xx.kind && null !== (Hx = xx.header[0]) && void 0 !== Hx && Hx.startsWith("Song") ? xx.rows.map((xx => {
                              let [Hx, Ox] = xx;
                              return {
                                name: Hx.replace(/`/g, ""),
                                caption: Ox
                              }
                            })) : null
                          }

                          function bO(xx) {
                            const Hx = [];
                            for (const Ox of xx) {
                              const xx = GO(Ox),
                                rx = Hx.at(-1),
                                Kx = "table" === Ox.kind;
                              xx ? "names" === (null === rx || void 0 === rx ? void 0 : rx.kind) && rx.isSongs === Kx ? rx.names.push(...xx) : Hx.push({
                                kind: "names",
                                names: xx,
                                isSongs: Kx
                              }) : Hx.push({
                                kind: "block",
                                block: Ox
                              })
                            }
                            return Hx
                          }
                          const MO = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function QO(xx, Hx) {
                            return `${MO[xx]}-${(0,Yx.s)(Hx)}`
                          }
                          const mO = new WeakMap;

                          function sO(xx, Hx, Ox) {
                            let rx = mO.get(Hx);
                            if (!rx) {
                              rx = new Map;
                              const Ox = new Set;
                              for (const Kx of (0, Yx.t)(Hx)) {
                                const Hx = bO(FO(Kx.blocks)).map((Hx => {
                                  if ("block" === Hx.kind) return Hx;
                                  return {
                                    kind: "names",
                                    names: Hx.names.map((Hx => {
                                      var rx, hx;
                                      const cx = QO(xx, Hx.name);
                                      let Jx = cx;
                                      for (let xx = 2; Ox.has(Jx); xx++) Jx = `${cx}-${xx}`;
                                      return Ox.add(Jx), {
                                        ...Hx,
                                        anchor: Jx,
                                        heading: null !== (rx = null === (hx = Kx.heading) || void 0 === hx ? void 0 : hx.text) && void 0 !== rx ? rx : ""
                                      }
                                    })),
                                    isSongs: Hx.isSongs
                                  }
                                }));
                                rx.set(Kx.blocks, Hx)
                              }
                              mO.set(Hx, rx)
                            }
                            const Kx = rx.get(Ox);
                            if (!Kx) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return Kx
                          }
                          const nO = "/textures/docs/skinPreviews",
                            lO = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var eO = Ox(3215),
                            pO = Ox(3229);

                          function EO(xx) {
                            return Object.hasOwn(eO.h, xx) ? eO.h[xx] : null
                          }
                          const RO = {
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
                            blendMode: pO.c.Standard
                          };

                          function UO(xx, Hx, Ox) {
                            return Hx + (Ox - Hx) * xx()
                          }

                          function qO(xx, Hx, Ox) {
                            return xx + (Hx - xx) * Ox
                          }

                          function LO(xx) {
                            return xx.length > 0 && "timeFraction" in xx[0]
                          }

                          function VO(xx, Hx) {
                            if (0 === xx.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!LO(xx.colorGradients)) {
                              const Ox = xx.colorGradients,
                                {
                                  color: rx
                                } = Ox[Math.floor(Hx() * Ox.length) % Ox.length];
                              return [{
                                at: 0,
                                colour: [rx[0] / 255, rx[1] / 255, rx[2] / 255, 1]
                              }]
                            }
                            return [...xx.colorGradients].sort(((xx, Hx) => xx.timeFraction - Hx.timeFraction)).map((xx => {
                              var Ox, rx, Kx;
                              const hx = xx.minColor,
                                cx = null !== (Ox = xx.maxColor) && void 0 !== Ox ? Ox : hx,
                                Jx = Hx(),
                                tx = [qO(hx[0], cx[0], Jx) / 255, qO(hx[1], cx[1], Jx) / 255, qO(hx[2], cx[2], Jx) / 255, qO(null !== (rx = hx[3]) && void 0 !== rx ? rx : 1, null !== (Kx = cx[3]) && void 0 !== Kx ? Kx : 1, Jx)];
                              return {
                                at: xx.timeFraction,
                                colour: tx
                              }
                            }))
                          }

                          function wO(xx, Hx, Ox, rx) {
                            const Kx = UO(rx, xx.minEmitPower, xx.maxEmitPower),
                              hx = Hx => UO(rx, Math.min(xx.dir1[Hx], xx.dir2[Hx]), Math.max(xx.dir1[Hx], xx.dir2[Hx])) * Kx,
                              cx = [...xx.velocityGradients].sort(((xx, Hx) => xx.timeFraction - Hx.timeFraction)).map((xx => ({
                                at: xx.timeFraction,
                                factor: UO(rx, xx.factor, xx.factor2)
                              })));
                            return {
                              pos: [UO(rx, Hx[0], Ox[0]), UO(rx, Hx[1], Ox[1]), UO(rx, Hx[2], Ox[2])],
                              dir: [hx(0), hx(1), hx(2)],
                              age: 0,
                              life: UO(rx, xx.minLifeTime, xx.maxLifeTime),
                              size: UO(rx, xx.minSize, xx.maxSize),
                              colours: VO(xx, rx),
                              velocityFactors: cx
                            }
                          }

                          function BO(xx, Hx, Ox, rx) {
                            if (Hx < xx[0].at) return Ox(Math.min(1, xx.length - 1));
                            for (let Kx = 0; Kx < xx.length - 1; Kx++)
                              if (Hx <= xx[Kx + 1].at) {
                                const hx = xx[Kx + 1].at - xx[Kx].at;
                                return rx(Ox(Kx), Ox(Kx + 1), hx > 0 ? (Hx - xx[Kx].at) / hx : 1)
                              } return Ox(xx.length - 1)
                          }

                          function ZO(xx) {
                            return BO(xx.colours, xx.age / xx.life, (Hx => xx.colours[Hx].colour), ((xx, Hx, Ox) => [qO(xx[0], Hx[0], Ox), qO(xx[1], Hx[1], Ox), qO(xx[2], Hx[2], Ox), qO(xx[3], Hx[3], Ox)]))
                          }

                          function gO(xx, Hx, Ox) {
                            if (xx.age += Ox, xx.age >= xx.life) return !1;
                            const rx = function(xx) {
                              return 0 === xx.velocityFactors.length ? 1 : BO(xx.velocityFactors, xx.age / xx.life, (Hx => xx.velocityFactors[Hx].factor), qO)
                            }(xx) * Ox;
                            for (let hx = 0; hx < 3; hx++) {
                              var Kx;
                              xx.pos[hx] += xx.dir[hx] * rx, xx.dir[hx] += (null !== (Kx = Hx[hx]) && void 0 !== Kx ? Kx : 0) * Ox
                            }
                            return !0
                          }

                          function CO(xx) {
                            return String(Math.round(1e6 * xx) / 1e6)
                          }

                          function kO(xx) {
                            return `[${xx.map(CO).join(", ")}]`
                          }

                          function yO(xx, Hx) {
                            const Ox = `${Hx}    `;
                            return `[\n${(LO(xx)?xx.map((xx=>{const Hx=[`${Ox}    timeFraction: ${CO(xx.timeFraction)},`,`${Ox}    minColor: ${kO(xx.minColor)},`];return xx.maxColor&&Hx.push(`${Ox}    maxColor: ${kO(xx.maxColor)},`),`${Ox}{\n${Hx.join("\n")}\n${Ox}},`})):xx.map((xx=>`
                            $ {
                              Ox
                            } {
                              color: $ {
                                kO(xx.color)
                              }
                            }, `))).join("\n")}\n${Hx}]`
                          }
                          const vO = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            xr = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const Hr = .6;

                          function Or(xx, Hx) {
                            return `${Hx?"song":"sound"}:${xx}`
                          }
                          let rr = {
                              track: null,
                              volume: Hr
                            },
                            Kr = null,
                            hr = 0,
                            cr = 0;
                          const Jr = new Set;

                          function tr(xx) {
                            rr = {
                              ...rr,
                              ...xx
                            }, Jr.forEach((xx => {
                              xx()
                            }))
                          }

                          function Sr(xx) {
                            rr.track && tr({
                              track: {
                                ...rr.track,
                                ...xx
                              }
                            })
                          }

                          function Dr(xx) {
                            const [Hx, Ox] = (0, rx.useState)((() => xx(rr))), Kx = (0, rx.useRef)(xx);
                            return Kx.current = xx, (0, rx.useEffect)((() => {
                              const xx = () => {
                                Ox((() => Kx.current(rr)))
                              };
                              return Jr.add(xx), xx(), () => {
                                Jr.delete(xx)
                              }
                            }), []), Hx
                          }

                          function or() {
                            hr++;
                            const xx = Kr;
                            Kr = null, null === xx || void 0 === xx || xx.stop()
                          }

                          function ir(xx, Hx) {
                            let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            or();
                            const Kx = hr,
                              {
                                track: hx
                              } = rr,
                              cx = hx && hx.name === xx && hx.isSong === Hx ? hx.duration : 0;
                            cr = rx, tr({
                              track: {
                                name: xx,
                                isSong: Hx,
                                status: "loading",
                                duration: cx
                              }
                            }), Promise.all([Ox.e(261), Ox.e(291)]).then((() => Ox(42513))).then((Ox => {
                              let {
                                playDocsSound: hx
                              } = Ox;
                              Kx === hr && (Kr = hx(xx, Hx, rr.volume, rx, {
                                onPlay: xx => {
                                  Kx === hr && Sr({
                                    status: "playing",
                                    duration: xx
                                  })
                                },
                                onEnd: xx => {
                                  var Hx, Ox;
                                  Kx === hr && (Kr = null, xx ? tr({
                                    track: null
                                  }) : (cr = null !== (Hx = null === (Ox = rr.track) || void 0 === Ox ? void 0 : Ox.duration) && void 0 !== Hx ? Hx : 0, Sr({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((Hx => {
                              console.error(`Could not play docs sound ${xx}`, Hx), Kx === hr && tr({
                                track: null
                              })
                            }))
                          }

                          function Xr() {
                            const {
                              track: xx
                            } = rr;
                            if (!xx) return;
                            if ("playing" === xx.status && Kr) return cr = Kr.fW(), Kr.pause(), void Sr({
                              status: "paused"
                            });
                            if ("loading" === xx.status) return or(), void Sr({
                              status: "paused"
                            });
                            if (Kr) return void Kr.resume();
                            const Hx = xx.duration > 0 && cr >= xx.duration - .05;
                            ir(xx.name, xx.isSong, Hx ? 0 : cr)
                          }

                          function Ir() {
                            var xx;
                            return Kr && "playing" === (null === (xx = rr.track) || void 0 === xx ? void 0 : xx.status) ? Kr.fW() : cr
                          }

                          function jr(xx) {
                            var Hx;
                            null === (Hx = Kr) || void 0 === Hx || Hx.setVolume(xx), tr({
                              volume: xx
                            })
                          }

                          function Nr() {
                            or(), cr = 0, tr({
                              track: null
                            })
                          }
                          const Ar = (0, rx.createContext)(null);
                          let fr = null;

                          function Tr() {
                            const [xx, Hx] = (0, rx.useState)(null);
                            return (0, rx.useEffect)((() => {
                              let xx = !1;
                              return fr ??= Promise.all([Ox.e(86), Ox.e(90), Ox.e(87), Ox.e(88), Ox.e(89), Ox.e(213), Ox.e(36), Ox.e(266)]).then((() => Ox(42509))), fr.then((Ox => {
                                xx || Hx(Ox)
                              }), (xx => {
                                console.error("Could not load the docs gallery's textures", xx), fr = null
                              })), () => {
                                xx = !0
                              }
                            }), []), xx
                          }
                          const ar = 24,
                            Pr = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function zr(xx, Hx) {
                            const Ox = "skins" === xx ? function(xx, Hx) {
                              const Ox = lO.find((Hx => xx.startsWith(Hx.heading)));
                              return Ox ? function(xx, Hx) {
                                return `${xx}-${Hx}`
                              }(Ox.prefix, Hx) : null
                            }(Hx.heading, Hx.name) : null;
                            return null === Ox ? null : `${nO}/${Ox}.webp`
                          }

                          function Wr(xx) {
                            let {
                              kind: Hx,
                              entry: Ox,
                              assets: Kx,
                              renderedUrl: cx
                            } = xx;
                            const {
                              name: Jx
                            } = Ox, [tx, Sx] = (0, rx.useState)(!1);
                            if ("icons" === Hx && EH(Jx)) return (0, Ix.jsx)(aO.e, {
                              className: "DocsTileIcon",
                              name: Jx
                            });
                            let Dx = null;
                            var ox;
                            if ("icons" === Hx) Dx = null !== (ox = null === Kx || void 0 === Kx ? void 0 : Kx.getIngameIconUrl(Jx)) && void 0 !== ox ? ox : null;
                            else if ("particles" === Hx) {
                              var ix, Xx, jx;
                              Dx = null !== (ix = null === Kx || void 0 === Kx ? void 0 : Kx.getParticleTextureUrl(null !== (Xx = null === (jx = EO(Jx)) || void 0 === jx ? void 0 : jx.texture) && void 0 !== Xx ? Xx : Jx)) && void 0 !== ix ? ix : null
                            } else "skins" === Hx && (Dx = null !== cx && void 0 !== cx ? cx : Pr.test(Jx) ? `/textures/charSkins/previews/${Jx}_preview.png` : null);
                            return !Dx || tx ? (0, Ix.jsx)(Nx, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === Hx ? "person" : "image"
                            }) : (0, Ix.jsx)("img", {
                              className: hx()("DocsTileImage", {
                                Pixelated: "skins" !== Hx
                              }),
                              src: Dx,
                              srcSet: Dx === cx ? `${Dx} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Dx}`), Sx(!0)
                              }
                            })
                          }

                          function Yr(xx) {
                            let {
                              entry: Hx,
                              isSong: Ox
                            } = xx;
                            const rx = Dr((xx => {
                                let {
                                  track: rx
                                } = xx;
                                return (null === rx || void 0 === rx ? void 0 : rx.name) === Hx.name && rx.isSong === Ox ? rx.status : null
                              })),
                              Kx = null !== rx && "paused" !== rx;
                            return (0, Ix.jsxs)("button", {
                              type: "button",
                              id: Hx.anchor,
                              className: hx()("DocsSoundTile", {
                                Playing: Kx
                              }),
                              "data-docs-track": Or(Hx.name, Ox),
                              "aria-label": Kx ? `Pause ${Hx.name}` : `Play ${Hx.name}`,
                              onClick: () => {
                                null !== rx ? Xr() : ir(Hx.name, Ox)
                              },
                              children: [(0, Ix.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Ix.jsx)(Nx, {
                                  name: Kx ? "pause" : "play"
                                })
                              }), (0, Ix.jsx)("code", {
                                className: "DocsSoundName",
                                children: Hx.name
                              }), Hx.caption && (0, Ix.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: Hx.caption
                              })]
                            })
                          }

                          function Fr(xx) {
                            let {
                              kind: Hx,
                              names: Ox,
                              isSongs: Kx
                            } = xx;
                            const cx = Tr(),
                              [Jx, tx] = fx(),
                              Sx = !1 === (null === Jx || void 0 === Jx ? void 0 : Jx.failed) ? Jx.text : null,
                              Dx = (0, rx.useContext)(Ar),
                              [ox, ix] = (0, rx.useState)(""),
                              Xx = ox.trim().toLowerCase(),
                              jx = Xx ? Ox.filter((xx => xx.name.toLowerCase().includes(Xx))) : Ox;
                            return (0, Ix.jsxs)("div", {
                              className: "DocsGallery",
                              children: [Ox.length > ar && (0, Ix.jsx)(TO, {
                                className: "DocsGalleryFilter",
                                value: ox,
                                placeholder: `Filter ${Ox.length} names\u2026`,
                                label: "Filter names",
                                onChange: ix,
                                count: Xx ? {
                                  visible: jx.length,
                                  total: Ox.length
                                } : null
                              }), (0, Ix.jsx)("div", {
                                className: hx()("DocsGalleryGrid", `Kind-${Hx}`, {
                                  Songs: Kx
                                }),
                                children: jx.map((xx => {
                                  if ("sounds" === Hx) return (0, Ix.jsx)(Yr, {
                                    entry: xx,
                                    isSong: Kx
                                  }, xx.anchor);
                                  if (Dx && "particles" === Hx && EO(xx.name)) return (0, Ix.jsxs)("button", {
                                    type: "button",
                                    id: xx.anchor,
                                    className: hx()("DocsTile Previewable", {
                                      Copied: Sx === xx.name
                                    }),
                                    title: `Play "${xx.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Dx(xx.name), tx(xx.name)
                                    },
                                    children: [(0, Ix.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Ix.jsx)(Wr, {
                                        kind: Hx,
                                        entry: xx,
                                        assets: cx,
                                        renderedUrl: null
                                      }), (0, Ix.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Ix.jsx)(Nx, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Ix.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Sx === xx.name ? "Copied!" : xx.name
                                    })]
                                  }, xx.anchor);
                                  const Ox = zr(Hx, xx);
                                  return (0, Ix.jsxs)("button", {
                                    type: "button",
                                    id: xx.anchor,
                                    className: hx()("DocsTile", {
                                      Copied: Sx === xx.name
                                    }),
                                    title: `Copy "${xx.name}"`,
                                    onClick: () => {
                                      tx(xx.name)
                                    },
                                    children: [(0, Ix.jsx)("span", {
                                      className: hx()("DocsTilePreview", {
                                        Rendered: null !== Ox
                                      }),
                                      children: (0, Ix.jsx)(Wr, {
                                        kind: Hx,
                                        entry: xx,
                                        assets: cx,
                                        renderedUrl: Ox
                                      })
                                    }), (0, Ix.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Sx === xx.name ? "Copied!" : xx.name
                                    })]
                                  }, xx.anchor)
                                }))
                              })]
                            })
                          }

                          function ur(xx) {
                            let {
                              kind: Hx,
                              content: Ox,
                              blocks: rx
                            } = xx;
                            return (0, Ix.jsx)(Ix.Fragment, {
                              children: sO(Hx, Ox, rx).map(((xx, Ox) => "block" === xx.kind ? (0, Ix.jsx)(iO, {
                                block: xx.block
                              }, Ox) : (0, Ix.jsx)(Fr, {
                                kind: Hx,
                                names: xx.names,
                                isSongs: xx.isSongs
                              }, Ox)))
                            })
                          }
                          const dr = [{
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

                          function Gr(xx) {
                            let {
                              cards: Hx = dr,
                              label: Ox = "Start here"
                            } = xx;
                            const Kx = (0, rx.useContext)(IH);
                            return (0, Ix.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": Ox,
                              children: Hx.map((xx => {
                                let {
                                  pageId: Hx,
                                  countNoun: Ox
                                } = xx;
                                const rx = px(Hx);
                                return (0, Ix.jsxs)(cx.b, {
                                  to: Vx(Kx, rx),
                                  className: "DocsLandingCard",
                                  children: [(0, Ix.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Ix.jsx)(Nx, {
                                      name: rx.icon
                                    })
                                  }), (0, Ix.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: rx.title
                                  }), (0, Ix.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: rx.summary
                                  }), Ox && (0, Ix.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Rx(rx).sections.length, " ", Ox]
                                  })]
                                }, Hx)
                              }))
                            })
                          }
                          const br = 240;

                          function Mr(xx) {
                            let {
                              faces: Hx
                            } = xx;
                            return (0, Ix.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Ix.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${Hx.top}")`
                                }
                              }), (0, Ix.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${Hx.left}")`
                                }
                              }), (0, Ix.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${Hx.right}")`
                                }
                              })]
                            })
                          }

                          function Qr(xx) {
                            let {
                              src: Hx
                            } = xx;
                            const [Ox, Kx] = (0, rx.useState)(!1);
                            return Ox ? null : (0, Ix.jsx)("img", {
                              src: Hx,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${Hx}`), Kx(!0)
                              }
                            })
                          }

                          function mr(xx) {
                            let {
                              kind: Hx
                            } = xx;
                            const Ox = fO(Hx),
                              Kx = Tr(),
                              cx = (0, Jx.x)(),
                              [tx, Sx] = (0, rx.useState)(""),
                              [Dx, ox] = (0, rx.useState)(null),
                              [ix, Xx] = (0, rx.useState)(br),
                              [jx, Ax] = (0, rx.useState)(null),
                              fx = (0, rx.useRef)(null),
                              ax = tx.trim().toLowerCase();
                            (0, rx.useEffect)((() => {
                              const xx = (0, Yx.o)(cx.hash),
                                rx = Ox.entries.find((Ox => QO(Hx, Ox.name) === xx));
                              if (rx) fx.current = rx.name, Sx(rx.name), ox(null), Ax(rx.name);
                              else if (null !== fx.current) {
                                const xx = fx.current;
                                fx.current = null, Sx((Hx => Hx === xx ? "" : Hx)), Ax(null)
                              }
                            }), [Ox, Hx, cx.hash, cx.key]), (0, rx.useEffect)((() => {
                              var xx;
                              null !== jx && (null === (xx = document.getElementById(QO(Hx, jx))) || void 0 === xx || xx.scrollIntoView({
                                block: "center"
                              }))
                            }), [Hx, jx]);
                            const Px = Ox.entries.filter((xx => (!ax || xx.name.toLowerCase().includes(ax)) && (!Dx || xx.variants.includes(Dx))));
                            return (0, Ix.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [Ox.notes.length > 0 && (0, Ix.jsx)("div", {
                                className: "DocsProse",
                                children: Ox.notes.map((xx => (0, Ix.jsx)("p", {
                                  children: xx
                                }, xx)))
                              }), Ox.legend.length > 0 && (0, Ix.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, Ix.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, Ix.jsx)("thead", {
                                    children: (0, Ix.jsxs)("tr", {
                                      children: [(0, Ix.jsx)("th", {
                                        children: "Code"
                                      }), (0, Ix.jsx)("th", {
                                        children: "Variant"
                                      }), (0, Ix.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, Ix.jsx)("tbody", {
                                    children: Ox.legend.map((xx => (0, Ix.jsxs)("tr", {
                                      children: [(0, Ix.jsx)("td", {
                                        children: (0, Ix.jsx)("button", {
                                          type: "button",
                                          className: hx()("DocsVariantChip", {
                                            Active: Dx === xx.code
                                          }),
                                          "aria-pressed": Dx === xx.code,
                                          title: `Show only ${Hx} with ${xx.meaning} variants`,
                                          onClick: () => {
                                            ox(Dx === xx.code ? null : xx.code)
                                          },
                                          children: xx.code
                                        })
                                      }), (0, Ix.jsx)("td", {
                                        children: xx.meaning
                                      }), (0, Ix.jsx)("td", {
                                        children: (0, Ix.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: xx.usage
                                        })
                                      })]
                                    }, xx.code)))
                                  })]
                                })
                              }), Ox.examples.length > 0 && (0, Ix.jsx)(Wx, {
                                lang: "text",
                                code: Ox.examples.join("\n")
                              }), (0, Ix.jsx)(TO, {
                                className: "DocsFilterBar",
                                value: tx,
                                placeholder: `Search ${Ox.entries.length} ${Hx}\u2026`,
                                label: `Search ${Hx}`,
                                onChange: xx => {
                                  Sx(xx), Xx(br)
                                },
                                count: ax || Dx ? {
                                  visible: Px.length,
                                  total: Ox.entries.length
                                } : null,
                                children: Dx && (0, Ix.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    ox(null)
                                  },
                                  children: [Dx, " ", (0, Ix.jsx)(Nx, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Ix.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: Px.slice(0, ix).map((xx => {
                                  const Ox = "blocks" === Hx ? null === Kx || void 0 === Kx ? void 0 : Kx.getBlockFaces(xx.name) : null,
                                    rx = Kx && !Ox ? Kx.getItemTextureUrl(xx.name) : null;
                                  return (0, Ix.jsxs)("div", {
                                    id: QO(Hx, xx.name),
                                    className: hx()("DocsCatalogueTile", {
                                      Linked: xx.name === jx
                                    }),
                                    children: [(0, Ix.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [Ox && (0, Ix.jsx)(Mr, {
                                        faces: Ox
                                      }), rx && (0, Ix.jsx)(Qr, {
                                        src: rx
                                      })]
                                    }), (0, Ix.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: xx.name
                                    }), xx.variants.length > 0 && (0, Ix.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: xx.variants.map((xx => (0, Ix.jsx)("span", {
                                        children: xx
                                      }, xx)))
                                    }), (0, Ix.jsx)(Tx, {
                                      text: xx.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, xx.name)
                                }))
                              }), Px.length > ix && (0, Ix.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Xx(Px.length)
                                },
                                children: ["Show all ", Px.length]
                              }), 0 === Px.length && (0, Ix.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", Hx, " match."]
                              })]
                            })
                          }
                          var sr = Ox(5985),
                            nr = Ox(1924);
                          const lr = .95 * sr.b;

                          function er(xx) {
                            return /^\s*```/.test(xx)
                          }

                          function pr(xx, Hx) {
                            const Ox = [
                              []
                            ];
                            let rx = !1;
                            for (const Kx of xx.split("\n")) !rx && Hx(Kx) && Ox.at(-1).length > 0 && Ox.push([]), er(Kx) && (rx = !rx), Ox.at(-1).push(Kx);
                            return Ox.map((xx => xx.join("\n").trim())).filter(Boolean)
                          }

                          function Er(xx, Hx) {
                            const Ox = `${"#".repeat(Hx)} `,
                              rx = [];
                            let Kx = !1;
                            for (const hx of xx.split("\n")) er(hx) ? Kx = !Kx : !Kx && hx.startsWith(Ox) && rx.push(hx.slice(Ox.length).trim());
                            return rx
                          }

                          function Rr(xx) {
                            return xx.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class Ur {
                            constructor(xx, Hx) {
                              this.origin = Hx, this.pages = void 0, this.partPaths = new Map;
                              const Ox = xx.map((xx => {
                                const Hx = Hx => this.resolveLinks(xx, Hx).length,
                                  Ox = function(xx, Hx) {
                                    const Ox = xx.map((xx => Hx(xx.markdown) + 2)),
                                      rx = Ox.reduce(((xx, Hx) => xx + Hx), 0),
                                      Kx = rx / Math.ceil(rx / lr),
                                      hx = [];
                                    let cx = 0;
                                    return xx.forEach(((xx, Hx) => {
                                      const rx = Ox[Hx];
                                      (0 === hx.length || cx + rx > lr || cx + rx / 2 > Kx) && (hx.push([]), cx = 0), hx.at(-1).push(xx), cx += rx
                                    })), hx
                                  }(function(xx, Hx) {
                                    return pr(xx, (xx => xx.startsWith("## "))).flatMap((xx => {
                                      var Ox;
                                      const rx = null !== (Ox = Er(xx, 2)[0]) && void 0 !== Ox ? Ox : "";
                                      if (Hx(xx) <= lr) return [{
                                        markdown: xx,
                                        section: rx
                                      }];
                                      let Kx = !1,
                                        hx = "";
                                      return pr(xx, (xx => {
                                        const Hx = Kx && "" !== xx.trim();
                                        return Kx = "" === xx.trim(), Hx
                                      })).map((xx => {
                                        var Hx;
                                        const Ox = Er(xx, 3),
                                          Kx = xx.startsWith("### ") ? Ox[0] : hx;
                                        return hx = null !== (Hx = Ox.at(-1)) && void 0 !== Hx ? Hx : hx, {
                                          markdown: xx,
                                          section: rx || Kx
                                        }
                                      }))
                                    }))
                                  }(Rr(xx), Hx), Hx);
                                return {
                                  page: xx,
                                  groups: Ox.length > 1 ? Ox : []
                                }
                              }));
                              for (const {
                                  page: rx,
                                  groups: Kx
                                }
                                of Ox) Kx.forEach(((xx, Hx) => {
                                const Ox = (0, sr.y)(rx.slug, Hx);
                                for (const Kx of xx.flatMap((xx => [...Er(xx.markdown, 2), ...Er(xx.markdown, 3)]))) {
                                  const xx = `${rx.id}#${(0,Yx.s)(Kx)}`;
                                  this.partPaths.has(xx) || this.partPaths.set(xx, Ox)
                                }
                              }));
                              this.pages = Ox.map((xx => {
                                let {
                                  page: Hx,
                                  groups: Ox
                                } = xx;
                                return {
                                  page: Hx,
                                  path: (0, sr.v)(Hx.slug),
                                  markdown: `# ${Hx.title}\n\n${this.resolveLinks(Hx,Rr(Hx))}\n`,
                                  parts: Ox.map(((xx, rx) => this.renderPart(Hx, xx, rx, Ox.length)))
                                }
                              }))
                            }
                            url(xx) {
                              return `${this.origin}${xx}`
                            }
                            getPage(xx) {
                              return this.pages.find((Hx => Hx.page.id === xx))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((xx => (xx.parts.length > 0 ? xx.parts : [{
                                path: xx.path,
                                label: "",
                                markdown: xx.markdown
                              }]).filter((xx => xx.markdown.length > sr.b))))
                            }
                            markdownUrl(xx, Hx) {
                              const Ox = Hx && this.partPaths.get(`${xx.id}#${Hx}`) || (0, sr.v)(xx.slug);
                              return this.url(Hx ? `${Ox}#${Hx}` : Ox)
                            }
                            resolveLinks(xx, Hx) {
                              return Hx.replace(/\]\((#[^)]+)\)/g, ((Hx, Ox) => {
                                var rx;
                                const Kx = null !== (rx = qx(Ox)) && void 0 !== rx ? rx : this.samePageTarget(xx, Ox);
                                return Kx ? `](${this.markdownUrl(Kx.page,Kx.anchor)})` : Hx
                              }))
                            }
                            samePageTarget(xx, Hx) {
                              const Ox = (0, Yx.s)(Hx.slice(1));
                              return Ux(xx, Ox) ? {
                                page: xx,
                                anchor: Ox
                              } : null
                            }
                            renderPart(xx, Hx, Ox, rx) {
                              const Kx = function(xx) {
                                  const Hx = xx.map((xx => xx.section)).filter(Boolean);
                                  if (0 === Hx.length) return "";
                                  const Ox = Hx[0],
                                    rx = Hx.at(-1);
                                  return Ox === rx ? Ox : `${Ox} to ${rx}`
                                }(Hx),
                                hx = Hx.map((xx => xx.markdown)).join("\n\n"),
                                cx = Kx ? `It covers ${Kx}. ` : "",
                                Jx = `Part ${Ox+1} of ${rx} of [${xx.title}](${this.url((0,sr.v)(xx.slug))}). ${cx}[llms.txt](${this.url(sr.i)}) lists every part.`;
                              return {
                                path: (0, sr.y)(xx.slug, Ox),
                                label: Kx,
                                markdown: `# ${xx.title}, part ${Ox+1} of ${rx}\n\n${Jx}\n\n${this.resolveLinks(xx,hx)}\n`
                              }
                            }
                            llmsTxt(xx) {
                              const Hx = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${qr(sr.b)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const Ox of ex) {
                                Hx.push("", `## ${Ox.title}`, "");
                                for (const xx of Ox.pageIds) {
                                  const Ox = this.getPage(xx),
                                    {
                                      page: rx,
                                      parts: Kx
                                    } = Ox,
                                    hx = `About ${qr(Ox.markdown.length)} tokens${Kx.length>0?`, in ${Kx.length} parts:`:"."}`;
                                  Hx.push(`- [${rx.title}](${this.url(Ox.path)}): ${rx.summary} ${hx}`), Kx.forEach(((xx, Ox) => {
                                    Hx.push(`  - [Part ${Ox+1}${xx.label?`: ${xx.label}`:""}](${this.url(xx.path)})`)
                                  }))
                                }
                              }
                              return Hx.push("", "## Optional", "", `- [Every page in one file](${this.url(sr.e)}): About ${qr(xx.length)} tokens, for a model with a large context window.`, ""), Hx.join("\n")
                            }
                            llmsFullTxt() {
                              return ex.flatMap((xx => xx.pageIds.map((xx => this.getPage(xx).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const xx = this.llmsFullTxt(),
                                Hx = this.llmsTxt(xx),
                                Ox = new Map([
                                  [sr.n, Hx],
                                  [sr.i, Hx],
                                  [sr.e, xx]
                                ]);
                              for (const rx of this.pages) {
                                Ox.set(rx.path, rx.markdown);
                                for (const xx of rx.parts) Ox.set(xx.path, xx.markdown)
                              }
                              return Ox
                            }
                          }

                          function qr(xx) {
                            return `${Math.max(1,Math.round(xx/4e3))}K`
                          }
                          let Lr = null;

                          function Vr() {
                            return Lr ??= new Ur(lx, nr.d), Lr
                          }
                          var wr = Ox(5988);
                          const Br = [wr.i, wr.o];

                          function Zr(xx) {
                            return Vr().getPage(xx.id).parts.length > 0 ? `Read ${sr.k}, then the parts of the Bloxd Code API's ${xx.title} page it lists, so I can ask questions about it.` : `Read ${nr.d}${(0,sr.v)(xx.slug)} so I can ask questions about it. ${wr.n}`
                          }

                          function gr(xx) {
                            let {
                              page: Hx
                            } = xx;
                            const [Ox, rx] = fx();
                            return (0, Ix.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Ix.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  rx(Vr().getPage(Hx.id).markdown)
                                },
                                children: [(0, Ix.jsx)(Nx, {
                                  name: !1 === (null === Ox || void 0 === Ox ? void 0 : Ox.failed) ? "check" : "copy"
                                }), (0, Ix.jsx)("span", {
                                  children: Ox ? Ox.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), Br.map((xx => (0, Ix.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, wr.e)(xx, Zr(Hx)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Ix.jsx)(Nx, {
                                  name: "external-link"
                                }), (0, Ix.jsxs)("span", {
                                  children: ["Open in ", xx.name]
                                })]
                              }, xx.name)))]
                            })
                          }

                          function Cr(xx) {
                            return `#${[0,1,2].map((Hx=>Math.round(Math.min(255,Math.max(0,xx[Hx]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function kr(xx) {
                            return [parseInt(xx.slice(1, 3), 16), parseInt(xx.slice(3, 5), 16), parseInt(xx.slice(5, 7), 16)]
                          }

                          function yr(xx) {
                            let {
                              label: Hx,
                              min: Ox,
                              max: rx,
                              step: Kx,
                              low: hx,
                              high: cx,
                              onChange: Jx
                            } = xx;
                            return (0, Ix.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Ix.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Ix.jsx)("span", {
                                  children: Hx
                                }), (0, Ix.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: hx === cx ? hx : `${hx}\u2013${cx}`
                                })]
                              }), (0, Ix.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Ix.jsx)("input", {
                                  type: "range",
                                  min: Ox,
                                  max: rx,
                                  step: Kx,
                                  value: Math.min(rx, hx),
                                  "aria-label": `Minimum ${Hx.toLowerCase()}`,
                                  onChange: xx => {
                                    const Hx = Number(xx.target.value);
                                    Jx(Hx, Math.max(Hx, cx))
                                  }
                                }), (0, Ix.jsx)("input", {
                                  type: "range",
                                  min: Ox,
                                  max: rx,
                                  step: Kx,
                                  value: Math.min(rx, cx),
                                  "aria-label": `Maximum ${Hx.toLowerCase()}`,
                                  onChange: xx => {
                                    const Hx = Number(xx.target.value);
                                    Jx(Math.min(Hx, hx), Hx)
                                  }
                                })]
                              })]
                            })
                          }

                          function vr(xx) {
                            let {
                              label: Hx,
                              min: Ox,
                              max: rx,
                              step: Kx,
                              value: hx,
                              onChange: cx,
                              format: Jx = String
                            } = xx;
                            return (0, Ix.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Ix.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Ix.jsx)("span", {
                                  children: Hx
                                }), (0, Ix.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Jx(hx)
                                })]
                              }), (0, Ix.jsx)("input", {
                                type: "range",
                                min: Ox,
                                max: rx,
                                step: Kx,
                                value: Math.min(rx, Math.max(Ox, hx)),
                                "aria-label": Hx,
                                onChange: xx => {
                                  cx(Number(xx.target.value))
                                }
                              })]
                            })
                          }

                          function xK(xx) {
                            let {
                              opts: Hx,
                              onChange: Ox
                            } = xx;
                            const rx = Hx.colorGradients;
                            if (!LO(rx)) return (0, Ix.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Ix.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Ix.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Ix.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: rx.map(((xx, Hx) => (0, Ix.jsx)("input", {
                                  type: "color",
                                  value: Cr(xx.color),
                                  "aria-label": `Colour ${Hx+1}`,
                                  onChange: xx => {
                                    const Kx = [...rx];
                                    Kx[Hx] = {
                                      color: kr(xx.target.value)
                                    }, Ox(Kx)
                                  }
                                }, Hx)))
                              })]
                            });
                            const Kx = (xx, Hx) => {
                              const Kx = [...rx];
                              Kx[xx] = Hx, Ox(Kx)
                            };
                            return (0, Ix.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Ix.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Ix.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, Ix.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), rx.map(((xx, Hx) => {
                                var Ox;
                                const rx = null !== (Ox = xx.maxColor) && void 0 !== Ox ? Ox : xx.minColor;
                                return (0, Ix.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Ix.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * xx.timeFraction), "%"]
                                  }), (0, Ix.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${Cr(xx.minColor)}, ${Cr(rx)})`
                                    }
                                  }), (0, Ix.jsx)("input", {
                                    type: "color",
                                    value: Cr(xx.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*xx.timeFraction)}%`,
                                    onChange: Ox => {
                                      Kx(Hx, {
                                        ...xx,
                                        minColor: [...kr(Ox.target.value), xx.minColor[3]]
                                      })
                                    }
                                  }), (0, Ix.jsx)("input", {
                                    type: "color",
                                    value: Cr(rx),
                                    "aria-label": `Maximum colour at ${Math.round(100*xx.timeFraction)}%`,
                                    onChange: Ox => {
                                      Kx(Hx, {
                                        ...xx,
                                        maxColor: [...kr(Ox.target.value), rx[3]]
                                      })
                                    }
                                  })]
                                }, Hx)
                              }))]
                            })
                          }
                          const HK = [-.5, -.5, -.5],
                            OK = [.5, .5, .5],
                            rK = [0, 1, 2, 3, 4, 5, 6, 7].map((xx => [1 & xx ? OK[0] : HK[0], 2 & xx ? OK[1] : HK[1], 4 & xx ? OK[2] : HK[2]]));class KK {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(xx, Hx, Ox, rx) {
                              const Kx = Math.round(31 * Hx),
                                hx = Math.round(31 * Ox),
                                cx = Math.round(31 * rx),
                                Jx = `${Kx}|${hx}|${cx}`;
                              let tx = this.tints.get(xx);
                              (!tx || tx.size > 2e3) && (tx = new Map, this.tints.set(xx, tx));
                              let Sx = tx.get(Jx);
                              if (Sx) return Sx;
                              Sx = document.createElement("canvas"), Sx.width = xx.naturalWidth || 16, Sx.height = xx.naturalHeight || 16;
                              const Dx = Sx.getContext("2d");
                              return Dx ? (Dx.imageSmoothingEnabled = !1, Dx.drawImage(xx, 0, 0, Sx.width, Sx.height), Dx.globalCompositeOperation = "multiply", Dx.fillStyle = `rgb(${Kx/31*255}, ${hx/31*255}, ${cx/31*255})`, Dx.fillRect(0, 0, Sx.width, Sx.height), Dx.globalCompositeOperation = "destination-in", Dx.drawImage(xx, 0, 0, Sx.width, Sx.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), tx.set(Jx, Sx), Sx
                            }
                          }

                          function hK(xx) {
                            let {
                              opts: Hx,
                              textureUrl: Ox,
                              burst: Kx,
                              paused: hx
                            } = xx;
                            const cx = (0, rx.useRef)(null),
                              Jx = (0, rx.useRef)(Hx);
                            Jx.current = Hx;
                            const tx = (0, rx.useRef)(hx);
                            tx.current = hx;
                            const Sx = (0, rx.useRef)(null),
                              Dx = (0, rx.useRef)(null),
                              ox = (0, rx.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(xx) {
                                let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const Ox = [-.5, -.5, -.5],
                                  rx = [.5, .5, .5];
                                let Kx = .5;
                                for (let hx = 0; hx < 40; hx++) {
                                  const hx = wO(xx, Ox, rx, Hx),
                                    cx = Math.max(hx.life / 30, .001);
                                  for (; gO(hx, xx.gravity, cx);) Kx = Math.max(Kx, Math.hypot(hx.pos[0], hx.pos[1], hx.pos[2]) + hx.size / 2)
                                }
                                return Kx
                              }(Hx)))), [Hx]),
                              ix = (0, rx.useRef)(ox);
                            return ix.current = ox, (0, rx.useEffect)((() => {
                              if (Sx.current = null, !Ox) return;
                              const xx = new Image;
                              let Hx = !1;
                              return xx.onload = () => {
                                Hx || (Sx.current = xx)
                              }, xx.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${Ox}`)
                              }, xx.src = Ox, () => {
                                Hx = !0
                              }
                            }), [Ox]), (0, rx.useEffect)((() => {
                              var xx;
                              null === (xx = Dx.current) || void 0 === xx || xx.call(Dx)
                            }), [Hx, Kx]), (0, rx.useEffect)((() => {
                              const xx = cx.current,
                                Hx = null === xx || void 0 === xx ? void 0 : xx.getContext("2d");
                              if (!xx || !Hx) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const Ox = new KK;
                              let rx = [],
                                Kx = 0,
                                hx = -.7,
                                ox = ix.current,
                                Xx = performance.now(),
                                Ix = 0,
                                jx = !0,
                                Nx = null;
                              const Ax = () => {
                                const xx = Jx.current,
                                  Hx = Math.min(400, Math.max(0, Math.ceil(xx.manualEmitCount)));
                                rx = [];
                                for (let Ox = 0; Ox < Hx; Ox++) rx.push(wO(xx, HK, OK, Math.random));
                                Kx = 0
                              };
                              Dx.current = Ax, Ax();
                              const fx = cx => {
                                Ix = requestAnimationFrame(fx);
                                const Dx = Math.min(.05, (cx - Xx) / 1e3);
                                if (Xx = cx, !jx) return;
                                const Tx = window.devicePixelRatio || 1,
                                  ax = Math.round(xx.clientWidth * Tx),
                                  Px = Math.round(xx.clientHeight * Tx);
                                if (0 === ax || 0 === Px) return;
                                xx.width === ax && xx.height === Px || (xx.width = ax, xx.height = Px);
                                const zx = Jx.current;
                                null === Nx && (hx += .18 * Dx), ox += (ix.current - ox) * Math.min(1, 4 * Dx);
                                const Wx = .6 * Dx;
                                rx = rx.filter((xx => gO(xx, zx.gravity, Wx))), 0 !== rx.length || tx.current || (Kx += Dx, Kx > .6 && Ax());
                                const Yx = function(xx, Hx, Ox, rx) {
                                  const Kx = 3.2 * rx,
                                    hx = .44 * Math.min(xx, Hx) * Kx / rx,
                                    cx = Math.cos(Ox),
                                    Jx = Math.sin(Ox),
                                    tx = Math.cos(.42),
                                    Sx = Math.sin(.42);
                                  return (Ox, rx, Dx) => {
                                    const ox = Ox * Jx + Dx * cx,
                                      ix = Kx - (rx * Sx + ox * tx);
                                    if (ix < .05) return null;
                                    const Xx = hx / ix;
                                    return {
                                      x: xx / 2 + (Ox * cx - Dx * Jx) * Xx,
                                      y: Hx / 2 - (rx * tx - ox * Sx) * Xx,
                                      scale: Xx,
                                      depth: ix
                                    }
                                  }
                                }(ax, Px, hx, ox);
                                ! function(xx, Hx, Ox, rx, Kx) {
                                  const hx = xx.createLinearGradient(0, 0, 0, Ox);
                                  hx.addColorStop(0, "#23262d"), hx.addColorStop(1, "#16181c"), xx.globalCompositeOperation = "source-over", xx.globalAlpha = 1, xx.fillStyle = hx, xx.fillRect(0, 0, Hx, Ox);
                                  const cx = (Hx, Ox) => {
                                      const Kx = rx(Hx[0], Hx[1], Hx[2]),
                                        hx = rx(Ox[0], Ox[1], Ox[2]);
                                      Kx && hx && (xx.beginPath(), xx.moveTo(Kx.x, Kx.y), xx.lineTo(hx.x, hx.y), xx.stroke())
                                    },
                                    Jx = Math.ceil(Kx) + 1,
                                    tx = HK[1];
                                  xx.lineWidth = 1, xx.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let Sx = -Jx; Sx <= Jx; Sx++) cx([Sx + .5, tx, .5 - Jx], [Sx + .5, tx, Jx + .5]), cx([.5 - Jx, tx, Sx + .5], [Jx + .5, tx, Sx + .5]);
                                  xx.strokeStyle = "rgba(255, 255, 255, 0.28)", xx.setLineDash([4, 4]);
                                  for (const Sx of rK)
                                    for (const xx of rK) {
                                      const Hx = [0, 1, 2].filter((Hx => Sx[Hx] !== xx[Hx]));
                                      1 === Hx.length && Sx[Hx[0]] < xx[Hx[0]] && cx(Sx, xx)
                                    }
                                  xx.setLineDash([])
                                }(Hx, ax, Px, Yx, ox);
                                const Fx = Sx.current,
                                  ux = rx.map((xx => ({
                                    particle: xx,
                                    at: Yx(xx.pos[0], xx.pos[1], xx.pos[2])
                                  }))).filter((xx => null !== xx.at)).sort(((xx, Hx) => Hx.at.depth - xx.at.depth));
                                Hx.imageSmoothingEnabled = !1;
                                for (const xx of function(xx) {
                                    switch (xx) {
                                      case pO.c.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case pO.c.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case pO.c.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case pO.c.MultiplyAdd:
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
                                  }(zx.blendMode)) {
                                  Hx.globalCompositeOperation = xx.operation;
                                  for (const {
                                      particle: rx,
                                      at: Kx
                                    }
                                    of ux) {
                                    const [hx, cx, Jx, tx] = ZO(rx), Sx = Math.max(1, rx.size * Kx.scale);
                                    Hx.globalAlpha = xx.usesAlpha ? Math.min(1, Math.max(0, tx)) : 1, Fx ? Hx.drawImage(Ox.get(Fx, hx, cx, Jx), Kx.x - Sx / 2, Kx.y - Sx / 2, Sx, Sx) : (Hx.fillStyle = `rgb(${255*hx}, ${255*cx}, ${255*Jx})`, Hx.fillRect(Kx.x - Sx / 2, Kx.y - Sx / 2, Sx, Sx))
                                  }
                                }
                                Hx.globalCompositeOperation = "source-over", Hx.globalAlpha = 1
                              };
                              Ix = requestAnimationFrame(fx);
                              const Tx = new IntersectionObserver((xx => {
                                let [Hx] = xx;
                                jx = Hx.isIntersecting
                              }));
                              Tx.observe(xx);
                              const ax = Hx => {
                                  Nx = Hx.clientX, xx.setPointerCapture(Hx.pointerId)
                                },
                                Px = xx => {
                                  null !== Nx && (hx += .01 * (xx.clientX - Nx), Nx = xx.clientX)
                                },
                                zx = () => {
                                  Nx = null
                                };
                              return xx.addEventListener("pointerdown", ax), xx.addEventListener("pointermove", Px), xx.addEventListener("pointerup", zx), xx.addEventListener("pointercancel", zx), () => {
                                cancelAnimationFrame(Ix), Tx.disconnect(), Dx.current = null, xx.removeEventListener("pointerdown", ax), xx.removeEventListener("pointermove", Px), xx.removeEventListener("pointerup", zx), xx.removeEventListener("pointercancel", zx)
                              }
                            }), []), (0, Ix.jsx)("canvas", {
                              ref: cx,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${Hx.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const cK = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            JK = [{
                              mode: pO.c.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: pO.c.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: pO.c.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: pO.c.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: pO.c.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            tK = (0, rx.forwardRef)((function(xx, Hx) {
                              var Ox, Kx;
                              let {
                                textures: cx
                              } = xx;
                              const Jx = Tr(),
                                tx = (0, rx.useRef)(null),
                                [Sx, Dx] = (0, rx.useState)(RO),
                                [ox, ix] = (0, rx.useState)("example"),
                                [Xx, jx] = (0, rx.useState)(0),
                                [Ax, fx] = (0, rx.useState)(!1),
                                ax = xx => {
                                  const Hx = "example" === xx ? RO : EO(xx);
                                  Hx && (Dx(Hx), ix(xx))
                                };
                              (0, rx.useImperativeHandle)(Hx, (() => ({
                                preview: xx => {
                                  var Hx;
                                  ax(xx), null === (Hx = tx.current) || void 0 === Hx || Hx.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const Px = xx => {
                                  Dx({
                                    ...Sx,
                                    ...xx
                                  }), ix(null)
                                },
                                zx = function(xx, Hx) {
                                  if (null !== Hx) return `${vO}    presetId: "${Hx}",\n${xr}\n})`;
                                  const Ox = xx.velocityGradients.map((xx => `        {\n            timeFraction: ${CO(xx.timeFraction)},\n            factor: ${CO(xx.factor)},\n            factor2: ${CO(xx.factor2)},\n        },`)),
                                    rx = [`    dir1: ${kO(xx.dir1)},`, `    dir2: ${kO(xx.dir2)},`, xr, `    texture: "${xx.texture}",`, `    minLifeTime: ${CO(xx.minLifeTime)},`, `    maxLifeTime: ${CO(xx.maxLifeTime)},`, `    minEmitPower: ${CO(xx.minEmitPower)},`, `    maxEmitPower: ${CO(xx.maxEmitPower)},`, `    minSize: ${CO(xx.minSize)},`, `    maxSize: ${CO(xx.maxSize)},`, `    manualEmitCount: ${CO(xx.manualEmitCount)},`, `    gravity: ${kO(xx.gravity)},`, `    colorGradients: ${yO(xx.colorGradients,"    ")},`, `    velocityGradients: ${Ox.length>0?`[\n${Ox.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${CO(xx.blendMode)},`];
                                  return void 0 !== xx.hideDist && rx.push(`    hideDist: ${CO(xx.hideDist)},`), `${vO}${rx.join("\n")}\n})`
                                }(Sx, null === ox || "example" === ox ? null : ox),
                                Yx = cx.includes(Sx.texture) ? cx : [...cx, Sx.texture];
                              return (0, Ix.jsxs)("section", {
                                ref: tx,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, Ix.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, Ix.jsxs)("div", {
                                    children: [(0, Ix.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, Ix.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, Ix.jsx)(Tx, {
                                    text: zx,
                                    label: "Copy code"
                                  })]
                                }), (0, Ix.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Ix.jsx)("button", {
                                    type: "button",
                                    className: hx()("DocsVariantChip", {
                                      Active: "example" === ox
                                    }),
                                    onClick: () => {
                                      ax("example")
                                    },
                                    children: "Example"
                                  }), cK.filter((xx => null !== EO(xx))).map((xx => (0, Ix.jsx)("button", {
                                    type: "button",
                                    className: hx()("DocsVariantChip", {
                                      Active: ox === xx
                                    }),
                                    onClick: () => {
                                      ax(xx)
                                    },
                                    children: xx
                                  }, xx))), (0, Ix.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== ox && void 0 !== ox ? ox : "custom",
                                    "aria-label": "Preset",
                                    onChange: xx => {
                                      ax(xx.target.value)
                                    },
                                    children: [(0, Ix.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === ox && (0, Ix.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), eO.d.map((xx => (0, Ix.jsx)("option", {
                                      value: xx,
                                      children: xx
                                    }, xx)))]
                                  })]
                                }), (0, Ix.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Ix.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Ix.jsx)(hK, {
                                      opts: Sx,
                                      textureUrl: null !== (Ox = null === Jx || void 0 === Jx ? void 0 : Jx.getParticleTextureUrl(Sx.texture)) && void 0 !== Ox ? Ox : null,
                                      burst: Xx,
                                      paused: Ax
                                    }), (0, Ix.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Ix.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          jx(Xx + 1)
                                        },
                                        children: [(0, Ix.jsx)(Nx, {
                                          name: "replay"
                                        }), (0, Ix.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Ix.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": Ax,
                                        onClick: () => {
                                          fx(!Ax)
                                        },
                                        children: [(0, Ix.jsx)(Nx, {
                                          name: Ax ? "play" : "pause"
                                        }), (0, Ix.jsx)("span", {
                                          children: Ax ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, Ix.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, Ix.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Ix.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, Ix.jsx)("span", {
                                          children: "Texture"
                                        }), (0, Ix.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: Sx.texture
                                        })]
                                      }), (0, Ix.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: Yx.map((xx => {
                                          var Hx;
                                          const Ox = null !== (Hx = null === Jx || void 0 === Jx ? void 0 : Jx.getParticleTextureUrl(xx)) && void 0 !== Hx ? Hx : null;
                                          return (0, Ix.jsx)("button", {
                                            type: "button",
                                            className: hx()("DocsParticleTexture", {
                                              Active: Sx.texture === xx
                                            }),
                                            title: xx,
                                            "aria-label": xx,
                                            "aria-pressed": Sx.texture === xx,
                                            onClick: () => {
                                              Px({
                                                texture: xx
                                              })
                                            },
                                            children: Ox ? (0, Ix.jsx)("img", {
                                              src: Ox,
                                              alt: ""
                                            }) : (0, Ix.jsx)(Nx, {
                                              name: "image"
                                            })
                                          }, xx)
                                        }))
                                      })]
                                    }), (0, Ix.jsx)(vr, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: Sx.manualEmitCount,
                                      onChange: xx => {
                                        Px({
                                          manualEmitCount: xx
                                        })
                                      }
                                    }), (0, Ix.jsx)(yr, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: Sx.minLifeTime,
                                      high: Sx.maxLifeTime,
                                      onChange: (xx, Hx) => {
                                        Px({
                                          minLifeTime: xx,
                                          maxLifeTime: Hx
                                        })
                                      }
                                    }), (0, Ix.jsx)(yr, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: Sx.minEmitPower,
                                      high: Sx.maxEmitPower,
                                      onChange: (xx, Hx) => {
                                        Px({
                                          minEmitPower: xx,
                                          maxEmitPower: Hx
                                        })
                                      }
                                    }), (0, Ix.jsx)(yr, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: Sx.minSize,
                                      high: Sx.maxSize,
                                      onChange: (xx, Hx) => {
                                        Px({
                                          minSize: xx,
                                          maxSize: Hx
                                        })
                                      }
                                    }), (0, Ix.jsx)(vr, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (Kx = Sx.gravity[1]) && void 0 !== Kx ? Kx : 0,
                                      onChange: xx => {
                                        var Hx, Ox;
                                        Px({
                                          gravity: [null !== (Hx = Sx.gravity[0]) && void 0 !== Hx ? Hx : 0, xx, null !== (Ox = Sx.gravity[2]) && void 0 !== Ox ? Ox : 0]
                                        })
                                      }
                                    }), (0, Ix.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Ix.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, Ix.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, Ix.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: Sx.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: xx => {
                                          Px({
                                            blendMode: Number(xx.target.value)
                                          })
                                        },
                                        children: JK.map((xx => {
                                          let {
                                            mode: Hx,
                                            label: Ox
                                          } = xx;
                                          return (0, Ix.jsx)("option", {
                                            value: Hx,
                                            children: Ox
                                          }, Hx)
                                        }))
                                      })]
                                    }), (0, Ix.jsx)(xK, {
                                      opts: Sx,
                                      onChange: xx => {
                                        Px({
                                          colorGradients: xx
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Ix.jsx)(Wx, {
                                  code: zx,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var SK = Ox(5566),
                            DK = Ox(2290);

                          function oK(xx, Hx) {
                            return xx ? SK.e.includes(Hx) ? xx.getIngameIconUrl(Hx) : xx.getItemIconUrl(Hx) : null
                          }

                          function iK(xx) {
                            var Hx, Ox, rx;
                            let {
                              part: Kx,
                              assets: cx
                            } = xx;
                            const Jx = oK(cx, Kx.icon),
                              tx = null !== (Hx = null === (Ox = Kx.style) || void 0 === Ox ? void 0 : Ox.fontSize) && void 0 !== Hx ? Hx : "1.8em",
                              Sx = (0, eH.Ub)(Kx.style);
                            return (0, Ix.jsxs)("span", {
                              className: hx()("DocsBloxdTextIcon", {
                                Missing: !Jx
                              }),
                              style: {
                                width: tx,
                                height: tx,
                                opacity: null === (rx = Kx.style) || void 0 === rx ? void 0 : rx.opacity
                              },
                              title: Jx ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [Jx && Sx && (0, Ix.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: Sx,
                                  maskImage: `url("${Jx}")`,
                                  WebkitMaskImage: `url("${Jx}")`
                                }
                              }), Jx ? (0, Ix.jsx)("img", {
                                src: Jx,
                                alt: "",
                                className: hx()({
                                  Tinted: Sx
                                })
                              }) : (0, Ix.jsx)(Nx, {
                                name: "image"
                              })]
                            })
                          }

                          function XK(xx) {
                            let {
                              parts: Hx,
                              className: Ox
                            } = xx;
                            const rx = Tr(),
                              Kx = [];
                            let cx = [];
                            const Jx = xx => {
                              cx.length > 0 && (Kx.push((0, Ix.jsx)(DK.e, {
                                text: cx
                              }, `run-${xx}`)), cx = [])
                            };
                            return Hx.forEach(((xx, Hx) => {
                              "icon" !== qH(xx) || EH(xx.icon) ? cx.push(xx) : (Jx(Hx), Kx.push((0, Ix.jsx)(iK, {
                                part: xx,
                                assets: rx
                              }, `icon-${Hx}`)))
                            })), Jx(Hx.length), (0, Ix.jsx)("div", {
                              className: hx()("DocsStyledTextPreview", Ox),
                              children: Kx
                            })
                          }
                          const IK = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let jK = null;

                          function NK(xx) {
                            if (jK ??= document.createElement("canvas").getContext("2d"), !jK) return "#000000";
                            jK.fillStyle = "#000000", jK.fillStyle = xx;
                            const Hx = jK.fillStyle;
                            return Hx.startsWith("#") ? Hx : "#000000"
                          }

                          function AK(xx) {
                            let {
                              value: Hx,
                              label: Ox,
                              onChange: rx
                            } = xx;
                            return (0, Ix.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Ix.jsx)("input", {
                                type: "color",
                                value: NK(Hx),
                                "aria-label": `${Ox} picker`,
                                onChange: xx => {
                                  rx(xx.target.value)
                                }
                              }), (0, Ix.jsx)("input", {
                                type: "text",
                                value: Hx,
                                placeholder: "#ffb914 or gold",
                                "aria-label": Ox,
                                spellCheck: !1,
                                onChange: xx => {
                                  rx(xx.target.value)
                                }
                              })]
                            })
                          }

                          function fK(xx) {
                            let {
                              value: Hx,
                              fontAwesomeIcons: Ox,
                              onChange: Kx
                            } = xx;
                            const cx = Tr(),
                              [Jx, tx] = (0, rx.useState)(EH(Hx) ? "fontAwesome" : "bloxd"),
                              [Sx, Dx] = (0, rx.useState)(""),
                              ox = Sx.trim().toLowerCase(),
                              ix = "bloxd" === Jx ? SK.e : Ox,
                              Xx = ox ? ix.filter((xx => xx.toLowerCase().includes(ox))) : ix;
                            return (0, Ix.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Ix.jsx)("input", {
                                type: "text",
                                value: Hx,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: xx => {
                                  Kx(xx.target.value)
                                }
                              }), (0, Ix.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, Ix.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((xx => (0, Ix.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": Jx === xx,
                                    className: hx()("DocsVariantChip", {
                                      Active: Jx === xx
                                    }),
                                    onClick: () => {
                                      tx(xx)
                                    },
                                    children: "bloxd" === xx ? `Bloxd icons (${SK.e.length})` : `Font Awesome (${Ox.length})`
                                  }, xx))), (0, Ix.jsx)("input", {
                                    type: "search",
                                    value: Sx,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: xx => {
                                      Dx(xx.target.value)
                                    }
                                  })
                                ]
                              }), (0, Ix.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [Xx.map((xx => {
                                  const Ox = "bloxd" === Jx ? oK(cx, xx) : null;
                                  return (0, Ix.jsx)("button", {
                                    type: "button",
                                    title: xx,
                                    "aria-label": xx,
                                    "aria-pressed": xx === Hx,
                                    className: hx()("DocsIconPickerOption", {
                                      Active: xx === Hx
                                    }),
                                    onClick: () => {
                                      Kx(xx)
                                    },
                                    children: "fontAwesome" === Jx ? (0, Ix.jsx)(aO.e, {
                                      name: xx
                                    }) : Ox ? (0, Ix.jsx)("img", {
                                      src: Ox,
                                      alt: ""
                                    }) : (0, Ix.jsx)(Nx, {
                                      name: "image"
                                    })
                                  }, xx)
                                })), 0 === Xx.length && (0, Ix.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", Sx, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function TK(xx) {
                            let {
                              property: Hx,
                              value: Ox,
                              fontAwesomeIcons: rx,
                              onChange: Kx
                            } = xx;
                            const {
                              field: hx,
                              label: cx
                            } = Hx, Jx = xx => "" !== xx || Hx.isRequired ? xx : void 0;
                            switch (hx.kind) {
                              case "text":
                                return hx.multiline ? (0, Ix.jsx)("textarea", {
                                  value: String(null !== Ox && void 0 !== Ox ? Ox : ""),
                                  rows: 2,
                                  "aria-label": cx,
                                  onChange: xx => {
                                    Kx(xx.target.value)
                                  }
                                }) : (0, Ix.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Ox && void 0 !== Ox ? Ox : ""),
                                  "aria-label": cx,
                                  onChange: xx => {
                                    Kx(Jx(xx.target.value))
                                  }
                                });
                              case "size":
                                return (0, Ix.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Ox && void 0 !== Ox ? Ox : ""),
                                  placeholder: Hx.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": cx,
                                  spellCheck: !1,
                                  onChange: xx => {
                                    Kx(Jx(xx.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Ix.jsx)(AK, {
                                  value: String(null !== Ox && void 0 !== Ox ? Ox : ""),
                                  label: cx,
                                  onChange: xx => {
                                    Kx(Jx(xx))
                                  }
                                });
                              case "colours": {
                                const xx = Array.isArray(Ox) ? Ox : [],
                                  Hx = xx => {
                                    Kx(xx.length > 0 ? xx : void 0)
                                  };
                                return (0, Ix.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [xx.map(((Ox, rx) => (0, Ix.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Ix.jsx)(AK, {
                                      value: Ox,
                                      label: `${cx} ${rx+1}`,
                                      onChange: Ox => {
                                        Hx(xx.map(((xx, Hx) => Hx === rx ? Ox : xx)))
                                      }
                                    }), (0, Ix.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${rx+1}`,
                                      onClick: () => {
                                        Hx(xx.filter(((xx, Hx) => Hx !== rx)))
                                      },
                                      children: (0, Ix.jsx)(Nx, {
                                        name: "cross"
                                      })
                                    })]
                                  }, rx))), (0, Ix.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var Ox;
                                      Hx([...xx, null !== (Ox = xx.at(-1)) && void 0 !== Ox ? Ox : "#ffffff"])
                                    },
                                    children: [(0, Ix.jsx)(Nx, {
                                      name: "plus"
                                    }), 0 === xx.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var tx;
                                const xx = "number" === typeof Ox ? Ox : Number(null !== (tx = Hx.defaultText) && void 0 !== tx ? tx : 0);
                                return (0, Ix.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Ix.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: xx,
                                    "aria-label": cx,
                                    onChange: xx => {
                                      Kx(Number(xx.target.value))
                                    }
                                  }), (0, Ix.jsx)("output", {
                                    children: xx.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Ix.jsxs)("select", {
                                  value: String(null !== Ox && void 0 !== Ox ? Ox : ""),
                                  "aria-label": cx,
                                  onChange: xx => {
                                    Kx(Jx(xx.target.value))
                                  },
                                  children: [!Hx.isRequired && (0, Ix.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", Hx.defaultText, ")"]
                                  }), hx.options.map((xx => (0, Ix.jsx)("option", {
                                    value: xx,
                                    children: xx
                                  }, xx)))]
                                });
                              case "icon":
                                return (0, Ix.jsx)(fK, {
                                  value: String(null !== Ox && void 0 !== Ox ? Ox : ""),
                                  fontAwesomeIcons: rx,
                                  onChange: Kx
                                })
                            }
                          }

                          function aK(xx) {
                            let Hx;
                            try {
                              Hx = JSON.parse(xx)
                            } catch (Ox) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${Ox.message}`
                              }
                            }
                            return OO(Hx) ? {
                              part: Hx,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function PK(xx) {
                            let {
                              parts: Hx,
                              index: Ox,
                              fontAwesomeIcons: Kx,
                              onChange: hx,
                              aU: cx,
                              onClose: Jx
                            } = xx;
                            const tx = (0, rx.useContext)(jH),
                              Dx = (0, rx.useRef)(null),
                              ox = Hx[Ox],
                              ix = qH(ox),
                              [Xx, jx] = (0, rx.useState)((() => JSON.stringify(ox, null, 2))),
                              Ax = (0, rx.useMemo)((() => "other" === ix ? aK(Xx).error : null), [ix, Xx]);
                            (0, rx.useEffect)((() => {
                              var xx;
                              null === (xx = Dx.current) || void 0 === xx || xx.focus()
                            }), []);
                            const fx = (0, Ix.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: xx => {
                                xx.target === xx.currentTarget && Jx()
                              },
                              children: (0, Ix.jsxs)("div", {
                                ref: Dx,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${Ox+1}: ${RH[ix]}`,
                                tabIndex: -1,
                                onKeyDown: xx => {
                                  "Escape" === xx.key ? (xx.stopPropagation(), Jx()) : "Tab" === xx.key && Dx.current && function(xx, Hx) {
                                    const Ox = Array.from(xx.querySelectorAll(XH.b)),
                                      rx = Ox[0],
                                      Kx = Ox.at(-1);
                                    if (!rx || !Kx) return;
                                    const hx = document.activeElement;
                                    !Hx.shiftKey || hx !== rx && hx !== xx ? Hx.shiftKey || hx !== Kx || (Hx.preventDefault(), rx.focus()) : (Hx.preventDefault(), Kx.focus())
                                  }(Dx.current, xx)
                                },
                                children: [(0, Ix.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Ix.jsxs)("div", {
                                    children: [(0, Ix.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", Ox + 1]
                                    }), (0, Ix.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: RH[ix]
                                    })]
                                  }), (0, Ix.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: Jx,
                                    children: (0, Ix.jsx)(Nx, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Ix.jsx)(XK, {
                                  parts: Hx,
                                  className: "DocsTextDialogPreview"
                                }), (0, Ix.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === ix ? (0, Ix.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Ix.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Ix.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: Xx,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: xx => {
                                        jx(xx.target.value);
                                        const Hx = aK(xx.target.value);
                                        null !== Hx.part && hx(Hx.part)
                                      }
                                    }), Ax && (0, Ix.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: Ax
                                    })]
                                  }) : VH[ix].map((xx => {
                                    const Hx = BH(ox, xx.path),
                                      Ox = xx.isRequired ? JSON.stringify(gH(ox, xx.path)) === JSON.stringify(ox) : void 0 === Hx;
                                    return (0, Ix.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Ix.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Ix.jsx)("span", {
                                          children: xx.label
                                        }), (0, Ix.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: Ox,
                                          "aria-label": `Reset ${xx.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            hx(gH(ox, xx.path))
                                          },
                                          children: [(0, Ix.jsx)(Nx, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Ix.jsx)(TK, {
                                        property: xx,
                                        value: Hx,
                                        fontAwesomeIcons: Kx,
                                        onChange: Hx => {
                                          hx(ZH(ox, xx.path, Hx))
                                        }
                                      }), !xx.isRequired && (0, Ix.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", xx.defaultText]
                                      })]
                                    }, xx.path.join("."))
                                  }))
                                }), (0, Ix.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, Ix.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: cx,
                                    children: [(0, Ix.jsx)(Nx, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Ix.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: Jx,
                                    children: "Done"
                                  })]
                                }), (0, Ix.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: IK.map((xx => (0, Ix.jsx)("option", {
                                    value: xx
                                  }, xx)))
                                })]
                              })
                            });
                            return tx ? (0, Sx.createPortal)(fx, tx) : fx
                          }
                          const zK = [{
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
                            WK = Object.keys(UH);

                          function YK(xx) {
                            let {
                              fontAwesomeIcons: Hx
                            } = xx;
                            const [Ox, Kx] = (0, rx.useState)(zK[0].parts), [cx, Jx] = (0, rx.useState)((() => vH(zK[0].parts))), [tx, Sx] = (0, rx.useState)(null), [Dx, ox] = (0, rx.useState)(!1), [ix, Xx] = (0, rx.useState)(null), [jx, Ax] = (0, rx.useState)(!1), [fx, Tx] = (0, rx.useState)(null), ax = (0, rx.useRef)(null), Px = vH(Ox);
                            (0, rx.useLayoutEffect)((() => {
                              var xx;
                              if (!fx) return;
                              const Hx = xx => {
                                  var Hx;
                                  return null === (Hx = ax.current) || void 0 === Hx ? void 0 : Hx.querySelector(`[data-focus-key="${xx}"]`)
                                },
                                Ox = Hx(fx.key);
                              null === (xx = Ox && !Ox.disabled ? Ox : Hx(fx.fallback)) || void 0 === xx || xx.focus(), Tx(null)
                            }), [fx]);
                            const zx = xx => {
                                Kx(xx), Jx(vH(xx)), Sx(null)
                              },
                              Yx = xx => {
                                zx(Ox.filter(((Hx, Ox) => Ox !== xx))), Tx({
                                  key: `edit-${Math.min(xx,Ox.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              Fx = (xx, Hx) => {
                                const rx = [...Ox],
                                  [Kx] = rx.splice(xx, 1);
                                rx.splice(xx + Hx, 0, Kx), zx(rx);
                                Tx({
                                  key: `${Hx<0?"up":"down"}-${xx+Hx}`,
                                  fallback: `edit-${xx+Hx}`
                                })
                              };
                            return (0, Ix.jsxs)("section", {
                              ref: ax,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, Ix.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, Ix.jsxs)("div", {
                                  children: [(0, Ix.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, Ix.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, Ix.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: zK.map((xx => (0, Ix.jsx)("button", {
                                  type: "button",
                                  className: hx()("DocsVariantChip", {
                                    Active: Px === vH(xx.parts)
                                  }),
                                  onClick: () => {
                                    zx(xx.parts)
                                  },
                                  children: xx.label
                                }, xx.label)))
                              }), (0, Ix.jsx)(XK, {
                                parts: Ox,
                                className: "DocsTextEditorPreview"
                              }), (0, Ix.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, Ix.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Ix.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, Ix.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [Ox.map(((xx, Hx) => {
                                      const rx = qH(xx);
                                      return (0, Ix.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Ix.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${Hx}`,
                                          "aria-label": `Edit part ${Hx+1}, ${RH[rx]}`,
                                          onClick: () => {
                                            Xx(Hx)
                                          },
                                          children: [(0, Ix.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: RH[rx]
                                          }), (0, Ix.jsx)(XK, {
                                            parts: [xx],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== rx && (0, Ix.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: CH(xx)
                                          })]
                                        }), (0, Ix.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Ix.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Hx+1} up`,
                                            "data-focus-key": `up-${Hx}`,
                                            disabled: 0 === Hx,
                                            onClick: () => {
                                              Fx(Hx, -1)
                                            },
                                            children: (0, Ix.jsx)(Nx, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Ix.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Hx+1} down`,
                                            "data-focus-key": `down-${Hx}`,
                                            disabled: Hx === Ox.length - 1,
                                            onClick: () => {
                                              Fx(Hx, 1)
                                            },
                                            children: (0, Ix.jsx)(Nx, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Ix.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${Hx+1}`,
                                            onClick: () => {
                                              Yx(Hx)
                                            },
                                            children: (0, Ix.jsx)(Nx, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, Hx)
                                    })), 0 === Ox.length && (0, Ix.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Ix.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: xx => {
                                      "Escape" === xx.key && jx && (xx.stopPropagation(), Ax(!1), Tx({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Ix.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": jx,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        Ax(!jx)
                                      },
                                      children: [(0, Ix.jsx)(Nx, {
                                        name: "plus"
                                      }), "Add a part", (0, Ix.jsx)(Nx, {
                                        name: jx ? "chevron-up" : "chevron-down"
                                      })]
                                    }), jx && (0, Ix.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: WK.map((xx => (0, Ix.jsx)("li", {
                                        children: (0, Ix.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (xx => {
                                              zx([...Ox, UH[xx]]), Ax(!1), Xx(Ox.length)
                                            })(xx)
                                          },
                                          children: RH[xx]
                                        })
                                      }, xx)))
                                    })]
                                  })]
                                }), (0, Ix.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Ix.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, Ix.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Dx,
                                      onClick: () => {
                                        ox(!Dx)
                                      },
                                      children: [(0, Ix.jsx)(Nx, {
                                        name: Dx ? "check" : "pencil"
                                      }), Dx ? "Done" : "Edit"]
                                    })]
                                  }), Dx ? (0, Ix.jsxs)(Ix.Fragment, {
                                    children: [(0, Ix.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: cx,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: xx => {
                                        Jx(xx.target.value);
                                        const Hx = rO(xx.target.value);
                                        Sx(Hx.error), Hx.parts && Kx(Hx.parts)
                                      }
                                    }), tx && (0, Ix.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: tx
                                    })]
                                  }) : (0, Ix.jsx)(Wx, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${Px})`
                                  })]
                                })]
                              }), null !== ix && ix < Ox.length && (0, Ix.jsx)(PK, {
                                parts: Ox,
                                index: ix,
                                fontAwesomeIcons: Hx,
                                onChange: xx => {
                                  ((xx, Hx) => {
                                    zx(Ox.map(((Ox, rx) => rx === xx ? Hx : Ox)))
                                  })(ix, xx)
                                },
                                aU: () => {
                                  Yx(ix), Xx(null)
                                },
                                onClose: () => {
                                  Xx(null), Tx({
                                    key: `edit-${ix}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var FK = Ox(6013),
                            uK = Ox(5997),
                            dK = Ox(6011),
                            GK = Ox(6022);
                          const bK = 40,
                            MK = 800,
                            QK = 150,
                            mK = 8e3,
                            sK = 2e3;

                          function nK(xx, Hx) {
                            return 12 * Math.log2(Hx / xx)
                          }

                          function lK(xx, Hx) {
                            return Math.round(xx * 2 ** (Hx / 12) * 10) / 10
                          }

                          function eK(xx) {
                            return `${xx} ms`
                          }

                          function pK(xx) {
                            return `${xx} st`
                          }
                          const EK = [{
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

                          function RK(xx) {
                            let {
                              synth: Hx,
                              onChange: Ox
                            } = xx;
                            const rx = (0, FK.l)(Hx);
                            return (0, Ix.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, Ix.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Ix.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, Ix.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, Ix.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, Ix.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, Ix.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: FK.f.map((xx => (0, Ix.jsx)("button", {
                                      type: "button",
                                      className: hx()("DocsVariantChip", {
                                        Active: Hx.waveform === xx
                                      }),
                                      "aria-pressed": Hx.waveform === xx,
                                      onClick: () => {
                                        Ox({
                                          waveform: xx
                                        })
                                      },
                                      children: xx
                                    }, xx)))
                                  })]
                                }), (0, Ix.jsx)(vr, {
                                  label: "Pitch",
                                  min: 0,
                                  max: nK(bK, MK),
                                  step: .1,
                                  value: nK(bK, Hx.pitchHz),
                                  format: () => `${Hx.pitchHz} Hz`,
                                  onChange: xx => {
                                    Ox({
                                      pitchHz: lK(bK, xx)
                                    })
                                  }
                                }), (0, Ix.jsx)(vr, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: Hx.syllableMs,
                                  format: eK,
                                  onChange: xx => {
                                    Ox({
                                      syllableMs: xx
                                    })
                                  }
                                }), (0, Ix.jsx)(vr, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: Hx.volume,
                                  onChange: xx => {
                                    Ox({
                                      volume: xx
                                    })
                                  }
                                })]
                              }), (0, Ix.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Ix.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Ix.jsx)(vr, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: Hx.durationMs,
                                  format: eK,
                                  onChange: xx => {
                                    Ox({
                                      durationMs: xx
                                    })
                                  }
                                }), (0, Ix.jsx)(vr, {
                                  label: "Fade in",
                                  min: 0,
                                  max: rx.durationMs,
                                  step: 1,
                                  value: rx.attackMs,
                                  format: eK,
                                  onChange: xx => {
                                    Ox({
                                      attackMs: xx
                                    })
                                  }
                                }), (0, Ix.jsx)(vr, {
                                  label: "Fade out",
                                  min: 0,
                                  max: rx.durationMs - rx.attackMs,
                                  step: 1,
                                  value: rx.releaseMs,
                                  format: eK,
                                  onChange: xx => {
                                    Ox({
                                      releaseMs: xx
                                    })
                                  }
                                }), (0, Ix.jsx)(vr, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: Hx.glideSemitones,
                                  format: pK,
                                  onChange: xx => {
                                    Ox({
                                      glideSemitones: xx
                                    })
                                  }
                                }), (0, Ix.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Ix.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== Hx.lowpassHz,
                                    onChange: xx => {
                                      Ox({
                                        lowpassHz: xx.target.checked ? sK : null
                                      })
                                    }
                                  }), (0, Ix.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== Hx.lowpassHz && (0, Ix.jsx)(vr, {
                                  label: "Filter",
                                  min: 0,
                                  max: nK(QK, mK),
                                  step: .1,
                                  value: nK(QK, Hx.lowpassHz),
                                  format: () => `${Hx.lowpassHz} Hz`,
                                  onChange: xx => {
                                    Ox({
                                      lowpassHz: lK(QK, xx)
                                    })
                                  }
                                })]
                              }), (0, Ix.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Ix.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), EK.map((xx => {
                                  let {
                                    key: rx,
                                    label: Kx,
                                    max: hx
                                  } = xx;
                                  return (0, Ix.jsx)(vr, {
                                    label: Kx,
                                    min: 0,
                                    max: hx,
                                    step: .1,
                                    value: Hx.intonation[rx],
                                    format: pK,
                                    onChange: xx => {
                                      Ox({
                                        intonation: {
                                          ...Hx.intonation,
                                          [rx]: xx
                                        }
                                      })
                                    }
                                  }, rx)
                                }))]
                              })]
                            })
                          }
                          const UK = Object.keys(FK.j),
                            qK = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function LK(xx) {
                            var Hx;
                            const Ox = JSON.stringify((0, FK.l)(xx));
                            return null !== (Hx = UK.find((xx => JSON.stringify((0, FK.l)(FK.j[xx])) === Ox))) && void 0 !== Hx ? Hx : null
                          }

                          function VK(xx) {
                            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof xx || null === xx) return JSON.stringify(xx);
                            return `{\n${Object.entries(xx).map((xx=>{let[Ox,rx]=xx;return`${Hx}    ${Ox}: ${VK(rx,`${Hx}    `)},`})).join("\n")}\n${Hx}}`
                          }

                          function wK(xx, Hx, Ox) {
                            const rx = LK(xx),
                              Kx = [`    line: ${JSON.stringify(Hx)},`];
                            return Ox && Kx.push(`    speakerName: ${JSON.stringify(Ox)},`), Kx.push("    voice,"), `const voice = ${rx?JSON.stringify(rx):VK((0,FK.l)(xx))}\n\napi.setClientOption(playerId, "dialogue", {\n${Kx.join("\n")}\n})`
                          }
                          const BK = 400,
                            ZK = 90;
                          let gK = null;

                          function CK(xx, Hx, Ox) {
                            return gK ??= new AudioContext, gK.resume(), (0, GK.e)(gK, gK.destination, xx, Hx, Ox, (() => {}))
                          }

                          function kK() {
                            const [xx, Hx] = (0, rx.useState)(FK.j.regular), [Ox, Kx] = (0, rx.useState)(qK[0]), [cx, Jx] = (0, rx.useState)("Innkeeper"), [tx, Sx] = (0, rx.useState)(0), Dx = Dr((xx => xx.volume)), ox = (0, rx.useRef)(null), ix = (0, rx.useRef)(0), Xx = (0, rx.useRef)(0), jx = () => {
                              var xx;
                              null === (xx = ox.current) || void 0 === xx || xx.call(ox), ox.current = null
                            };
                            (0, rx.useEffect)((() => () => {
                              var xx;
                              null === (xx = ox.current) || void 0 === xx || xx.call(ox), window.clearTimeout(ix.current)
                            }), []);
                            const Ax = (0, rx.useMemo)((() => ({
                                line: Ox,
                                speakerName: cx || void 0,
                                voice: xx
                              })), [Ox, cx, xx]),
                              fx = (0, rx.useRef)(Ax);
                            fx.current = Ax;
                            const ax = LK(xx),
                              Px = xx => {
                                window.clearTimeout(ix.current), jx();
                                const {
                                  plan: Hx,
                                  synth: Ox
                                } = (0, dK.e)(xx);
                                Ox && (ox.current = CK(Ox, Hx.blips, Dx)), Sx((xx => xx + 1))
                              },
                              zx = wK(xx, Ox, cx);
                            return (0, Ix.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, Ix.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, Ix.jsxs)("div", {
                                  children: [(0, Ix.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, Ix.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, Ix.jsx)(Tx, {
                                  text: zx,
                                  label: "Copy code"
                                })]
                              }), (0, Ix.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [UK.map((xx => (0, Ix.jsx)("button", {
                                  type: "button",
                                  className: hx()("DocsVariantChip", {
                                    Active: ax === xx
                                  }),
                                  "aria-pressed": ax === xx,
                                  onClick: () => {
                                    (xx => {
                                      const Ox = FK.j[xx];
                                      Hx(Ox), Px({
                                        ...Ax,
                                        voice: Ox
                                      })
                                    })(xx)
                                  },
                                  children: xx
                                }, xx))), !ax && (0, Ix.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Ix.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Ix.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Ix.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Ix.jsx)(uK.d, {
                                      display: Ax
                                    }, tx)
                                  }), (0, Ix.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: xx => {
                                      xx.preventDefault(), Px(Ax)
                                    },
                                    children: [(0, Ix.jsx)("input", {
                                      value: Ox,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: xx => {
                                        Kx(xx.target.value)
                                      }
                                    }), (0, Ix.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Ix.jsx)(Nx, {
                                        name: "play"
                                      }), (0, Ix.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Ix.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: qK.map((xx => (0, Ix.jsx)("button", {
                                      type: "button",
                                      className: hx()("DocsVariantChip", {
                                        Active: Ox === xx
                                      }),
                                      onClick: () => {
                                        var Hx;
                                        Kx(Hx = xx), Px({
                                          ...Ax,
                                          line: Hx
                                        })
                                      },
                                      children: xx
                                    }, xx)))
                                  }), (0, Ix.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Ix.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Ix.jsx)("input", {
                                      value: cx,
                                      placeholder: "No name",
                                      onChange: xx => {
                                        Jx(xx.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Ix.jsx)(RK, {
                                  synth: xx,
                                  onChange: Ox => {
                                    const rx = {
                                      ...xx,
                                      ...Ox
                                    };
                                    Hx(rx);
                                    const Kx = {
                                        ...Ax,
                                        voice: rx
                                      },
                                      hx = performance.now();
                                    if (hx - Xx.current >= ZK) {
                                      Xx.current = hx, jx();
                                      const xx = (0, dK.e)(Kx).plan.blips[0];
                                      xx && (ox.current = CK((0, FK.l)(rx), [{
                                        ...xx,
                                        atMs: 0
                                      }], Dx))
                                    }
                                    window.clearTimeout(ix.current), ix.current = window.setTimeout((() => {
                                      Px(fx.current)
                                    }), BK)
                                  }
                                })]
                              }), (0, Ix.jsx)(Wx, {
                                code: zx,
                                lang: "ts"
                              })]
                            })
                          }
                          var yK = Ox(6041);
                          const vK = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            xh = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Hh = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${xh}`, "g"), yK.m],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, yK.m]
                            ];

                          function Oh(xx) {
                            return `${xx.pageId}#${xx.anchor}`
                          }
                          let rh, Kh, hh;

                          function ch(xx) {
                            const Hx = (0, Yx.h)(xx),
                              Ox = new Set;
                            for (const [, , rx] of Hx.matchAll(Yx.e)) {
                              const xx = rx.startsWith("#") ? qx(rx) : null,
                                Hx = xx ? Oh({
                                  pageId: xx.page.id,
                                  anchor: xx.anchor
                                }) : null;
                              null !== Hx && (rh || (rh = new Set(lx.flatMap((xx => Gx(xx.layout) ? Rx(xx).sections.map((Hx => Oh({
                                pageId: xx.id,
                                anchor: Hx.heading.anchor
                              }))) : [])))), rh).has(Hx) && Ox.add(Hx)
                            }
                            for (const [, , rx] of Hx.matchAll(vK)) {
                              const xx = iH(rx);
                              xx && Ox.add(Oh(xx))
                            }
                            return Ox
                          }

                          function Jh(xx, Hx) {
                            const Ox = new Set,
                              rx = function(xx) {
                                return xx.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(xx);
                            for (const [, Kx] of rx.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) Ox.add(Kx);
                            for (const [Kx, hx] of Hh)
                              for (const [, xx] of(0, yK.g)(rx, Kx, hx)) Hx.has(xx) && Ox.add(xx);
                            return Ox
                          }

                          function th(xx, Hx, Ox, rx) {
                            const Kx = xx.get(Hx);
                            Kx ? !rx && Kx.some((xx => xx.pageId === Ox.pageId)) || Kx.push(Ox) : xx.set(Hx, [Ox])
                          }
                          const Sh = /^[A-Za-z_$][\w$]*$/;

                          function Dh(xx) {
                            return Sh.test(xx.name) ? xx.name : "options"
                          }

                          function oh(xx, Hx) {
                            const Ox = xx.params.map(Dh).join(", ");
                            return Hx ? `${xx.name} = (${Ox}) => {\n\t\n}` : `api.${xx.name}(${Ox})`
                          }

                          function ih(xx) {
                            let {
                              method: Hx,
                              isCallback: Ox
                            } = xx;
                            return (0, Ix.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Ix.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [Ox ? (0, Ix.jsxs)(Ix.Fragment, {
                                  children: [(0, Ix.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Hx.name
                                  }), (0, Ix.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, Ix.jsxs)(Ix.Fragment, {
                                  children: [(0, Ix.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, Ix.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Hx.name
                                  }), (0, Ix.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), Hx.params.map(((xx, Ox) => (0, Ix.jsxs)(rx.Fragment, {
                                  children: [Ox > 0 && (0, Ix.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Ix.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${Hx.name}-${Dh(xx)}`,
                                    children: xx.name
                                  })]
                                }, xx.name))), (0, Ix.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: Ox ? ") => " : ")"
                                }), Ox && !Hx.returns && (0, Ix.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), Hx.returns && Hx.returns.type && (0, Ix.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!Ox && (0, Ix.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Ix.jsx)(uH, {
                                  type: Hx.returns.type
                                })]
                              })]
                            })
                          }

                          function Xh(xx) {
                            let {
                              title: Hx,
                              references: Ox
                            } = xx;
                            const Kx = (0, rx.useContext)(IH);
                            return (0, Ix.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Ix.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: Hx
                              }), Ox.map((xx => (0, Ix.jsx)(cx.b, {
                                to: Vx(Kx, px(xx.pageId), xx.anchor),
                                children: xx.label
                              }, `${xx.pageId}#${xx.anchor}`)))]
                            })
                          }

                          function Ih(xx) {
                            var Hx, Ox;
                            let {
                              pageId: rx,
                              anchor: Kx
                            } = xx;
                            const hx = Oh({
                                pageId: rx,
                                anchor: Kx
                              }),
                              cx = null !== (Hx = function() {
                                if (!hh) {
                                  hh = new Map;
                                  const rx = new Set(lx.filter((xx => "callbacks" === xx.layout)).flatMap((xx => Rx(xx).sections.map((xx => xx.heading.text)))));
                                  for (const Kx of lx)
                                    if ("article" === Kx.layout || "snippets" === Kx.layout)
                                      for (const hx of (0, Yx.t)(Rx(Kx)))
                                        for (const {
                                            code: cx
                                          }
                                          of(0, Yx.k)(hx.blocks))
                                          for (const Jx of Jh(cx, rx)) {
                                            const rx = oH().get(Jx);
                                            if (rx) {
                                              var xx, Hx, Ox;
                                              const cx = {
                                                pageId: Kx.id,
                                                anchor: null !== (xx = null === (Hx = hx.heading) || void 0 === Hx ? void 0 : Hx.anchor) && void 0 !== xx ? xx : "",
                                                label: null !== (Ox = Kx.navTitle) && void 0 !== Ox ? Ox : Kx.title
                                              };
                                              th(hh, Oh(rx), cx, !1)
                                            }
                                          }
                                }
                                return hh
                              }().get(hx)) && void 0 !== Hx ? Hx : [],
                              Jx = null !== (Ox = function() {
                                if (!Kh) {
                                  Kh = new Map;
                                  const xx = px("changelog");
                                  for (const Hx of Rx(xx).sections) {
                                    const Ox = new Set(Hx.blocks.flatMap((xx => [...ch(xx)])));
                                    for (const rx of Ox) {
                                      const Ox = {
                                        pageId: xx.id,
                                        anchor: Hx.heading.anchor,
                                        label: Hx.heading.text
                                      };
                                      th(Kh, rx, Ox, !0)
                                    }
                                  }
                                }
                                return Kh
                              }().get(hx)) && void 0 !== Ox ? Ox : [];
                            return 0 === cx.length && 0 === Jx.length ? null : (0, Ix.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [cx.length > 0 && (0, Ix.jsx)(Xh, {
                                title: "Used in",
                                references: cx
                              }), Jx.length > 0 && (0, Ix.jsx)(Xh, {
                                title: "Changelog",
                                references: Jx
                              })]
                            })
                          }

                          function jh(xx) {
                            let {
                              method: Hx,
                              pageId: Ox,
                              anchor: rx,
                              isCallback: Kx
                            } = xx;
                            const hx = Kx ? void 0 : JH().get(Hx.name),
                              cx = Hx.description.length > 0 || null === hx || void 0 === hx || !hx.description ? Hx.description : (0, Yx.w)(hx.description);
                            return (0, Ix.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Ix.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Ix.jsx)(SO, {
                                  level: 2,
                                  text: Hx.name,
                                  anchor: rx,
                                  className: "DocsCardTitle"
                                }), (0, Ix.jsx)(Tx, {
                                  text: oh(Hx, Kx),
                                  label: Kx ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Ix.jsx)(ih, {
                                method: Hx,
                                isCallback: Kx
                              }), hx && null !== hx.deprecation && (0, Ix.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Ix.jsx)("strong", {
                                  children: "Deprecated"
                                }), hx.deprecation && (0, Ix.jsxs)(Ix.Fragment, {
                                  children: [": ", (0, Ix.jsx)(WH, {
                                    text: (Jx = hx.deprecation, (0, yK.u)(Jx, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, yK.l)("`\\w"), (xx => {
                                      let [Hx] = xx;
                                      return oH().has(Hx) ? `\`${Hx}\`` : Hx
                                    })))
                                  })]
                                })]
                              }), cx.length > 0 && (0, Ix.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Ix.jsx)(XO, {
                                  blocks: cx
                                })
                              }), Hx.params.length > 0 && (0, Ix.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Ix.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Ix.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: Hx.params.map((xx => (0, Ix.jsxs)("div", {
                                    id: `${Hx.name}-${Dh(xx)}`,
                                    className: "DocsParam",
                                    children: [(0, Ix.jsxs)("dt", {
                                      children: [(0, Ix.jsx)("code", {
                                        className: "DocsParamName",
                                        children: xx.name
                                      }), (0, Ix.jsx)(uH, {
                                        type: xx.type
                                      })]
                                    }), xx.description && (0, Ix.jsx)("dd", {
                                      children: (0, Ix.jsx)(WH, {
                                        text: xx.description
                                      })
                                    })]
                                  }, xx.name)))
                                })]
                              }), Hx.returns && (Hx.returns.type || Hx.returns.description.length > 0) && (0, Ix.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Ix.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Ix.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [Hx.returns.type && (0, Ix.jsx)(uH, {
                                    type: Hx.returns.type
                                  }), Hx.returns.description.length > 0 && (0, Ix.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Ix.jsx)(XO, {
                                      blocks: Hx.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Ix.jsx)(Ih, {
                                pageId: Ox,
                                anchor: rx
                              })]
                            });
                            var Jx
                          }

                          function Nh(xx) {
                            var Hx;
                            return null !== xx.defaultValue && "undefined" !== xx.defaultValue ? xx.defaultValue : null !== (Hx = xx.example) && void 0 !== Hx ? Hx : "value"
                          }

                          function Ah(xx) {
                            let {
                              setting: Hx,
                              pageId: Ox,
                              anchor: rx,
                              setterSnippet: Kx
                            } = xx;
                            const hx = null === Hx.defaultValue ? null : fH(Hx.defaultValue);
                            return (0, Ix.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Ix.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Ix.jsx)(SO, {
                                  level: 2,
                                  text: Hx.name,
                                  anchor: rx,
                                  className: "DocsCardTitle"
                                }), (0, Ix.jsx)(Tx, {
                                  text: Kx(Hx.name, Nh(Hx)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Ix.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Ix.jsxs)("div", {
                                  children: [(0, Ix.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Ix.jsx)("dd", {
                                    children: (0, Ix.jsx)(uH, {
                                      type: Hx.type
                                    })
                                  })]
                                }), null !== Hx.defaultValue && (0, Ix.jsxs)("div", {
                                  children: [(0, Ix.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Ix.jsx)("dd", {
                                    children: (0, Ix.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [hx && (0, Ix.jsx)(TH, {
                                        colour: hx
                                      }), Hx.defaultValue]
                                    })
                                  })]
                                }), null !== Hx.example && (0, Ix.jsxs)("div", {
                                  children: [(0, Ix.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Ix.jsx)("dd", {
                                    children: (0, Ix.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: Hx.example
                                    })
                                  })]
                                })]
                              }), Hx.description.length > 0 && (0, Ix.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Ix.jsx)(XO, {
                                  blocks: Hx.description
                                })
                              }), (0, Ix.jsx)(Ih, {
                                pageId: Ox,
                                anchor: rx
                              })]
                            })
                          }

                          function fh(xx) {
                            let {
                              section: Hx
                            } = xx;
                            return (0, Ix.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Ix.jsx)(SO, {
                                level: 2,
                                text: Hx.heading.text,
                                anchor: Hx.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Ix.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Ix.jsx)(XO, {
                                  blocks: Hx.blocks
                                })
                              })]
                            })
                          }

                          function Th(xx) {
                            let {
                              section: Hx
                            } = xx;
                            return (0, Ix.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Ix.jsx)(SO, {
                                level: Hx.heading.level,
                                text: Hx.heading.text,
                                anchor: Hx.heading.anchor
                              }), (0, Ix.jsx)(XO, {
                                blocks: Hx.blocks
                              })]
                            })
                          }
                          const ah = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function Ph(xx) {
                            let {
                              page: Hx,
                              section: Ox
                            } = xx;
                            if ("methods" === Hx.layout || "callbacks" === Hx.layout) return (0, Ix.jsx)(jh, {
                              method: WO(Ox),
                              pageId: Hx.id,
                              anchor: Ox.heading.anchor,
                              isCallback: "callbacks" === Hx.layout
                            });
                            if ("settings" === Hx.layout) {
                              const xx = function(xx) {
                                const Hx = {
                                  name: xx.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const rx of xx.blocks) {
                                  var Ox;
                                  if (zO(rx)) continue;
                                  const xx = "paragraph" === rx.kind ? rx.text.match(YO) : null;
                                  if (!xx) {
                                    Hx.description.push(rx);
                                    continue
                                  }
                                  const Kx = null !== (Ox = PO(xx[2])) && void 0 !== Ox ? Ox : xx[2];
                                  "Type" === xx[1] ? Hx.type = Kx : "Default" === xx[1] ? Hx.defaultValue = Kx : "" !== Kx && (Hx.example = Kx)
                                }
                                return Hx.type ? Hx : null
                              }(Ox);
                              if (xx) return (0, Ix.jsx)(Ah, {
                                setting: xx,
                                pageId: Hx.id,
                                anchor: Ox.heading.anchor,
                                setterSnippet: Hx.setterSnippet
                              })
                            }
                            return "snippets" === Hx.layout ? (0, Ix.jsx)(fh, {
                              section: Ox
                            }) : "changelog" === Hx.layout ? (0, Ix.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Ix.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Ix.jsx)(SO, {
                                  level: 2,
                                  text: Ox.heading.text,
                                  anchor: Ox.heading.anchor
                                })
                              }), (0, Ix.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Ix.jsx)(XO, {
                                  blocks: FO(Ox.blocks)
                                })
                              })]
                            }) : Hx.gallery ? (0, Ix.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Ix.jsx)(SO, {
                                level: Ox.heading.level,
                                text: Ox.heading.text,
                                anchor: Ox.heading.anchor
                              }), (0, Ix.jsx)(ur, {
                                kind: Hx.gallery,
                                content: Rx(Hx),
                                blocks: Ox.blocks
                              })]
                            }) : (0, Ix.jsx)(Th, {
                              section: Ox
                            })
                          }

                          function zh(xx) {
                            let {
                              page: Hx,
                              onTocChange: Ox
                            } = xx;
                            const Kx = Rx(Hx),
                              [hx, cx] = (0, rx.useState)(""),
                              Jx = "article" !== Hx.layout,
                              tx = NO(Hx.gallery) ? Hx.gallery : null,
                              Sx = null !== tx,
                              Dx = hx.trim().toLowerCase(),
                              ox = (0, rx.useRef)(null),
                              ix = (0, rx.useCallback)((xx => {
                                var Hx;
                                null === (Hx = ox.current) || void 0 === Hx || Hx.preview(xx)
                              }), []),
                              Xx = (0, rx.useMemo)((() => {
                                if (!Hx.hasParticlePlayground) return [];
                                const xx = bO(Kx.intro).find((xx => "names" === xx.kind && !xx.names.some((xx => null !== EO(xx.name)))));
                                return "names" === (null === xx || void 0 === xx ? void 0 : xx.kind) ? xx.names.map((xx => xx.name)) : []
                              }), [Hx, Kx]),
                              jx = (0, rx.useMemo)((() => {
                                if (!Hx.hasTextPlayground) return [];
                                const xx = Kx.sections.flatMap((xx => xx.blocks.flatMap((xx => {
                                  var Hx;
                                  return (null !== (Hx = GO(xx)) && void 0 !== Hx ? Hx : []).flatMap((xx => EH(xx.name) ? [xx.name] : []))
                                }))));
                                return [...new Set(xx)]
                              }), [Hx, Kx]),
                              Nx = (0, rx.useMemo)((() => Dx ? Kx.sections.filter((xx => function(xx, Hx) {
                                return !!xx.heading.text.toLowerCase().includes(Hx) || xx.blocks.some((xx => (0, Yx.h)(xx).toLowerCase().includes(Hx)))
                              }(xx, Dx))) : Kx.sections), [Kx, Dx]),
                              Ax = (0, rx.useMemo)((() => function(xx, Hx) {
                                return "article" !== xx.layout ? Hx.map((xx => ({
                                  anchor: xx.heading.anchor,
                                  text: xx.heading.text,
                                  level: 2
                                }))) : Hx.flatMap((xx => {
                                  const Hx = xx.blocks.flatMap((xx => "heading" === xx.kind && 3 === xx.level ? [{
                                    anchor: xx.anchor,
                                    text: xx.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: xx.heading.anchor,
                                    text: xx.heading.text,
                                    level: 2
                                  }, ...Hx]
                                }))
                              }(Hx, Nx)), [Hx, Nx]);
                            return (0, rx.useEffect)((() => {
                              Ox(Ax)
                            }), [Ax, Ox]), (0, Ix.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Ix.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Ix.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: Kx.title || Hx.title
                                }), (0, Ix.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: Hx.summary
                                }), (0, Ix.jsx)(gr, {
                                  page: Hx
                                }), Jx && (0, Ix.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Ix.jsxs)("span", {
                                    children: [(0, Ix.jsx)("strong", {
                                      children: Kx.sections.length
                                    }), " ", ah[Hx.layout]]
                                  })
                                })]
                              }), "" === Hx.slug && (0, Ix.jsx)(Gr, {}), tx && (0, Ix.jsx)(mr, {
                                kind: tx
                              }, tx), Hx.hasParticlePlayground && (0, Ix.jsx)(tK, {
                                ref: ox,
                                textures: Xx
                              }), !Sx && Kx.intro.length > 0 && (0, Ix.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Hx.gallery ? (0, Ix.jsx)(Ar.Provider, {
                                  value: Hx.hasParticlePlayground ? ix : null,
                                  children: (0, Ix.jsx)(ur, {
                                    kind: Hx.gallery,
                                    content: Kx,
                                    blocks: Kx.intro
                                  })
                                }) : (0, Ix.jsx)(XO, {
                                  blocks: FO(Kx.intro)
                                })
                              }), Hx.hasTextPlayground && (0, Ix.jsx)(YK, {
                                fontAwesomeIcons: jx
                              }), Hx.hasVoicePlayground && (0, Ix.jsx)(kK, {}), Hx.childPageIds && (0, Ix.jsx)(Gr, {
                                cards: Hx.childPageIds.map((xx => ({
                                  pageId: xx
                                }))),
                                label: Hx.title
                              }), Jx && (0, Ix.jsx)(TO, {
                                className: "DocsFilterBar",
                                value: hx,
                                placeholder: `Filter ${Kx.sections.length} ${ah[Hx.layout]}\u2026`,
                                label: `Filter ${ah[Hx.layout]}`,
                                onChange: cx,
                                count: Dx ? {
                                  visible: Nx.length,
                                  total: Kx.sections.length
                                } : null
                              }), !Sx && (0, Ix.jsxs)("div", {
                                className: `DocsSections Layout-${Hx.layout}`,
                                children: [Nx.map((xx => (0, Ix.jsx)(Ph, {
                                  page: Hx,
                                  section: xx
                                }, xx.heading.anchor))), 0 === Nx.length && (0, Ix.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", ah[Hx.layout], " match \u201c", hx, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const Wh = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function Yh(xx) {
                            let {
                              entry: Hx,
                              isActive: Ox,
                              onNavigate: rx,
                              label: Kx,
                              children: cx
                            } = xx;
                            return (0, Ix.jsx)("a", {
                              href: `#${Hx.anchor}`,
                              "aria-label": Kx,
                              className: hx()(`Level${Hx.level}`, {
                                Active: Ox
                              }),
                              "aria-current": Ox ? "location" : void 0,
                              onClick: xx => {
                                xx.preventDefault(), rx(Hx.anchor)
                              },
                              children: cx
                            })
                          }

                          function Fh(xx) {
                            let {
                              toc: Hx,
                              activeAnchor: Ox,
                              onNavigate: Kx
                            } = xx;
                            const cx = Math.max(0, Hx.findIndex((xx => xx.anchor === Ox))),
                              Jx = (0, rx.useRef)(null),
                              tx = (0, rx.useRef)(!1);
                            (0, rx.useEffect)((() => {
                              var xx, Ox;
                              const rx = null === (xx = Jx.current) || void 0 === xx ? void 0 : xx.closest(".DocsToc"),
                                Kx = null === (Ox = Jx.current) || void 0 === Ox ? void 0 : Ox.querySelector(".DocsTimelineNotch.Active");
                              if (!rx || !Kx) return;
                              let hx = 0;
                              if (cx === Hx.length - 1) hx = rx.scrollHeight;
                              else if (cx > 0) {
                                const xx = rx.getBoundingClientRect(),
                                  Hx = Kx.getBoundingClientRect();
                                hx = rx.scrollTop + Hx.top + Hx.height / 2 - (xx.top + rx.clientHeight / 2)
                              }
                              rx.scrollTo({
                                top: hx,
                                behavior: tx.current ? "smooth" : "auto"
                              }), tx.current = !0
                            }), [cx, Hx.length]);
                            const Sx = [];
                            return Hx.forEach(((xx, Hx) => {
                              var Ox, rx, Kx;
                              const hx = function(xx) {
                                  const Hx = xx.trim().match(Wh);
                                  return Hx ? {
                                    day: Hx[1],
                                    month: `${Hx[2]} ${Hx[3]}`
                                  } : null
                                }(xx.text),
                                cx = null !== (Ox = null === hx || void 0 === hx ? void 0 : hx.month) && void 0 !== Ox ? Ox : null;
                              null !== cx && (null === (rx = Sx.at(-1)) || void 0 === rx ? void 0 : rx.month) === cx || Sx.push({
                                month: cx,
                                entries: []
                              }), Sx.at(-1).entries.push({
                                entry: xx,
                                day: null !== (Kx = null === hx || void 0 === hx ? void 0 : hx.day) && void 0 !== Kx ? Kx : null,
                                index: Hx
                              })
                            })), (0, Ix.jsx)("ol", {
                              ref: Jx,
                              className: "DocsTimeline",
                              children: Sx.map((xx => {
                                let {
                                  month: Hx,
                                  entries: Ox
                                } = xx;
                                return (0, Ix.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [Hx && (0, Ix.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: Hx
                                  }), (0, Ix.jsx)("ol", {
                                    children: Ox.map((xx => {
                                      let {
                                        entry: Hx,
                                        day: Ox,
                                        index: rx
                                      } = xx;
                                      return (0, Ix.jsx)("li", {
                                        className: hx()("DocsTimelineNotch", {
                                          Passed: rx < cx,
                                          Active: rx === cx
                                        }),
                                        children: (0, Ix.jsx)(Yh, {
                                          entry: Hx,
                                          isActive: rx === cx,
                                          onNavigate: Kx,
                                          label: Hx.text,
                                          children: (0, Ix.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== Ox && void 0 !== Ox ? Ox : Hx.text
                                          })
                                        })
                                      }, Hx.anchor)
                                    }))
                                  })]
                                }, Ox[0].entry.anchor)
                              }))
                            })
                          }

                          function uh(xx) {
                            let {
                              isChangelog: Hx,
                              toc: Ox,
                              activeAnchor: rx,
                              onNavigate: Kx
                            } = xx;
                            return 0 === Ox.length ? null : (0, Ix.jsxs)(Ix.Fragment, {
                              children: [(0, Ix.jsx)("div", {
                                className: "DocsTocTitle",
                                children: Hx ? "Updates" : "On this page"
                              }), Hx ? (0, Ix.jsx)(Fh, {
                                toc: Ox,
                                activeAnchor: rx,
                                onNavigate: Kx
                              }) : (0, Ix.jsx)("ul", {
                                children: Ox.map((xx => (0, Ix.jsx)("li", {
                                  children: (0, Ix.jsx)(Yh, {
                                    entry: xx,
                                    isActive: xx.anchor === rx,
                                    onNavigate: Kx,
                                    children: xx.text.replace(/`/g, "")
                                  })
                                }, xx.anchor)))
                              })]
                            })
                          }
                          const dh = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            Gh = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            bh = 20,
                            Mh = 10,
                            Qh = 40,
                            mh = 120;
                          let sh;

                          function nh(xx) {
                            const Hx = xx.gallery;
                            if (!Hx) return [];
                            if (NO(Hx)) return function(xx) {
                              return fO(xx).entries.map((xx => xx.name))
                            }(Hx).map((Ox => ({
                              page: xx,
                              anchor: QO(Hx, Ox),
                              title: Ox,
                              kind: Gh[Hx],
                              text: "",
                              listedUnder: xx.title
                            })));
                            const Ox = Rx(xx);
                            return (0, Yx.t)(Ox).flatMap((rx => {
                              const Kx = rx.heading ? `${xx.title} \u203a ${rx.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : xx.title;
                              return sO(Hx, Ox, rx.blocks).flatMap((Ox => "names" !== Ox.kind ? [] : Ox.names.map((rx => {
                                const hx = Ox.isSongs ? "Song" : Gh[Hx];
                                return {
                                  page: xx,
                                  anchor: rx.anchor,
                                  title: rx.name,
                                  kind: hx,
                                  text: "",
                                  listedUnder: Kx
                                }
                              }))))
                            }))
                          }

                          function lh(xx, Hx, Ox) {
                            const rx = xx.title.toLowerCase();
                            let Kx = 0;
                            if (rx === Hx) Kx = 100;
                            else if (rx.startsWith(Hx)) Kx = 80;
                            else if (rx.includes(Hx)) Kx = 60;
                            else if (Ox.every((xx => rx.includes(xx)))) Kx = 45;
                            else {
                              if (!xx.text.toLowerCase().includes(Hx)) return 0;
                              Kx = 20
                            }
                            return Kx - Math.min(rx.length / 10, 9) + ("Page" === xx.kind ? 8 : "Method" === xx.kind ? 3 : 0) - (xx.listedUnder ? bh : 0)
                          }

                          function eh(xx, Hx) {
                            const Ox = xx.toLowerCase().indexOf(Hx),
                              rx = Math.max(0, Ox - mh / 3);
                            return `${rx>0?"\u2026":""}${xx.slice(rx,rx+mh)}${rx+mh<xx.length?"\u2026":""}`
                          }

                          function ph(xx) {
                            let {
                              text: Hx,
                              query: Ox
                            } = xx;
                            const rx = Ox ? Hx.toLowerCase().indexOf(Ox) : -1;
                            return -1 === rx ? (0, Ix.jsx)(Ix.Fragment, {
                              children: Hx
                            }) : (0, Ix.jsxs)(Ix.Fragment, {
                              children: [Hx.slice(0, rx), (0, Ix.jsx)("mark", {
                                children: Hx.slice(rx, rx + Ox.length)
                              }), Hx.slice(rx + Ox.length)]
                            })
                          }

                          function Eh(xx) {
                            let {
                              basePath: Hx,
                              onClose: Ox
                            } = xx;
                            const Kx = (0, Jx.y)(),
                              [cx, tx] = (0, rx.useState)(""),
                              [Sx, Dx] = (0, rx.useState)(0),
                              ox = (0, rx.useRef)(null),
                              ix = (0, rx.useRef)(null),
                              Xx = cx.trim().toLowerCase(),
                              jx = (0, rx.useMemo)((() => {
                                const xx = (sh || (sh = lx.flatMap((xx => {
                                  const Hx = Rx(xx);
                                  return [{
                                    page: xx,
                                    anchor: "",
                                    title: xx.title,
                                    kind: "Page",
                                    text: xx.summary
                                  }, ...Hx.sections.flatMap((Hx => {
                                    const Ox = Hx.blocks.filter((xx => "paragraph" === xx.kind)).map(Yx.h).join(" ").replace(/[`*]/g, ""),
                                      rx = {
                                        page: xx,
                                        anchor: Hx.heading.anchor,
                                        title: Hx.heading.text.replace(/`/g, ""),
                                        kind: dh[xx.layout],
                                        text: Ox
                                      },
                                      Kx = Hx.blocks.flatMap((Hx => "article" === xx.layout && "heading" === Hx.kind && 3 === Hx.level ? [{
                                        page: xx,
                                        anchor: Hx.anchor,
                                        title: Hx.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: rx.title
                                      }] : []));
                                    return [rx, ...Kx]
                                  })), ...nh(xx)]
                                }))), sh);
                                if (!Xx) return xx.filter((xx => "Page" === xx.kind));
                                const Hx = Xx.split(/\s+/);
                                let Ox = 0;
                                return xx.map((xx => ({
                                  entry: xx,
                                  score: lh(xx, Xx, Hx)
                                }))).filter((xx => xx.score > 0)).sort(((xx, Hx) => Hx.score - xx.score)).filter((xx => !xx.entry.listedUnder || (Ox++, Ox <= Mh))).slice(0, Qh).map((xx => xx.entry))
                              }), [Xx]);
                            (0, rx.useEffect)((() => {
                              Dx(0)
                            }), [Xx]), (0, rx.useEffect)((() => {
                              const xx = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === xx || void 0 === xx || xx.focus()
                              }
                            }), []), (0, rx.useEffect)((() => {
                              var xx, Hx;
                              null === (xx = ox.current) || void 0 === xx || null === (Hx = xx.querySelector(".Active")) || void 0 === Hx || Hx.scrollIntoView({
                                block: "nearest"
                              })
                            }), [Sx]);
                            const Ax = xx => {
                              Kx(Vx(Hx, xx.page, xx.anchor)), Ox()
                            };
                            return (0, Ix.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: xx => {
                                xx.target === xx.currentTarget && Ox()
                              },
                              children: (0, Ix.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: xx => {
                                  xx.target !== ix.current && xx.preventDefault()
                                },
                                onKeyDown: xx => {
                                  if ("Escape" === xx.key) Ox();
                                  else if ("Tab" === xx.key) {
                                    var Hx;
                                    xx.preventDefault(), null === (Hx = ix.current) || void 0 === Hx || Hx.focus()
                                  }
                                },
                                children: [(0, Ix.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Ix.jsx)(Nx, {
                                    name: "magnifying-glass"
                                  }), (0, Ix.jsx)("input", {
                                    ref: ix,
                                    autoFocus: !0,
                                    value: cx,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": jx.length > 0 ? `DocsSearchResult-${Sx}` : void 0,
                                    onChange: xx => {
                                      tx(xx.target.value)
                                    },
                                    onKeyDown: xx => {
                                      if ("ArrowDown" === xx.key || "ArrowUp" === xx.key) {
                                        xx.preventDefault();
                                        const Hx = "ArrowDown" === xx.key ? 1 : -1;
                                        Dx((Sx + Hx + jx.length) % Math.max(jx.length, 1))
                                      } else "Enter" === xx.key && jx[Sx] && Ax(jx[Sx])
                                    }
                                  }), (0, Ix.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Ix.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: ox,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!Xx && (0, Ix.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), jx.map(((xx, Hx) => {
                                    var Ox;
                                    return (0, Ix.jsxs)("li", {
                                      id: `DocsSearchResult-${Hx}`,
                                      role: "option",
                                      "aria-selected": Hx === Sx,
                                      className: hx()("DocsSearchResult", {
                                        Active: Hx === Sx
                                      }),
                                      onMouseMove: () => {
                                        Dx(Hx)
                                      },
                                      onClick: () => {
                                        Ax(xx)
                                      },
                                      children: [(0, Ix.jsx)(Nx, {
                                        name: xx.page.icon
                                      }), (0, Ix.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Ix.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, Ix.jsx)(ph, {
                                            text: xx.title,
                                            query: Xx
                                          })
                                        }), xx.text && (0, Ix.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Ix.jsx)(ph, {
                                            text: eh(xx.text, Xx),
                                            query: Xx
                                          })
                                        })]
                                      }), (0, Ix.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === xx.kind ? "Page" : null !== (Ox = xx.listedUnder) && void 0 !== Ox ? Ox : `${xx.kind} \xb7 ${xx.page.title}`
                                      })]
                                    }, `${xx.page.id}#${xx.anchor}`)
                                  })), Xx && 0 === jx.length && (0, Ix.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", cx, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function Rh(xx, Hx) {
                            if (Hx < 10) return `${xx.toFixed(1)}s`;
                            const Ox = Math.floor(xx);
                            return `${Math.floor(Ox/60)}:${String(Ox%60).padStart(2,"0")}`
                          }

                          function Uh() {
                            const xx = Dr((xx => xx.track)),
                              Hx = Dr((xx => xx.volume)),
                              [Ox, Kx] = (0, rx.useState)(0),
                              cx = (0, rx.useRef)(Hr);
                            if ((0, rx.useEffect)((() => {
                                if (!xx) return;
                                if (Kx(Ir()), "playing" !== xx.status) return;
                                let Hx = 0;
                                const Ox = () => {
                                  Kx(Ir()), Hx = requestAnimationFrame(Ox)
                                };
                                return Hx = requestAnimationFrame(Ox), () => {
                                  cancelAnimationFrame(Hx)
                                }
                              }), [xx]), !xx) return null;
                            const Jx = "paused" !== xx.status,
                              tx = Math.min(Ox, xx.duration);
                            return (0, Ix.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Ix.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Ix.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": Jx ? `Pause ${xx.name}` : `Play ${xx.name}`,
                                  onClick: Xr,
                                  children: (0, Ix.jsx)(Nx, {
                                    name: Jx ? "pause" : "play"
                                  })
                                }), (0, Ix.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, Ix.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, Ix.jsx)("code", {
                                      children: xx.name
                                    }), (0, Ix.jsx)("span", {
                                      children: xx.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, Ix.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, Ix.jsx)("span", {
                                      children: Rh(tx, xx.duration)
                                    }), (0, Ix.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: xx.duration || 1,
                                      step: .01,
                                      value: tx,
                                      disabled: 0 === xx.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${Rh(tx,xx.duration)} of ${Rh(xx.duration,xx.duration)}`,
                                      onChange: xx => {
                                        const Hx = Number(xx.target.value);
                                        ! function(xx) {
                                          var Hx;
                                          cr = xx, null === (Hx = Kr) || void 0 === Hx || Hx.seek(xx)
                                        }(Hx), Kx(Hx)
                                      }
                                    }), (0, Ix.jsx)("span", {
                                      children: xx.duration > 0 ? Rh(xx.duration, xx.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Ix.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Ix.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === Hx ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === Hx ? jr(cx.current) : (cx.current = Hx, jr(0))
                                    },
                                    children: (0, Ix.jsx)(Nx, {
                                      name: "volume",
                                      className: hx()({
                                        Muted: 0 === Hx
                                      })
                                    })
                                  }), (0, Ix.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: Hx,
                                    "aria-label": "Volume",
                                    onChange: xx => {
                                      jr(Number(xx.target.value))
                                    }
                                  })]
                                }), (0, Ix.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var Hx;
                                    null === (Hx = document.querySelector(`[data-docs-track="${CSS.escape(Or(xx.name,xx.isSong))}"]`)) || void 0 === Hx || Hx.focus(), Nr()
                                  },
                                  children: (0, Ix.jsx)(Nx, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var qh = Ox(29);
                          const Lh = "docsTheme",
                            Vh = window.matchMedia("(prefers-color-scheme: light)");

                          function wh(xx) {
                            let {
                              theme: Hx,
                              onChange: Ox
                            } = xx;
                            const rx = "dark" === Hx ? "light" : "dark";
                            return (0, Ix.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${rx} theme`,
                              title: `Switch to ${rx} theme`,
                              onClick: () => {
                                Ox(rx)
                              },
                              children: (0, Ix.jsx)(Nx, {
                                name: "dark" === Hx ? "moon" : "sun"
                              })
                            })
                          }
                          const Bh = "https://github.com/Bloxdy/code-api",
                            Zh = "https://discord.gg/playbloxd",
                            gh = 180,
                            Ch = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function kh(xx) {
                            let {
                              basePath: Hx,
                              activePageId: Ox,
                              onNavigate: rx
                            } = xx;
                            return (0, Ix.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: ex.map((xx => (0, Ix.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Ix.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: xx.title
                                }), xx.pageIds.map((xx => {
                                  var Kx;
                                  const Jx = px(xx);
                                  return (0, Ix.jsxs)(cx.b, {
                                    to: Vx(Hx, Jx),
                                    className: hx()("DocsNavLink", {
                                      Active: Jx.id === Ox
                                    }),
                                    "aria-current": Jx.id === Ox ? "page" : void 0,
                                    onClick: rx,
                                    children: [(0, Ix.jsx)(Nx, {
                                      name: Jx.icon
                                    }), (0, Ix.jsx)("span", {
                                      children: null !== (Kx = Jx.navTitle) && void 0 !== Kx ? Kx : Jx.title
                                    })]
                                  }, Jx.id)
                                }))]
                              }, xx.title)))
                            })
                          }

                          function yh(xx) {
                            let {
                              basePath: Hx,
                              pageId: Ox
                            } = xx;
                            const rx = ex.flatMap((xx => xx.pageIds)),
                              Kx = rx.indexOf(Ox),
                              hx = Kx > 0 ? px(rx[Kx - 1]) : null,
                              Jx = Kx < rx.length - 1 ? px(rx[Kx + 1]) : null;
                            return (0, Ix.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [hx ? (0, Ix.jsxs)(cx.b, {
                                className: "DocsPagerLink Previous",
                                to: Vx(Hx, hx),
                                children: [(0, Ix.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Ix.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: hx.title
                                })]
                              }) : (0, Ix.jsx)("span", {}), Jx && (0, Ix.jsxs)(cx.b, {
                                className: "DocsPagerLink Next",
                                to: Vx(Hx, Jx),
                                children: [(0, Ix.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Ix.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Jx.title
                                })]
                              })]
                            })
                          }

                          function vh(xx) {
                            let {
                              basePath: Hx,
                              embedded: Ox = !1
                            } = xx;
                            const {
                              pageSlug: Kx = ""
                            } = (0, Jx.C)(), Sx = (0, Jx.x)(), Dx = (0, Jx.y)(), ox = (ix = Kx, lx.find((xx => xx.slug === ix)));
                            var ix;
                            const [Xx, jx] = function() {
                              const [xx, Hx] = (0, rx.useState)((() => {
                                const xx = qh.g.getItem(Lh);
                                return "dark" === xx || "light" === xx ? xx : null
                              })), [Ox, Kx] = (0, rx.useState)(Vh.matches ? "light" : "dark");
                              return (0, rx.useEffect)((() => {
                                const xx = () => {
                                  Kx(Vh.matches ? "light" : "dark")
                                };
                                return Vh.addEventListener("change", xx), () => {
                                  Vh.removeEventListener("change", xx)
                                }
                              }), []), [null !== xx && void 0 !== xx ? xx : Ox, xx => {
                                qh.g.setItem(Lh, xx), Hx(xx)
                              }]
                            }(), [Ax, fx] = (0, rx.useState)(null), [Tx, ax] = (0, rx.useState)(!1), [Px, zx] = (0, rx.useState)(!1), [Wx, Fx] = (0, rx.useState)([]), ux = function(xx, Hx) {
                              const [Ox, Kx] = (0, rx.useState)("");
                              return (0, rx.useEffect)((() => {
                                if (!Hx) return;
                                let Ox = 0;
                                const rx = () => {
                                    var rx, hx;
                                    Ox = 0;
                                    const cx = Hx.getBoundingClientRect().top + gh;
                                    let Jx = null !== (rx = null === (hx = xx[0]) || void 0 === hx ? void 0 : hx.anchor) && void 0 !== rx ? rx : "";
                                    for (const Hx of xx) {
                                      const xx = document.getElementById(Hx.anchor);
                                      xx && xx.getBoundingClientRect().top <= cx && (Jx = Hx.anchor)
                                    }
                                    Hx.scrollTop + Hx.clientHeight >= Hx.scrollHeight - 2 && Hx.scrollTop > 0 && xx.length > 0 && (Jx = xx[xx.length - 1].anchor), Kx(Jx)
                                  },
                                  hx = () => {
                                    Ox || (Ox = requestAnimationFrame(rx))
                                  };
                                return rx(), Hx.addEventListener("scroll", hx, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(Ox), Hx.removeEventListener("scroll", hx)
                                }
                              }), [xx, Hx]), Ox
                            }(Wx, Ax), dx = "" === Kx && Sx.hash ? function(xx) {
                              const Hx = (0, Yx.o)(xx);
                              if (Ux(px("welcome"), Hx)) return null;
                              const Ox = Object.hasOwn(Lx, Hx) ? Lx[Hx] : null;
                              if (Ox) return {
                                page: px(Ox.pageId),
                                anchor: Ox.anchor
                              };
                              const rx = px("readme");
                              return Ux(rx, Hx) ? {
                                page: rx,
                                anchor: Hx
                              } : qx(`#${Hx}`)
                            }(Sx.hash) : null;
                            (0, rx.useEffect)((() => (tx.b.set({
                              musicOnFromPage: !1
                            }), () => {
                              tx.b.set({
                                musicOnFromPage: !0
                              }), Nr()
                            })), []), (0, rx.useEffect)((() => {
                              const xx = xx => {
                                const Hx = xx.target;
                                if (Hx.closest(".DocsTextDialog")) return;
                                const Ox = Hx.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(Hx.tagName);
                                "k" === xx.key && (xx.metaKey || xx.ctrlKey) || "/" === xx.key && !Ox ? (xx.preventDefault(), zx(!0)) : "Escape" === xx.key && ax(!1)
                              };
                              return window.addEventListener("keydown", xx), () => {
                                window.removeEventListener("keydown", xx)
                              }
                            }), []);
                            const Gx = (0, rx.useRef)(null);
                            (0, rx.useLayoutEffect)((() => {
                              var xx, Hx;
                              if (!Ax) return;
                              const Ox = Gx.current === Sx.pathname;
                              Gx.current = Sx.pathname;
                              const rx = (0, Yx.o)(Sx.hash),
                                Kx = rx ? document.getElementById(rx) : null;
                              if (null === (xx = Ax.querySelector(".DocsTargeted")) || void 0 === xx || xx.classList.remove("DocsTargeted"), null === Kx || void 0 === Kx || null === (Hx = Kx.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === Hx || Hx.classList.add("DocsTargeted"), Kx) {
                                var hx;
                                const xx = Kx.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (hx = Kx.closest(".DocsChangelogEntry")) && void 0 !== hx ? hx : Kx).scrollIntoView({
                                  block: xx ? "center" : "start",
                                  behavior: Ox ? "smooth" : "auto"
                                })
                              } else Ox || Ax.scrollTo({
                                top: 0
                              })
                            }), [Ax, Sx.pathname, Sx.hash, Sx.key]);
                            const bx = (0, rx.useCallback)((() => {
                                ax(!1)
                              }), []),
                              Mx = (0, rx.useCallback)((xx => {
                                Dx({
                                  hash: xx
                                })
                              }), [Dx]);
                            if (dx) return (0, Ix.jsx)(Jx.d, {
                              replace: !0,
                              to: Vx(Hx, dx.page, dx.anchor)
                            });
                            if (!ox) return (0, Ix.jsx)(Jx.d, {
                              replace: !0,
                              to: Hx
                            });
                            const Qx = Ox ? "div" : "main";
                            return (0, Ix.jsx)(IH.Provider, {
                              value: Hx,
                              children: (0, Ix.jsx)(jH.Provider, {
                                value: Ax,
                                children: (0, Ix.jsxs)("div", {
                                  ref: fx,
                                  className: hx()("DocsSite", {
                                    Embedded: Ox,
                                    NavOpen: Tx
                                  }),
                                  "data-theme": Xx,
                                  children: [(0, Ix.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Ix.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": Tx ? "Close menu" : "Open menu",
                                      "aria-expanded": Tx,
                                      onClick: () => {
                                        ax(!Tx)
                                      },
                                      children: (0, Ix.jsx)(Nx, {
                                        name: Tx ? "cross" : "menu"
                                      })
                                    }), (0, Ix.jsxs)(cx.b, {
                                      to: Hx,
                                      className: "DocsBrand",
                                      children: [(0, Ix.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, Ix.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, Ix.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, Ix.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        zx(!0)
                                      },
                                      children: [(0, Ix.jsx)(Nx, {
                                        name: "magnifying-glass"
                                      }), (0, Ix.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Ix.jsxs)("kbd", {
                                        children: [Ch ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Ix.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Ix.jsxs)("a", {
                                        href: Zh,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Ix.jsx)(Nx, {
                                          name: "discord"
                                        }), (0, Ix.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, Ix.jsxs)("a", {
                                        href: Bh,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Ix.jsx)(Nx, {
                                          name: "external-link"
                                        }), (0, Ix.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !Ox && (0, Ix.jsxs)(cx.b, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Ix.jsx)(Nx, {
                                          name: "play"
                                        }), (0, Ix.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Ix.jsx)(wh, {
                                        theme: Xx,
                                        onChange: jx
                                      })]
                                    })]
                                  }), (0, Ix.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Ix.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Ix.jsx)(kh, {
                                        basePath: Hx,
                                        activePageId: ox.id,
                                        onNavigate: bx
                                      })
                                    }), (0, Ix.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: bx
                                    }), (0, Ix.jsxs)(Qx, {
                                      className: "DocsMain",
                                      children: [(0, Ix.jsx)(zh, {
                                        page: ox,
                                        onTocChange: Fx
                                      }, ox.id), (0, Ix.jsx)(yh, {
                                        basePath: Hx,
                                        pageId: ox.id
                                      })]
                                    }), (0, Ix.jsx)("aside", {
                                      className: hx()("DocsToc", {
                                        Timeline: "changelog" === ox.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Ix.jsx)(uh, {
                                        isChangelog: "changelog" === ox.layout,
                                        toc: Wx,
                                        activeAnchor: ux,
                                        onNavigate: Mx
                                      })
                                    })]
                                  }), (0, Ix.jsx)(Uh, {}), Px && (0, Ix.jsx)(Eh, {
                                    basePath: Hx,
                                    onClose: () => {
                                      zx(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 5901: (xx, Hx, Ox) => {
                          Ox.d(Hx, {
                            e: () => rx,
                            g: () => cx,
                            h: () => Nx,
                            k: () => jx,
                            l: () => Jx,
                            o: () => Kx,
                            s: () => hx,
                            t: () => Ix,
                            u: () => Xx,
                            w: () => ix
                          });
                          const rx = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function Kx(xx) {
                            try {
                              return decodeURIComponent(xx.slice(1))
                            } catch {
                              return xx.slice(1)
                            }
                          }

                          function hx(xx) {
                            return xx.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const cx = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${rx.source}`, "g");

                          function Jx(xx, Hx) {
                            return 2 === xx.length ? Hx.replace(/^ (.*) $/, "$1") : Hx
                          }

                          function tx(xx) {
                            return "" === xx.trim()
                          }

                          function Sx(xx) {
                            const Hx = [];
                            for (const Ox of xx.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Hx.length > 0 && Hx[Hx.length - 1].endsWith("\\") ? Hx[Hx.length - 1] += `|${Ox}` : Hx.push(Ox);
                            return Hx.map((xx => xx.trim().replaceAll("\\|", "|")))
                          }
                          const Dx = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function ox(xx) {
                            const Hx = [],
                              Ox = [{
                                indent: -1,
                                items: Hx
                              }];
                            let rx = null;
                            for (const Kx of xx) {
                              const xx = Kx.match(Dx);
                              if (!xx) {
                                rx && (rx.text += ` ${Kx.trim()}`);
                                continue
                              }
                              const Hx = xx[1].replace(/\t/g, "  ").length;
                              for (; Hx <= Ox[Ox.length - 1].indent;) Ox.pop();
                              rx = {
                                text: xx[3].trim(),
                                children: []
                              }, Ox[Ox.length - 1].items.push(rx), Ox.push({
                                indent: Hx,
                                items: rx.children
                              })
                            }
                            return Hx
                          }

                          function ix(xx) {
                            const Hx = xx.replace(/\r\n/g, "\n").split("\n"),
                              Ox = [];
                            let rx = 0;
                            for (; rx < Hx.length;) {
                              const xx = Hx[rx];
                              if (tx(xx)) {
                                rx++;
                                continue
                              }
                              const Kx = xx.match(/^\s*```\s*(\w*)\s*$/);
                              if (Kx) {
                                const xx = [];
                                for (rx++; rx < Hx.length && !/^\s*```\s*$/.test(Hx[rx]);) xx.push(Hx[rx]), rx++;
                                rx++, Ox.push({
                                  kind: "code",
                                  lang: Kx[1] || "text",
                                  code: xx.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const cx = xx.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (cx) {
                                const xx = cx[2].trim();
                                Ox.push({
                                  kind: "heading",
                                  level: cx[1].length,
                                  text: xx,
                                  anchor: hx(xx)
                                }), rx++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(xx)) {
                                Ox.push({
                                  kind: "rule"
                                }), rx++;
                                continue
                              }
                              if (xx.trim().startsWith("|") && rx + 1 < Hx.length && /^\s*\|[\s:|-]+\|\s*$/.test(Hx[rx + 1])) {
                                const Kx = Sx(xx),
                                  hx = [];
                                for (rx += 2; rx < Hx.length && Hx[rx].trim().startsWith("|");) hx.push(Sx(Hx[rx])), rx++;
                                Ox.push({
                                  kind: "table",
                                  header: Kx,
                                  rows: hx
                                });
                                continue
                              }
                              if (xx.startsWith(">")) {
                                const xx = [];
                                for (; rx < Hx.length && Hx[rx].startsWith(">");) xx.push(Hx[rx].replace(/^>\s?/, "")), rx++;
                                Ox.push({
                                  kind: "quote",
                                  blocks: ix(xx.join("\n"))
                                });
                                continue
                              }
                              if (Dx.test(xx)) {
                                const Kx = [],
                                  hx = /^\s*\d+\./.test(xx);
                                for (; rx < Hx.length && !tx(Hx[rx]) && (Dx.test(Hx[rx]) || /^\s+\S/.test(Hx[rx]));) Kx.push(Hx[rx]), rx++;
                                Ox.push({
                                  kind: "list",
                                  ordered: hx,
                                  items: ox(Kx)
                                });
                                continue
                              }
                              const Jx = [];
                              for (; rx < Hx.length && !tx(Hx[rx]) && !/^\s*```/.test(Hx[rx]) && !/^#{1,6}\s/.test(Hx[rx]) && !Hx[rx].startsWith(">") && !Dx.test(Hx[rx]) && (!Hx[rx].trim().startsWith("|") || 0 !== Jx.length);) Jx.push(Hx[rx].trim()), rx++;
                              0 === Jx.length && (Jx.push(Hx[rx].trim()), rx++), Ox.push({
                                kind: "paragraph",
                                text: Jx.join(" ")
                              })
                            }
                            return Ox
                          }

                          function Xx(xx) {
                            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const Ox = ix(xx);
                            let rx = "";
                            const Kx = [],
                              hx = [],
                              cx = new Map;
                            for (const Sx of Ox) {
                              if ("heading" === Sx.kind) {
                                var Jx;
                                const xx = (null !== (Jx = cx.get(Sx.anchor)) && void 0 !== Jx ? Jx : 0) + 1;
                                cx.set(Sx.anchor, xx), xx > 1 && (Sx.anchor = `${Sx.anchor}-${xx}`)
                              }
                              if ("heading" === Sx.kind && 1 === Sx.level && !rx) {
                                rx = Sx.text;
                                continue
                              }
                              if ("heading" === Sx.kind && Sx.level <= Hx) {
                                hx.push({
                                  heading: Sx,
                                  blocks: []
                                });
                                continue
                              }
                              const xx = hx.at(-1);
                              xx ? xx.blocks.push(Sx) : Kx.push(Sx)
                            }
                            const tx = xx => {
                              for (;
                                "rule" === (null === (Hx = xx.at(-1)) || void 0 === Hx ? void 0 : Hx.kind);) {
                                var Hx;
                                xx.pop()
                              }
                            };
                            tx(Kx);
                            for (const Sx of hx) tx(Sx.blocks);
                            return {
                              title: rx,
                              intro: Kx,
                              sections: hx
                            }
                          }

                          function Ix(xx) {
                            return [{
                              heading: null,
                              blocks: xx.intro
                            }, ...xx.sections.map((xx => ({
                              heading: xx.heading,
                              blocks: xx.blocks
                            })))]
                          }

                          function jx(xx) {
                            return xx.flatMap((xx => "code" === xx.kind ? [xx] : "quote" === xx.kind ? jx(xx.blocks) : []))
                          }

                          function Nx(xx) {
                            switch (xx.kind) {
                              case "heading":
                              case "paragraph":
                                return xx.text;
                              case "code":
                                return xx.code;
                              case "table":
                                return [xx.header, ...xx.rows].map((xx => xx.join(" "))).join(" ");
                              case "list": {
                                const Hx = xx => xx.map((xx => `${xx.text} ${Hx(xx.children)}`)).join(" ");
                                return Hx(xx.items)
                              }
                              case "quote":
                                return xx.blocks.map(Nx).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 6003: (xx, Hx, Ox) => {
                          Ox.d(Hx, {
                            d: () => Jx
                          });
                          var rx = Ox(64),
                            Kx = Ox(390),
                            hx = Ox(2302),
                            cx = Ox(1484);

                          function Jx(xx) {
                            let {
                              text: Hx
                            } = xx;
                            const Ox = [];
                            let Jx = "";
                            return (0, Kx._b)(Hx).forEach(((xx, Hx) => {
                              if ("string" === typeof xx || !(0, hx.e)(xx.icon)) return void(Jx += "string" === typeof xx ? xx : xx.icon);
                              const Kx = Math.max(0, Jx.trimEnd().search(/\S{1,12}$/));
                              Ox.push((0, cx.jsxs)(rx.Fragment, {
                                children: [Jx.slice(0, Kx), (0, cx.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [Jx.slice(Kx), (0, cx.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": xx.icon,
                                    children: (0, cx.jsx)(hx.b, {
                                      itemName: xx.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, Hx)), Jx = ""
                            })), Ox.push(Jx), (0, cx.jsx)(cx.Fragment, {
                              children: Ox
                            })
                          }
                        }, 5925: (xx, Hx, Ox) => {
                          Ox.d(Hx, {
                            i: () => fx,
                            e: () => Ax
                          });
                          var rx = Ox(64),
                            Kx = Ox(1770),
                            hx = Ox(2290),
                            cx = Ox(5928),
                            Jx = Ox(1484);
                          const tx = (0, rx.memo)((function(xx) {
                            let {
                              initialParameters: Hx
                            } = xx;
                            const Ox = (0, rx.useRef)(null),
                              Kx = (0, rx.useRef)(null),
                              tx = (0, rx.useRef)(0),
                              Sx = (0, rx.useRef)(null),
                              Dx = Hx.description,
                              ox = Hx.ZO,
                              {
                                scale: ix,
                                rotation: Xx
                              } = null !== Hx && void 0 !== Hx ? Hx : {},
                              Ix = (0, cx.e)();
                            return (0, rx.useEffect)((() => {
                              const xx = Ix.onFrame((() => {
                                const xx = Ix.getState();
                                if (!xx.isActive || !Ox.current || !Kx.current) return;
                                const Hx = xx.state;
                                if (Ox.current.value = Hx.progress, Hx.clickCount > tx.current) {
                                  tx.current = Hx.clickCount;
                                  const xx = Kx.current;
                                  xx.classList.add("pulse"), Sx.current = setTimeout((() => {
                                    xx.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(Sx.current), xx()
                              }
                            }), [Ix]), (0, Jx.jsx)(Jx.Fragment, {
                              children: (0, Jx.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== ix && {
                                    "--scale": ix
                                  },
                                  ...null !== Xx && {
                                    "--rotation": `${Xx}deg`
                                  }
                                },
                                children: [(0, Jx.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: Ox
                                }), (0, Jx.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: Kx,
                                  children: (0, Jx.jsx)(hx.e, {
                                    text: [{
                                      icon: ox
                                    }]
                                  })
                                }), (0, Jx.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, Jx.jsx)(hx.e, {
                                    text: Dx
                                  })
                                })]
                              })
                            })
                          }));
                          var Sx = Ox(1271),
                            Dx = Ox.n(Sx);
                          const ox = 2 * Math.PI * 90,
                            ix = (0, rx.memo)((function(xx) {
                              let {
                                initialParameters: Hx
                              } = xx;
                              const Ox = (0, rx.useRef)(null),
                                Kx = (0, rx.useRef)(null),
                                tx = (0, rx.useRef)(null),
                                Sx = Hx.label,
                                ix = Hx.icon,
                                Xx = Hx.kO,
                                {
                                  scale: Ix,
                                  rotation: jx,
                                  yO: Nx
                                } = null !== Hx && void 0 !== Hx ? Hx : {},
                                Ax = (0, cx.e)();
                              return (0, rx.useEffect)((() => {
                                const xx = Ax.onFrame((() => {
                                  var xx, Hx;
                                  const rx = Ax.getState();
                                  if (!rx.isActive || !Kx.current) return;
                                  const hx = rx.state,
                                    cx = null !== (xx = hx.timeRemaining) && void 0 !== xx ? xx : 0,
                                    Jx = null !== (Hx = hx.CO) && void 0 !== Hx ? Hx : 1,
                                    Sx = ox * (1 - cx / Jx);
                                  Kx.current.style.strokeDashoffset = `${Sx}`, Ox.current && (Ox.current.style.opacity = cx > 0 ? "1" : "0"), tx.current && Xx && (tx.current.textContent = `${(cx/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  xx()
                                }
                              }), [Ax, Xx]), (0, Jx.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: Ox,
                                style: {
                                  ...null !== Ix && {
                                    "--scale": Ix
                                  },
                                  ...null !== jx && {
                                    "--rotation": `${jx}deg`
                                  }
                                },
                                children: [(0, Jx.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, Jx.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, Jx.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, Jx.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: ox,
                                      ref: Kx
                                    })]
                                  }), (0, Jx.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, Jx.jsx)(hx.e, {
                                      text: [{
                                        icon: ix
                                      }],
                                      className: Dx()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: Nx
                                      })
                                    })
                                  })]
                                }), (0, Jx.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, Jx.jsx)(hx.e, {
                                    text: Sx,
                                    className: "QTETimedClickLabelText"
                                  }), Xx && (0, Jx.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: tx
                                  })]
                                })]
                              })
                            })),
                            Xx = (0, rx.memo)((function(xx) {
                              let {
                                initialParameters: Hx
                              } = xx;
                              const Ox = (0, rx.useRef)(null),
                                Kx = (0, rx.useRef)(null),
                                tx = (0, rx.useRef)(null),
                                Sx = (0, rx.useRef)(!1),
                                Dx = Hx.description,
                                ox = null === Hx || void 0 === Hx ? void 0 : Hx.icon,
                                ix = (0, cx.e)();
                              return (0, rx.useEffect)((() => {
                                const xx = ix.onFrame((() => {
                                  const xx = ix.getState();
                                  if (!xx.isActive) return;
                                  const Hx = xx.state;
                                  if (Ox.current) {
                                    const xx = 100 * (Hx.catchZonePosition - Hx.Hr / 2);
                                    Ox.current.style.left = `${xx}%`, Ox.current.style.width = 100 * Hx.Hr + "%", Hx.isCatching !== Sx.current && (Sx.current = Hx.isCatching, Hx.isCatching ? Ox.current.classList.add("catching") : Ox.current.classList.remove("catching"))
                                  }
                                  Kx.current && (Kx.current.style.left = 100 * Hx.moverPosition + "%"), tx.current && (tx.current.value = Hx.progress)
                                }));
                                return () => {
                                  xx()
                                }
                              }), [ix]), (0, Jx.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, Jx.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, Jx.jsx)(hx.e, {
                                    text: Dx
                                  })
                                }), (0, Jx.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: tx
                                }), (0, Jx.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, Jx.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: Ox
                                  }), (0, Jx.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: Kx,
                                    children: (0, Jx.jsx)("span", {
                                      children: ox && (0, Jx.jsx)(hx.e, {
                                        text: [{
                                          icon: ox,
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
                          var Ix = Ox(730);
                          const jx = (0, rx.memo)((function(xx) {
                              let {
                                initialParameters: Hx
                              } = xx;
                              const Ox = (0, rx.useRef)(null),
                                Kx = Hx.label,
                                tx = Hx.Sr,
                                {
                                  icon: Sx,
                                  scale: Dx,
                                  rotation: ox
                                } = null !== Hx && void 0 !== Hx ? Hx : {},
                                ix = 100 * (.5 - tx / 2),
                                Xx = 100 * tx,
                                jx = (0, cx.e)();
                              return (0, rx.useEffect)((() => {
                                const xx = jx.onFrame((() => {
                                  const xx = jx.getState();
                                  if (!xx.isActive || !Ox.current) return;
                                  const Hx = xx.state;
                                  Ox.current.style.left = 100 * Hx.markerPosition + "%"
                                }));
                                return () => {
                                  xx()
                                }
                              }), [jx]), (0, Jx.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, Ix.O)(Dx) && {
                                    "--scale": Dx
                                  },
                                  ...!(0, Ix.O)(ox) && {
                                    "--rotation": `${ox}deg`
                                  }
                                },
                                children: [Sx && (0, Jx.jsx)(hx.e, {
                                  text: [{
                                    icon: Sx
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, Jx.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, Jx.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${ix}%`,
                                      width: `${Xx}%`
                                    }
                                  }), (0, Jx.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: Ox
                                  })]
                                }), (0, Jx.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, Jx.jsx)(hx.e, {
                                    text: Kx
                                  })
                                })]
                              })
                            })),
                            Nx = (0, rx.memo)((function(xx) {
                              let {
                                initialParameters: Hx
                              } = xx;
                              const Ox = (0, rx.useRef)(null),
                                [Kx, tx] = (0, rx.useState)((() => new Array(Hx.ir).fill("pending"))),
                                [Sx, Dx] = (0, rx.useState)((() => {
                                  const xx = Hx.jr;
                                  return (0, Ix.O)(xx) || xx <= 0 ? [] : new Array(xx).fill("pending")
                                })),
                                ox = Hx.label,
                                {
                                  icon: ix
                                } = Hx,
                                Xx = (0, rx.useRef)(0),
                                jx = (0, rx.useRef)(0),
                                Nx = (0, rx.useRef)([]),
                                Ax = (0, cx.e)();
                              return (0, rx.useEffect)((() => {
                                const xx = Ax.onFrame((() => {
                                  const xx = Ax.getState();
                                  if (!xx.isActive || !Ox.current) return;
                                  const Hx = xx.state,
                                    rx = 30 + 60 * Hx.outerCircleProgress;
                                  if (Ox.current.setAttribute("r", String(rx)), !0 === Hx.lastClickResult && Hx.successes > Xx.current) {
                                    Ox.current.classList.remove("QTERhythmClickOuterCircle--miss"), Ox.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const xx = setTimeout((() => {
                                      var xx;
                                      null === (xx = Ox.current) || void 0 === xx || xx.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    Nx.current.push(xx)
                                  } else if (!1 === Hx.lastClickResult && Hx.misses > jx.current) {
                                    Ox.current.classList.remove("QTERhythmClickOuterCircle--hit"), Ox.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const xx = setTimeout((() => {
                                      var xx;
                                      null === (xx = Ox.current) || void 0 === xx || xx.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    Nx.current.push(xx)
                                  }
                                  Hx.successes === Xx.current && Hx.misses === jx.current || (Xx.current = Hx.successes, jx.current = Hx.misses, tx((xx => {
                                    const Ox = [...xx];
                                    for (let rx = 0; rx < Hx.ir; rx++) Ox[rx] = rx < Hx.successes ? "success" : "pending";
                                    return Ox
                                  })), Dx((xx => {
                                    if (0 === xx.length) return xx;
                                    const Ox = [...xx];
                                    for (let rx = 0; rx < Ox.length; rx++) Ox[rx] = rx < Hx.misses ? "miss" : "pending";
                                    return Ox
                                  })))
                                }));
                                return () => {
                                  xx();
                                  for (const xx of Nx.current) clearTimeout(xx);
                                  Nx.current = []
                                }
                              }), [Ax]), (0, Jx.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, Jx.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: Kx.map(((xx, Hx) => (0, Jx.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === xx ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, Hx)))
                                }), (0, Jx.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, Jx.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, Jx.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, Jx.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: Ox
                                    })]
                                  }), ix && (0, Jx.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, Jx.jsx)(hx.e, {
                                      text: [{
                                        icon: ix
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), Sx.length > 0 && (0, Jx.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: Sx.map(((xx, Hx) => (0, Jx.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === xx ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, Hx)))
                                }), (0, Jx.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, Jx.jsx)(hx.e, {
                                    text: ox
                                  })
                                })]
                              })
                            }));

                          function Ax(xx) {
                            let {
                              qte: Hx
                            } = xx;
                            switch (Hx.type) {
                              case "progressBar":
                                return (0, Jx.jsx)(tx, {
                                  initialParameters: Hx.parameters
                                });
                              case "timedClick":
                                return (0, Jx.jsx)(ix, {
                                  initialParameters: Hx.parameters
                                });
                              case "gravityBar":
                                return (0, Jx.jsx)(Xx, {
                                  initialParameters: Hx.parameters
                                });
                              case "precisionBar":
                                return (0, Jx.jsx)(jx, {
                                  initialParameters: Hx.parameters
                                });
                              case "rhythmClick":
                                return (0, Jx.jsx)(Nx, {
                                  initialParameters: Hx.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const fx = (0, rx.memo)((function() {
                            const [xx, Hx] = (0, rx.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, Kx.e)("qteStateUpdated", (xx => {
                              Hx(xx)
                            })), xx.isActive && xx.type ? (0, Jx.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, Jx.jsx)(Ax, {
                                qte: xx
                              })
                            }) : null
                          }))
                        }, 5928: (xx, Hx, Ox) => {
                          Ox.d(Hx, {
                            d: () => Jx,
                            e: () => tx
                          });
                          var rx = Ox(64),
                            Kx = Ox(1510),
                            hx = Ox(5930);
                          const cx = {
                              getState: () => hx.b.getCurrentState(),
                              onFrame: Kx.H
                            },
                            Jx = (0, rx.createContext)(cx);

                          function tx() {
                            return (0, rx.useContext)(Jx)
                          }
                        }, 6011: (xx, Hx, Ox) => {
                          Ox.d(Hx, {
                            c: () => sx,
                            e: () => mx
                          });
                          var rx = Ox(6013),
                            Kx = Ox(390);
                          const hx = 120,
                            cx = 260,
                            Jx = 1.15,
                            tx = 1.2,
                            Sx = 2,
                            Dx = 1.08,
                            ox = .8,
                            ix = .95,
                            Xx = 8,
                            Ix = "[\"')\\]\u300d\u300f\uff09]*",
                            jx = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Ix}$`),
                            Nx = new RegExp(`[?\uff1f]${Ix}$`),
                            Ax = new RegExp(`[!\uff01]${Ix}$`),
                            fx = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            Tx = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            ax = new RegExp(`[${Tx}]`),
                            Px = new RegExp(`[${Tx}]|[^${Tx}]+`, "g"),
                            zx = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function Wx(xx) {
                            let Hx = 2166136261;
                            for (let Ox = 0; Ox < xx.length; Ox++) Hx ^= xx.charCodeAt(Ox), Hx = Math.imul(Hx, 16777619);
                            return (Hx >>> 0) / 4294967295 * 2 - 1
                          }

                          function Yx(xx) {
                            var Hx;
                            if (ax.test(xx)) return 1;
                            const Ox = xx.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              rx = Ox.replace(/[^0-9]/g, "");
                            if (rx.length > 0 && !/\p{L}/u.test(Ox)) return Math.min(rx.length, 4);
                            const Kx = null !== (Hx = Ox.match(zx)) && void 0 !== Hx ? Hx : [];
                            if (0 === Kx.length) {
                              var hx, cx;
                              const xx = null !== (hx = null === (cx = Ox.match(/\p{L}/gu)) || void 0 === cx ? void 0 : cx.length) && void 0 !== hx ? hx : 0;
                              return 0 === xx ? 0 : Math.min(Math.max(1, Math.round(xx / 2.5)), Xx)
                            }
                            const Jx = Ox.replace(/[^\p{L}]/gu, ""),
                              tx = Kx.length > 1 && "e" === Kx.at(-1) && Jx.endsWith("e") && !Jx.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(xx.replace(/[^\p{L}]/gu, ""));
                            return Math.min(Kx.length - (tx ? 1 : 0), Xx)
                          }

                          function Fx(xx) {
                            return xx.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function ux(xx) {
                            const Hx = xx.replace(/[^\p{L}]/gu, "");
                            return Hx.length >= 2 && Hx === Hx.toUpperCase() && Hx !== Hx.toLowerCase()
                          }

                          function dx(xx, Hx) {
                            var Ox;
                            const Xx = Hx && (0, rx.l)(Hx),
                              Ix = null !== (Ox = null === Xx || void 0 === Xx ? void 0 : Xx.syllableMs) && void 0 !== Ox ? Ox : rx.e,
                              Tx = function(xx) {
                                const Hx = [];
                                for (const rx of (0, Kx._b)(xx))
                                  if ("string" === typeof rx)
                                    for (const xx of rx.split(/(\s+)/)) {
                                      if ("" === xx) continue;
                                      if (/^\s+$/.test(xx)) {
                                        Hx.push({
                                          kind: "space",
                                          text: xx
                                        });
                                        continue
                                      }
                                      if (!ax.test(xx)) {
                                        Hx.push({
                                          kind: "word",
                                          text: xx,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let rx = !0;
                                      for (const Kx of null !== (Ox = xx.match(Px)) && void 0 !== Ox ? Ox : []) {
                                        var Ox;
                                        const xx = Hx.at(-1);
                                        rx || "word" !== (null === xx || void 0 === xx ? void 0 : xx.kind) || ax.test(Kx) || /[\p{L}\p{N}]/u.test(Kx) ? (rx || Hx.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), Hx.push({
                                          kind: "word",
                                          text: Kx,
                                          delayMs: 0
                                        }), rx = !1) : xx.text += Kx
                                      }
                                    } else Hx.push({
                                      kind: "icon",
                                      text: rx.icon,
                                      delayMs: 0
                                    });
                                return Hx
                              }(xx),
                              zx = [];
                            let dx = [];
                            for (const rx of Tx) "space" !== rx.kind && (dx.push(rx), jx.test(rx.text) && (zx.push(dx), dx = []));
                            zx.push(dx);
                            const Gx = [];
                            let bx = 0;
                            for (const rx of zx) {
                              var Mx, Qx;
                              const xx = null !== (Mx = null === (Qx = rx.at(-1)) || void 0 === Qx ? void 0 : Qx.text) && void 0 !== Mx ? Mx : "",
                                Hx = Nx.test(xx),
                                Ox = Ax.test(xx),
                                Kx = rx.map((xx => "word" === xx.kind ? Yx(xx.text) : 1)),
                                Tx = Kx.findLastIndex((xx => xx > 0));
                              for (const [Nx, Ax] of rx.entries()) {
                                const xx = "word" === Ax.kind,
                                  rx = Kx[Nx];
                                Ax.delayMs = bx;
                                for (let Kx = 0; Xx && Kx < rx; Kx++) {
                                  const {
                                    intonation: hx
                                  } = Xx;
                                  let cx = Tx > 0 ? -hx.declineSemitones * (Nx / Tx) : 0;
                                  cx += Wx(`${Fx(Ax.text)}|${Kx}`) * hx.variationSemitones;
                                  const jx = Math.min(1, hx.variationSemitones);
                                  let fx = Xx.glideSemitones,
                                    ax = 1;
                                  Ox && (cx += hx.exclaimLiftSemitones, ax *= Jx), Hx && Nx === Tx && (cx += hx.questionRiseSemitones * (rx > 1 ? .5 + .5 * Kx / (rx - 1) : 1), Kx === rx - 1 && (fx = Math.abs(fx) + hx.questionRiseSemitones / 2)), xx && ux(Ax.text) && (cx += Sx * jx, ax *= tx), rx > 1 && 0 === Kx && (cx += ox * jx, ax *= Dx), Gx.push({
                                    atMs: bx + Kx * Ix,
                                    semitones: cx,
                                    glideSemitones: fx,
                                    durationMs: Kx < rx - 1 ? Math.min(Xx.durationMs, Ix * ix) : Xx.durationMs,
                                    level: ax
                                  })
                                }
                                bx += rx * Ix + (jx.test(Ax.text) ? cx : fx.test(Ax.text) ? hx : 0)
                              }
                            }
                            return {
                              pieces: Tx.map((xx => "space" === xx.kind ? xx : "icon" === xx.kind ? {
                                kind: "icon",
                                icon: xx.text,
                                delayMs: xx.delayMs
                              } : {
                                kind: "word",
                                text: xx.text,
                                delayMs: xx.delayMs
                              })),
                              blips: Gx
                            }
                          }
                          var Gx = Ox(1360),
                            bx = Ox(1430),
                            Mx = Ox(2320);

                          function Qx(xx) {
                            if ("string" === typeof xx) return xx;
                            const Hx = bx.f.get().getCurrentLanguageCode();
                            return (0, Gx.v)(Hx, xx.translationKey, (0, Gx.s)(xx.params, Mx.d.shown))
                          }

                          function mx(xx) {
                            const Hx = void 0 === xx.voice ? null : (0, rx.m)(xx.voice),
                              Ox = Hx && (0, rx.l)(Hx);
                            return {
                              plan: dx(Qx(xx.line), Ox),
                              synth: Ox
                            }
                          }

                          function sx(xx) {
                            const Hx = [];
                            let Ox = [];
                            for (const [Kx, hx] of xx.entries()) {
                              var rx;
                              "space" === hx.kind && (" " !== hx.text || "icon" !== (null === (rx = xx[Kx + 1]) || void 0 === rx ? void 0 : rx.kind)) ? (Ox.length > 0 && Hx.push(Ox), Hx.push([hx]), Ox = []) : Ox.push(hx)
                            }
                            return Ox.length > 0 && Hx.push(Ox), Hx
                          }
                        }, 6022: (xx, Hx, Ox) => {
                          Ox.d(Hx, {
                            e: () => Dx,
                            h: () => ox
                          });
                          var rx = Ox(6030),
                            Kx = Ox(17);
                          const hx = .25,
                            cx = .85,
                            Jx = .02,
                            tx = .01;

                          function Sx(xx, Hx, Ox, rx, Kx, hx, Jx) {
                            const {
                              waveform: tx,
                              pitchHz: Sx,
                              attackMs: Dx,
                              releaseMs: ox,
                              lowpassHz: ix
                            } = Ox, Xx = Kx + rx.durationMs / 1e3, Ix = Sx * 2 ** (rx.semitones / 12), jx = xx.createOscillator();
                            jx.type = tx, jx.frequency.setValueAtTime(Ix, Kx), jx.frequency.exponentialRampToValueAtTime(Ix * 2 ** (rx.glideSemitones / 12), Xx);
                            const Nx = Kx + Math.min(Dx, rx.durationMs) / 1e3,
                              Ax = xx.createGain();
                            Ax.gain.setValueAtTime(0, Kx), Ax.gain.linearRampToValueAtTime(hx, Nx), Ax.gain.linearRampToValueAtTime(hx * cx, Math.max(Nx, Xx - ox / 1e3)), Ax.gain.linearRampToValueAtTime(0, Xx);
                            const fx = [jx];
                            if (null !== ix) {
                              const Hx = xx.createBiquadFilter();
                              Hx.type = "lowpass", Hx.frequency.value = ix, fx.push(Hx)
                            }
                            fx.push(Ax, Hx);
                            for (let cx = 1; cx < fx.length; cx++) fx[cx - 1].connect(fx[cx]);
                            return jx.onended = () => {
                              for (const xx of fx.slice(0, -1)) xx.disconnect();
                              Jx()
                            }, jx.start(Kx), jx.stop(Xx), jx
                          }

                          function Dx(xx, Hx, Ox, rx, Kx, cx) {
                            if (0 === rx.length) return cx(), () => {};
                            const Dx = hx * Ox.volume * Kx,
                              ox = xx.createGain();
                            ox.connect(Hx);
                            const ix = xx.currentTime + Jx,
                              Xx = new Set;
                            for (const hx of rx) {
                              const Hx = Sx(xx, ox, Ox, hx, ix + hx.atMs / 1e3, Dx * hx.level, (() => {
                                Xx.delete(Hx), 0 === Xx.size && (ox.disconnect(), cx())
                              }));
                              Xx.add(Hx)
                            }
                            return () => {
                              const Hx = xx.currentTime;
                              ox.gain.setTargetAtTime(0, Hx, tx);
                              for (const xx of Xx) try {
                                xx.stop(Hx + 5 * tx)
                              } catch {}
                            }
                          }

                          function ox(xx, Hx) {
                            var Ox;
                            const hx = rx.Howler.ctx,
                              cx = rx.Howler.masterGain;
                            if (!hx || !cx || !Kx.b.get("soundOnFromAd")) return () => {};
                            const Jx = rx.Howler;
                            return null === (Ox = Jx._autoResume) || void 0 === Ox || Ox.call(Jx), Dx(hx, cx, xx, Hx, Kx.b.get("soundVolume"), (() => {
                              var xx;
                              null === (xx = Jx._autoSuspend) || void 0 === xx || xx.call(Jx)
                            }))
                          }
                        }, 5988: (xx, Hx, Ox) => {
                          Ox.d(Hx, {
                            e: () => Jx,
                            i: () => Kx,
                            m: () => tx,
                            n: () => cx,
                            o: () => hx
                          });
                          var rx = Ox(5985);
                          const Kx = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            hx = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            cx = `${rx.k} lists every page of the Bloxd Code API docs.`;

                          function Jx(xx, Hx) {
                            return `${xx.url}${encodeURIComponent(Hx.toWellFormed())}`
                          }

                          function tx(xx) {
                            const Hx = Jx(Kx, xx);
                            return Hx.length <= 3e4 ? {
                              url: Hx,
                              sendsPrompt: !0
                            } : {
                              url: new URL(Kx.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 6030: (xx, Hx, Ox) => {
                          Ox.r(Hx), Ox.d(Hx, {
                            Howl: () => Kx.Howl,
                            Howler: () => Kx.Howler,
                            musicOutput: () => Nx,
                            readyAudioContext: () => Ax
                          });
                          var rx, Kx = Ox(6034),
                            hx = Ox(4972),
                            cx = Ox(5755);
                          const Jx = Kx.Howler;

                          function tx() {
                            var xx, Hx;
                            if (Jx.ctx || !Jx.usingWebAudio || "undefined" === typeof AudioContext || !(0, cx.i)()) return;
                            const Ox = navigator.audioSession;
                            let rx;
                            "auto" === (null === Ox || void 0 === Ox ? void 0 : Ox.type) && (Ox.type = "ambient");
                            try {
                              rx = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const Kx = rx.createGain();
                            Kx.gain.setValueAtTime(Jx._muted ? 0 : null !== (xx = Jx._volume) && void 0 !== xx ? xx : 1, rx.currentTime), Kx.connect(rx.destination), Jx.ctx = rx, Jx.masterGain = Kx, null === (Hx = Jx._setup) || void 0 === Hx || Hx.call(Jx)
                          }
                          Jx._mobileUnloaded = !0;
                          const Sx = Jx.volume.bind(Kx.Howler);
                          Jx.volume = function() {
                            return tx(), Sx(...arguments)
                          };
                          const Dx = Jx.mute.bind(Kx.Howler);
                          Jx.mute = xx => (tx(), Dx(xx));
                          const ox = Kx.Howl.prototype,
                            ix = ox.init;

                          function Xx() {
                            for (; Jx._html5AudioPool.length < Jx.html5PoolSize;) {
                              const xx = new Audio;
                              xx._unlocked = !0, Jx._releaseHtml5Audio(xx)
                            }
                            for (const Hx of Jx._howls)
                              if (!Hx._webAudio)
                                for (const Ox of Hx._getSoundIds()) {
                                  var xx;
                                  const rx = null === (xx = Hx._soundById(Ox)) || void 0 === xx ? void 0 : xx._node;
                                  rx && !rx._unlocked && (rx._unlocked = !0, rx.load())
                                }
                          }
                          ox.init = function(xx) {
                            return tx(), ix.call(this, xx)
                          }, (0, cx.i)() && (Jx._unlockAudio = () => {
                            const xx = Jx.ctx;
                            if (Jx._audioUnlocked || !xx) return;
                            Jx.autoUnlock = !1;
                            const Hx = xx.createBuffer(1, 1, 22050);
                            Jx._scratchBuffer = Hx;
                            const Ox = new AbortController;
                            let rx = "afterPaint";
                            const Kx = () => {
                                var rx;
                                if (Jx._audioUnlocked) return;
                                null === (rx = Jx._autoResume) || void 0 === rx || rx.call(Jx);
                                const Kx = xx.createBufferSource();
                                Kx.buffer = Hx, Kx.connect(xx.destination), Kx.start(0), xx.resume().catch((() => {})), Kx.onended = () => {
                                  Kx.disconnect(0), Jx._audioUnlocked = !0, Ox.abort();
                                  for (const xx of Jx._howls) xx._emit("unlock")
                                }
                              },
                              tx = () => {
                                Xx(), Kx()
                              },
                              Sx = Hx => {
                                if (Xx(), "inTap" === rx) {
                                  if ("running" === xx.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Kx()
                                } else "afterPaint" === rx && (rx = "queued", (0, hx.b)(Hx.timeStamp, (() => {
                                  rx = "inTap", Kx()
                                })))
                              };
                            for (const hx of ["touchstart", "touchend"]) document.addEventListener(hx, tx, {
                              capture: !0,
                              signal: Ox.signal
                            });
                            for (const hx of cx.c) document.addEventListener(hx, Sx, {
                              capture: !0,
                              signal: Ox.signal
                            })
                          });
                          let Ix = 0;
                          const jx = null === (rx = Jx._autoSuspend) || void 0 === rx ? void 0 : rx.bind(Kx.Howler);

                          function Nx() {
                            Ax();
                            const {
                              ctx: xx,
                              masterGain: Hx
                            } = Jx;
                            return xx && Hx ? {
                              ctx: xx,
                              destination: Hx,
                              holdAwake: xx => {
                                var Hx, Ox;
                                (Ix += xx ? 1 : -1, xx) ? null === (Hx = Jx._autoResume) || void 0 === Hx || Hx.call(Jx): null === (Ox = Jx._autoSuspend) || void 0 === Ox || Ox.call(Jx)
                              },
                              wake: () => {
                                var Hx;
                                "running" !== xx.state && (null === (Hx = Jx._autoResume) || void 0 === Hx || Hx.call(Jx), xx.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function Ax() {
                            var xx;
                            (Jx.volume(), Jx.ctx && Jx.autoUnlock) && (null === (xx = Jx._unlockAudio) || void 0 === xx || xx.call(Jx))
                          }
                          jx && (Jx._autoSuspend = () => Ix > 0 ? Kx.Howler : jx())
                        }, 6041: (xx, Hx, Ox) => {
                          function rx(xx) {
                            return {
                              notAfter: xx
                            }
                          }
                          Ox.d(Hx, {
                            e: () => tx,
                            g: () => Sx,
                            h: () => Jx,
                            l: () => rx,
                            m: () => Kx,
                            n: () => hx,
                            q: () => cx,
                            u: () => Dx,
                            v: () => ox
                          });
                          const Kx = rx("\\w$."),
                            hx = rx("\\w.,");

                          function cx(xx) {
                            return Hx => tx(Hx, xx)
                          }

                          function Jx(xx) {
                            return Hx => !xx.test(Hx.input.slice(0, Hx.index))
                          }

                          function tx(xx, Hx) {
                            return xx.index > 0 && new RegExp(`[${Hx}]`).test(xx.input[xx.index - 1])
                          }

                          function Sx(xx, Hx, Ox) {
                            return function(xx) {
                              return void 0 !== xx && "function" !== typeof xx
                            }(Ox) ? function(xx, Hx, Ox) {
                              const rx = Hx.flags.replace(/[gy]/g, ""),
                                Kx = new RegExp(`[^${Ox}](?:${Hx.source})`, `${rx}g`),
                                hx = [],
                                cx = Ox => {
                                  const rx = Ox.index + Ox[0].length;
                                  return ("" === Ox[0] ? ix(xx, Hx, rx) : rx) - 1
                                },
                                Jx = new RegExp(`(?:${Hx.source})`, `${rx}y`).exec(xx);
                              if (Jx) {
                                if (hx.push(Jx), !Hx.global) return hx;
                                Kx.lastIndex = cx(Jx)
                              }
                              for (let tx = Kx.exec(xx); tx; tx = Kx.exec(xx)) {
                                const Ox = ix(xx, Hx, tx.index) - tx.index;
                                if (tx[0] = tx[0].slice(Ox), tx.index += Ox, hx.push(tx), !Hx.global) break;
                                Kx.lastIndex = cx(tx)
                              }
                              return hx
                            }(xx, Hx, Ox.notAfter) : function(xx, Hx, Ox) {
                              const rx = new RegExp(Hx.source, `${Hx.flags.replace(/[gy]/g,"")}g`),
                                Kx = [];
                              for (let hx = rx.exec(xx); hx; hx = rx.exec(xx))
                                if (!Ox || Ox(hx)) {
                                  if (Kx.push(hx), !Hx.global) break;
                                  "" === hx[0] && (rx.lastIndex = ix(xx, Hx, rx.lastIndex))
                                } else rx.lastIndex = ix(xx, Hx, hx.index);
                              return Kx
                            }(xx, Hx, Ox)
                          }

                          function Dx(xx, Hx, Ox, rx) {
                            let Kx = "",
                              hx = 0;
                            for (const cx of Sx(xx, Hx, Ox)) Kx += xx.slice(hx, cx.index) + rx(cx), hx = cx.index + cx[0].length;
                            return Kx + xx.slice(hx)
                          }

                          function ox(xx, Hx, Ox) {
                            const rx = [];
                            let Kx = 0;
                            for (const hx of Sx(xx, Hx, Ox)) rx.push(xx.slice(Kx, hx.index)), Kx = hx.index + hx[0].length;
                            return [...rx, xx.slice(Kx)]
                          }

                          function ix(xx, Hx, Ox) {
                            var rx;
                            return Ox + (Hx.unicode && (null !== (rx = xx.codePointAt(Ox)) && void 0 !== rx ? rx : 0) > 65535 ? 2 : 1)
                          }
                        }, 5985: (xx, Hx, Ox) => {
                          Ox.d(Hx, {
                            B: () => jx,
                            C: () => Xx,
                            b: () => Kx,
                            e: () => tx,
                            i: () => hx,
                            k: () => cx,
                            n: () => Jx,
                            r: () => Nx,
                            v: () => Dx,
                            y: () => ox
                          });
                          var rx = Ox(1924);
                          const Kx = 24e3,
                            hx = "/docs/llms.txt",
                            cx = `${rx.d}${hx}`,
                            Jx = "/llms.txt",
                            tx = "/docs/llms-full.txt";

                          function Sx(xx) {
                            return xx || "index"
                          }

                          function Dx(xx) {
                            return `/docs/${Sx(xx)}.md`
                          }

                          function ox(xx, Hx) {
                            return `/docs/${Sx(xx)}/${Hx+1}.md`
                          }
                          const ix = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function Xx(xx) {
                            const Hx = ix.exec(xx);
                            return null === Hx ? null : {
                              name: Hx[1],
                              part: void 0 === Hx[2] ? null : Number(Hx[2])
                            }
                          }
                          const Ix = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function jx(xx) {
                            const Hx = Ix.exec(xx);
                            if (null === Hx) return null;
                            const [, Ox = "", rx] = Hx;
                            return void 0 === rx ? Dx(Ox) : ox(Ox, Number(rx) - 1)
                          }

                          function Nx(xx) {
                            return `/docsHtml/${Sx(xx)}.html`
                          }
                        }, 6013: (xx, Hx, Ox) => {
                          Ox.d(Hx, {
                            e: () => Kx,
                            f: () => rx,
                            j: () => hx,
                            l: () => tx,
                            m: () => cx
                          });
                          const rx = ["sine", "triangle", "square", "sawtooth"],
                            Kx = 55,
                            hx = {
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

                          function cx(xx) {
                            return "string" !== typeof xx ? xx : Object.hasOwn(hx, xx) ? hx[xx] : null
                          }

                          function Jx(xx, Hx, Ox) {
                            return Math.min(Ox, Math.max(Hx, xx))
                          }

                          function tx(xx) {
                            const Hx = Jx(xx.durationMs, 10, 500),
                              Ox = Jx(xx.attackMs, 0, Hx),
                              {
                                intonation: Kx
                              } = xx;
                            return {
                              waveform: rx.includes(xx.waveform) ? xx.waveform : "sine",
                              pitchHz: Jx(xx.pitchHz, 20, 4e3),
                              glideSemitones: Jx(xx.glideSemitones, -24, 24),
                              durationMs: Hx,
                              attackMs: Ox,
                              releaseMs: Jx(xx.releaseMs, 0, Hx - Ox),
                              lowpassHz: null === xx.lowpassHz ? null : Jx(xx.lowpassHz, 20, 2e4),
                              volume: Jx(xx.volume, 0, 2),
                              intonation: {
                                variationSemitones: Jx(Kx.variationSemitones, 0, 6),
                                declineSemitones: Jx(Kx.declineSemitones, 0, 12),
                                questionRiseSemitones: Jx(Kx.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: Jx(Kx.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: Jx(xx.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const xx in modules) Object.freeze(modules[xx]);