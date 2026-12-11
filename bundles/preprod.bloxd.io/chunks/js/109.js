export const id = 109;
export const ids = [109, 127];
export const modules = {
    7075: (xx, Ex, Hx) => {
        Hx.r(Ex), Hx.d(Ex, {
          default: () => sv
        });
        var Kx = Hx(76),
          rx = Hx(1311),
          vx = Hx.n(rx),
          Bx = Hx(1852),
          ox = Hx(1857),
          fx = Hx(25),
          cx = Hx(89),
          Tx = Hx(7080),
          px = Hx(7092),
          hx = Hx(7098),
          Px = Hx(4953),
          Zx = Hx(1482);
        const jx = "/textures/docs/icons";

        function Yx(xx) {
          let {
            name: Ex,
            isTinted: Hx,
            className: Kx,
            style: rx
          } = xx;
          const Bx = `${jx}/${Ex}.png`;
          return Hx ? (0, Zx.jsxs)("span", {
            className: vx()("DocsPixelIcon", "Tinted", Kx),
            "aria-hidden": "true",
            style: rx,
            children: [(0, Zx.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${Bx}")`,
                WebkitMaskImage: `url("${Bx}")`
              }
            }), (0, Zx.jsx)("img", {
              src: Bx,
              alt: ""
            })]
          }) : (0, Zx.jsx)("img", {
            className: vx()("DocsPixelIcon", Kx),
            src: Bx,
            alt: "",
            "aria-hidden": "true",
            style: rx
          })
        }
        const Sx = 1500;

        function dx() {
          const [xx, Ex] = (0, Kx.useState)(null);
          (0, Kx.useEffect)((() => {
            if (null === xx) return;
            const Hx = setTimeout((() => {
              Ex(null)
            }), Sx);
            return () => {
              clearTimeout(Hx)
            }
          }), [xx]);
          return [xx, xx => {
            (0, Px.j)(xx).then((() => {
              Ex({
                text: xx,
                failed: !1
              })
            }), (Hx => {
              console.error("Could not copy to the clipboard", Hx), Ex({
                text: xx,
                failed: !0
              })
            }))
          }]
        }

        function Gx(xx) {
          let {
            text: Ex,
            label: Hx,
            className: Kx
          } = xx;
          const [rx, Bx] = dx(), ox = !1 === (null === rx || void 0 === rx ? void 0 : rx.failed);
          return (0, Zx.jsxs)("button", {
            type: "button",
            className: vx()("DocsCopyButton", Kx, {
              Copied: ox
            }),
            title: "Copy to clipboard",
            "aria-label": Hx ? void 0 : `Copy ${Ex}`,
            onClick: xx => {
              xx.stopPropagation(), Bx(Ex)
            },
            children: [(0, Zx.jsx)(Yx, {
              name: ox ? "check" : "copy"
            }), Hx && (0, Zx.jsx)("span", {
              children: ox ? "Copied" : null !== rx && void 0 !== rx && rx.failed ? "Copy failed" : Hx
            })]
          })
        }
        Tx.d.registerLanguage("javascript", px.c), Tx.d.registerLanguage("typescript", hx.e);
        const ux = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          ax = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          Rx = 24;

        function tx(xx) {
          let {
            code: Ex,
            lang: Hx,
            compact: rx = !1
          } = xx;
          const Bx = (0, Kx.useMemo)((() => function(xx, Ex) {
              const Hx = ux[Ex];
              return Hx ? Tx.d.highlight(xx, {
                language: Hx
              }).value : xx.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(Ex, Hx)), [Ex, Hx]),
            ox = Ex.split("\n").length,
            fx = !rx && ox > Rx + 6,
            [cx, px] = (0, Kx.useState)(!1),
            hx = ux[Hx];
          return (0, Zx.jsxs)("div", {
            className: vx()("DocsCodeBlock", {
              Compact: rx,
              Collapsed: fx && !cx
            }),
            children: [!rx && (0, Zx.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Zx.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: hx ? ax[hx] : "Text"
              }), (0, Zx.jsx)(Gx, {
                text: Ex,
                label: "Copy"
              })]
            }), (0, Zx.jsx)("pre", {
              children: (0, Zx.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: Bx
                }
              })
            }), fx && (0, Zx.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": cx,
              onClick: () => {
                px(!cx)
              },
              children: [(0, Zx.jsx)(Yx, {
                name: cx ? "chevron-up" : "chevron-down"
              }), cx ? "Show less" : `Show all ${ox} lines`]
            })]
          })
        }
        var Ax = Hx(7122);
        var bx = Hx(7103);
        const Qx = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function nx(xx) {
          const Ex = new Map;
          let Hx, Kx = [],
            rx = !1;
          const vx = () => {
            Hx && Ex.set(Hx.name, Hx.lines.join("\n").trimEnd())
          };
          for (const Bx of xx.split("\n")) {
            const xx = Bx.match(Qx);
            rx || Bx.startsWith("/*") ? (rx || (vx(), Hx = void 0), Kx.push(Bx), rx = !Bx.includes("*/")) : xx ? (vx(), Hx = {
              name: xx[1],
              lines: [...Kx, Bx]
            }, Kx = []) : Hx && (Bx.startsWith(" ") || Bx.startsWith("\t") || /^[}\])|]/.test(Bx)) ? Hx.lines.push(Bx) : Hx && "" !== Bx.trim() && (vx(), Hx = void 0)
          }
          return vx(), Ex
        }

        function wx(xx) {
          return "methods" === xx || "callbacks" === xx || "settings" === xx
        }
        const Dx = {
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
              setterSnippet: (xx, Ex) => `api.setClientOption(playerId, "${xx}", ${Ex})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (xx, Ex) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${xx}", ${Ex})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (xx, Ex) => `api.setMobSetting(mobId, "${xx}", ${Ex})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (xx, Ex) => `api.setVehicleSetting(vehicleId, "${xx}", ${Ex})`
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
          Fx = {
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

        function Xx(xx) {
          return xx.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function qx(xx) {
          let Ex = !1;
          return xx.split("\n").map((xx => (xx.startsWith("```") && (Ex = !Ex), !Ex && /^#{3,} /.test(xx) ? xx.slice(1) : xx))).join("\n")
        }

        function gx(xx) {
          return "readme" === xx ? "getting-started" : Xx(xx)
        }
        const Vx = "## Glossary of Referenced Types";
        const Ix = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...bx.e.flatMap((xx => {
            const Ex = {
              id: xx.id,
              slug: gx(xx.id),
              title: xx.title,
              markdown: xx.content,
              ...Dx[xx.id]
            };
            if ("readme" === xx.id) return function(xx) {
              const Ex = xx.markdown.indexOf(Vx),
                Hx = xx.markdown.indexOf("\n```", Ex),
                Kx = xx.markdown.indexOf("\n```", Hx + 1);
              if (-1 === Ex || -1 === Hx || -1 === Kx) throw new Error(`Getting started has no "${Vx}" section with a code block`);
              const rx = xx.markdown.slice(Ex + 31, Hx).trim(),
                vx = [...nx(xx.markdown.slice(xx.markdown.indexOf("\n", Hx + 1) + 1, Kx))].map((xx => {
                  let [Ex, Hx] = xx;
                  return `## ${Ex}\n\n\`\`\`ts\n${Hx}\n\`\`\`\n`
                })),
                Bx = xx.markdown.slice(xx.markdown.indexOf("\n", Kx + 1) + 1);
              return [{
                ...xx,
                markdown: `${xx.markdown.slice(0,Ex)}${Bx}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${rx}\n\n${vx.join("\n")}`
              }]
            }(Ex);
            if ("howTo" === xx.id) {
              const {
                parent: xx,
                guides: Hx
              } = function(xx) {
                const [Ex, ...Hx] = xx.markdown.split(/^(?=## )/m), Kx = [Ex], rx = [];
                for (const Bx of Hx) {
                  var vx;
                  const Ex = Bx.indexOf("\n"),
                    Hx = Bx.slice(3, Ex).trim(),
                    ox = Bx.slice(Ex + 1);
                  if (!ox.includes("```")) {
                    Kx.push(Bx);
                    continue
                  }
                  const fx = null !== (vx = Fx[Hx]) && void 0 !== vx ? vx : {
                    icon: "lightbulb",
                    summary: `How to use ${Hx.toLowerCase()} in World Code.`
                  };
                  rx.push({
                    id: `${xx.id}${Hx.split(/[^A-Za-z0-9]+/).map((xx=>xx.charAt(0).toUpperCase()+xx.slice(1))).join("")}`,
                    slug: `${xx.slug}-${Xx(Hx)}`,
                    title: Hx,
                    layout: "article",
                    sourceAnchor: (0, Ax.l)(Hx),
                    markdown: `# ${Hx}\n\n${qx(ox)}`,
                    ...fx
                  })
                }
                return {
                  parent: {
                    ...xx,
                    markdown: Kx.join(""),
                    childPageIds: rx.map((xx => xx.id))
                  },
                  guides: rx
                }
              }(Ex);
              return [xx, ...Hx]
            }
            return [Ex]
          }))],
          lx = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...Ix.filter((xx => void 0 !== xx.sourceAnchor)).map((xx => xx.id))]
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

        function yx(xx) {
          return Ix.find((Ex => Ex.id === xx))
        }
        const Ux = new Map;

        function kx(xx) {
          let Ex = Ux.get(xx.id);
          return Ex || (Ex = (0, Ax.s)(xx.markdown, "changelog" === xx.layout ? 3 : 2), Ux.set(xx.id, Ex)), Ex
        }

        function Mx(xx, Ex) {
          return kx(xx).sections.some((xx => xx.heading.anchor === Ex || xx.blocks.some((xx => "heading" === xx.kind && xx.anchor === Ex))))
        }

        function Jx(xx) {
          const [Ex, ...Hx] = xx.replace(/^#/, "").split("-"), Kx = Ix.find((xx => xx.id === Ex));
          if (!Kx) return null;
          const rx = Hx.length > 0 ? (0, Ax.l)(Hx.join("-")) : "";
          for (const Bx of null !== (vx = Kx.childPageIds) && void 0 !== vx ? vx : []) {
            var vx;
            const xx = yx(Bx);
            if (xx.sourceAnchor === rx) return {
              page: xx,
              anchor: ""
            };
            if (Mx(xx, rx)) return {
              page: xx,
              anchor: rx
            }
          }
          return {
            page: Kx,
            anchor: rx
          }
        }
        const ex = {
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

        function mx(xx, Ex) {
          let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Kx = Ex.slug ? `${xx}/${Ex.slug}` : xx;
          return Hx ? `${Kx}#${Hx}` : Kx
        }
        var Lx = Hx(7126);
        const Ox = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          Wx = new Set(["GameApi", "Console", "_TypeOf"]),
          ix = 4;

        function zx(xx) {
          let Ex = xx.length;
          for (; Ex > 0 && "" === xx[Ex - 1].trim();) Ex--;
          return xx.slice(0, Ex)
        }

        function Nx(xx) {
          var Ex;
          const Hx = zx(xx);
          if (null === (Ex = Hx.at(-1)) || void 0 === Ex || !Ex.trimEnd().endsWith("*/")) return {
            lines: Hx,
            doc: ""
          };
          const Kx = Hx.findLastIndex((xx => xx.startsWith("/**")));
          return -1 === Kx ? {
            lines: Hx,
            doc: ""
          } : {
            lines: zx(Hx.slice(0, Kx)),
            doc: Hx.slice(Kx).join("\n")
          }
        }

        function Cx(xx) {
          var Ex;
          const Hx = xx.split("\n"),
            Kx = Hx.flatMap(((xx, Ex) => Ox.test(xx) ? [Ex] : []));
          let rx = Nx(Hx.slice(0, null !== (Ex = Kx[0]) && void 0 !== Ex ? Ex : Hx.length)).doc;
          return Kx.map(((xx, Ex) => {
            var vx;
            const Bx = Nx(Hx.slice(xx, null !== (vx = Kx[Ex + 1]) && void 0 !== vx ? vx : Hx.length)),
              ox = {
                name: Hx[xx].match(Ox)[1],
                doc: rx,
                lines: Bx.lines
              };
            return rx = Bx.doc, ox
          }))
        }

        function sx(xx) {
          var Ex;
          const Hx = xx.match(/^readonly \[([\s\S]*)\]$/);
          return Hx ? null !== (Ex = Hx[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== Ex ? Ex : [] : null
        }

        function xE(xx) {
          if (!xx.startsWith("{") || !xx.endsWith("}")) return null;
          const Ex = {
              keys: [],
              values: []
            },
            Hx = xx => {
              const Hx = xx.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              Hx && (Ex.keys.push(Hx[1].startsWith('"') ? Hx[1] : `"${Hx[1]}"`), Ex.values.push(Hx[2].trim()))
            };
          let Kx = 0,
            rx = "";
          for (const vx of xx.slice(1, -1)) "{[(".includes(vx) ? Kx++ : "}])".includes(vx) && Kx--, ";" === vx && 0 === Kx ? (Hx(rx), rx = "") : rx += vx;
          return Hx(rx), Ex
        }

        function EE(xx) {
          return xx.length > ix ? `\n\t| ${xx.join("\n\t| ")}` : xx.join(" | ")
        }

        function HE(xx, Ex) {
          const Hx = function(xx, Ex) {
            return xx.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((xx, Hx) => {
              var Kx;
              const rx = null === (Kx = Ex.get(Hx)) || void 0 === Kx ? void 0 : Kx.object;
              return rx ? EE(rx.values) : xx
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((xx, Hx) => {
              var Kx, rx;
              const vx = null === (Kx = Ex.get(Hx)) || void 0 === Kx || null === (rx = Kx.object) || void 0 === rx ? void 0 : rx.values.map(sx);
              return null !== vx && void 0 !== vx && vx.every((xx => null !== xx)) ? EE([...new Set(vx.flat())]) : xx
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((xx, Hx) => {
              var Kx;
              const rx = null === (Kx = Ex.get(Hx)) || void 0 === Kx ? void 0 : Kx.members;
              return rx ? EE(rx) : xx
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((xx, Hx) => {
              var Kx;
              const rx = null === (Kx = Ex.get(Hx)) || void 0 === Kx ? void 0 : Kx.object;
              return rx ? EE(rx.keys) : xx
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((xx, Hx) => {
              var Kx, rx;
              return null !== (Kx = null === (rx = Ex.get(Hx)) || void 0 === rx ? void 0 : rx.text) && void 0 !== Kx ? Kx : xx
            }))
          }(xx.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), Ex);
          return [xx.doc, Hx].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function KE(xx) {
          const Ex = Cx(xx),
            Hx = function(xx) {
              const Ex = new Map,
                Hx = xx.find((xx => "_TypeOf" === xx.name));
              let Kx = null;
              const rx = () => {
                if (Kx) {
                  const xx = Kx.lines.join("\n");
                  Ex.set(Kx.name, {
                    text: xx,
                    members: sx(xx),
                    object: xE(xx)
                  })
                }
              };
              for (const vx of Hx.lines.slice(1, -1)) {
                const xx = vx.match(/^\t([\w$]+): (.+)$/);
                xx ? (rx(), Kx = {
                  name: xx[1],
                  lines: [xx[2]]
                }) : Kx && Kx.lines.push(vx.replace(/^\t/, ""))
              }
              return rx(), Ex
            }(Ex),
            Kx = new Map;
          for (const rx of Ex) Wx.has(rx.name) || Kx.has(rx.name) || Kx.set(rx.name, HE(rx, Hx));
          return Kx
        }
        let rE, vE, BE;

        function oE() {
          return vE ??= function(xx) {
            const Ex = Cx(xx).find((xx => "GameApi" === xx.name)),
              Hx = new Map,
              Kx = Ex.lines;
            for (let vx = 0; vx < Kx.length; vx++) {
              var rx;
              if (!Kx[vx].trimStart().startsWith("/**")) continue;
              const xx = vx;
              for (; vx < Kx.length && !Kx[vx].includes("*/");) vx++;
              const Ex = null === (rx = Kx[vx + 1]) || void 0 === rx ? void 0 : rx.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!Ex) continue;
              let Bx = null;
              const ox = [];
              let fx = "description",
                cx = !1;
              for (const Hx of Kx.slice(xx, vx + 1).join("\n").split("\n").map((xx => xx.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const xx = Hx.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                xx ? (Bx = xx[1].trim(), fx = "deprecation") : Hx.startsWith("@") ? (fx = "otherTag", cx = !0) : "" === Hx.trim() ? cx || (fx = "description", ox.push(Hx)) : "deprecation" !== fx || /^[A-Z]/.test(Hx.trim()) ? "otherTag" !== fx && (fx = "description", ox.push(Hx)) : Bx = `${Bx} ${Hx.trim()}`.trim()
              }
              Hx.set(Ex[1], {
                deprecation: Bx,
                description: ox.join("\n").trim()
              })
            }
            return Hx
          }(Lx.default), vE
        }

        function fE() {
          if (!BE) {
            BE = new Map;
            for (const xx of Ix) {
              const Ex = (0, Ax.o)(kx(xx)).flatMap((xx => xx.blocks));
              for (const xx of (0, Ax.h)(Ex))
                if ("ts" === xx.lang || "typescript" === xx.lang)
                  for (const [Ex, Hx] of nx(xx.code)) BE.set(Ex, Hx)
            }
            for (const [xx, Ex] of(rE ??= KE(Lx.default), rE)) BE.has(xx) || BE.set(xx, Ex)
          }
          return BE
        }
        const cE = {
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
        let TE;

        function pE() {
          if (!TE) {
            TE = new Map;
            for (const xx of Ix)
              if (wx(xx.layout))
                for (const Ex of kx(xx).sections) TE.has(Ex.heading.text) || TE.set(Ex.heading.text, {
                  pageId: xx.id,
                  anchor: Ex.heading.anchor
                })
          }
          return TE
        }

        function hE(xx) {
          const Ex = xx.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return Ex ? pE().get(Ex[1]) : void 0
        }
        var PE = Hx(1501);
        const ZE = (0, Kx.createContext)("/docs"),
          jE = (0, Kx.createContext)(null),
          YE = (0, Kx.createContext)(!1),
          SE = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function dE(xx) {
          const Ex = xx.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return Ex ? Ex[1] : null
        }

        function GE(xx) {
          let {
            colour: Ex
          } = xx;
          return (0, Zx.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: Ex
            },
            "aria-hidden": "true"
          })
        }

        function uE(xx) {
          const Ex = [];
          let Hx = 0;
          for (const Kx of xx.matchAll(SE)) Ex.push(xx.slice(Hx, Kx.index), (0, Zx.jsx)(GE, {
            colour: Kx[0]
          }), Kx[0]), Hx = Kx.index + Kx[0].length;
          return Ex.push(xx.slice(Hx)), Ex
        }

        function aE(xx) {
          let {
            href: Ex,
            children: Hx
          } = xx;
          const rx = (0, Kx.useContext)(ZE);
          if (Ex.startsWith("#")) {
            const xx = Jx(Ex);
            if (xx) return (0, Zx.jsx)(Bx.e, {
              to: mx(rx, xx.page, xx.anchor),
              children: (0, Zx.jsx)(YE.Provider, {
                value: !0,
                children: Hx
              })
            })
          }
          return (0, Zx.jsx)("a", {
            href: Ex,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Zx.jsx)(YE.Provider, {
              value: !0,
              children: Hx
            })
          })
        }

        function RE(xx) {
          let {
            code: Ex
          } = xx;
          const Hx = (0, Kx.useContext)(ZE);
          if ((0, Kx.useContext)(YE)) return (0, Zx.jsx)("code", {
            className: "DocsInlineCode",
            children: Ex
          });
          if (fE().has(Ex)) return (0, Zx.jsx)(QE, {
            type: Ex
          });
          const rx = hE(Ex);
          if (rx) return (0, Zx.jsx)(Bx.e, {
            className: "DocsInlineCode DocsSymbolLink",
            to: mx(Hx, yx(rx.pageId), rx.anchor),
            children: Ex
          });
          const vx = dE(Ex);
          return (0, Zx.jsxs)("code", {
            className: "DocsInlineCode",
            children: [vx && (0, Zx.jsx)(GE, {
              colour: vx
            }), Ex]
          })
        }

        function tE(xx) {
          let {
            text: Ex
          } = xx;
          const Hx = [];
          let rx = 0;
          for (const Kx of Ex.matchAll(Ax.e)) {
            Kx.index > rx && Hx.push(...uE(Ex.slice(rx, Kx.index)));
            const [, xx, vx, Bx, ox, fx] = Kx;
            xx ? Hx.push((0, Zx.jsx)(RE, {
              code: (0, Ax.i)(xx, vx)
            })) : Bx ? Hx.push((0, Zx.jsx)("strong", {
              children: (0, Zx.jsx)(tE, {
                text: Bx
              })
            })) : Hx.push((0, Zx.jsx)(aE, {
              href: fx,
              children: (0, Zx.jsx)(tE, {
                text: ox
              })
            })), rx = Kx.index + Kx[0].length
          }
          return rx < Ex.length && Hx.push(...uE(Ex.slice(rx))), (0, Zx.jsx)(Zx.Fragment, {
            children: Hx.map(((xx, Ex) => (0, Zx.jsx)(Kx.Fragment, {
              children: xx
            }, Ex)))
          })
        }
        const AE = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          bE = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function QE(xx) {
          let {
            type: Ex
          } = xx;
          const Hx = fE(),
            rx = [];
          for (const Kx of Ex.trim().matchAll(AE)) {
            const [xx, Ex, vx, Bx, ox] = Kx;
            Ex ? rx.push((0, Zx.jsx)("span", {
              className: "DocsTypeString",
              children: xx
            })) : vx && Hx.has(vx) ? rx.push((0, Zx.jsx)(FE, {
              name: vx,
              definition: Hx.get(vx)
            })) : vx ? rx.push((0, Zx.jsx)("span", {
              className: bE.has(vx) ? "DocsTypeKeyword" : "DocsTypeName",
              children: xx
            })) : Bx ? rx.push((0, Zx.jsx)("span", {
              className: "DocsTypeNumber",
              children: xx
            })) : ox ? rx.push(" ") : rx.push((0, Zx.jsx)("span", {
              className: "DocsTypePunctuation",
              children: xx
            }))
          }
          return (0, Zx.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: rx.map(((xx, Ex) => (0, Zx.jsx)(Kx.Fragment, {
              children: xx
            }, Ex)))
          })
        }
        const nE = 480,
          wE = 6;
        let DE = 0;

        function FE(xx) {
          let {
            name: Ex,
            definition: Hx
          } = xx;
          const rx = (0, Kx.useContext)(ZE),
            vx = cE[Ex],
            ox = (0, Kx.useRef)(null),
            fx = (0, Kx.useRef)(null),
            Tx = (0, Kx.useRef)(null),
            [px, hx] = (0, Kx.useState)(!1),
            [Px, jx] = (0, Kx.useState)(null),
            Sx = (0, Kx.useRef)(),
            dx = (0, Kx.useContext)(jE),
            [Gx] = (0, Kx.useState)((() => "DocsTypePopover-" + DE++)),
            ux = () => {
              clearTimeout(Sx.current), hx(!0)
            },
            ax = () => {
              clearTimeout(Sx.current), Sx.current = setTimeout((() => {
                hx(!1)
              }), 120)
            };
          return (0, Kx.useEffect)((() => {
            if (!px) return;
            const xx = xx => {
              if ("Escape" === xx.key) {
                var Ex, Hx;
                if (null !== (Ex = fx.current) && void 0 !== Ex && Ex.contains(document.activeElement)) null === (Hx = ox.current) || void 0 === Hx || Hx.focus();
                hx(!1)
              }
            };
            return document.addEventListener("keydown", xx), () => {
              document.removeEventListener("keydown", xx)
            }
          }), [px]), (0, Kx.useEffect)((() => () => {
            clearTimeout(Sx.current)
          }), []), (0, Kx.useLayoutEffect)((() => {
            if (!px || !ox.current || !fx.current) return void jx(null);
            const xx = ox.current.getBoundingClientRect(),
              Ex = fx.current.offsetHeight,
              Hx = Math.min(nE, window.innerWidth - 32),
              Kx = Math.min(Math.max(16, xx.left), window.innerWidth - Hx - 16),
              rx = xx.bottom + wE + Ex < window.innerHeight;
            jx({
              left: Kx,
              top: rx ? xx.bottom + wE : Math.max(16, xx.top - wE - Ex)
            })
          }), [px]), (0, Zx.jsxs)(Zx.Fragment, {
            children: [(0, Zx.jsx)("button", {
              type: "button",
              ref: ox,
              className: "DocsTypeLink",
              "aria-expanded": px,
              "aria-describedby": px ? Gx : void 0,
              onMouseEnter: ux,
              onMouseLeave: ax,
              onFocus: ux,
              onBlur: ax,
              onKeyDown: xx => {
                "Tab" === xx.key && !xx.shiftKey && Tx.current && (xx.preventDefault(), Tx.current.focus())
              },
              onClick: ux,
              children: Ex
            }), px && (0, cx.createPortal)((0, Zx.jsxs)("span", {
              ref: fx,
              id: Gx,
              className: "DocsTypePopover",
              role: "tooltip",
              style: Px ? {
                left: Px.left,
                top: Px.top,
                maxWidth: nE
              } : {
                visibility: "hidden"
              },
              onMouseEnter: ux,
              onMouseLeave: ax,
              onFocus: ux,
              onBlur: ax,
              children: [(0, Zx.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Zx.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: Ex
                }), vx && (0, Zx.jsxs)(Bx.e, {
                  ref: Tx,
                  className: "DocsTypePopoverLink",
                  to: mx(rx, yx(vx)),
                  onClick: () => {
                    hx(!1)
                  },
                  onKeyDown: xx => {
                    if ("Tab" === xx.key) {
                      var Ex;
                      if (xx.preventDefault(), xx.shiftKey || !ox.current || ! function(xx, Ex) {
                          const Hx = [...document.querySelectorAll(PE.b)],
                            Kx = Hx.slice(Hx.indexOf(xx) + 1).find((xx => xx.getClientRects().length > 0 && !(null !== Ex && void 0 !== Ex && Ex.contains(xx))));
                          return null === Kx || void 0 === Kx || Kx.focus(), void 0 !== Kx
                        }(ox.current, fx.current)) null === (Ex = ox.current) || void 0 === Ex || Ex.focus();
                      xx.shiftKey || hx(!1)
                    }
                  },
                  children: [yx(vx).title, (0, Zx.jsx)(Yx, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Zx.jsx)(tx, {
                lang: "ts",
                code: Hx,
                compact: !0
              })]
            }), null !== dx && void 0 !== dx ? dx : document.body)]
          })
        }
        var XE = Hx(873),
          qE = Hx(7129),
          gE = Hx(7132),
          VE = Hx(7136);
        const IE = {
          progressBar: {
            xv: 30,
            Ev: .075,
            Hv: 5,
            Kv: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            rv: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Bv: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            ov: !0,
            scale: 3,
            rotation: 15,
            fv: !1
          },
          gravityBar: {
            xv: 30,
            Tv: .25,
            pv: 3,
            hv: .8,
            gravity: 1,
            Pv: 1.5,
            Zv: 8,
            jv: 4,
            Kv: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Sv: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Gv: 5,
            uv: 1200,
            av: .15,
            Rv: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var lE = Hx(452),
          yE = Hx(2413);

        function UE(xx) {
          return xx.startsWith("fa-")
        }
        const kE = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          ME = {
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

        function JE(xx) {
          return "string" === typeof xx ? "text" : "entityName" in xx || "translationKey" in xx ? "other" : (0, lE.Ab)(xx) ? "progressBar" : (0, lE.zb)(xx) ? "keyBinding" : "icon" in xx ? "icon" : "str" in xx && "string" === typeof xx.str ? "text" : "other"
        }
        const eE = [{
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
          mE = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...eE],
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
                options: yE.n
              },
              isRequired: !0
            }, ...eE],
            other: []
          };

        function LE(xx) {
          return "string" === typeof xx ? {
            str: xx
          } : xx
        }

        function OE(xx, Ex) {
          let Hx = LE(xx);
          for (const Kx of Ex) Hx = Hx && "object" === typeof Hx ? Hx[Kx] : void 0;
          return Hx
        }

        function WE(xx, Ex, Hx) {
          const Kx = (xx, rx) => {
            var vx;
            const Bx = Ex[rx],
              ox = {
                ...xx
              };
            if (rx === Ex.length - 1) return void 0 === Hx ? delete ox[Bx] : ox[Bx] = Hx, ox;
            const fx = Kx(null !== (vx = xx[Bx]) && void 0 !== vx ? vx : {}, rx + 1);
            return 0 === Object.keys(fx).length ? delete ox[Bx] : ox[Bx] = fx, ox
          };
          return function(xx) {
            const Ex = Object.keys(xx);
            return "string" === typeof xx.str && 1 === Ex.length ? xx.str : xx
          }(Kx(LE(xx), 0))
        }

        function iE(xx, Ex) {
          const Hx = JE(xx),
            Kx = mE[Hx].find((xx => xx.path.join(".") === Ex.join("."))),
            rx = null !== Kx && void 0 !== Kx && Kx.isRequired && "other" !== Hx ? OE(ME[Hx], Ex) : void 0;
          return WE(xx, Ex, rx)
        }

        function zE(xx) {
          switch (JE(xx)) {
            case "text":
              return String(OE(xx, ["str"]));
            case "icon":
              return String(OE(xx, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(OE(xx,["progress"])))}%`;
            case "keyBinding":
              return String(OE(xx, ["action"]));
            case "other":
              return JSON.stringify(xx)
          }
        }
        const NE = /^[A-Za-z_$][\w$]*$/;

        function CE(xx) {
          if (Array.isArray(xx)) return `[${xx.map(CE).join(", ")}]`;
          if (xx && "object" === typeof xx) {
            const Ex = Object.entries(xx).map((xx => {
              let [Ex, Hx] = xx;
              return `${NE.test(Ex)?Ex:JSON.stringify(Ex)}: ${CE(Hx)}`
            }));
            return 0 === Ex.length ? "{}" : `{ ${Ex.join(", ")} }`
          }
          return JSON.stringify(xx)
        }

        function sE(xx) {
          const Ex = xx.map(CE),
            Hx = `[${Ex.join(", ")}]`;
          return Hx.length <= 60 ? Hx : `[\n${Ex.map((xx=>`    ${xx},`)).join("\n")}\n]`
        }
        const xH = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function EH(xx) {
          let Ex = "";
          for (let rx = 0; rx < xx.length; rx++) {
            const vx = xx[rx];
            if ("\\" === vx) {
              var Hx;
              const Kx = null !== (Hx = xx[rx + 1]) && void 0 !== Hx ? Hx : "";
              Ex += "'" === Kx ? "'" : vx + Kx, rx++
            } else if ('"' === vx) Ex += '\\"';
            else {
              var Kx;
              Ex += null !== (Kx = xH[vx]) && void 0 !== Kx ? Kx : vx
            }
          }
          return `"${Ex}"`
        }

        function HH(xx) {
          if ("string" === typeof xx) return !0;
          if (!xx || "object" !== typeof xx || Array.isArray(xx)) return !1;
          const Ex = xx;
          return "ProgressBar" === Ex.type ? "number" === typeof Ex.progress : "StyledKeyBinding" === Ex.type ? yE.n.includes(Ex.action) : "string" === typeof Ex.icon || "string" === typeof Ex.str || "string" === typeof Ex.entityName || "string" === typeof Ex.translationKey
        }

        function KH(xx) {
          let Ex;
          try {
            Ex = function(xx) {
              let Ex = "",
                Hx = "",
                Kx = 0;
              const rx = () => {
                Ex += Hx.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), Hx = ""
              };
              for (; Kx < xx.length;) {
                const vx = xx.slice(Kx).search(/["'`]|\/\//);
                if (-1 === vx) {
                  Hx += xx.slice(Kx);
                  break
                }
                Hx += xx.slice(Kx, Kx + vx);
                const Bx = Kx + vx,
                  ox = xx[Bx];
                if ("/" === ox) {
                  const Ex = xx.indexOf("\n", Bx);
                  Kx = -1 === Ex ? xx.length : Ex;
                  continue
                }
                if (rx(), "`" === ox) throw new Error("Use quotes rather than template strings.");
                let fx = Bx + 1;
                for (; fx < xx.length && xx[fx] !== ox;) fx += "\\" === xx[fx] ? 2 : 1;
                if (fx >= xx.length) throw new Error("A string is missing its closing quote.");
                const cx = xx.slice(Bx + 1, fx);
                Ex += EH(cx), Kx = fx + 1
              }
              return rx(), JSON.parse(Ex)
            }(xx.trim())
          } catch (Kx) {
            return {
              parts: null,
              error: Kx instanceof SyntaxError ? "This isn't a valid array yet." : Kx.message
            }
          }
          if (!Array.isArray(Ex)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const Hx = Ex.findIndex((xx => !HH(xx)));
          return -1 !== Hx ? {
            parts: null,
            error: `Part ${Hx+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: Ex,
            error: null
          }
        }
        const rH = 1 / XE.f.clientTicksPerSecond,
          vH = 700,
          BH = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          oH = {
            progressBar: IE.progressBar.rv,
            timedClick: IE.timedClick.icon,
            gravityBar: IE.gravityBar.icon,
            precisionBar: IE.precisionBar.icon,
            rhythmClick: IE.rhythmClick.icon
          };

        function fH(xx) {
          let {
            type: Ex
          } = xx;
          const [Hx, rx] = (0, Kx.useState)("ready"), [Bx, ox] = (0, Kx.useState)(1), [fx, cx] = (0, Kx.useState)(!0), Tx = (0, Kx.useRef)(null), px = (0, Kx.useRef)(null), hx = (0, Kx.useRef)(null), Px = (0, Kx.useRef)(new Set), jx = (0, Kx.useRef)(!1), Sx = oH[Ex], dx = (0, Kx.useMemo)((() => ({
            getState: () => {
              var xx, Ex;
              return null !== (xx = null === (Ex = hx.current) || void 0 === Ex ? void 0 : Ex.getState()) && void 0 !== xx ? xx : BH
            },
            onFrame: xx => (Px.current.add(xx), () => {
              Px.current.delete(xx)
            })
          })), []);
          (0, Kx.useEffect)((() => {
            const xx = Tx.current,
              Ex = px.current;
            if (!xx || !Ex) return;
            const Hx = new ResizeObserver((() => {
              ox(xx.clientWidth / Math.max(1, Ex.offsetWidth))
            }));
            return Hx.observe(xx), () => {
              Hx.disconnect()
            }
          }), []), (0, Kx.useEffect)((() => {
            var xx;
            if ("playing" !== Hx) return;
            let Kx = !1;
            const vx = new VE.h[Ex](IE[Ex], (xx => {
              Kx = !0, cx(!1), rx(xx ? "succeeded" : "failed")
            }), (() => {}));
            hx.current = vx;
            let Bx = 0,
              ox = performance.now(),
              fx = requestAnimationFrame((function xx(Ex) {
                for (Bx += Math.min(.25, (Ex - ox) / 1e3), ox = Ex; Bx >= rH && !Kx;) Bx -= rH, vx.handleTick(rH);
                for (const Hx of Px.current) Hx();
                Kx || (fx = requestAnimationFrame(xx))
              }));
            return null === (xx = Tx.current) || void 0 === xx || xx.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(fx), vx.tearDown(), hx.current = null, jx.current = !1
            }
          }), [Hx, Ex]), (0, Kx.useEffect)((() => {
            if (fx) return;
            const xx = setTimeout((() => {
              cx(!0)
            }), vH);
            return () => {
              clearTimeout(xx)
            }
          }), [fx]);
          const Gx = xx => {
            var Ex;
            "playing" === Hx && jx.current !== xx && (jx.current = xx, null === (Ex = hx.current) || void 0 === Ex || Ex.handleMouseInput(xx))
          };
          return (0, Zx.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Zx.jsxs)("div", {
              ref: Tx,
              className: vx()("DocsQteStage", {
                Playing: "playing" === Hx
              }),
              tabIndex: "playing" === Hx ? 0 : -1,
              role: "playing" === Hx ? "button" : void 0,
              "aria-label": "playing" === Hx ? `${Ex} quick time event: click or press Space` : void 0,
              onPointerDown: xx => {
                0 === xx.button && Gx(!0)
              },
              onPointerUp: () => {
                Gx(!1)
              },
              onPointerLeave: () => {
                Gx(!1)
              },
              onPointerCancel: () => {
                Gx(!1)
              },
              onKeyDown: xx => {
                "playing" !== Hx || " " !== xx.key && "Enter" !== xx.key || (xx.preventDefault(), Gx(!0))
              },
              onKeyUp: xx => {
                "playing" !== Hx || " " !== xx.key && "Enter" !== xx.key || Gx(!1)
              },
              children: [(0, Zx.jsx)("div", {
                ref: px,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${Bx})`
                },
                children: "playing" === Hx && (0, Zx.jsx)(gE.d.Provider, {
                  value: dx,
                  children: (0, Zx.jsx)(qE.c, {
                    qte: {
                      type: Ex,
                      parameters: IE[Ex]
                    }
                  })
                })
              }), "playing" !== Hx && (0, Zx.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== Hx && (0, Zx.jsxs)("div", {
                  className: vx()("DocsQteResult", "succeeded" === Hx ? "Succeeded" : "Failed"),
                  children: [(0, Zx.jsx)(Yx, {
                    name: "succeeded" === Hx ? "check" : "cross",
                    isTinted: !0
                  }), (0, Zx.jsx)("span", {
                    children: "succeeded" === Hx ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Zx.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !fx,
                  onClick: () => {
                    rx("playing")
                  },
                  children: [(0, Zx.jsx)(Yx, {
                    name: "ready" === Hx ? "play" : "replay"
                  }), (0, Zx.jsx)("span", {
                    children: "ready" === Hx ? `Try ${Ex}` : "Play again"
                  })]
                })]
              })]
            }), Sx && !UE(Sx) && (0, Zx.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Zx.jsx)("code", {
                children: Sx
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function cH(xx) {
          let {
            level: Ex,
            text: Hx,
            anchor: Kx,
            className: rx
          } = xx;
          const Bx = `h${Math.min(Ex,6)}`;
          return (0, Zx.jsxs)(Bx, {
                id: Kx,
                className: vx()("DocsHeading", rx),
                children: [(0, Zx.jsx)(tE, {
                      text: Hx
                    }), (0, Zx.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${Kx}`,
                        "aria-label": `Link to ${Hx.replace(/`/g,"")}`,children:"#"})]})}function TH(xx){let{items:Ex,ordered:Hx}=xx;const Kx=Hx?"ol":"ul";return(0,Zx.jsx)(Kx,{className:"DocsList",children:Ex.map(((xx,Ex)=>(0,Zx.jsxs)("li",{children:[(0,Zx.jsx)(tE,{text:xx.text}),xx.children.length>0&&(0,Zx.jsx)(TH,{items:xx.children,ordered:Hx})]},Ex)))})}function pH(xx){const Ex=xx[0],Hx="paragraph"===(null===Ex||void 0===Ex?void 0:Ex.kind)?Ex.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(Hx)?"warning":/^\*\*(tip|prefer)/.test(Hx)?"tip":"note"}function hH(xx){let{block:Ex}=xx;switch(Ex.kind){case"heading":return(0,Zx.jsx)(cH,{level:Ex.level,text:Ex.text,anchor:Ex.anchor});case"paragraph":return(0,Zx.jsx)("p",{children:(0,Zx.jsx)(tE,{text:Ex.text})});case"code":{const xx="ts"===Ex.lang?function(xx){const Ex=xx.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return Ex&&Object.hasOwn(IE,Ex[1])?Ex[1]:null}(Ex.code):null;return(0,Zx.jsxs)(Zx.Fragment,{children:[(0,Zx.jsx)(tx,{code:Ex.code,lang:Ex.lang}),xx&&(0,Zx.jsx)(fH,{type:xx})]})}case"table":return(0,Zx.jsx)("div",{className:"DocsTableScroll",children:(0,Zx.jsxs)("table",{className:"DocsTable",children:[(0,Zx.jsx)("thead",{children:(0,Zx.jsx)("tr",{children:Ex.header.map(((xx,Ex)=>(0,Zx.jsx)("th",{children:(0,Zx.jsx)(tE,{text:xx})},Ex)))})}),(0,Zx.jsx)("tbody",{children:Ex.rows.map(((xx,Ex)=>(0,Zx.jsx)("tr",{children:xx.map(((xx,Ex)=>(0,Zx.jsx)("td",{children:(0,Zx.jsx)(tE,{text:xx})},Ex)))},Ex)))})]})});case"list":return(0,Zx.jsx)(TH,{items:Ex.items,ordered:Ex.ordered});case"quote":return(0,Zx.jsx)("aside",{className:vx()("DocsCallout",pH(Ex.blocks)),children:(0,Zx.jsx)(PH,{blocks:Ex.blocks})});case"rule":return(0,Zx.jsx)("hr",{className:"DocsRule"})}}function PH(xx){let{blocks:Ex}=xx;return(0,Zx.jsx)(Zx.Fragment,{children:Ex.map(((xx,Ex)=>(0,Zx.jsx)(hH,{block:xx},Ex)))})}var ZH=Hx(7111),jH=Hx(7116);function YH(xx){return"blocks"===xx||"items"===xx}const SH=new Map;function dH(xx){let Ex=SH.get(xx);return Ex||(Ex=function(xx){const Ex={entries:[],legend:[],notes:[],examples:[]};let Hx=!1;for(const vx of xx.split(/\r?\n/).slice(1)){if(vx.startsWith("#")){const xx=vx.replace(/^# ?/,""),Kx=xx.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);Kx?Ex.legend.push({code:Kx[1],meaning:Kx[2],usage:Kx[3].trim()}):/^Examples:/.test(xx.trim())?Hx=!0:Hx&&xx.trim()?Ex.examples.push(xx.trim()):xx.trim()&&!/^\s/.test(xx)&&Ex.notes.push(xx.trim());continue}const xx=vx.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var Kx,rx;xx&&Ex.entries.push({name:xx[1],variants:null!==(Kx=null===(rx=xx[2])||void 0===rx?void 0:rx.split(","))&&void 0!==Kx?Kx:[]})}return Ex}("blocks"===xx?ZH:jH),SH.set(xx,Ex)),Ex}function GH(xx){let{className:Ex,value:Hx,placeholder:Kx,label:rx,onChange:vx,count:Bx,children:ox}=xx;return(0,Zx.jsxs)("div",{className:Ex,children:[(0,Zx.jsx)(Yx,{name:"magnifying-glass"}),(0,Zx.jsx)("input",{type:"search",value:Hx,placeholder:Kx,"aria-label":rx,onChange:xx=>{vx(xx.target.value)}}),ox,Bx&&(0,Zx.jsxs)("span",{className:"DocsFilterCount",children:[Bx.visible," of ",Bx.total]})]})}var uH=Hx(1700);function aH(xx){const Ex=xx.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return Ex?Ex[2]:null}function RH(xx){return"paragraph"===xx.kind&&""===xx.text.trim()}function tH(xx){const Ex={name:xx.heading.text,description:[],params:[],returns:null};let Hx="description";for(const rx of xx.blocks)if(!RH(rx))if("heading"===rx.kind&&/^Parameters:?$/.test(rx.text))Hx="params";else if("heading"===rx.kind&&/^Returns:?$/.test(rx.text))Hx="returns",Ex.returns={type:"",description:[]};else if("params"!==Hx||"table"!==rx.kind){if("returns"===Hx&&"paragraph"===rx.kind&&""===Ex.returns.type){const xx=aH(rx.text);if(null!==xx){Ex.returns.type=xx.replaceAll("\\|","|");continue}}"returns"===Hx?Ex.returns.description.push(rx):Ex.description.push(rx)}else for(const[xx,Hx,vx]of rx.rows){var Kx;Ex.params.push({name:xx,type:null!==(Kx=aH(Hx))&&void 0!==Kx?Kx:Hx,description:null!==vx&&void 0!==vx?vx:""})}return Ex}const AH=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function bH(xx){return xx.filter((xx=>!RH(xx)))}const QH=/^[\w][\w .'&!:()-]*$/,nH=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function wH(xx){var Ex;if("code"===xx.kind&&"text"===xx.lang){const Ex=xx.code.split("\n").map((xx=>xx.trim())).filter(Boolean);return Ex.length>0&&Ex.every((xx=>QH.test(xx)))?Ex.map((xx=>({name:xx}))):null}return"paragraph"===xx.kind&&nH.test(xx.text.trim())?[...xx.text.matchAll(/`([ ^ `]+)` / g)].flatMap((xx => xx[1].split(/,\s*/).map((xx => ({
                              name: xx.trim()
                            }))))): "table" === xx.kind && null !== (Ex = xx.header[0]) && void 0 !== Ex && Ex.startsWith("Song") ? xx.rows.map((xx => {
                              let [Ex, Hx] = xx;
                              return {
                                name: Ex.replace(/`/g, ""),
                                caption: Hx
                              }
                            })) : null
                          }

                          function DH(xx) {
                            const Ex = [];
                            for (const Hx of xx) {
                              const xx = wH(Hx),
                                Kx = Ex.at(-1),
                                rx = "table" === Hx.kind;
                              xx ? "names" === (null === Kx || void 0 === Kx ? void 0 : Kx.kind) && Kx.isSongs === rx ? Kx.names.push(...xx) : Ex.push({
                                kind: "names",
                                names: xx,
                                isSongs: rx
                              }) : Ex.push({
                                kind: "block",
                                block: Hx
                              })
                            }
                            return Ex
                          }
                          const FH = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function XH(xx, Ex) {
                            return `${FH[xx]}-${(0,Ax.l)(Ex)}`
                          }
                          const qH = new WeakMap;

                          function gH(xx, Ex, Hx) {
                            let Kx = qH.get(Ex);
                            if (!Kx) {
                              Kx = new Map;
                              const Hx = new Set;
                              for (const rx of (0, Ax.o)(Ex)) {
                                const Ex = DH(bH(rx.blocks)).map((Ex => {
                                  if ("block" === Ex.kind) return Ex;
                                  return {
                                    kind: "names",
                                    names: Ex.names.map((Ex => {
                                      var Kx, vx;
                                      const Bx = XH(xx, Ex.name);
                                      let ox = Bx;
                                      for (let xx = 2; Hx.has(ox); xx++) ox = `${Bx}-${xx}`;
                                      return Hx.add(ox), {
                                        ...Ex,
                                        anchor: ox,
                                        heading: null !== (Kx = null === (vx = rx.heading) || void 0 === vx ? void 0 : vx.text) && void 0 !== Kx ? Kx : ""
                                      }
                                    })),
                                    isSongs: Ex.isSongs
                                  }
                                }));
                                Kx.set(rx.blocks, Ex)
                              }
                              qH.set(Ex, Kx)
                            }
                            const rx = Kx.get(Hx);
                            if (!rx) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return rx
                          }
                          const VH = "/textures/docs/skinPreviews",
                            IH = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var lH = Hx(3707),
                            yH = Hx(3722);

                          function UH(xx) {
                            return Object.hasOwn(lH.g, xx) ? lH.g[xx] : null
                          }
                          const kH = {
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
                            blendMode: yH.f.Standard
                          };

                          function MH(xx, Ex, Hx) {
                            return Ex + (Hx - Ex) * xx()
                          }

                          function JH(xx, Ex, Hx) {
                            return xx + (Ex - xx) * Hx
                          }

                          function eH(xx) {
                            return xx.length > 0 && "timeFraction" in xx[0]
                          }

                          function mH(xx, Ex) {
                            if (0 === xx.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!eH(xx.colorGradients)) {
                              const Hx = xx.colorGradients,
                                {
                                  color: Kx
                                } = Hx[Math.floor(Ex() * Hx.length) % Hx.length];
                              return [{
                                at: 0,
                                colour: [Kx[0] / 255, Kx[1] / 255, Kx[2] / 255, 1]
                              }]
                            }
                            return [...xx.colorGradients].sort(((xx, Ex) => xx.timeFraction - Ex.timeFraction)).map((xx => {
                              var Hx, Kx, rx;
                              const vx = xx.minColor,
                                Bx = null !== (Hx = xx.maxColor) && void 0 !== Hx ? Hx : vx,
                                ox = Ex(),
                                fx = [JH(vx[0], Bx[0], ox) / 255, JH(vx[1], Bx[1], ox) / 255, JH(vx[2], Bx[2], ox) / 255, JH(null !== (Kx = vx[3]) && void 0 !== Kx ? Kx : 1, null !== (rx = Bx[3]) && void 0 !== rx ? rx : 1, ox)];
                              return {
                                at: xx.timeFraction,
                                colour: fx
                              }
                            }))
                          }

                          function LH(xx, Ex, Hx, Kx) {
                            const rx = MH(Kx, xx.minEmitPower, xx.maxEmitPower),
                              vx = Ex => MH(Kx, Math.min(xx.dir1[Ex], xx.dir2[Ex]), Math.max(xx.dir1[Ex], xx.dir2[Ex])) * rx,
                              Bx = [...xx.velocityGradients].sort(((xx, Ex) => xx.timeFraction - Ex.timeFraction)).map((xx => ({
                                at: xx.timeFraction,
                                factor: MH(Kx, xx.factor, xx.factor2)
                              })));
                            return {
                              pos: [MH(Kx, Ex[0], Hx[0]), MH(Kx, Ex[1], Hx[1]), MH(Kx, Ex[2], Hx[2])],
                              dir: [vx(0), vx(1), vx(2)],
                              age: 0,
                              life: MH(Kx, xx.minLifeTime, xx.maxLifeTime),
                              size: MH(Kx, xx.minSize, xx.maxSize),
                              colours: mH(xx, Kx),
                              velocityFactors: Bx
                            }
                          }

                          function OH(xx, Ex, Hx, Kx) {
                            if (Ex < xx[0].at) return Hx(Math.min(1, xx.length - 1));
                            for (let rx = 0; rx < xx.length - 1; rx++)
                              if (Ex <= xx[rx + 1].at) {
                                const vx = xx[rx + 1].at - xx[rx].at;
                                return Kx(Hx(rx), Hx(rx + 1), vx > 0 ? (Ex - xx[rx].at) / vx : 1)
                              } return Hx(xx.length - 1)
                          }

                          function WH(xx) {
                            return OH(xx.colours, xx.age / xx.life, (Ex => xx.colours[Ex].colour), ((xx, Ex, Hx) => [JH(xx[0], Ex[0], Hx), JH(xx[1], Ex[1], Hx), JH(xx[2], Ex[2], Hx), JH(xx[3], Ex[3], Hx)]))
                          }

                          function iH(xx, Ex, Hx) {
                            if (xx.age += Hx, xx.age >= xx.life) return !1;
                            const Kx = function(xx) {
                              return 0 === xx.velocityFactors.length ? 1 : OH(xx.velocityFactors, xx.age / xx.life, (Ex => xx.velocityFactors[Ex].factor), JH)
                            }(xx) * Hx;
                            for (let vx = 0; vx < 3; vx++) {
                              var rx;
                              xx.pos[vx] += xx.dir[vx] * Kx, xx.dir[vx] += (null !== (rx = Ex[vx]) && void 0 !== rx ? rx : 0) * Hx
                            }
                            return !0
                          }

                          function zH(xx) {
                            return String(Math.round(1e6 * xx) / 1e6)
                          }

                          function NH(xx) {
                            return `[${xx.map(zH).join(", ")}]`
                          }

                          function CH(xx, Ex) {
                            const Hx = `${Ex}    `;
                            return `[\n${(eH(xx)?xx.map((xx=>{const Ex=[`${Hx}    timeFraction: ${zH(xx.timeFraction)},`,`${Hx}    minColor: ${NH(xx.minColor)},`];return xx.maxColor&&Ex.push(`${Hx}    maxColor: ${NH(xx.maxColor)},`),`${Hx}{\n${Ex.join("\n")}\n${Hx}},`})):xx.map((xx=>`
                            $ {
                              Hx
                            } {
                              color: $ {
                                NH(xx.color)
                              }
                            }, `))).join("\n")}\n${Ex}]`
                          }
                          const sH = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            xK = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const EK = .6;

                          function HK(xx, Ex) {
                            return `${Ex?"song":"sound"}:${xx}`
                          }
                          let KK = {
                              track: null,
                              volume: EK
                            },
                            rK = null,
                            vK = 0,
                            BK = 0;
                          const oK = new Set;

                          function fK(xx) {
                            KK = {
                              ...KK,
                              ...xx
                            }, oK.forEach((xx => {
                              xx()
                            }))
                          }

                          function cK(xx) {
                            KK.track && fK({
                              track: {
                                ...KK.track,
                                ...xx
                              }
                            })
                          }

                          function TK(xx) {
                            const [Ex, Hx] = (0, Kx.useState)((() => xx(KK))), rx = (0, Kx.useRef)(xx);
                            return rx.current = xx, (0, Kx.useEffect)((() => {
                              const xx = () => {
                                Hx((() => rx.current(KK)))
                              };
                              return oK.add(xx), xx(), () => {
                                oK.delete(xx)
                              }
                            }), []), Ex
                          }

                          function pK() {
                            vK++;
                            const xx = rK;
                            rK = null, null === xx || void 0 === xx || xx.stop()
                          }

                          function hK(xx, Ex) {
                            let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            pK();
                            const rx = vK,
                              {
                                track: vx
                              } = KK,
                              Bx = vx && vx.name === xx && vx.isSong === Ex ? vx.duration : 0;
                            BK = Kx, fK({
                              track: {
                                name: xx,
                                isSong: Ex,
                                status: "loading",
                                duration: Bx
                              }
                            }), Promise.all([Hx.e(238), Hx.e(303)]).then((() => Hx(41309))).then((Hx => {
                              let {
                                playDocsSound: vx
                              } = Hx;
                              rx === vK && (rK = vx(xx, Ex, KK.volume, Kx, {
                                onPlay: xx => {
                                  rx === vK && cK({
                                    status: "playing",
                                    duration: xx
                                  })
                                },
                                onEnd: xx => {
                                  var Ex, Hx;
                                  rx === vK && (rK = null, xx ? fK({
                                    track: null
                                  }) : (BK = null !== (Ex = null === (Hx = KK.track) || void 0 === Hx ? void 0 : Hx.duration) && void 0 !== Ex ? Ex : 0, cK({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((Ex => {
                              console.error(`Could not play docs sound ${xx}`, Ex), rx === vK && fK({
                                track: null
                              })
                            }))
                          }

                          function PK() {
                            const {
                              track: xx
                            } = KK;
                            if (!xx) return;
                            if ("playing" === xx.status && rK) return BK = rK.kG(), rK.pause(), void cK({
                              status: "paused"
                            });
                            if ("loading" === xx.status) return pK(), void cK({
                              status: "paused"
                            });
                            if (rK) return void rK.resume();
                            const Ex = xx.duration > 0 && BK >= xx.duration - .05;
                            hK(xx.name, xx.isSong, Ex ? 0 : BK)
                          }

                          function ZK() {
                            var xx;
                            return rK && "playing" === (null === (xx = KK.track) || void 0 === xx ? void 0 : xx.status) ? rK.kG() : BK
                          }

                          function jK(xx) {
                            var Ex;
                            null === (Ex = rK) || void 0 === Ex || Ex.setVolume(xx), fK({
                              volume: xx
                            })
                          }

                          function YK() {
                            pK(), BK = 0, fK({
                              track: null
                            })
                          }
                          const SK = (0, Kx.createContext)(null);
                          let dK = null;

                          function GK() {
                            const [xx, Ex] = (0, Kx.useState)(null);
                            return (0, Kx.useEffect)((() => {
                              let xx = !1;
                              return dK ??= Promise.all([Hx.e(97), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(241), Hx.e(40), Hx.e(302)]).then((() => Hx(41254))), dK.then((Hx => {
                                xx || Ex(Hx)
                              }), (xx => {
                                console.error("Could not load the docs gallery's textures", xx), dK = null
                              })), () => {
                                xx = !0
                              }
                            }), []), xx
                          }
                          const uK = 24,
                            aK = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function RK(xx, Ex) {
                            const Hx = "skins" === xx ? function(xx, Ex) {
                              const Hx = IH.find((Ex => xx.startsWith(Ex.heading)));
                              return Hx ? function(xx, Ex) {
                                return `${xx}-${Ex}`
                              }(Hx.prefix, Ex) : null
                            }(Ex.heading, Ex.name) : null;
                            return null === Hx ? null : `${VH}/${Hx}.webp`
                          }

                          function tK(xx) {
                            let {
                              kind: Ex,
                              entry: Hx,
                              assets: rx,
                              renderedUrl: Bx
                            } = xx;
                            const {
                              name: ox
                            } = Hx, [fx, cx] = (0, Kx.useState)(!1);
                            if ("icons" === Ex && UE(ox)) return (0, Zx.jsx)(uH.c, {
                              className: "DocsTileIcon",
                              name: ox
                            });
                            let Tx = null;
                            var px;
                            if ("icons" === Ex) Tx = null !== (px = null === rx || void 0 === rx ? void 0 : rx.getIngameIconUrl(ox)) && void 0 !== px ? px : null;
                            else if ("particles" === Ex) {
                              var hx, Px, jx;
                              Tx = null !== (hx = null === rx || void 0 === rx ? void 0 : rx.getParticleTextureUrl(null !== (Px = null === (jx = UH(ox)) || void 0 === jx ? void 0 : jx.texture) && void 0 !== Px ? Px : ox)) && void 0 !== hx ? hx : null
                            } else "skins" === Ex && (Tx = null !== Bx && void 0 !== Bx ? Bx : aK.test(ox) ? `/textures/charSkins/previews/${ox}_preview.png` : null);
                            return !Tx || fx ? (0, Zx.jsx)(Yx, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === Ex ? "person" : "image"
                            }) : (0, Zx.jsx)("img", {
                              className: vx()("DocsTileImage", {
                                Pixelated: "skins" !== Ex
                              }),
                              src: Tx,
                              srcSet: Tx === Bx ? `${Tx} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Tx}`), cx(!0)
                              }
                            })
                          }

                          function AK(xx) {
                            let {
                              entry: Ex,
                              isSong: Hx
                            } = xx;
                            const Kx = TK((xx => {
                                let {
                                  track: Kx
                                } = xx;
                                return (null === Kx || void 0 === Kx ? void 0 : Kx.name) === Ex.name && Kx.isSong === Hx ? Kx.status : null
                              })),
                              rx = null !== Kx && "paused" !== Kx;
                            return (0, Zx.jsxs)("button", {
                              type: "button",
                              id: Ex.anchor,
                              className: vx()("DocsSoundTile", {
                                Playing: rx
                              }),
                              "data-docs-track": HK(Ex.name, Hx),
                              "aria-label": rx ? `Pause ${Ex.name}` : `Play ${Ex.name}`,
                              onClick: () => {
                                null !== Kx ? PK() : hK(Ex.name, Hx)
                              },
                              children: [(0, Zx.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Zx.jsx)(Yx, {
                                  name: rx ? "pause" : "play"
                                })
                              }), (0, Zx.jsx)("code", {
                                className: "DocsSoundName",
                                children: Ex.name
                              }), Ex.caption && (0, Zx.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: Ex.caption
                              })]
                            })
                          }

                          function bK(xx) {
                            let {
                              kind: Ex,
                              names: Hx,
                              isSongs: rx
                            } = xx;
                            const Bx = GK(),
                              [ox, fx] = dx(),
                              cx = !1 === (null === ox || void 0 === ox ? void 0 : ox.failed) ? ox.text : null,
                              Tx = (0, Kx.useContext)(SK),
                              [px, hx] = (0, Kx.useState)(""),
                              Px = px.trim().toLowerCase(),
                              jx = Px ? Hx.filter((xx => xx.name.toLowerCase().includes(Px))) : Hx;
                            return (0, Zx.jsxs)("div", {
                              className: "DocsGallery",
                              children: [Hx.length > uK && (0, Zx.jsx)(GH, {
                                className: "DocsGalleryFilter",
                                value: px,
                                placeholder: `Filter ${Hx.length} names\u2026`,
                                label: "Filter names",
                                onChange: hx,
                                count: Px ? {
                                  visible: jx.length,
                                  total: Hx.length
                                } : null
                              }), (0, Zx.jsx)("div", {
                                className: vx()("DocsGalleryGrid", `Kind-${Ex}`, {
                                  Songs: rx
                                }),
                                children: jx.map((xx => {
                                  if ("sounds" === Ex) return (0, Zx.jsx)(AK, {
                                    entry: xx,
                                    isSong: rx
                                  }, xx.anchor);
                                  if (Tx && "particles" === Ex && UH(xx.name)) return (0, Zx.jsxs)("button", {
                                    type: "button",
                                    id: xx.anchor,
                                    className: vx()("DocsTile Previewable", {
                                      Copied: cx === xx.name
                                    }),
                                    title: `Play "${xx.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Tx(xx.name), fx(xx.name)
                                    },
                                    children: [(0, Zx.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Zx.jsx)(tK, {
                                        kind: Ex,
                                        entry: xx,
                                        assets: Bx,
                                        renderedUrl: null
                                      }), (0, Zx.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Zx.jsx)(Yx, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Zx.jsx)("span", {
                                      className: "DocsTileName",
                                      children: cx === xx.name ? "Copied!" : xx.name
                                    })]
                                  }, xx.anchor);
                                  const Hx = RK(Ex, xx);
                                  return (0, Zx.jsxs)("button", {
                                    type: "button",
                                    id: xx.anchor,
                                    className: vx()("DocsTile", {
                                      Copied: cx === xx.name
                                    }),
                                    title: `Copy "${xx.name}"`,
                                    onClick: () => {
                                      fx(xx.name)
                                    },
                                    children: [(0, Zx.jsx)("span", {
                                      className: vx()("DocsTilePreview", {
                                        Rendered: null !== Hx
                                      }),
                                      children: (0, Zx.jsx)(tK, {
                                        kind: Ex,
                                        entry: xx,
                                        assets: Bx,
                                        renderedUrl: Hx
                                      })
                                    }), (0, Zx.jsx)("span", {
                                      className: "DocsTileName",
                                      children: cx === xx.name ? "Copied!" : xx.name
                                    })]
                                  }, xx.anchor)
                                }))
                              })]
                            })
                          }

                          function QK(xx) {
                            let {
                              kind: Ex,
                              content: Hx,
                              blocks: Kx
                            } = xx;
                            return (0, Zx.jsx)(Zx.Fragment, {
                              children: gH(Ex, Hx, Kx).map(((xx, Hx) => "block" === xx.kind ? (0, Zx.jsx)(hH, {
                                block: xx.block
                              }, Hx) : (0, Zx.jsx)(bK, {
                                kind: Ex,
                                names: xx.names,
                                isSongs: xx.isSongs
                              }, Hx)))
                            })
                          }
                          const nK = [{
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

                          function wK(xx) {
                            let {
                              cards: Ex = nK,
                              label: Hx = "Start here"
                            } = xx;
                            const rx = (0, Kx.useContext)(ZE);
                            return (0, Zx.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": Hx,
                              children: Ex.map((xx => {
                                let {
                                  pageId: Ex,
                                  countNoun: Hx
                                } = xx;
                                const Kx = yx(Ex);
                                return (0, Zx.jsxs)(Bx.e, {
                                  to: mx(rx, Kx),
                                  className: "DocsLandingCard",
                                  children: [(0, Zx.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Zx.jsx)(Yx, {
                                      name: Kx.icon
                                    })
                                  }), (0, Zx.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: Kx.title
                                  }), (0, Zx.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: Kx.summary
                                  }), Hx && (0, Zx.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [kx(Kx).sections.length, " ", Hx]
                                  })]
                                }, Ex)
                              }))
                            })
                          }
                          const DK = 240;

                          function FK(xx) {
                            let {
                              faces: Ex
                            } = xx;
                            return (0, Zx.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Zx.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${Ex.top}")`
                                }
                              }), (0, Zx.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${Ex.left}")`
                                }
                              }), (0, Zx.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${Ex.right}")`
                                }
                              })]
                            })
                          }

                          function XK(xx) {
                            let {
                              src: Ex
                            } = xx;
                            const [Hx, rx] = (0, Kx.useState)(!1);
                            return Hx ? null : (0, Zx.jsx)("img", {
                              src: Ex,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${Ex}`), rx(!0)
                              }
                            })
                          }

                          function qK(xx) {
                            let {
                              kind: Ex
                            } = xx;
                            const Hx = dH(Ex),
                              rx = GK(),
                              Bx = (0, ox.r)(),
                              [fx, cx] = (0, Kx.useState)(""),
                              [Tx, px] = (0, Kx.useState)(null),
                              [hx, Px] = (0, Kx.useState)(DK),
                              [jx, Sx] = (0, Kx.useState)(null),
                              dx = (0, Kx.useRef)(null),
                              ux = fx.trim().toLowerCase();
                            (0, Kx.useEffect)((() => {
                              const xx = (0, Ax.j)(Bx.hash),
                                Kx = Hx.entries.find((Hx => XH(Ex, Hx.name) === xx));
                              if (Kx) dx.current = Kx.name, cx(Kx.name), px(null), Sx(Kx.name);
                              else if (null !== dx.current) {
                                const xx = dx.current;
                                dx.current = null, cx((Ex => Ex === xx ? "" : Ex)), Sx(null)
                              }
                            }), [Hx, Ex, Bx.hash, Bx.key]), (0, Kx.useEffect)((() => {
                              var xx;
                              null !== jx && (null === (xx = document.getElementById(XH(Ex, jx))) || void 0 === xx || xx.scrollIntoView({
                                block: "center"
                              }))
                            }), [Ex, jx]);
                            const ax = Hx.entries.filter((xx => (!ux || xx.name.toLowerCase().includes(ux)) && (!Tx || xx.variants.includes(Tx))));
                            return (0, Zx.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [Hx.notes.length > 0 && (0, Zx.jsx)("div", {
                                className: "DocsProse",
                                children: Hx.notes.map((xx => (0, Zx.jsx)("p", {
                                  children: xx
                                }, xx)))
                              }), Hx.legend.length > 0 && (0, Zx.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, Zx.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, Zx.jsx)("thead", {
                                    children: (0, Zx.jsxs)("tr", {
                                      children: [(0, Zx.jsx)("th", {
                                        children: "Code"
                                      }), (0, Zx.jsx)("th", {
                                        children: "Variant"
                                      }), (0, Zx.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, Zx.jsx)("tbody", {
                                    children: Hx.legend.map((xx => (0, Zx.jsxs)("tr", {
                                      children: [(0, Zx.jsx)("td", {
                                        children: (0, Zx.jsx)("button", {
                                          type: "button",
                                          className: vx()("DocsVariantChip", {
                                            Active: Tx === xx.code
                                          }),
                                          "aria-pressed": Tx === xx.code,
                                          title: `Show only ${Ex} with ${xx.meaning} variants`,
                                          onClick: () => {
                                            px(Tx === xx.code ? null : xx.code)
                                          },
                                          children: xx.code
                                        })
                                      }), (0, Zx.jsx)("td", {
                                        children: xx.meaning
                                      }), (0, Zx.jsx)("td", {
                                        children: (0, Zx.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: xx.usage
                                        })
                                      })]
                                    }, xx.code)))
                                  })]
                                })
                              }), Hx.examples.length > 0 && (0, Zx.jsx)(tx, {
                                lang: "text",
                                code: Hx.examples.join("\n")
                              }), (0, Zx.jsx)(GH, {
                                className: "DocsFilterBar",
                                value: fx,
                                placeholder: `Search ${Hx.entries.length} ${Ex}\u2026`,
                                label: `Search ${Ex}`,
                                onChange: xx => {
                                  cx(xx), Px(DK)
                                },
                                count: ux || Tx ? {
                                  visible: ax.length,
                                  total: Hx.entries.length
                                } : null,
                                children: Tx && (0, Zx.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    px(null)
                                  },
                                  children: [Tx, " ", (0, Zx.jsx)(Yx, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Zx.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: ax.slice(0, hx).map((xx => {
                                  const Hx = "blocks" === Ex ? null === rx || void 0 === rx ? void 0 : rx.getBlockFaces(xx.name) : null,
                                    Kx = rx && !Hx ? rx.getItemTextureUrl(xx.name) : null;
                                  return (0, Zx.jsxs)("div", {
                                    id: XH(Ex, xx.name),
                                    className: vx()("DocsCatalogueTile", {
                                      Linked: xx.name === jx
                                    }),
                                    children: [(0, Zx.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [Hx && (0, Zx.jsx)(FK, {
                                        faces: Hx
                                      }), Kx && (0, Zx.jsx)(XK, {
                                        src: Kx
                                      })]
                                    }), (0, Zx.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: xx.name
                                    }), xx.variants.length > 0 && (0, Zx.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: xx.variants.map((xx => (0, Zx.jsx)("span", {
                                        children: xx
                                      }, xx)))
                                    }), (0, Zx.jsx)(Gx, {
                                      text: xx.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, xx.name)
                                }))
                              }), ax.length > hx && (0, Zx.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Px(ax.length)
                                },
                                children: ["Show all ", ax.length]
                              }), 0 === ax.length && (0, Zx.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", Ex, " match."]
                              })]
                            })
                          }
                          var gK = Hx(7172),
                            VK = Hx(764);
                          const IK = .95 * gK.d;

                          function lK(xx) {
                            return /^\s*```/.test(xx)
                          }

                          function yK(xx, Ex) {
                            const Hx = [
                              []
                            ];
                            let Kx = !1;
                            for (const rx of xx.split("\n")) !Kx && Ex(rx) && Hx.at(-1).length > 0 && Hx.push([]), lK(rx) && (Kx = !Kx), Hx.at(-1).push(rx);
                            return Hx.map((xx => xx.join("\n").trim())).filter(Boolean)
                          }

                          function UK(xx, Ex) {
                            const Hx = `${"#".repeat(Ex)} `,
                              Kx = [];
                            let rx = !1;
                            for (const vx of xx.split("\n")) lK(vx) ? rx = !rx : !rx && vx.startsWith(Hx) && Kx.push(vx.slice(Hx.length).trim());
                            return Kx
                          }

                          function kK(xx) {
                            return xx.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class MK {
                            constructor(xx, Ex) {
                              this.origin = Ex, this.pages = void 0, this.partPaths = new Map;
                              const Hx = xx.map((xx => {
                                const Ex = Ex => this.resolveLinks(xx, Ex).length,
                                  Hx = function(xx, Ex) {
                                    const Hx = xx.map((xx => Ex(xx.markdown) + 2)),
                                      Kx = Hx.reduce(((xx, Ex) => xx + Ex), 0),
                                      rx = Kx / Math.ceil(Kx / IK),
                                      vx = [];
                                    let Bx = 0;
                                    return xx.forEach(((xx, Ex) => {
                                      const Kx = Hx[Ex];
                                      (0 === vx.length || Bx + Kx > IK || Bx + Kx / 2 > rx) && (vx.push([]), Bx = 0), vx.at(-1).push(xx), Bx += Kx
                                    })), vx
                                  }(function(xx, Ex) {
                                    return yK(xx, (xx => xx.startsWith("## "))).flatMap((xx => {
                                      var Hx;
                                      const Kx = null !== (Hx = UK(xx, 2)[0]) && void 0 !== Hx ? Hx : "";
                                      if (Ex(xx) <= IK) return [{
                                        markdown: xx,
                                        section: Kx
                                      }];
                                      let rx = !1,
                                        vx = "";
                                      return yK(xx, (xx => {
                                        const Ex = rx && "" !== xx.trim();
                                        return rx = "" === xx.trim(), Ex
                                      })).map((xx => {
                                        var Ex;
                                        const Hx = UK(xx, 3),
                                          rx = xx.startsWith("### ") ? Hx[0] : vx;
                                        return vx = null !== (Ex = Hx.at(-1)) && void 0 !== Ex ? Ex : vx, {
                                          markdown: xx,
                                          section: Kx || rx
                                        }
                                      }))
                                    }))
                                  }(kK(xx), Ex), Ex);
                                return {
                                  page: xx,
                                  groups: Hx.length > 1 ? Hx : []
                                }
                              }));
                              for (const {
                                  page: Kx,
                                  groups: rx
                                }
                                of Hx) rx.forEach(((xx, Ex) => {
                                const Hx = (0, gK.o)(Kx.slug, Ex);
                                for (const rx of xx.flatMap((xx => [...UK(xx.markdown, 2), ...UK(xx.markdown, 3)]))) {
                                  const xx = `${Kx.id}#${(0,Ax.l)(rx)}`;
                                  this.partPaths.has(xx) || this.partPaths.set(xx, Hx)
                                }
                              }));
                              this.pages = Hx.map((xx => {
                                let {
                                  page: Ex,
                                  groups: Hx
                                } = xx;
                                return {
                                  page: Ex,
                                  path: (0, gK.n)(Ex.slug),
                                  markdown: `# ${Ex.title}\n\n${this.resolveLinks(Ex,kK(Ex))}\n`,
                                  parts: Hx.map(((xx, Kx) => this.renderPart(Ex, xx, Kx, Hx.length)))
                                }
                              }))
                            }
                            url(xx) {
                              return `${this.origin}${xx}`
                            }
                            getPage(xx) {
                              return this.pages.find((Ex => Ex.page.id === xx))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((xx => (xx.parts.length > 0 ? xx.parts : [{
                                path: xx.path,
                                label: "",
                                markdown: xx.markdown
                              }]).filter((xx => xx.markdown.length > gK.d))))
                            }
                            markdownUrl(xx, Ex) {
                              const Hx = Ex && this.partPaths.get(`${xx.id}#${Ex}`) || (0, gK.n)(xx.slug);
                              return this.url(Ex ? `${Hx}#${Ex}` : Hx)
                            }
                            resolveLinks(xx, Ex) {
                              return Ex.replace(/\]\((#[^)]+)\)/g, ((Ex, Hx) => {
                                var Kx;
                                const rx = null !== (Kx = Jx(Hx)) && void 0 !== Kx ? Kx : this.samePageTarget(xx, Hx);
                                return rx ? `](${this.markdownUrl(rx.page,rx.anchor)})` : Ex
                              }))
                            }
                            samePageTarget(xx, Ex) {
                              const Hx = (0, Ax.l)(Ex.slice(1));
                              return Mx(xx, Hx) ? {
                                page: xx,
                                anchor: Hx
                              } : null
                            }
                            renderPart(xx, Ex, Hx, Kx) {
                              const rx = function(xx) {
                                  const Ex = xx.map((xx => xx.section)).filter(Boolean);
                                  if (0 === Ex.length) return "";
                                  const Hx = Ex[0],
                                    Kx = Ex.at(-1);
                                  return Hx === Kx ? Hx : `${Hx} to ${Kx}`
                                }(Ex),
                                vx = Ex.map((xx => xx.markdown)).join("\n\n"),
                                Bx = rx ? `It covers ${rx}. ` : "",
                                ox = `Part ${Hx+1} of ${Kx} of [${xx.title}](${this.url((0,gK.n)(xx.slug))}). ${Bx}[llms.txt](${this.url(gK.i)}) lists every part.`;
                              return {
                                path: (0, gK.o)(xx.slug, Hx),
                                label: rx,
                                markdown: `# ${xx.title}, part ${Hx+1} of ${Kx}\n\n${ox}\n\n${this.resolveLinks(xx,vx)}\n`
                              }
                            }
                            llmsTxt(xx) {
                              const Ex = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${JK(gK.d)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const Hx of lx) {
                                Ex.push("", `## ${Hx.title}`, "");
                                for (const xx of Hx.pageIds) {
                                  const Hx = this.getPage(xx),
                                    {
                                      page: Kx,
                                      parts: rx
                                    } = Hx,
                                    vx = `About ${JK(Hx.markdown.length)} tokens${rx.length>0?`, in ${rx.length} parts:`:"."}`;
                                  Ex.push(`- [${Kx.title}](${this.url(Hx.path)}): ${Kx.summary} ${vx}`), rx.forEach(((xx, Hx) => {
                                    Ex.push(`  - [Part ${Hx+1}${xx.label?`: ${xx.label}`:""}](${this.url(xx.path)})`)
                                  }))
                                }
                              }
                              return Ex.push("", "## Optional", "", `- [Every page in one file](${this.url(gK.h)}): About ${JK(xx.length)} tokens, for a model with a large context window.`, ""), Ex.join("\n")
                            }
                            llmsFullTxt() {
                              return lx.flatMap((xx => xx.pageIds.map((xx => this.getPage(xx).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const xx = this.llmsFullTxt(),
                                Ex = this.llmsTxt(xx),
                                Hx = new Map([
                                  [gK.l, Ex],
                                  [gK.i, Ex],
                                  [gK.h, xx]
                                ]);
                              for (const Kx of this.pages) {
                                Hx.set(Kx.path, Kx.markdown);
                                for (const xx of Kx.parts) Hx.set(xx.path, xx.markdown)
                              }
                              return Hx
                            }
                          }

                          function JK(xx) {
                            return `${Math.max(1,Math.round(xx/4e3))}K`
                          }
                          let eK = null;

                          function mK() {
                            return eK ??= new MK(Ix, VK.d), eK
                          }
                          var LK = Hx(7181);
                          const OK = [LK.h, LK.r];

                          function WK(xx) {
                            return mK().getPage(xx.id).parts.length > 0 ? `Read ${gK.j}, then the parts of the Bloxd Code API's ${xx.title} page it lists, so I can ask questions about it.` : `Read ${VK.d}${(0,gK.n)(xx.slug)} so I can ask questions about it. ${LK.p}`
                          }

                          function iK(xx) {
                            let {
                              page: Ex
                            } = xx;
                            const [Hx, Kx] = dx();
                            return (0, Zx.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Zx.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  Kx(mK().getPage(Ex.id).markdown)
                                },
                                children: [(0, Zx.jsx)(Yx, {
                                  name: !1 === (null === Hx || void 0 === Hx ? void 0 : Hx.failed) ? "check" : "copy"
                                }), (0, Zx.jsx)("span", {
                                  children: Hx ? Hx.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), OK.map((xx => (0, Zx.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, LK.d)(xx, WK(Ex)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Zx.jsx)(Yx, {
                                  name: "external-link"
                                }), (0, Zx.jsxs)("span", {
                                  children: ["Open in ", xx.name]
                                })]
                              }, xx.name)))]
                            })
                          }
                          var zK = Hx(7190);

                          function NK(xx) {
                            let {
                              label: Ex,
                              min: Hx,
                              max: Kx,
                              step: rx,
                              low: vx,
                              high: Bx,
                              onChange: ox
                            } = xx;
                            return (0, Zx.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Zx.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Zx.jsx)("span", {
                                  children: Ex
                                }), (0, Zx.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: vx === Bx ? vx : `${vx}\u2013${Bx}`
                                })]
                              }), (0, Zx.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Zx.jsx)("input", {
                                  type: "range",
                                  min: Hx,
                                  max: Kx,
                                  step: rx,
                                  value: Math.min(Kx, vx),
                                  "aria-label": `Minimum ${Ex.toLowerCase()}`,
                                  onChange: xx => {
                                    const Ex = Number(xx.target.value);
                                    ox(Ex, Math.max(Ex, Bx))
                                  }
                                }), (0, Zx.jsx)("input", {
                                  type: "range",
                                  min: Hx,
                                  max: Kx,
                                  step: rx,
                                  value: Math.min(Kx, Bx),
                                  "aria-label": `Maximum ${Ex.toLowerCase()}`,
                                  onChange: xx => {
                                    const Ex = Number(xx.target.value);
                                    ox(Math.min(Ex, vx), Ex)
                                  }
                                })]
                              })]
                            })
                          }

                          function CK(xx) {
                            let {
                              label: Ex,
                              min: Hx,
                              max: Kx,
                              step: rx,
                              value: vx,
                              onChange: Bx,
                              format: ox = String
                            } = xx;
                            return (0, Zx.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Zx.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Zx.jsx)("span", {
                                  children: Ex
                                }), (0, Zx.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: ox(vx)
                                })]
                              }), (0, Zx.jsx)("input", {
                                type: "range",
                                min: Hx,
                                max: Kx,
                                step: rx,
                                value: Math.min(Kx, Math.max(Hx, vx)),
                                "aria-label": Ex,
                                onChange: xx => {
                                  Bx(Number(xx.target.value))
                                }
                              })]
                            })
                          }

                          function sK(xx) {
                            let {
                              opts: Ex,
                              onChange: Hx
                            } = xx;
                            const Kx = Ex.colorGradients;
                            if (!eH(Kx)) return (0, Zx.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Zx.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Zx.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Zx.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: Kx.map(((xx, Ex) => (0, Zx.jsx)("input", {
                                  type: "color",
                                  value: (0, zK.g)(xx.color),
                                  "aria-label": `Colour ${Ex+1}`,
                                  onChange: xx => {
                                    const rx = [...Kx];
                                    rx[Ex] = {
                                      color: (0, zK.c)(xx.target.value)
                                    }, Hx(rx)
                                  }
                                }, Ex)))
                              })]
                            });
                            const rx = (xx, Ex) => {
                              const rx = [...Kx];
                              rx[xx] = Ex, Hx(rx)
                            };
                            return (0, Zx.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Zx.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Zx.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, Zx.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), Kx.map(((xx, Ex) => {
                                var Hx;
                                const Kx = null !== (Hx = xx.maxColor) && void 0 !== Hx ? Hx : xx.minColor;
                                return (0, Zx.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Zx.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * xx.timeFraction), "%"]
                                  }), (0, Zx.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,zK.g)(xx.minColor)}, ${(0,zK.g)(Kx)})`
                                    }
                                  }), (0, Zx.jsx)("input", {
                                    type: "color",
                                    value: (0, zK.g)(xx.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*xx.timeFraction)}%`,
                                    onChange: Hx => {
                                      rx(Ex, {
                                        ...xx,
                                        minColor: [...(0, zK.c)(Hx.target.value), xx.minColor[3]]
                                      })
                                    }
                                  }), (0, Zx.jsx)("input", {
                                    type: "color",
                                    value: (0, zK.g)(Kx),
                                    "aria-label": `Maximum colour at ${Math.round(100*xx.timeFraction)}%`,
                                    onChange: Hx => {
                                      rx(Ex, {
                                        ...xx,
                                        maxColor: [...(0, zK.c)(Hx.target.value), Kx[3]]
                                      })
                                    }
                                  })]
                                }, Ex)
                              }))]
                            })
                          }
                          const xr = [-.5, -.5, -.5],
                            Er = [.5, .5, .5],
                            Hr = [0, 1, 2, 3, 4, 5, 6, 7].map((xx => [1 & xx ? Er[0] : xr[0], 2 & xx ? Er[1] : xr[1], 4 & xx ? Er[2] : xr[2]]));class Kr {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(xx, Ex, Hx, Kx) {
                              const rx = Math.round(31 * Ex),
                                vx = Math.round(31 * Hx),
                                Bx = Math.round(31 * Kx),
                                ox = `${rx}|${vx}|${Bx}`;
                              let fx = this.tints.get(xx);
                              (!fx || fx.size > 2e3) && (fx = new Map, this.tints.set(xx, fx));
                              let cx = fx.get(ox);
                              if (cx) return cx;
                              cx = document.createElement("canvas"), cx.width = xx.naturalWidth || 16, cx.height = xx.naturalHeight || 16;
                              const Tx = cx.getContext("2d");
                              return Tx ? (Tx.imageSmoothingEnabled = !1, Tx.drawImage(xx, 0, 0, cx.width, cx.height), Tx.globalCompositeOperation = "multiply", Tx.fillStyle = `rgb(${rx/31*255}, ${vx/31*255}, ${Bx/31*255})`, Tx.fillRect(0, 0, cx.width, cx.height), Tx.globalCompositeOperation = "destination-in", Tx.drawImage(xx, 0, 0, cx.width, cx.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), fx.set(ox, cx), cx
                            }
                          }

                          function rr(xx) {
                            let {
                              opts: Ex,
                              textureUrl: Hx,
                              burst: rx,
                              paused: vx
                            } = xx;
                            const Bx = (0, Kx.useRef)(null),
                              ox = (0, Kx.useRef)(Ex);
                            ox.current = Ex;
                            const fx = (0, Kx.useRef)(vx);
                            fx.current = vx;
                            const cx = (0, Kx.useRef)(null),
                              Tx = (0, Kx.useRef)(null),
                              px = (0, Kx.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(xx) {
                                let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const Hx = [-.5, -.5, -.5],
                                  Kx = [.5, .5, .5];
                                let rx = .5;
                                for (let vx = 0; vx < 40; vx++) {
                                  const vx = LH(xx, Hx, Kx, Ex),
                                    Bx = Math.max(vx.life / 30, .001);
                                  for (; iH(vx, xx.gravity, Bx);) rx = Math.max(rx, Math.hypot(vx.pos[0], vx.pos[1], vx.pos[2]) + vx.size / 2)
                                }
                                return rx
                              }(Ex)))), [Ex]),
                              hx = (0, Kx.useRef)(px);
                            return hx.current = px, (0, Kx.useEffect)((() => {
                              if (cx.current = null, !Hx) return;
                              const xx = new Image;
                              let Ex = !1;
                              return xx.onload = () => {
                                Ex || (cx.current = xx)
                              }, xx.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${Hx}`)
                              }, xx.src = Hx, () => {
                                Ex = !0
                              }
                            }), [Hx]), (0, Kx.useEffect)((() => {
                              var xx;
                              null === (xx = Tx.current) || void 0 === xx || xx.call(Tx)
                            }), [Ex, rx]), (0, Kx.useEffect)((() => {
                              const xx = Bx.current,
                                Ex = null === xx || void 0 === xx ? void 0 : xx.getContext("2d");
                              if (!xx || !Ex) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const Hx = new Kr;
                              let Kx = [],
                                rx = 0,
                                vx = -.7,
                                px = hx.current,
                                Px = performance.now(),
                                Zx = 0,
                                jx = !0,
                                Yx = null;
                              const Sx = () => {
                                const xx = ox.current,
                                  Ex = Math.min(400, Math.max(0, Math.ceil(xx.manualEmitCount)));
                                Kx = [];
                                for (let Hx = 0; Hx < Ex; Hx++) Kx.push(LH(xx, xr, Er, Math.random));
                                rx = 0
                              };
                              Tx.current = Sx, Sx();
                              const dx = Bx => {
                                Zx = requestAnimationFrame(dx);
                                const Tx = Math.min(.05, (Bx - Px) / 1e3);
                                if (Px = Bx, !jx) return;
                                const Gx = window.devicePixelRatio || 1,
                                  ux = Math.round(xx.clientWidth * Gx),
                                  ax = Math.round(xx.clientHeight * Gx);
                                if (0 === ux || 0 === ax) return;
                                xx.width === ux && xx.height === ax || (xx.width = ux, xx.height = ax);
                                const Rx = ox.current;
                                null === Yx && (vx += .18 * Tx), px += (hx.current - px) * Math.min(1, 4 * Tx);
                                const tx = .6 * Tx;
                                Kx = Kx.filter((xx => iH(xx, Rx.gravity, tx))), 0 !== Kx.length || fx.current || (rx += Tx, rx > .6 && Sx());
                                const Ax = function(xx, Ex, Hx, Kx) {
                                  const rx = 3.2 * Kx,
                                    vx = .44 * Math.min(xx, Ex) * rx / Kx,
                                    Bx = Math.cos(Hx),
                                    ox = Math.sin(Hx),
                                    fx = Math.cos(.42),
                                    cx = Math.sin(.42);
                                  return (Hx, Kx, Tx) => {
                                    const px = Hx * ox + Tx * Bx,
                                      hx = rx - (Kx * cx + px * fx);
                                    if (hx < .05) return null;
                                    const Px = vx / hx;
                                    return {
                                      x: xx / 2 + (Hx * Bx - Tx * ox) * Px,
                                      y: Ex / 2 - (Kx * fx - px * cx) * Px,
                                      scale: Px,
                                      depth: hx
                                    }
                                  }
                                }(ux, ax, vx, px);
                                ! function(xx, Ex, Hx, Kx, rx) {
                                  const vx = xx.createLinearGradient(0, 0, 0, Hx);
                                  vx.addColorStop(0, "#23262d"), vx.addColorStop(1, "#16181c"), xx.globalCompositeOperation = "source-over", xx.globalAlpha = 1, xx.fillStyle = vx, xx.fillRect(0, 0, Ex, Hx);
                                  const Bx = (Ex, Hx) => {
                                      const rx = Kx(Ex[0], Ex[1], Ex[2]),
                                        vx = Kx(Hx[0], Hx[1], Hx[2]);
                                      rx && vx && (xx.beginPath(), xx.moveTo(rx.x, rx.y), xx.lineTo(vx.x, vx.y), xx.stroke())
                                    },
                                    ox = Math.ceil(rx) + 1,
                                    fx = xr[1];
                                  xx.lineWidth = 1, xx.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let cx = -ox; cx <= ox; cx++) Bx([cx + .5, fx, .5 - ox], [cx + .5, fx, ox + .5]), Bx([.5 - ox, fx, cx + .5], [ox + .5, fx, cx + .5]);
                                  xx.strokeStyle = "rgba(255, 255, 255, 0.28)", xx.setLineDash([4, 4]);
                                  for (const cx of Hr)
                                    for (const xx of Hr) {
                                      const Ex = [0, 1, 2].filter((Ex => cx[Ex] !== xx[Ex]));
                                      1 === Ex.length && cx[Ex[0]] < xx[Ex[0]] && Bx(cx, xx)
                                    }
                                  xx.setLineDash([])
                                }(Ex, ux, ax, Ax, px);
                                const bx = cx.current,
                                  Qx = Kx.map((xx => ({
                                    particle: xx,
                                    at: Ax(xx.pos[0], xx.pos[1], xx.pos[2])
                                  }))).filter((xx => null !== xx.at)).sort(((xx, Ex) => Ex.at.depth - xx.at.depth));
                                Ex.imageSmoothingEnabled = !1;
                                for (const xx of function(xx) {
                                    switch (xx) {
                                      case yH.f.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case yH.f.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case yH.f.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case yH.f.MultiplyAdd:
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
                                  }(Rx.blendMode)) {
                                  Ex.globalCompositeOperation = xx.operation;
                                  for (const {
                                      particle: Kx,
                                      at: rx
                                    }
                                    of Qx) {
                                    const [vx, Bx, ox, fx] = WH(Kx), cx = Math.max(1, Kx.size * rx.scale);
                                    Ex.globalAlpha = xx.usesAlpha ? Math.min(1, Math.max(0, fx)) : 1, bx ? Ex.drawImage(Hx.get(bx, vx, Bx, ox), rx.x - cx / 2, rx.y - cx / 2, cx, cx) : (Ex.fillStyle = `rgb(${255*vx}, ${255*Bx}, ${255*ox})`, Ex.fillRect(rx.x - cx / 2, rx.y - cx / 2, cx, cx))
                                  }
                                }
                                Ex.globalCompositeOperation = "source-over", Ex.globalAlpha = 1
                              };
                              Zx = requestAnimationFrame(dx);
                              const Gx = new IntersectionObserver((xx => {
                                let [Ex] = xx;
                                jx = Ex.isIntersecting
                              }));
                              Gx.observe(xx);
                              const ux = Ex => {
                                  Yx = Ex.clientX, xx.setPointerCapture(Ex.pointerId)
                                },
                                ax = xx => {
                                  null !== Yx && (vx += .01 * (xx.clientX - Yx), Yx = xx.clientX)
                                },
                                Rx = () => {
                                  Yx = null
                                };
                              return xx.addEventListener("pointerdown", ux), xx.addEventListener("pointermove", ax), xx.addEventListener("pointerup", Rx), xx.addEventListener("pointercancel", Rx), () => {
                                cancelAnimationFrame(Zx), Gx.disconnect(), Tx.current = null, xx.removeEventListener("pointerdown", ux), xx.removeEventListener("pointermove", ax), xx.removeEventListener("pointerup", Rx), xx.removeEventListener("pointercancel", Rx)
                              }
                            }), []), (0, Zx.jsx)("canvas", {
                              ref: Bx,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${Ex.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const vr = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            Br = [{
                              mode: yH.f.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: yH.f.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: yH.f.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: yH.f.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: yH.f.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            or = (0, Kx.forwardRef)((function(xx, Ex) {
                              var Hx, rx;
                              let {
                                textures: Bx
                              } = xx;
                              const ox = GK(),
                                fx = (0, Kx.useRef)(null),
                                [cx, Tx] = (0, Kx.useState)(kH),
                                [px, hx] = (0, Kx.useState)("example"),
                                [Px, jx] = (0, Kx.useState)(0),
                                [Sx, dx] = (0, Kx.useState)(!1),
                                ux = xx => {
                                  const Ex = "example" === xx ? kH : UH(xx);
                                  Ex && (Tx(Ex), hx(xx))
                                };
                              (0, Kx.useImperativeHandle)(Ex, (() => ({
                                preview: xx => {
                                  var Ex;
                                  ux(xx), null === (Ex = fx.current) || void 0 === Ex || Ex.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const ax = xx => {
                                  Tx({
                                    ...cx,
                                    ...xx
                                  }), hx(null)
                                },
                                Rx = function(xx, Ex) {
                                  if (null !== Ex) return `${sH}    presetId: "${Ex}",\n${xK}\n})`;
                                  const Hx = xx.velocityGradients.map((xx => `        {\n            timeFraction: ${zH(xx.timeFraction)},\n            factor: ${zH(xx.factor)},\n            factor2: ${zH(xx.factor2)},\n        },`)),
                                    Kx = [`    dir1: ${NH(xx.dir1)},`, `    dir2: ${NH(xx.dir2)},`, xK, `    texture: "${xx.texture}",`, `    minLifeTime: ${zH(xx.minLifeTime)},`, `    maxLifeTime: ${zH(xx.maxLifeTime)},`, `    minEmitPower: ${zH(xx.minEmitPower)},`, `    maxEmitPower: ${zH(xx.maxEmitPower)},`, `    minSize: ${zH(xx.minSize)},`, `    maxSize: ${zH(xx.maxSize)},`, `    manualEmitCount: ${zH(xx.manualEmitCount)},`, `    gravity: ${NH(xx.gravity)},`, `    colorGradients: ${CH(xx.colorGradients,"    ")},`, `    velocityGradients: ${Hx.length>0?`[\n${Hx.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${zH(xx.blendMode)},`];
                                  return void 0 !== xx.hideDist && Kx.push(`    hideDist: ${zH(xx.hideDist)},`), `${sH}${Kx.join("\n")}\n})`
                                }(cx, null === px || "example" === px ? null : px),
                                Ax = Bx.includes(cx.texture) ? Bx : [...Bx, cx.texture];
                              return (0, Zx.jsxs)("section", {
                                ref: fx,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, Zx.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, Zx.jsxs)("div", {
                                    children: [(0, Zx.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, Zx.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, Zx.jsx)(Gx, {
                                    text: Rx,
                                    label: "Copy code"
                                  })]
                                }), (0, Zx.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Zx.jsx)("button", {
                                    type: "button",
                                    className: vx()("DocsVariantChip", {
                                      Active: "example" === px
                                    }),
                                    onClick: () => {
                                      ux("example")
                                    },
                                    children: "Example"
                                  }), vr.filter((xx => null !== UH(xx))).map((xx => (0, Zx.jsx)("button", {
                                    type: "button",
                                    className: vx()("DocsVariantChip", {
                                      Active: px === xx
                                    }),
                                    onClick: () => {
                                      ux(xx)
                                    },
                                    children: xx
                                  }, xx))), (0, Zx.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== px && void 0 !== px ? px : "custom",
                                    "aria-label": "Preset",
                                    onChange: xx => {
                                      ux(xx.target.value)
                                    },
                                    children: [(0, Zx.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === px && (0, Zx.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), lH.c.map((xx => (0, Zx.jsx)("option", {
                                      value: xx,
                                      children: xx
                                    }, xx)))]
                                  })]
                                }), (0, Zx.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Zx.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Zx.jsx)(rr, {
                                      opts: cx,
                                      textureUrl: null !== (Hx = null === ox || void 0 === ox ? void 0 : ox.getParticleTextureUrl(cx.texture)) && void 0 !== Hx ? Hx : null,
                                      burst: Px,
                                      paused: Sx
                                    }), (0, Zx.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Zx.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          jx(Px + 1)
                                        },
                                        children: [(0, Zx.jsx)(Yx, {
                                          name: "replay"
                                        }), (0, Zx.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Zx.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": Sx,
                                        onClick: () => {
                                          dx(!Sx)
                                        },
                                        children: [(0, Zx.jsx)(Yx, {
                                          name: Sx ? "play" : "pause"
                                        }), (0, Zx.jsx)("span", {
                                          children: Sx ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, Zx.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, Zx.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Zx.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, Zx.jsx)("span", {
                                          children: "Texture"
                                        }), (0, Zx.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: cx.texture
                                        })]
                                      }), (0, Zx.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: Ax.map((xx => {
                                          var Ex;
                                          const Hx = null !== (Ex = null === ox || void 0 === ox ? void 0 : ox.getParticleTextureUrl(xx)) && void 0 !== Ex ? Ex : null;
                                          return (0, Zx.jsx)("button", {
                                            type: "button",
                                            className: vx()("DocsParticleTexture", {
                                              Active: cx.texture === xx
                                            }),
                                            title: xx,
                                            "aria-label": xx,
                                            "aria-pressed": cx.texture === xx,
                                            onClick: () => {
                                              ax({
                                                texture: xx
                                              })
                                            },
                                            children: Hx ? (0, Zx.jsx)("img", {
                                              src: Hx,
                                              alt: ""
                                            }) : (0, Zx.jsx)(Yx, {
                                              name: "image"
                                            })
                                          }, xx)
                                        }))
                                      })]
                                    }), (0, Zx.jsx)(CK, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: cx.manualEmitCount,
                                      onChange: xx => {
                                        ax({
                                          manualEmitCount: xx
                                        })
                                      }
                                    }), (0, Zx.jsx)(NK, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: cx.minLifeTime,
                                      high: cx.maxLifeTime,
                                      onChange: (xx, Ex) => {
                                        ax({
                                          minLifeTime: xx,
                                          maxLifeTime: Ex
                                        })
                                      }
                                    }), (0, Zx.jsx)(NK, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: cx.minEmitPower,
                                      high: cx.maxEmitPower,
                                      onChange: (xx, Ex) => {
                                        ax({
                                          minEmitPower: xx,
                                          maxEmitPower: Ex
                                        })
                                      }
                                    }), (0, Zx.jsx)(NK, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: cx.minSize,
                                      high: cx.maxSize,
                                      onChange: (xx, Ex) => {
                                        ax({
                                          minSize: xx,
                                          maxSize: Ex
                                        })
                                      }
                                    }), (0, Zx.jsx)(CK, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (rx = cx.gravity[1]) && void 0 !== rx ? rx : 0,
                                      onChange: xx => {
                                        var Ex, Hx;
                                        ax({
                                          gravity: [null !== (Ex = cx.gravity[0]) && void 0 !== Ex ? Ex : 0, xx, null !== (Hx = cx.gravity[2]) && void 0 !== Hx ? Hx : 0]
                                        })
                                      }
                                    }), (0, Zx.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Zx.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, Zx.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, Zx.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: cx.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: xx => {
                                          ax({
                                            blendMode: Number(xx.target.value)
                                          })
                                        },
                                        children: Br.map((xx => {
                                          let {
                                            mode: Ex,
                                            label: Hx
                                          } = xx;
                                          return (0, Zx.jsx)("option", {
                                            value: Ex,
                                            children: Hx
                                          }, Ex)
                                        }))
                                      })]
                                    }), (0, Zx.jsx)(sK, {
                                      opts: cx,
                                      onChange: xx => {
                                        ax({
                                          colorGradients: xx
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Zx.jsx)(tx, {
                                  code: Rx,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var fr = Hx(7195),
                            cr = Hx(2395);

                          function Tr(xx, Ex) {
                            return xx ? fr.e.includes(Ex) ? xx.getIngameIconUrl(Ex) : xx.getItemIconUrl(Ex) : null
                          }

                          function pr(xx) {
                            var Ex, Hx, Kx;
                            let {
                              part: rx,
                              assets: Bx
                            } = xx;
                            const ox = Tr(Bx, rx.icon),
                              fx = null !== (Ex = null === (Hx = rx.style) || void 0 === Hx ? void 0 : Hx.fontSize) && void 0 !== Ex ? Ex : "1.8em",
                              cx = (0, lE._b)(rx.style);
                            return (0, Zx.jsxs)("span", {
                              className: vx()("DocsBloxdTextIcon", {
                                Missing: !ox
                              }),
                              style: {
                                width: fx,
                                height: fx,
                                opacity: null === (Kx = rx.style) || void 0 === Kx ? void 0 : Kx.opacity
                              },
                              title: ox ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [ox && cx && (0, Zx.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: cx,
                                  maskImage: `url("${ox}")`,
                                  WebkitMaskImage: `url("${ox}")`
                                }
                              }), ox ? (0, Zx.jsx)("img", {
                                src: ox,
                                alt: "",
                                className: vx()({
                                  Tinted: cx
                                })
                              }) : (0, Zx.jsx)(Yx, {
                                name: "image"
                              })]
                            })
                          }

                          function hr(xx) {
                            let {
                              parts: Ex,
                              className: Hx
                            } = xx;
                            const Kx = GK(),
                              rx = [];
                            let Bx = [];
                            const ox = xx => {
                              Bx.length > 0 && (rx.push((0, Zx.jsx)(cr.c, {
                                text: Bx
                              }, `run-${xx}`)), Bx = [])
                            };
                            return Ex.forEach(((xx, Ex) => {
                              "icon" !== JE(xx) || UE(xx.icon) ? Bx.push(xx) : (ox(Ex), rx.push((0, Zx.jsx)(pr, {
                                part: xx,
                                assets: Kx
                              }, `icon-${Ex}`)))
                            })), ox(Ex.length), (0, Zx.jsx)("div", {
                              className: vx()("DocsStyledTextPreview", Hx),
                              children: rx
                            })
                          }
                          const Pr = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let Zr = null;

                          function jr(xx) {
                            if (Zr ??= document.createElement("canvas").getContext("2d"), !Zr) return "#000000";
                            Zr.fillStyle = "#000000", Zr.fillStyle = xx;
                            const Ex = Zr.fillStyle;
                            return Ex.startsWith("#") ? Ex : "#000000"
                          }

                          function Yr(xx) {
                            let {
                              value: Ex,
                              label: Hx,
                              onChange: Kx
                            } = xx;
                            return (0, Zx.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Zx.jsx)("input", {
                                type: "color",
                                value: jr(Ex),
                                "aria-label": `${Hx} picker`,
                                onChange: xx => {
                                  Kx(xx.target.value)
                                }
                              }), (0, Zx.jsx)("input", {
                                type: "text",
                                value: Ex,
                                placeholder: "#ffb914 or gold",
                                "aria-label": Hx,
                                spellCheck: !1,
                                onChange: xx => {
                                  Kx(xx.target.value)
                                }
                              })]
                            })
                          }

                          function Sr(xx) {
                            let {
                              value: Ex,
                              fontAwesomeIcons: Hx,
                              onChange: rx
                            } = xx;
                            const Bx = GK(),
                              [ox, fx] = (0, Kx.useState)(UE(Ex) ? "fontAwesome" : "bloxd"),
                              [cx, Tx] = (0, Kx.useState)(""),
                              px = cx.trim().toLowerCase(),
                              hx = "bloxd" === ox ? fr.e : Hx,
                              Px = px ? hx.filter((xx => xx.toLowerCase().includes(px))) : hx;
                            return (0, Zx.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Zx.jsx)("input", {
                                type: "text",
                                value: Ex,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: xx => {
                                  rx(xx.target.value)
                                }
                              }), (0, Zx.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, Zx.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((xx => (0, Zx.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": ox === xx,
                                    className: vx()("DocsVariantChip", {
                                      Active: ox === xx
                                    }),
                                    onClick: () => {
                                      fx(xx)
                                    },
                                    children: "bloxd" === xx ? `Bloxd icons (${fr.e.length})` : `Font Awesome (${Hx.length})`
                                  }, xx))), (0, Zx.jsx)("input", {
                                    type: "search",
                                    value: cx,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: xx => {
                                      Tx(xx.target.value)
                                    }
                                  })
                                ]
                              }), (0, Zx.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [Px.map((xx => {
                                  const Hx = "bloxd" === ox ? Tr(Bx, xx) : null;
                                  return (0, Zx.jsx)("button", {
                                    type: "button",
                                    title: xx,
                                    "aria-label": xx,
                                    "aria-pressed": xx === Ex,
                                    className: vx()("DocsIconPickerOption", {
                                      Active: xx === Ex
                                    }),
                                    onClick: () => {
                                      rx(xx)
                                    },
                                    children: "fontAwesome" === ox ? (0, Zx.jsx)(uH.c, {
                                      name: xx
                                    }) : Hx ? (0, Zx.jsx)("img", {
                                      src: Hx,
                                      alt: ""
                                    }) : (0, Zx.jsx)(Yx, {
                                      name: "image"
                                    })
                                  }, xx)
                                })), 0 === Px.length && (0, Zx.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", cx, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function dr(xx) {
                            let {
                              property: Ex,
                              value: Hx,
                              fontAwesomeIcons: Kx,
                              onChange: rx
                            } = xx;
                            const {
                              field: vx,
                              label: Bx
                            } = Ex, ox = xx => "" !== xx || Ex.isRequired ? xx : void 0;
                            switch (vx.kind) {
                              case "text":
                                return vx.multiline ? (0, Zx.jsx)("textarea", {
                                  value: String(null !== Hx && void 0 !== Hx ? Hx : ""),
                                  rows: 2,
                                  "aria-label": Bx,
                                  onChange: xx => {
                                    rx(xx.target.value)
                                  }
                                }) : (0, Zx.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Hx && void 0 !== Hx ? Hx : ""),
                                  "aria-label": Bx,
                                  onChange: xx => {
                                    rx(ox(xx.target.value))
                                  }
                                });
                              case "size":
                                return (0, Zx.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Hx && void 0 !== Hx ? Hx : ""),
                                  placeholder: Ex.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": Bx,
                                  spellCheck: !1,
                                  onChange: xx => {
                                    rx(ox(xx.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Zx.jsx)(Yr, {
                                  value: String(null !== Hx && void 0 !== Hx ? Hx : ""),
                                  label: Bx,
                                  onChange: xx => {
                                    rx(ox(xx))
                                  }
                                });
                              case "colours": {
                                const xx = Array.isArray(Hx) ? Hx : [],
                                  Ex = xx => {
                                    rx(xx.length > 0 ? xx : void 0)
                                  };
                                return (0, Zx.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [xx.map(((Hx, Kx) => (0, Zx.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Zx.jsx)(Yr, {
                                      value: Hx,
                                      label: `${Bx} ${Kx+1}`,
                                      onChange: Hx => {
                                        Ex(xx.map(((xx, Ex) => Ex === Kx ? Hx : xx)))
                                      }
                                    }), (0, Zx.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${Kx+1}`,
                                      onClick: () => {
                                        Ex(xx.filter(((xx, Ex) => Ex !== Kx)))
                                      },
                                      children: (0, Zx.jsx)(Yx, {
                                        name: "cross"
                                      })
                                    })]
                                  }, Kx))), (0, Zx.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var Hx;
                                      Ex([...xx, null !== (Hx = xx.at(-1)) && void 0 !== Hx ? Hx : "#ffffff"])
                                    },
                                    children: [(0, Zx.jsx)(Yx, {
                                      name: "plus"
                                    }), 0 === xx.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var fx;
                                const xx = "number" === typeof Hx ? Hx : Number(null !== (fx = Ex.defaultText) && void 0 !== fx ? fx : 0);
                                return (0, Zx.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Zx.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: xx,
                                    "aria-label": Bx,
                                    onChange: xx => {
                                      rx(Number(xx.target.value))
                                    }
                                  }), (0, Zx.jsx)("output", {
                                    children: xx.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Zx.jsxs)("select", {
                                  value: String(null !== Hx && void 0 !== Hx ? Hx : ""),
                                  "aria-label": Bx,
                                  onChange: xx => {
                                    rx(ox(xx.target.value))
                                  },
                                  children: [!Ex.isRequired && (0, Zx.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", Ex.defaultText, ")"]
                                  }), vx.options.map((xx => (0, Zx.jsx)("option", {
                                    value: xx,
                                    children: xx
                                  }, xx)))]
                                });
                              case "icon":
                                return (0, Zx.jsx)(Sr, {
                                  value: String(null !== Hx && void 0 !== Hx ? Hx : ""),
                                  fontAwesomeIcons: Kx,
                                  onChange: rx
                                })
                            }
                          }

                          function Gr(xx) {
                            let Ex;
                            try {
                              Ex = JSON.parse(xx)
                            } catch (Hx) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${Hx.message}`
                              }
                            }
                            return HH(Ex) ? {
                              part: Ex,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function ur(xx) {
                            let {
                              parts: Ex,
                              index: Hx,
                              fontAwesomeIcons: rx,
                              onChange: vx,
                              pI: Bx,
                              onClose: ox
                            } = xx;
                            const fx = (0, Kx.useContext)(jE),
                              Tx = (0, Kx.useRef)(null),
                              px = Ex[Hx],
                              hx = JE(px),
                              [Px, jx] = (0, Kx.useState)((() => JSON.stringify(px, null, 2))),
                              Sx = (0, Kx.useMemo)((() => "other" === hx ? Gr(Px).error : null), [hx, Px]);
                            (0, Kx.useEffect)((() => {
                              var xx;
                              null === (xx = Tx.current) || void 0 === xx || xx.focus()
                            }), []);
                            const dx = (0, Zx.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: xx => {
                                xx.target === xx.currentTarget && ox()
                              },
                              children: (0, Zx.jsxs)("div", {
                                ref: Tx,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${Hx+1}: ${kE[hx]}`,
                                tabIndex: -1,
                                onKeyDown: xx => {
                                  "Escape" === xx.key ? (xx.stopPropagation(), ox()) : "Tab" === xx.key && Tx.current && function(xx, Ex) {
                                    const Hx = Array.from(xx.querySelectorAll(PE.b)),
                                      Kx = Hx[0],
                                      rx = Hx.at(-1);
                                    if (!Kx || !rx) return;
                                    const vx = document.activeElement;
                                    !Ex.shiftKey || vx !== Kx && vx !== xx ? Ex.shiftKey || vx !== rx || (Ex.preventDefault(), Kx.focus()) : (Ex.preventDefault(), rx.focus())
                                  }(Tx.current, xx)
                                },
                                children: [(0, Zx.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Zx.jsxs)("div", {
                                    children: [(0, Zx.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", Hx + 1]
                                    }), (0, Zx.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: kE[hx]
                                    })]
                                  }), (0, Zx.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: ox,
                                    children: (0, Zx.jsx)(Yx, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Zx.jsx)(hr, {
                                  parts: Ex,
                                  className: "DocsTextDialogPreview"
                                }), (0, Zx.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === hx ? (0, Zx.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Zx.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Zx.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: Px,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: xx => {
                                        jx(xx.target.value);
                                        const Ex = Gr(xx.target.value);
                                        null !== Ex.part && vx(Ex.part)
                                      }
                                    }), Sx && (0, Zx.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: Sx
                                    })]
                                  }) : mE[hx].map((xx => {
                                    const Ex = OE(px, xx.path),
                                      Hx = xx.isRequired ? JSON.stringify(iE(px, xx.path)) === JSON.stringify(px) : void 0 === Ex;
                                    return (0, Zx.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Zx.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Zx.jsx)("span", {
                                          children: xx.label
                                        }), (0, Zx.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: Hx,
                                          "aria-label": `Reset ${xx.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            vx(iE(px, xx.path))
                                          },
                                          children: [(0, Zx.jsx)(Yx, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Zx.jsx)(dr, {
                                        property: xx,
                                        value: Ex,
                                        fontAwesomeIcons: rx,
                                        onChange: Ex => {
                                          vx(WE(px, xx.path, Ex))
                                        }
                                      }), !xx.isRequired && (0, Zx.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", xx.defaultText]
                                      })]
                                    }, xx.path.join("."))
                                  }))
                                }), (0, Zx.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, Zx.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: Bx,
                                    children: [(0, Zx.jsx)(Yx, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Zx.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: ox,
                                    children: "Done"
                                  })]
                                }), (0, Zx.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: Pr.map((xx => (0, Zx.jsx)("option", {
                                    value: xx
                                  }, xx)))
                                })]
                              })
                            });
                            return fx ? (0, cx.createPortal)(dx, fx) : dx
                          }
                          const ar = [{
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
                            Rr = Object.keys(ME);

                          function tr(xx) {
                            let {
                              fontAwesomeIcons: Ex
                            } = xx;
                            const [Hx, rx] = (0, Kx.useState)(ar[0].parts), [Bx, ox] = (0, Kx.useState)((() => sE(ar[0].parts))), [fx, cx] = (0, Kx.useState)(null), [Tx, px] = (0, Kx.useState)(!1), [hx, Px] = (0, Kx.useState)(null), [jx, Sx] = (0, Kx.useState)(!1), [dx, Gx] = (0, Kx.useState)(null), ux = (0, Kx.useRef)(null), ax = sE(Hx);
                            (0, Kx.useLayoutEffect)((() => {
                              var xx;
                              if (!dx) return;
                              const Ex = xx => {
                                  var Ex;
                                  return null === (Ex = ux.current) || void 0 === Ex ? void 0 : Ex.querySelector(`[data-focus-key="${xx}"]`)
                                },
                                Hx = Ex(dx.key);
                              null === (xx = Hx && !Hx.disabled ? Hx : Ex(dx.fallback)) || void 0 === xx || xx.focus(), Gx(null)
                            }), [dx]);
                            const Rx = xx => {
                                rx(xx), ox(sE(xx)), cx(null)
                              },
                              Ax = xx => {
                                Rx(Hx.filter(((Ex, Hx) => Hx !== xx))), Gx({
                                  key: `edit-${Math.min(xx,Hx.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              bx = (xx, Ex) => {
                                const Kx = [...Hx],
                                  [rx] = Kx.splice(xx, 1);
                                Kx.splice(xx + Ex, 0, rx), Rx(Kx);
                                Gx({
                                  key: `${Ex<0?"up":"down"}-${xx+Ex}`,
                                  fallback: `edit-${xx+Ex}`
                                })
                              };
                            return (0, Zx.jsxs)("section", {
                              ref: ux,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, Zx.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, Zx.jsxs)("div", {
                                  children: [(0, Zx.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, Zx.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, Zx.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: ar.map((xx => (0, Zx.jsx)("button", {
                                  type: "button",
                                  className: vx()("DocsVariantChip", {
                                    Active: ax === sE(xx.parts)
                                  }),
                                  onClick: () => {
                                    Rx(xx.parts)
                                  },
                                  children: xx.label
                                }, xx.label)))
                              }), (0, Zx.jsx)(hr, {
                                parts: Hx,
                                className: "DocsTextEditorPreview"
                              }), (0, Zx.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, Zx.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Zx.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, Zx.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [Hx.map(((xx, Ex) => {
                                      const Kx = JE(xx);
                                      return (0, Zx.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Zx.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${Ex}`,
                                          "aria-label": `Edit part ${Ex+1}, ${kE[Kx]}`,
                                          onClick: () => {
                                            Px(Ex)
                                          },
                                          children: [(0, Zx.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: kE[Kx]
                                          }), (0, Zx.jsx)(hr, {
                                            parts: [xx],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== Kx && (0, Zx.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: zE(xx)
                                          })]
                                        }), (0, Zx.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Zx.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Ex+1} up`,
                                            "data-focus-key": `up-${Ex}`,
                                            disabled: 0 === Ex,
                                            onClick: () => {
                                              bx(Ex, -1)
                                            },
                                            children: (0, Zx.jsx)(Yx, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Zx.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Ex+1} down`,
                                            "data-focus-key": `down-${Ex}`,
                                            disabled: Ex === Hx.length - 1,
                                            onClick: () => {
                                              bx(Ex, 1)
                                            },
                                            children: (0, Zx.jsx)(Yx, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Zx.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${Ex+1}`,
                                            onClick: () => {
                                              Ax(Ex)
                                            },
                                            children: (0, Zx.jsx)(Yx, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, Ex)
                                    })), 0 === Hx.length && (0, Zx.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Zx.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: xx => {
                                      "Escape" === xx.key && jx && (xx.stopPropagation(), Sx(!1), Gx({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Zx.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": jx,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        Sx(!jx)
                                      },
                                      children: [(0, Zx.jsx)(Yx, {
                                        name: "plus"
                                      }), "Add a part", (0, Zx.jsx)(Yx, {
                                        name: jx ? "chevron-up" : "chevron-down"
                                      })]
                                    }), jx && (0, Zx.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Rr.map((xx => (0, Zx.jsx)("li", {
                                        children: (0, Zx.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (xx => {
                                              Rx([...Hx, ME[xx]]), Sx(!1), Px(Hx.length)
                                            })(xx)
                                          },
                                          children: kE[xx]
                                        })
                                      }, xx)))
                                    })]
                                  })]
                                }), (0, Zx.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Zx.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, Zx.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Tx,
                                      onClick: () => {
                                        px(!Tx)
                                      },
                                      children: [(0, Zx.jsx)(Yx, {
                                        name: Tx ? "check" : "pencil"
                                      }), Tx ? "Done" : "Edit"]
                                    })]
                                  }), Tx ? (0, Zx.jsxs)(Zx.Fragment, {
                                    children: [(0, Zx.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: Bx,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: xx => {
                                        ox(xx.target.value);
                                        const Ex = KH(xx.target.value);
                                        cx(Ex.error), Ex.parts && rx(Ex.parts)
                                      }
                                    }), fx && (0, Zx.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: fx
                                    })]
                                  }) : (0, Zx.jsx)(tx, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${ax})`
                                  })]
                                })]
                              }), null !== hx && hx < Hx.length && (0, Zx.jsx)(ur, {
                                parts: Hx,
                                index: hx,
                                fontAwesomeIcons: Ex,
                                onChange: xx => {
                                  ((xx, Ex) => {
                                    Rx(Hx.map(((Hx, Kx) => Kx === xx ? Ex : Hx)))
                                  })(hx, xx)
                                },
                                pI: () => {
                                  Ax(hx), Px(null)
                                },
                                onClose: () => {
                                  Px(null), Gx({
                                    key: `edit-${hx}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Ar = Hx(7218),
                            br = Hx(7198),
                            Qr = Hx(7210),
                            nr = Hx(7227),
                            wr = Hx(6256);
                          const Dr = 40,
                            Fr = 800,
                            Xr = 150,
                            qr = 8e3,
                            gr = 2e3;

                          function Vr(xx, Ex) {
                            return 12 * Math.log2(Ex / xx)
                          }

                          function Ir(xx, Ex) {
                            return Math.round(xx * 2 ** (Ex / 12) * 10) / 10
                          }

                          function lr(xx) {
                            return `${xx} ms`
                          }

                          function yr(xx) {
                            return `${xx} st`
                          }
                          const Ur = [{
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

                          function kr(xx) {
                            let {
                              synth: Ex,
                              onChange: Hx
                            } = xx;
                            const Kx = (0, Ar.j)(Ex);
                            return (0, Zx.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, Zx.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Zx.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, Zx.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, Zx.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, Zx.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, Zx.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Ar.e.map((xx => (0, Zx.jsx)("button", {
                                      type: "button",
                                      className: vx()("DocsVariantChip", {
                                        Active: Ex.waveform === xx
                                      }),
                                      "aria-pressed": Ex.waveform === xx,
                                      onClick: () => {
                                        Hx({
                                          waveform: xx
                                        })
                                      },
                                      children: xx
                                    }, xx)))
                                  })]
                                }), (0, Zx.jsx)(CK, {
                                  label: "Pitch",
                                  min: 0,
                                  max: Vr(Dr, Fr),
                                  step: .1,
                                  value: Vr(Dr, Ex.pitchHz),
                                  format: () => `${Ex.pitchHz} Hz`,
                                  onChange: xx => {
                                    Hx({
                                      pitchHz: Ir(Dr, xx)
                                    })
                                  }
                                }), (0, Zx.jsx)(CK, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: Ex.syllableMs,
                                  format: lr,
                                  onChange: xx => {
                                    Hx({
                                      syllableMs: xx
                                    })
                                  }
                                }), (0, Zx.jsx)(CK, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: Ex.volume,
                                  onChange: xx => {
                                    Hx({
                                      volume: xx
                                    })
                                  }
                                })]
                              }), (0, Zx.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Zx.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Zx.jsx)(CK, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: Ex.durationMs,
                                  format: lr,
                                  onChange: xx => {
                                    Hx({
                                      durationMs: xx
                                    })
                                  }
                                }), (0, Zx.jsx)(CK, {
                                  label: "Fade in",
                                  min: 0,
                                  max: Kx.durationMs,
                                  step: 1,
                                  value: Kx.attackMs,
                                  format: lr,
                                  onChange: xx => {
                                    Hx({
                                      attackMs: xx
                                    })
                                  }
                                }), (0, Zx.jsx)(CK, {
                                  label: "Fade out",
                                  min: 0,
                                  max: Kx.durationMs - Kx.attackMs,
                                  step: 1,
                                  value: Kx.releaseMs,
                                  format: lr,
                                  onChange: xx => {
                                    Hx({
                                      releaseMs: xx
                                    })
                                  }
                                }), (0, Zx.jsx)(CK, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: Ex.glideSemitones,
                                  format: yr,
                                  onChange: xx => {
                                    Hx({
                                      glideSemitones: xx
                                    })
                                  }
                                }), (0, Zx.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Zx.jsx)(wr.d, {
                                    checked: null !== Ex.lowpassHz,
                                    onChange: xx => {
                                      Hx({
                                        lowpassHz: xx.target.checked ? gr : null
                                      })
                                    }
                                  }), (0, Zx.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== Ex.lowpassHz && (0, Zx.jsx)(CK, {
                                  label: "Filter",
                                  min: 0,
                                  max: Vr(Xr, qr),
                                  step: .1,
                                  value: Vr(Xr, Ex.lowpassHz),
                                  format: () => `${Ex.lowpassHz} Hz`,
                                  onChange: xx => {
                                    Hx({
                                      lowpassHz: Ir(Xr, xx)
                                    })
                                  }
                                })]
                              }), (0, Zx.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Zx.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Ur.map((xx => {
                                  let {
                                    key: Kx,
                                    label: rx,
                                    max: vx
                                  } = xx;
                                  return (0, Zx.jsx)(CK, {
                                    label: rx,
                                    min: 0,
                                    max: vx,
                                    step: .1,
                                    value: Ex.intonation[Kx],
                                    format: yr,
                                    onChange: xx => {
                                      Hx({
                                        intonation: {
                                          ...Ex.intonation,
                                          [Kx]: xx
                                        }
                                      })
                                    }
                                  }, Kx)
                                }))]
                              })]
                            })
                          }
                          const Mr = Object.keys(Ar.i),
                            Jr = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function er(xx) {
                            var Ex;
                            const Hx = JSON.stringify((0, Ar.j)(xx));
                            return null !== (Ex = Mr.find((xx => JSON.stringify((0, Ar.j)(Ar.i[xx])) === Hx))) && void 0 !== Ex ? Ex : null
                          }

                          function mr(xx) {
                            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof xx || null === xx) return JSON.stringify(xx);
                            return `{\n${Object.entries(xx).map((xx=>{let[Hx,Kx]=xx;return`${Ex}    ${Hx}: ${mr(Kx,`${Ex}    `)},`})).join("\n")}\n${Ex}}`
                          }

                          function Lr(xx, Ex, Hx) {
                            const Kx = er(xx),
                              rx = [`    line: ${JSON.stringify(Ex)},`];
                            return Hx && rx.push(`    speakerName: ${JSON.stringify(Hx)},`), rx.push("    voice,"), `const voice = ${Kx?JSON.stringify(Kx):mr((0,Ar.j)(xx))}\n\napi.setClientOption(playerId, "dialogue", {\n${rx.join("\n")}\n})`
                          }
                          const Or = 400,
                            Wr = 90;
                          let ir = null;

                          function zr(xx, Ex, Hx) {
                            return ir ??= new AudioContext, ir.resume(), (0, nr.d)(ir, ir.destination, xx, Ex, Hx, (() => {}))
                          }

                          function Nr() {
                            const [xx, Ex] = (0, Kx.useState)(Ar.i.regular), [Hx, rx] = (0, Kx.useState)(Jr[0]), [Bx, ox] = (0, Kx.useState)("Innkeeper"), [fx, cx] = (0, Kx.useState)(0), Tx = TK((xx => xx.volume)), px = (0, Kx.useRef)(null), hx = (0, Kx.useRef)(0), Px = (0, Kx.useRef)(0), jx = () => {
                              var xx;
                              null === (xx = px.current) || void 0 === xx || xx.call(px), px.current = null
                            };
                            (0, Kx.useEffect)((() => () => {
                              var xx;
                              null === (xx = px.current) || void 0 === xx || xx.call(px), window.clearTimeout(hx.current)
                            }), []);
                            const Sx = (0, Kx.useMemo)((() => ({
                                line: Hx,
                                speakerName: Bx || void 0,
                                voice: xx
                              })), [Hx, Bx, xx]),
                              dx = (0, Kx.useRef)(Sx);
                            dx.current = Sx;
                            const ux = er(xx),
                              ax = xx => {
                                window.clearTimeout(hx.current), jx();
                                const {
                                  plan: Ex,
                                  synth: Hx
                                } = (0, Qr.f)(xx);
                                Hx && (px.current = zr(Hx, Ex.blips, Tx)), cx((xx => xx + 1))
                              },
                              Rx = Lr(xx, Hx, Bx);
                            return (0, Zx.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, Zx.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, Zx.jsxs)("div", {
                                  children: [(0, Zx.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, Zx.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, Zx.jsx)(Gx, {
                                  text: Rx,
                                  label: "Copy code"
                                })]
                              }), (0, Zx.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Mr.map((xx => (0, Zx.jsx)("button", {
                                  type: "button",
                                  className: vx()("DocsVariantChip", {
                                    Active: ux === xx
                                  }),
                                  "aria-pressed": ux === xx,
                                  onClick: () => {
                                    (xx => {
                                      const Hx = Ar.i[xx];
                                      Ex(Hx), ax({
                                        ...Sx,
                                        voice: Hx
                                      })
                                    })(xx)
                                  },
                                  children: xx
                                }, xx))), !ux && (0, Zx.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Zx.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Zx.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Zx.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Zx.jsx)(br.c, {
                                      display: Sx
                                    }, fx)
                                  }), (0, Zx.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: xx => {
                                      xx.preventDefault(), ax(Sx)
                                    },
                                    children: [(0, Zx.jsx)("input", {
                                      value: Hx,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: xx => {
                                        rx(xx.target.value)
                                      }
                                    }), (0, Zx.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Zx.jsx)(Yx, {
                                        name: "play"
                                      }), (0, Zx.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Zx.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Jr.map((xx => (0, Zx.jsx)("button", {
                                      type: "button",
                                      className: vx()("DocsVariantChip", {
                                        Active: Hx === xx
                                      }),
                                      onClick: () => {
                                        var Ex;
                                        rx(Ex = xx), ax({
                                          ...Sx,
                                          line: Ex
                                        })
                                      },
                                      children: xx
                                    }, xx)))
                                  }), (0, Zx.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Zx.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Zx.jsx)("input", {
                                      value: Bx,
                                      placeholder: "No name",
                                      onChange: xx => {
                                        ox(xx.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Zx.jsx)(kr, {
                                  synth: xx,
                                  onChange: Hx => {
                                    const Kx = {
                                      ...xx,
                                      ...Hx
                                    };
                                    Ex(Kx);
                                    const rx = {
                                        ...Sx,
                                        voice: Kx
                                      },
                                      vx = performance.now();
                                    if (vx - Px.current >= Wr) {
                                      Px.current = vx, jx();
                                      const xx = (0, Qr.f)(rx).plan.blips[0];
                                      xx && (px.current = zr((0, Ar.j)(Kx), [{
                                        ...xx,
                                        atMs: 0
                                      }], Tx))
                                    }
                                    window.clearTimeout(hx.current), hx.current = window.setTimeout((() => {
                                      ax(dx.current)
                                    }), Or)
                                  }
                                })]
                              }), (0, Zx.jsx)(tx, {
                                code: Rx,
                                lang: "ts"
                              })]
                            })
                          }
                          var Cr = Hx(7250);
                          const sr = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            xv = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Ev = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${xv}`, "g"), Cr.p],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, Cr.p]
                            ];

                          function Hv(xx) {
                            return `${xx.pageId}#${xx.anchor}`
                          }
                          let Kv, rv, vv;

                          function Bv(xx) {
                            const Ex = (0, Ax.g)(xx),
                              Hx = new Set;
                            for (const [, , Kx] of Ex.matchAll(Ax.b)) {
                              const xx = Kx.startsWith("#") ? Jx(Kx) : null,
                                Ex = xx ? Hv({
                                  pageId: xx.page.id,
                                  anchor: xx.anchor
                                }) : null;
                              null !== Ex && (Kv || (Kv = new Set(Ix.flatMap((xx => wx(xx.layout) ? kx(xx).sections.map((Ex => Hv({
                                pageId: xx.id,
                                anchor: Ex.heading.anchor
                              }))) : [])))), Kv).has(Ex) && Hx.add(Ex)
                            }
                            for (const [, , Kx] of Ex.matchAll(sr)) {
                              const xx = hE(Kx);
                              xx && Hx.add(Hv(xx))
                            }
                            return Hx
                          }

                          function ov(xx, Ex) {
                            const Hx = new Set,
                              Kx = function(xx) {
                                return xx.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(xx);
                            for (const [, rx] of Kx.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) Hx.add(rx);
                            for (const [rx, vx] of Ev)
                              for (const [, xx] of(0, Cr.f)(Kx, rx, vx)) Ex.has(xx) && Hx.add(xx);
                            return Hx
                          }

                          function fv(xx, Ex, Hx, Kx) {
                            const rx = xx.get(Ex);
                            rx ? !Kx && rx.some((xx => xx.pageId === Hx.pageId)) || rx.push(Hx) : xx.set(Ex, [Hx])
                          }
                          const cv = /^[A-Za-z_$][\w$]*$/;

                          function Tv(xx) {
                            return cv.test(xx.name) ? xx.name : "options"
                          }

                          function pv(xx, Ex) {
                            const Hx = xx.params.map(Tv).join(", ");
                            return Ex ? `${xx.name} = (${Hx}) => {\n\t\n}` : `api.${xx.name}(${Hx})`
                          }

                          function hv(xx) {
                            let {
                              method: Ex,
                              isCallback: Hx
                            } = xx;
                            return (0, Zx.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Zx.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [Hx ? (0, Zx.jsxs)(Zx.Fragment, {
                                  children: [(0, Zx.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Ex.name
                                  }), (0, Zx.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, Zx.jsxs)(Zx.Fragment, {
                                  children: [(0, Zx.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, Zx.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Ex.name
                                  }), (0, Zx.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), Ex.params.map(((xx, Hx) => (0, Zx.jsxs)(Kx.Fragment, {
                                  children: [Hx > 0 && (0, Zx.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Zx.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${Ex.name}-${Tv(xx)}`,
                                    children: xx.name
                                  })]
                                }, xx.name))), (0, Zx.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: Hx ? ") => " : ")"
                                }), Hx && !Ex.returns && (0, Zx.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), Ex.returns && Ex.returns.type && (0, Zx.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!Hx && (0, Zx.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Zx.jsx)(QE, {
                                  type: Ex.returns.type
                                })]
                              })]
                            })
                          }

                          function Pv(xx) {
                            let {
                              title: Ex,
                              references: Hx
                            } = xx;
                            const rx = (0, Kx.useContext)(ZE);
                            return (0, Zx.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Zx.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: Ex
                              }), Hx.map((xx => (0, Zx.jsx)(Bx.e, {
                                to: mx(rx, yx(xx.pageId), xx.anchor),
                                children: xx.label
                              }, `${xx.pageId}#${xx.anchor}`)))]
                            })
                          }

                          function Zv(xx) {
                            var Ex, Hx;
                            let {
                              pageId: Kx,
                              anchor: rx
                            } = xx;
                            const vx = Hv({
                                pageId: Kx,
                                anchor: rx
                              }),
                              Bx = null !== (Ex = function() {
                                if (!vv) {
                                  vv = new Map;
                                  const Kx = new Set(Ix.filter((xx => "callbacks" === xx.layout)).flatMap((xx => kx(xx).sections.map((xx => xx.heading.text)))));
                                  for (const rx of Ix)
                                    if ("article" === rx.layout || "snippets" === rx.layout)
                                      for (const vx of (0, Ax.o)(kx(rx)))
                                        for (const {
                                            code: Bx
                                          }
                                          of(0, Ax.h)(vx.blocks))
                                          for (const ox of ov(Bx, Kx)) {
                                            const Kx = pE().get(ox);
                                            if (Kx) {
                                              var xx, Ex, Hx;
                                              const Bx = {
                                                pageId: rx.id,
                                                anchor: null !== (xx = null === (Ex = vx.heading) || void 0 === Ex ? void 0 : Ex.anchor) && void 0 !== xx ? xx : "",
                                                label: null !== (Hx = rx.navTitle) && void 0 !== Hx ? Hx : rx.title
                                              };
                                              fv(vv, Hv(Kx), Bx, !1)
                                            }
                                          }
                                }
                                return vv
                              }().get(vx)) && void 0 !== Ex ? Ex : [],
                              ox = null !== (Hx = function() {
                                if (!rv) {
                                  rv = new Map;
                                  const xx = yx("changelog");
                                  for (const Ex of kx(xx).sections) {
                                    const Hx = new Set(Ex.blocks.flatMap((xx => [...Bv(xx)])));
                                    for (const Kx of Hx) {
                                      const Hx = {
                                        pageId: xx.id,
                                        anchor: Ex.heading.anchor,
                                        label: Ex.heading.text
                                      };
                                      fv(rv, Kx, Hx, !0)
                                    }
                                  }
                                }
                                return rv
                              }().get(vx)) && void 0 !== Hx ? Hx : [];
                            return 0 === Bx.length && 0 === ox.length ? null : (0, Zx.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [Bx.length > 0 && (0, Zx.jsx)(Pv, {
                                title: "Used in",
                                references: Bx
                              }), ox.length > 0 && (0, Zx.jsx)(Pv, {
                                title: "Changelog",
                                references: ox
                              })]
                            })
                          }

                          function jv(xx) {
                            let {
                              method: Ex,
                              pageId: Hx,
                              anchor: Kx,
                              isCallback: rx
                            } = xx;
                            const vx = rx ? void 0 : oE().get(Ex.name),
                              Bx = Ex.description.length > 0 || null === vx || void 0 === vx || !vx.description ? Ex.description : (0, Ax.v)(vx.description);
                            return (0, Zx.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Zx.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Zx.jsx)(cH, {
                                  level: 2,
                                  text: Ex.name,
                                  anchor: Kx,
                                  className: "DocsCardTitle"
                                }), (0, Zx.jsx)(Gx, {
                                  text: pv(Ex, rx),
                                  label: rx ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Zx.jsx)(hv, {
                                method: Ex,
                                isCallback: rx
                              }), vx && null !== vx.deprecation && (0, Zx.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Zx.jsx)("strong", {
                                  children: "Deprecated"
                                }), vx.deprecation && (0, Zx.jsxs)(Zx.Fragment, {
                                  children: [": ", (0, Zx.jsx)(tE, {
                                    text: (ox = vx.deprecation, (0, Cr.v)(ox, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, Cr.n)("`\\w"), (xx => {
                                      let [Ex] = xx;
                                      return pE().has(Ex) ? `\`${Ex}\`` : Ex
                                    })))
                                  })]
                                })]
                              }), Bx.length > 0 && (0, Zx.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Zx.jsx)(PH, {
                                  blocks: Bx
                                })
                              }), Ex.params.length > 0 && (0, Zx.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Zx.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Zx.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: Ex.params.map((xx => (0, Zx.jsxs)("div", {
                                    id: `${Ex.name}-${Tv(xx)}`,
                                    className: "DocsParam",
                                    children: [(0, Zx.jsxs)("dt", {
                                      children: [(0, Zx.jsx)("code", {
                                        className: "DocsParamName",
                                        children: xx.name
                                      }), (0, Zx.jsx)(QE, {
                                        type: xx.type
                                      })]
                                    }), xx.description && (0, Zx.jsx)("dd", {
                                      children: (0, Zx.jsx)(tE, {
                                        text: xx.description
                                      })
                                    })]
                                  }, xx.name)))
                                })]
                              }), Ex.returns && (Ex.returns.type || Ex.returns.description.length > 0) && (0, Zx.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Zx.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Zx.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [Ex.returns.type && (0, Zx.jsx)(QE, {
                                    type: Ex.returns.type
                                  }), Ex.returns.description.length > 0 && (0, Zx.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Zx.jsx)(PH, {
                                      blocks: Ex.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Zx.jsx)(Zv, {
                                pageId: Hx,
                                anchor: Kx
                              })]
                            });
                            var ox
                          }

                          function Yv(xx) {
                            var Ex;
                            return null !== xx.defaultValue && "undefined" !== xx.defaultValue ? xx.defaultValue : null !== (Ex = xx.example) && void 0 !== Ex ? Ex : "value"
                          }

                          function Sv(xx) {
                            let {
                              setting: Ex,
                              pageId: Hx,
                              anchor: Kx,
                              setterSnippet: rx
                            } = xx;
                            const vx = null === Ex.defaultValue ? null : dE(Ex.defaultValue);
                            return (0, Zx.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Zx.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Zx.jsx)(cH, {
                                  level: 2,
                                  text: Ex.name,
                                  anchor: Kx,
                                  className: "DocsCardTitle"
                                }), (0, Zx.jsx)(Gx, {
                                  text: rx(Ex.name, Yv(Ex)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Zx.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Zx.jsxs)("div", {
                                  children: [(0, Zx.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Zx.jsx)("dd", {
                                    children: (0, Zx.jsx)(QE, {
                                      type: Ex.type
                                    })
                                  })]
                                }), null !== Ex.defaultValue && (0, Zx.jsxs)("div", {
                                  children: [(0, Zx.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Zx.jsx)("dd", {
                                    children: (0, Zx.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [vx && (0, Zx.jsx)(GE, {
                                        colour: vx
                                      }), Ex.defaultValue]
                                    })
                                  })]
                                }), null !== Ex.example && (0, Zx.jsxs)("div", {
                                  children: [(0, Zx.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Zx.jsx)("dd", {
                                    children: (0, Zx.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: Ex.example
                                    })
                                  })]
                                })]
                              }), Ex.description.length > 0 && (0, Zx.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Zx.jsx)(PH, {
                                  blocks: Ex.description
                                })
                              }), (0, Zx.jsx)(Zv, {
                                pageId: Hx,
                                anchor: Kx
                              })]
                            })
                          }

                          function dv(xx) {
                            let {
                              section: Ex
                            } = xx;
                            return (0, Zx.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Zx.jsx)(cH, {
                                level: 2,
                                text: Ex.heading.text,
                                anchor: Ex.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Zx.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Zx.jsx)(PH, {
                                  blocks: Ex.blocks
                                })
                              })]
                            })
                          }

                          function Gv(xx) {
                            let {
                              section: Ex
                            } = xx;
                            return (0, Zx.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Zx.jsx)(cH, {
                                level: Ex.heading.level,
                                text: Ex.heading.text,
                                anchor: Ex.heading.anchor
                              }), (0, Zx.jsx)(PH, {
                                blocks: Ex.blocks
                              })]
                            })
                          }
                          const uv = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function av(xx) {
                            let {
                              page: Ex,
                              section: Hx
                            } = xx;
                            if ("methods" === Ex.layout || "callbacks" === Ex.layout) return (0, Zx.jsx)(jv, {
                              method: tH(Hx),
                              pageId: Ex.id,
                              anchor: Hx.heading.anchor,
                              isCallback: "callbacks" === Ex.layout
                            });
                            if ("settings" === Ex.layout) {
                              const xx = function(xx) {
                                const Ex = {
                                  name: xx.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const Kx of xx.blocks) {
                                  var Hx;
                                  if (RH(Kx)) continue;
                                  const xx = "paragraph" === Kx.kind ? Kx.text.match(AH) : null;
                                  if (!xx) {
                                    Ex.description.push(Kx);
                                    continue
                                  }
                                  const rx = null !== (Hx = aH(xx[2])) && void 0 !== Hx ? Hx : xx[2];
                                  "Type" === xx[1] ? Ex.type = rx : "Default" === xx[1] ? Ex.defaultValue = rx : "" !== rx && (Ex.example = rx)
                                }
                                return Ex.type ? Ex : null
                              }(Hx);
                              if (xx) return (0, Zx.jsx)(Sv, {
                                setting: xx,
                                pageId: Ex.id,
                                anchor: Hx.heading.anchor,
                                setterSnippet: Ex.setterSnippet
                              })
                            }
                            return "snippets" === Ex.layout ? (0, Zx.jsx)(dv, {
                              section: Hx
                            }) : "changelog" === Ex.layout ? (0, Zx.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Zx.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Zx.jsx)(cH, {
                                  level: 2,
                                  text: Hx.heading.text,
                                  anchor: Hx.heading.anchor
                                })
                              }), (0, Zx.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Zx.jsx)(PH, {
                                  blocks: bH(Hx.blocks)
                                })
                              })]
                            }) : Ex.gallery ? (0, Zx.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Zx.jsx)(cH, {
                                level: Hx.heading.level,
                                text: Hx.heading.text,
                                anchor: Hx.heading.anchor
                              }), (0, Zx.jsx)(QK, {
                                kind: Ex.gallery,
                                content: kx(Ex),
                                blocks: Hx.blocks
                              })]
                            }) : (0, Zx.jsx)(Gv, {
                              section: Hx
                            })
                          }

                          function Rv(xx) {
                            let {
                              page: Ex,
                              onTocChange: Hx
                            } = xx;
                            const rx = kx(Ex),
                              [vx, Bx] = (0, Kx.useState)(""),
                              ox = "article" !== Ex.layout,
                              fx = YH(Ex.gallery) ? Ex.gallery : null,
                              cx = null !== fx,
                              Tx = vx.trim().toLowerCase(),
                              px = (0, Kx.useRef)(null),
                              hx = (0, Kx.useCallback)((xx => {
                                var Ex;
                                null === (Ex = px.current) || void 0 === Ex || Ex.preview(xx)
                              }), []),
                              Px = (0, Kx.useMemo)((() => {
                                if (!Ex.hasParticlePlayground) return [];
                                const xx = DH(rx.intro).find((xx => "names" === xx.kind && !xx.names.some((xx => null !== UH(xx.name)))));
                                return "names" === (null === xx || void 0 === xx ? void 0 : xx.kind) ? xx.names.map((xx => xx.name)) : []
                              }), [Ex, rx]),
                              jx = (0, Kx.useMemo)((() => {
                                if (!Ex.hasTextPlayground) return [];
                                const xx = rx.sections.flatMap((xx => xx.blocks.flatMap((xx => {
                                  var Ex;
                                  return (null !== (Ex = wH(xx)) && void 0 !== Ex ? Ex : []).flatMap((xx => UE(xx.name) ? [xx.name] : []))
                                }))));
                                return [...new Set(xx)]
                              }), [Ex, rx]),
                              Yx = (0, Kx.useMemo)((() => Tx ? rx.sections.filter((xx => function(xx, Ex) {
                                return !!xx.heading.text.toLowerCase().includes(Ex) || xx.blocks.some((xx => (0, Ax.g)(xx).toLowerCase().includes(Ex)))
                              }(xx, Tx))) : rx.sections), [rx, Tx]),
                              Sx = (0, Kx.useMemo)((() => function(xx, Ex) {
                                return "article" !== xx.layout ? Ex.map((xx => ({
                                  anchor: xx.heading.anchor,
                                  text: xx.heading.text,
                                  level: 2
                                }))) : Ex.flatMap((xx => {
                                  const Ex = xx.blocks.flatMap((xx => "heading" === xx.kind && 3 === xx.level ? [{
                                    anchor: xx.anchor,
                                    text: xx.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: xx.heading.anchor,
                                    text: xx.heading.text,
                                    level: 2
                                  }, ...Ex]
                                }))
                              }(Ex, Yx)), [Ex, Yx]);
                            return (0, Kx.useEffect)((() => {
                              Hx(Sx)
                            }), [Sx, Hx]), (0, Zx.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Zx.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Zx.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: rx.title || Ex.title
                                }), (0, Zx.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: Ex.summary
                                }), (0, Zx.jsx)(iK, {
                                  page: Ex
                                }), ox && (0, Zx.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Zx.jsxs)("span", {
                                    children: [(0, Zx.jsx)("strong", {
                                      children: rx.sections.length
                                    }), " ", uv[Ex.layout]]
                                  })
                                })]
                              }), "" === Ex.slug && (0, Zx.jsx)(wK, {}), fx && (0, Zx.jsx)(qK, {
                                kind: fx
                              }, fx), Ex.hasParticlePlayground && (0, Zx.jsx)(or, {
                                ref: px,
                                textures: Px
                              }), !cx && rx.intro.length > 0 && (0, Zx.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Ex.gallery ? (0, Zx.jsx)(SK.Provider, {
                                  value: Ex.hasParticlePlayground ? hx : null,
                                  children: (0, Zx.jsx)(QK, {
                                    kind: Ex.gallery,
                                    content: rx,
                                    blocks: rx.intro
                                  })
                                }) : (0, Zx.jsx)(PH, {
                                  blocks: bH(rx.intro)
                                })
                              }), Ex.hasTextPlayground && (0, Zx.jsx)(tr, {
                                fontAwesomeIcons: jx
                              }), Ex.hasVoicePlayground && (0, Zx.jsx)(Nr, {}), Ex.childPageIds && (0, Zx.jsx)(wK, {
                                cards: Ex.childPageIds.map((xx => ({
                                  pageId: xx
                                }))),
                                label: Ex.title
                              }), ox && (0, Zx.jsx)(GH, {
                                className: "DocsFilterBar",
                                value: vx,
                                placeholder: `Filter ${rx.sections.length} ${uv[Ex.layout]}\u2026`,
                                label: `Filter ${uv[Ex.layout]}`,
                                onChange: Bx,
                                count: Tx ? {
                                  visible: Yx.length,
                                  total: rx.sections.length
                                } : null
                              }), !cx && (0, Zx.jsxs)("div", {
                                className: `DocsSections Layout-${Ex.layout}`,
                                children: [Yx.map((xx => (0, Zx.jsx)(av, {
                                  page: Ex,
                                  section: xx
                                }, xx.heading.anchor))), 0 === Yx.length && (0, Zx.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", uv[Ex.layout], " match \u201c", vx, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const tv = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function Av(xx) {
                            let {
                              entry: Ex,
                              isActive: Hx,
                              onNavigate: Kx,
                              label: rx,
                              children: Bx
                            } = xx;
                            return (0, Zx.jsx)("a", {
                              href: `#${Ex.anchor}`,
                              "aria-label": rx,
                              className: vx()(`Level${Ex.level}`, {
                                Active: Hx
                              }),
                              "aria-current": Hx ? "location" : void 0,
                              onClick: xx => {
                                xx.preventDefault(), Kx(Ex.anchor)
                              },
                              children: Bx
                            })
                          }

                          function bv(xx) {
                            let {
                              toc: Ex,
                              activeAnchor: Hx,
                              onNavigate: rx
                            } = xx;
                            const Bx = Math.max(0, Ex.findIndex((xx => xx.anchor === Hx))),
                              ox = (0, Kx.useRef)(null),
                              fx = (0, Kx.useRef)(!1);
                            (0, Kx.useEffect)((() => {
                              var xx, Hx;
                              const Kx = null === (xx = ox.current) || void 0 === xx ? void 0 : xx.closest(".DocsToc"),
                                rx = null === (Hx = ox.current) || void 0 === Hx ? void 0 : Hx.querySelector(".DocsTimelineNotch.Active");
                              if (!Kx || !rx) return;
                              let vx = 0;
                              if (Bx === Ex.length - 1) vx = Kx.scrollHeight;
                              else if (Bx > 0) {
                                const xx = Kx.getBoundingClientRect(),
                                  Ex = rx.getBoundingClientRect();
                                vx = Kx.scrollTop + Ex.top + Ex.height / 2 - (xx.top + Kx.clientHeight / 2)
                              }
                              Kx.scrollTo({
                                top: vx,
                                behavior: fx.current ? "smooth" : "auto"
                              }), fx.current = !0
                            }), [Bx, Ex.length]);
                            const cx = [];
                            return Ex.forEach(((xx, Ex) => {
                              var Hx, Kx, rx;
                              const vx = function(xx) {
                                  const Ex = xx.trim().match(tv);
                                  return Ex ? {
                                    day: Ex[1],
                                    month: `${Ex[2]} ${Ex[3]}`
                                  } : null
                                }(xx.text),
                                Bx = null !== (Hx = null === vx || void 0 === vx ? void 0 : vx.month) && void 0 !== Hx ? Hx : null;
                              null !== Bx && (null === (Kx = cx.at(-1)) || void 0 === Kx ? void 0 : Kx.month) === Bx || cx.push({
                                month: Bx,
                                entries: []
                              }), cx.at(-1).entries.push({
                                entry: xx,
                                day: null !== (rx = null === vx || void 0 === vx ? void 0 : vx.day) && void 0 !== rx ? rx : null,
                                index: Ex
                              })
                            })), (0, Zx.jsx)("ol", {
                              ref: ox,
                              className: "DocsTimeline",
                              children: cx.map((xx => {
                                let {
                                  month: Ex,
                                  entries: Hx
                                } = xx;
                                return (0, Zx.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [Ex && (0, Zx.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: Ex
                                  }), (0, Zx.jsx)("ol", {
                                    children: Hx.map((xx => {
                                      let {
                                        entry: Ex,
                                        day: Hx,
                                        index: Kx
                                      } = xx;
                                      return (0, Zx.jsx)("li", {
                                        className: vx()("DocsTimelineNotch", {
                                          Passed: Kx < Bx,
                                          Active: Kx === Bx
                                        }),
                                        children: (0, Zx.jsx)(Av, {
                                          entry: Ex,
                                          isActive: Kx === Bx,
                                          onNavigate: rx,
                                          label: Ex.text,
                                          children: (0, Zx.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== Hx && void 0 !== Hx ? Hx : Ex.text
                                          })
                                        })
                                      }, Ex.anchor)
                                    }))
                                  })]
                                }, Hx[0].entry.anchor)
                              }))
                            })
                          }

                          function Qv(xx) {
                            let {
                              isChangelog: Ex,
                              toc: Hx,
                              activeAnchor: Kx,
                              onNavigate: rx
                            } = xx;
                            return 0 === Hx.length ? null : (0, Zx.jsxs)(Zx.Fragment, {
                              children: [(0, Zx.jsx)("div", {
                                className: "DocsTocTitle",
                                children: Ex ? "Updates" : "On this page"
                              }), Ex ? (0, Zx.jsx)(bv, {
                                toc: Hx,
                                activeAnchor: Kx,
                                onNavigate: rx
                              }) : (0, Zx.jsx)("ul", {
                                children: Hx.map((xx => (0, Zx.jsx)("li", {
                                  children: (0, Zx.jsx)(Av, {
                                    entry: xx,
                                    isActive: xx.anchor === Kx,
                                    onNavigate: rx,
                                    children: xx.text.replace(/`/g, "")
                                  })
                                }, xx.anchor)))
                              })]
                            })
                          }
                          const nv = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            wv = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            Dv = 20,
                            Fv = 10,
                            Xv = 40,
                            qv = 120;
                          let gv;

                          function Vv(xx) {
                            const Ex = xx.gallery;
                            if (!Ex) return [];
                            if (YH(Ex)) return function(xx) {
                              return dH(xx).entries.map((xx => xx.name))
                            }(Ex).map((Hx => ({
                              page: xx,
                              anchor: XH(Ex, Hx),
                              title: Hx,
                              kind: wv[Ex],
                              text: "",
                              listedUnder: xx.title
                            })));
                            const Hx = kx(xx);
                            return (0, Ax.o)(Hx).flatMap((Kx => {
                              const rx = Kx.heading ? `${xx.title} \u203a ${Kx.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : xx.title;
                              return gH(Ex, Hx, Kx.blocks).flatMap((Hx => "names" !== Hx.kind ? [] : Hx.names.map((Kx => {
                                const vx = Hx.isSongs ? "Song" : wv[Ex];
                                return {
                                  page: xx,
                                  anchor: Kx.anchor,
                                  title: Kx.name,
                                  kind: vx,
                                  text: "",
                                  listedUnder: rx
                                }
                              }))))
                            }))
                          }

                          function Iv(xx, Ex, Hx) {
                            const Kx = xx.title.toLowerCase();
                            let rx = 0;
                            if (Kx === Ex) rx = 100;
                            else if (Kx.startsWith(Ex)) rx = 80;
                            else if (Kx.includes(Ex)) rx = 60;
                            else if (Hx.every((xx => Kx.includes(xx)))) rx = 45;
                            else {
                              if (!xx.text.toLowerCase().includes(Ex)) return 0;
                              rx = 20
                            }
                            return rx - Math.min(Kx.length / 10, 9) + ("Page" === xx.kind ? 8 : "Method" === xx.kind ? 3 : 0) - (xx.listedUnder ? Dv : 0)
                          }

                          function lv(xx, Ex) {
                            const Hx = xx.toLowerCase().indexOf(Ex),
                              Kx = Math.max(0, Hx - qv / 3);
                            return `${Kx>0?"\u2026":""}${xx.slice(Kx,Kx+qv)}${Kx+qv<xx.length?"\u2026":""}`
                          }

                          function yv(xx) {
                            let {
                              text: Ex,
                              query: Hx
                            } = xx;
                            const Kx = Hx ? Ex.toLowerCase().indexOf(Hx) : -1;
                            return -1 === Kx ? (0, Zx.jsx)(Zx.Fragment, {
                              children: Ex
                            }) : (0, Zx.jsxs)(Zx.Fragment, {
                              children: [Ex.slice(0, Kx), (0, Zx.jsx)("mark", {
                                children: Ex.slice(Kx, Kx + Hx.length)
                              }), Ex.slice(Kx + Hx.length)]
                            })
                          }

                          function Uv(xx) {
                            let {
                              basePath: Ex,
                              onClose: Hx
                            } = xx;
                            const rx = (0, ox.s)(),
                              [Bx, fx] = (0, Kx.useState)(""),
                              [cx, Tx] = (0, Kx.useState)(0),
                              px = (0, Kx.useRef)(null),
                              hx = (0, Kx.useRef)(null),
                              Px = Bx.trim().toLowerCase(),
                              jx = (0, Kx.useMemo)((() => {
                                const xx = (gv || (gv = Ix.flatMap((xx => {
                                  const Ex = kx(xx);
                                  return [{
                                    page: xx,
                                    anchor: "",
                                    title: xx.title,
                                    kind: "Page",
                                    text: xx.summary
                                  }, ...Ex.sections.flatMap((Ex => {
                                    const Hx = Ex.blocks.filter((xx => "paragraph" === xx.kind)).map(Ax.g).join(" ").replace(/[`*]/g, ""),
                                      Kx = {
                                        page: xx,
                                        anchor: Ex.heading.anchor,
                                        title: Ex.heading.text.replace(/`/g, ""),
                                        kind: nv[xx.layout],
                                        text: Hx
                                      },
                                      rx = Ex.blocks.flatMap((Ex => "article" === xx.layout && "heading" === Ex.kind && 3 === Ex.level ? [{
                                        page: xx,
                                        anchor: Ex.anchor,
                                        title: Ex.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: Kx.title
                                      }] : []));
                                    return [Kx, ...rx]
                                  })), ...Vv(xx)]
                                }))), gv);
                                if (!Px) return xx.filter((xx => "Page" === xx.kind));
                                const Ex = Px.split(/\s+/);
                                let Hx = 0;
                                return xx.map((xx => ({
                                  entry: xx,
                                  score: Iv(xx, Px, Ex)
                                }))).filter((xx => xx.score > 0)).sort(((xx, Ex) => Ex.score - xx.score)).filter((xx => !xx.entry.listedUnder || (Hx++, Hx <= Fv))).slice(0, Xv).map((xx => xx.entry))
                              }), [Px]);
                            (0, Kx.useEffect)((() => {
                              Tx(0)
                            }), [Px]), (0, Kx.useEffect)((() => {
                              const xx = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === xx || void 0 === xx || xx.focus()
                              }
                            }), []), (0, Kx.useEffect)((() => {
                              var xx, Ex;
                              null === (xx = px.current) || void 0 === xx || null === (Ex = xx.querySelector(".Active")) || void 0 === Ex || Ex.scrollIntoView({
                                block: "nearest"
                              })
                            }), [cx]);
                            const Sx = xx => {
                              rx(mx(Ex, xx.page, xx.anchor)), Hx()
                            };
                            return (0, Zx.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: xx => {
                                xx.target === xx.currentTarget && Hx()
                              },
                              children: (0, Zx.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: xx => {
                                  xx.target !== hx.current && xx.preventDefault()
                                },
                                onKeyDown: xx => {
                                  if ("Escape" === xx.key) Hx();
                                  else if ("Tab" === xx.key) {
                                    var Ex;
                                    xx.preventDefault(), null === (Ex = hx.current) || void 0 === Ex || Ex.focus()
                                  }
                                },
                                children: [(0, Zx.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Zx.jsx)(Yx, {
                                    name: "magnifying-glass"
                                  }), (0, Zx.jsx)("input", {
                                    ref: hx,
                                    autoFocus: !0,
                                    value: Bx,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": jx.length > 0 ? `DocsSearchResult-${cx}` : void 0,
                                    onChange: xx => {
                                      fx(xx.target.value)
                                    },
                                    onKeyDown: xx => {
                                      if ("ArrowDown" === xx.key || "ArrowUp" === xx.key) {
                                        xx.preventDefault();
                                        const Ex = "ArrowDown" === xx.key ? 1 : -1;
                                        Tx((cx + Ex + jx.length) % Math.max(jx.length, 1))
                                      } else "Enter" === xx.key && jx[cx] && Sx(jx[cx])
                                    }
                                  }), (0, Zx.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Zx.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: px,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!Px && (0, Zx.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), jx.map(((xx, Ex) => {
                                    var Hx;
                                    return (0, Zx.jsxs)("li", {
                                      id: `DocsSearchResult-${Ex}`,
                                      role: "option",
                                      "aria-selected": Ex === cx,
                                      className: vx()("DocsSearchResult", {
                                        Active: Ex === cx
                                      }),
                                      onMouseMove: () => {
                                        Tx(Ex)
                                      },
                                      onClick: () => {
                                        Sx(xx)
                                      },
                                      children: [(0, Zx.jsx)(Yx, {
                                        name: xx.page.icon
                                      }), (0, Zx.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Zx.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, Zx.jsx)(yv, {
                                            text: xx.title,
                                            query: Px
                                          })
                                        }), xx.text && (0, Zx.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Zx.jsx)(yv, {
                                            text: lv(xx.text, Px),
                                            query: Px
                                          })
                                        })]
                                      }), (0, Zx.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === xx.kind ? "Page" : null !== (Hx = xx.listedUnder) && void 0 !== Hx ? Hx : `${xx.kind} \xb7 ${xx.page.title}`
                                      })]
                                    }, `${xx.page.id}#${xx.anchor}`)
                                  })), Px && 0 === jx.length && (0, Zx.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Bx, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function kv(xx, Ex) {
                            if (Ex < 10) return `${xx.toFixed(1)}s`;
                            const Hx = Math.floor(xx);
                            return `${Math.floor(Hx/60)}:${String(Hx%60).padStart(2,"0")}`
                          }

                          function Mv() {
                            const xx = TK((xx => xx.track)),
                              Ex = TK((xx => xx.volume)),
                              [Hx, rx] = (0, Kx.useState)(0),
                              Bx = (0, Kx.useRef)(EK);
                            if ((0, Kx.useEffect)((() => {
                                if (!xx) return;
                                if (rx(ZK()), "playing" !== xx.status) return;
                                let Ex = 0;
                                const Hx = () => {
                                  rx(ZK()), Ex = requestAnimationFrame(Hx)
                                };
                                return Ex = requestAnimationFrame(Hx), () => {
                                  cancelAnimationFrame(Ex)
                                }
                              }), [xx]), !xx) return null;
                            const ox = "paused" !== xx.status,
                              fx = Math.min(Hx, xx.duration);
                            return (0, Zx.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Zx.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Zx.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": ox ? `Pause ${xx.name}` : `Play ${xx.name}`,
                                  onClick: PK,
                                  children: (0, Zx.jsx)(Yx, {
                                    name: ox ? "pause" : "play"
                                  })
                                }), (0, Zx.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, Zx.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, Zx.jsx)("code", {
                                      children: xx.name
                                    }), (0, Zx.jsx)("span", {
                                      children: xx.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, Zx.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, Zx.jsx)("span", {
                                      children: kv(fx, xx.duration)
                                    }), (0, Zx.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: xx.duration || 1,
                                      step: .01,
                                      value: fx,
                                      disabled: 0 === xx.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${kv(fx,xx.duration)} of ${kv(xx.duration,xx.duration)}`,
                                      onChange: xx => {
                                        const Ex = Number(xx.target.value);
                                        ! function(xx) {
                                          var Ex;
                                          BK = xx, null === (Ex = rK) || void 0 === Ex || Ex.seek(xx)
                                        }(Ex), rx(Ex)
                                      }
                                    }), (0, Zx.jsx)("span", {
                                      children: xx.duration > 0 ? kv(xx.duration, xx.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Zx.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Zx.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === Ex ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === Ex ? jK(Bx.current) : (Bx.current = Ex, jK(0))
                                    },
                                    children: (0, Zx.jsx)(Yx, {
                                      name: "volume",
                                      className: vx()({
                                        Muted: 0 === Ex
                                      })
                                    })
                                  }), (0, Zx.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: Ex,
                                    "aria-label": "Volume",
                                    onChange: xx => {
                                      jK(Number(xx.target.value))
                                    }
                                  })]
                                }), (0, Zx.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var Ex;
                                    null === (Ex = document.querySelector(`[data-docs-track="${CSS.escape(HK(xx.name,xx.isSong))}"]`)) || void 0 === Ex || Ex.focus(), YK()
                                  },
                                  children: (0, Zx.jsx)(Yx, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var Jv = Hx(42);
                          const ev = "docsTheme",
                            mv = window.matchMedia("(prefers-color-scheme: light)");

                          function Lv(xx) {
                            let {
                              theme: Ex,
                              onChange: Hx
                            } = xx;
                            const Kx = "dark" === Ex ? "light" : "dark";
                            return (0, Zx.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${Kx} theme`,
                              title: `Switch to ${Kx} theme`,
                              onClick: () => {
                                Hx(Kx)
                              },
                              children: (0, Zx.jsx)(Yx, {
                                name: "dark" === Ex ? "moon" : "sun"
                              })
                            })
                          }
                          const Ov = "https://github.com/Bloxdy/code-api",
                            Wv = "https://discord.gg/playbloxd",
                            iv = 180,
                            zv = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function Nv(xx) {
                            let {
                              basePath: Ex,
                              activePageId: Hx,
                              onNavigate: Kx
                            } = xx;
                            return (0, Zx.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: lx.map((xx => (0, Zx.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Zx.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: xx.title
                                }), xx.pageIds.map((xx => {
                                  var rx;
                                  const ox = yx(xx);
                                  return (0, Zx.jsxs)(Bx.e, {
                                    to: mx(Ex, ox),
                                    className: vx()("DocsNavLink", {
                                      Active: ox.id === Hx
                                    }),
                                    "aria-current": ox.id === Hx ? "page" : void 0,
                                    onClick: Kx,
                                    children: [(0, Zx.jsx)(Yx, {
                                      name: ox.icon
                                    }), (0, Zx.jsx)("span", {
                                      children: null !== (rx = ox.navTitle) && void 0 !== rx ? rx : ox.title
                                    })]
                                  }, ox.id)
                                }))]
                              }, xx.title)))
                            })
                          }

                          function Cv(xx) {
                            let {
                              basePath: Ex,
                              pageId: Hx
                            } = xx;
                            const Kx = lx.flatMap((xx => xx.pageIds)),
                              rx = Kx.indexOf(Hx),
                              vx = rx > 0 ? yx(Kx[rx - 1]) : null,
                              ox = rx < Kx.length - 1 ? yx(Kx[rx + 1]) : null;
                            return (0, Zx.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [vx ? (0, Zx.jsxs)(Bx.e, {
                                className: "DocsPagerLink Previous",
                                to: mx(Ex, vx),
                                children: [(0, Zx.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Zx.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: vx.title
                                })]
                              }) : (0, Zx.jsx)("span", {}), ox && (0, Zx.jsxs)(Bx.e, {
                                className: "DocsPagerLink Next",
                                to: mx(Ex, ox),
                                children: [(0, Zx.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Zx.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: ox.title
                                })]
                              })]
                            })
                          }

                          function sv(xx) {
                            let {
                              basePath: Ex,
                              embedded: Hx = !1
                            } = xx;
                            const {
                              pageSlug: rx = ""
                            } = (0, ox.w)(), cx = (0, ox.r)(), Tx = (0, ox.s)(), px = (hx = rx, Ix.find((xx => xx.slug === hx)));
                            var hx;
                            const [Px, jx] = function() {
                              const [xx, Ex] = (0, Kx.useState)((() => {
                                const xx = Jv.j.getItem(ev);
                                return "dark" === xx || "light" === xx ? xx : null
                              })), [Hx, rx] = (0, Kx.useState)(mv.matches ? "light" : "dark");
                              return (0, Kx.useEffect)((() => {
                                const xx = () => {
                                  rx(mv.matches ? "light" : "dark")
                                };
                                return mv.addEventListener("change", xx), () => {
                                  mv.removeEventListener("change", xx)
                                }
                              }), []), [null !== xx && void 0 !== xx ? xx : Hx, xx => {
                                Jv.j.setItem(ev, xx), Ex(xx)
                              }]
                            }(), [Sx, dx] = (0, Kx.useState)(null), [Gx, ux] = (0, Kx.useState)(!1), [ax, Rx] = (0, Kx.useState)(!1), [tx, bx] = (0, Kx.useState)([]), Qx = function(xx, Ex) {
                              const [Hx, rx] = (0, Kx.useState)("");
                              return (0, Kx.useEffect)((() => {
                                if (!Ex) return;
                                let Hx = 0;
                                const Kx = () => {
                                    var Kx, vx;
                                    Hx = 0;
                                    const Bx = Ex.getBoundingClientRect().top + iv;
                                    let ox = null !== (Kx = null === (vx = xx[0]) || void 0 === vx ? void 0 : vx.anchor) && void 0 !== Kx ? Kx : "";
                                    for (const Ex of xx) {
                                      const xx = document.getElementById(Ex.anchor);
                                      xx && xx.getBoundingClientRect().top <= Bx && (ox = Ex.anchor)
                                    }
                                    Ex.scrollTop + Ex.clientHeight >= Ex.scrollHeight - 2 && Ex.scrollTop > 0 && xx.length > 0 && (ox = xx[xx.length - 1].anchor), rx(ox)
                                  },
                                  vx = () => {
                                    Hx || (Hx = requestAnimationFrame(Kx))
                                  };
                                return Kx(), Ex.addEventListener("scroll", vx, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(Hx), Ex.removeEventListener("scroll", vx)
                                }
                              }), [xx, Ex]), Hx
                            }(tx, Sx), nx = "" === rx && cx.hash ? function(xx) {
                              const Ex = (0, Ax.j)(xx);
                              if (Mx(yx("welcome"), Ex)) return null;
                              const Hx = Object.hasOwn(ex, Ex) ? ex[Ex] : null;
                              if (Hx) return {
                                page: yx(Hx.pageId),
                                anchor: Hx.anchor
                              };
                              const Kx = yx("readme");
                              return Mx(Kx, Ex) ? {
                                page: Kx,
                                anchor: Ex
                              } : Jx(`#${Ex}`)
                            }(cx.hash) : null;
                            (0, Kx.useEffect)((() => (fx.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              fx.d.set({
                                musicOnFromPage: !0
                              }), YK()
                            })), []), (0, Kx.useEffect)((() => {
                              const xx = xx => {
                                const Ex = xx.target;
                                if (Ex.closest(".DocsTextDialog")) return;
                                const Hx = Ex.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(Ex.tagName);
                                "k" === xx.key && (xx.metaKey || xx.ctrlKey) || "/" === xx.key && !Hx ? (xx.preventDefault(), Rx(!0)) : "Escape" === xx.key && ux(!1)
                              };
                              return window.addEventListener("keydown", xx), () => {
                                window.removeEventListener("keydown", xx)
                              }
                            }), []);
                            const wx = (0, Kx.useRef)(null);
                            (0, Kx.useLayoutEffect)((() => {
                              var xx, Ex;
                              if (!Sx) return;
                              const Hx = wx.current === cx.pathname;
                              wx.current = cx.pathname;
                              const Kx = (0, Ax.j)(cx.hash),
                                rx = Kx ? document.getElementById(Kx) : null;
                              if (null === (xx = Sx.querySelector(".DocsTargeted")) || void 0 === xx || xx.classList.remove("DocsTargeted"), null === rx || void 0 === rx || null === (Ex = rx.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === Ex || Ex.classList.add("DocsTargeted"), rx) {
                                var vx;
                                const xx = rx.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (vx = rx.closest(".DocsChangelogEntry")) && void 0 !== vx ? vx : rx).scrollIntoView({
                                  block: xx ? "center" : "start",
                                  behavior: Hx ? "smooth" : "auto"
                                })
                              } else Hx || Sx.scrollTo({
                                top: 0
                              })
                            }), [Sx, cx.pathname, cx.hash, cx.key]);
                            const Dx = (0, Kx.useCallback)((() => {
                                ux(!1)
                              }), []),
                              Fx = (0, Kx.useCallback)((xx => {
                                Tx({
                                  hash: xx
                                })
                              }), [Tx]);
                            if (nx) return (0, Zx.jsx)(ox.b, {
                              replace: !0,
                              to: mx(Ex, nx.page, nx.anchor)
                            });
                            if (!px) return (0, Zx.jsx)(ox.b, {
                              replace: !0,
                              to: Ex
                            });
                            const Xx = Hx ? "div" : "main";
                            return (0, Zx.jsx)(ZE.Provider, {
                              value: Ex,
                              children: (0, Zx.jsx)(jE.Provider, {
                                value: Sx,
                                children: (0, Zx.jsxs)("div", {
                                  ref: dx,
                                  className: vx()("DocsSite", {
                                    Embedded: Hx,
                                    NavOpen: Gx
                                  }),
                                  "data-theme": Px,
                                  children: [(0, Zx.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Zx.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": Gx ? "Close menu" : "Open menu",
                                      "aria-expanded": Gx,
                                      onClick: () => {
                                        ux(!Gx)
                                      },
                                      children: (0, Zx.jsx)(Yx, {
                                        name: Gx ? "cross" : "menu"
                                      })
                                    }), (0, Zx.jsxs)(Bx.e, {
                                      to: Ex,
                                      className: "DocsBrand",
                                      children: [(0, Zx.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, Zx.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, Zx.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, Zx.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        Rx(!0)
                                      },
                                      children: [(0, Zx.jsx)(Yx, {
                                        name: "magnifying-glass"
                                      }), (0, Zx.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Zx.jsxs)("kbd", {
                                        children: [zv ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Zx.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Zx.jsxs)("a", {
                                        href: Wv,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Zx.jsx)(Yx, {
                                          name: "discord"
                                        }), (0, Zx.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, Zx.jsxs)("a", {
                                        href: Ov,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Zx.jsx)(Yx, {
                                          name: "external-link"
                                        }), (0, Zx.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !Hx && (0, Zx.jsxs)(Bx.e, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Zx.jsx)(Yx, {
                                          name: "play"
                                        }), (0, Zx.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Zx.jsx)(Lv, {
                                        theme: Px,
                                        onChange: jx
                                      })]
                                    })]
                                  }), (0, Zx.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Zx.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Zx.jsx)(Nv, {
                                        basePath: Ex,
                                        activePageId: px.id,
                                        onNavigate: Dx
                                      })
                                    }), (0, Zx.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: Dx
                                    }), (0, Zx.jsxs)(Xx, {
                                      className: "DocsMain",
                                      children: [(0, Zx.jsx)(Rv, {
                                        page: px,
                                        onTocChange: bx
                                      }, px.id), (0, Zx.jsx)(Cv, {
                                        basePath: Ex,
                                        pageId: px.id
                                      })]
                                    }), (0, Zx.jsx)("aside", {
                                      className: vx()("DocsToc", {
                                        Timeline: "changelog" === px.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Zx.jsx)(Qv, {
                                        isChangelog: "changelog" === px.layout,
                                        toc: tx,
                                        activeAnchor: Qx,
                                        onNavigate: Fx
                                      })
                                    })]
                                  }), (0, Zx.jsx)(Mv, {}), ax && (0, Zx.jsx)(Uv, {
                                    basePath: Ex,
                                    onClose: () => {
                                      Rx(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7227: (xx, Ex, Hx) => {
                          Hx.d(Ex, {
                            d: () => Tx,
                            g: () => px
                          });
                          var Kx = Hx(7234),
                            rx = Hx(25);
                          const vx = .25,
                            Bx = .85,
                            ox = .02,
                            fx = .01;

                          function cx(xx, Ex, Hx, Kx, rx, vx, ox) {
                            const {
                              waveform: fx,
                              pitchHz: cx,
                              attackMs: Tx,
                              releaseMs: px,
                              lowpassHz: hx
                            } = Hx, Px = rx + Kx.durationMs / 1e3, Zx = cx * 2 ** (Kx.semitones / 12), jx = xx.createOscillator();
                            jx.type = fx, jx.frequency.setValueAtTime(Zx, rx), jx.frequency.exponentialRampToValueAtTime(Zx * 2 ** (Kx.glideSemitones / 12), Px);
                            const Yx = rx + Math.min(Tx, Kx.durationMs) / 1e3,
                              Sx = xx.createGain();
                            Sx.gain.setValueAtTime(0, rx), Sx.gain.linearRampToValueAtTime(vx, Yx), Sx.gain.linearRampToValueAtTime(vx * Bx, Math.max(Yx, Px - px / 1e3)), Sx.gain.linearRampToValueAtTime(0, Px);
                            const dx = [jx];
                            if (null !== hx) {
                              const Ex = xx.createBiquadFilter();
                              Ex.type = "lowpass", Ex.frequency.value = hx, dx.push(Ex)
                            }
                            dx.push(Sx, Ex);
                            for (let Bx = 1; Bx < dx.length; Bx++) dx[Bx - 1].connect(dx[Bx]);
                            return jx.onended = () => {
                              for (const xx of dx.slice(0, -1)) xx.disconnect();
                              ox()
                            }, jx.start(rx), jx.stop(Px), jx
                          }

                          function Tx(xx, Ex, Hx, Kx, rx, Bx) {
                            if (0 === Kx.length) return Bx(), () => {};
                            const Tx = vx * Hx.volume * rx,
                              px = xx.createGain();
                            px.connect(Ex);
                            const hx = xx.currentTime + ox,
                              Px = new Set;
                            for (const vx of Kx) {
                              const Ex = cx(xx, px, Hx, vx, hx + vx.atMs / 1e3, Tx * vx.level, (() => {
                                Px.delete(Ex), 0 === Px.size && (px.disconnect(), Bx())
                              }));
                              Px.add(Ex)
                            }
                            return () => {
                              const Ex = xx.currentTime;
                              px.gain.setTargetAtTime(0, Ex, fx);
                              for (const xx of Px) try {
                                xx.stop(Ex + 5 * fx)
                              } catch {}
                            }
                          }

                          function px(xx, Ex) {
                            var Hx;
                            const vx = Kx.Howler.ctx,
                              Bx = Kx.Howler.masterGain;
                            if (!vx || !Bx || !rx.d.get("soundOnFromAd")) return () => {};
                            const ox = Kx.Howler;
                            return null === (Hx = ox._autoResume) || void 0 === Hx || Hx.call(ox), Tx(vx, Bx, xx, Ex, rx.d.get("soundVolume"), (() => {
                              var xx;
                              null === (xx = ox._autoSuspend) || void 0 === xx || xx.call(ox)
                            }))
                          }
                        }, 7181: (xx, Ex, Hx) => {
                          Hx.d(Ex, {
                            d: () => ox,
                            h: () => rx,
                            l: () => fx,
                            p: () => Bx,
                            r: () => vx
                          });
                          var Kx = Hx(7172);
                          const rx = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            vx = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            Bx = `${Kx.j} lists every page of the Bloxd Code API docs.`;

                          function ox(xx, Ex) {
                            return `${xx.url}${encodeURIComponent(Ex.toWellFormed())}`
                          }

                          function fx(xx) {
                            const Ex = ox(rx, xx);
                            return Ex.length <= 3e4 ? {
                              url: Ex,
                              sendsPrompt: !0
                            } : {
                              url: new URL(rx.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7234: (xx, Ex, Hx) => {
                          Hx.r(Ex), Hx.d(Ex, {
                            Howl: () => rx.Howl,
                            Howler: () => rx.Howler,
                            howlerOutput: () => fx,
                            howlerResumed: () => tx,
                            musicOutput: () => ux,
                            readyAudioContext: () => bx,
                            resumeHowler: () => Rx,
                            whenAudioOutput: () => Yx
                          });
                          var Kx, rx = Hx(7242),
                            vx = Hx(5896),
                            Bx = Hx(6611);
                          const ox = rx.Howler,
                            fx = ox;

                          function cx() {
                            var xx, Ex;
                            if (ox.ctx || !ox.usingWebAudio || "undefined" === typeof AudioContext || !(0, Bx.k)()) return;
                            const Hx = navigator.audioSession;
                            let Kx;
                            "auto" === (null === Hx || void 0 === Hx ? void 0 : Hx.type) && (Hx.type = "ambient");
                            try {
                              Kx = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const rx = Kx.createGain();
                            rx.gain.setValueAtTime(ox._muted ? 0 : null !== (xx = ox._volume) && void 0 !== xx ? xx : 1, Kx.currentTime), rx.connect(Kx.destination), ox.ctx = Kx, ox.masterGain = rx, null === (Ex = ox._setup) || void 0 === Ex || Ex.call(ox)
                          }
                          ox._mobileUnloaded = !0;
                          const Tx = ox.volume.bind(rx.Howler);
                          ox.volume = function() {
                            return cx(), Tx(...arguments)
                          };
                          const px = ox.mute.bind(rx.Howler);
                          ox.mute = xx => (cx(), px(xx));
                          const hx = rx.Howl.prototype,
                            Px = hx.init;
                          hx.init = function(xx) {
                            return cx(), Px.call(this, xx)
                          };
                          let Zx = [];
                          const jx = ox._setup;

                          function Yx(xx) {
                            ox.ctx && ox.masterGain ? xx() : Zx.push(xx)
                          }

                          function Sx() {
                            for (; ox._html5AudioPool.length < ox.html5PoolSize;) {
                              const xx = new Audio;
                              xx._unlocked = !0, ox._releaseHtml5Audio(xx)
                            }
                            for (const Ex of ox._howls)
                              if (!Ex._webAudio)
                                for (const Hx of Ex._getSoundIds()) {
                                  var xx;
                                  const Kx = null === (xx = Ex._soundById(Hx)) || void 0 === xx ? void 0 : xx._node;
                                  Kx && !Kx._unlocked && (Kx._unlocked = !0, Kx.load())
                                }
                          }
                          ox._setup = function() {
                            if (null === jx || void 0 === jx || jx.call(this), ox.ctx && ox.masterGain && Zx.length > 0) {
                              const Ex = Zx;
                              Zx = [];
                              for (const Hx of Ex) try {
                                Hx()
                              } catch (xx) {
                                console.error("Audio output waiter failed", xx)
                              }
                            }
                          }, (0, Bx.k)() && (ox._unlockAudio = () => {
                            const xx = ox.ctx;
                            if (ox._audioUnlocked || !xx) return;
                            ox.autoUnlock = !1;
                            const Ex = xx.createBuffer(1, 1, 22050);
                            ox._scratchBuffer = Ex;
                            const Hx = new AbortController;
                            let Kx = "afterPaint";
                            const rx = () => {
                                var Kx;
                                if (ox._audioUnlocked) return;
                                null === (Kx = ox._autoResume) || void 0 === Kx || Kx.call(ox);
                                const rx = xx.createBufferSource();
                                rx.buffer = Ex, rx.connect(xx.destination), rx.start(0), xx.resume().catch((() => {})), rx.onended = () => {
                                  rx.disconnect(0), ox._audioUnlocked = !0, Hx.abort();
                                  for (const xx of ox._howls) xx._emit("unlock")
                                }
                              },
                              fx = () => {
                                Sx(), rx()
                              },
                              cx = Ex => {
                                if (Sx(), "inTap" === Kx) {
                                  if ("running" === xx.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), rx()
                                } else "afterPaint" === Kx && (Kx = "queued", (0, vx.c)(Ex.timeStamp, (() => {
                                  Kx = "inTap", rx()
                                })))
                              };
                            for (const vx of ["touchstart", "touchend"]) document.addEventListener(vx, fx, {
                              capture: !0,
                              signal: Hx.signal
                            });
                            for (const vx of Bx.b) document.addEventListener(vx, cx, {
                              capture: !0,
                              signal: Hx.signal
                            })
                          });
                          let dx = 0;
                          const Gx = null === (Kx = ox._autoSuspend) || void 0 === Kx ? void 0 : Kx.bind(rx.Howler);

                          function ux() {
                            bx();
                            const {
                              ctx: xx,
                              masterGain: Ex
                            } = ox;
                            return xx && Ex ? {
                              ctx: xx,
                              destination: Ex,
                              holdAwake: xx => {
                                var Ex, Hx;
                                (dx += xx ? 1 : -1, xx) ? null === (Ex = ox._autoResume) || void 0 === Ex || Ex.call(ox): null === (Hx = ox._autoSuspend) || void 0 === Hx || Hx.call(ox)
                              },
                              sleep: () => {
                                var Ex;
                                if (dx > 0 || "suspending" === ox.state || "running" !== xx.state) return;
                                ax(), null === (Ex = ox._autoSuspend) || void 0 === Ex || Ex.call(ox);
                                const Hx = ox._suspendTimer;
                                if (null === Hx || void 0 === Hx) return;
                                clearTimeout(Hx), ox._suspendTimer = null, ox.state = "suspending";
                                const Kx = () => {
                                  var xx, Ex;
                                  (ox.state = "suspended", ox._resumeAfterSuspend) && (delete ox._resumeAfterSuspend, null === (xx = ox._autoResume) || void 0 === xx || xx.call(ox), null === (Ex = ox._autoSuspend) || void 0 === Ex || Ex.call(ox))
                                };
                                xx.suspend().then(Kx, Kx)
                              },
                              wake: Rx
                            } : null
                          }

                          function ax() {
                            ox._suspendTimer && (clearTimeout(ox._suspendTimer), ox._suspendTimer = null)
                          }

                          function Rx() {
                            const xx = ox.ctx;
                            if (xx && "running" !== xx.state) {
                              if ("suspending" === ox.state) return ox._resumeAfterSuspend = !0, void xx.resume().catch((() => {}));
                              ax(), xx.resume().then(Ax, (() => {}))
                            }
                          }

                          function tx() {
                            "suspending" !== ox.state ? Ax() : ox._resumeAfterSuspend = !0
                          }

                          function Ax() {
                            var xx;
                            ox.state = "running";
                            for (const Ex of ox._howls) Ex._emit("resume");
                            null === (xx = ox._autoSuspend) || void 0 === xx || xx.call(ox)
                          }

                          function bx() {
                            var xx;
                            (ox.volume(), ox.ctx && ox.autoUnlock) && (null === (xx = ox._unlockAudio) || void 0 === xx || xx.call(ox))
                          }
                          Gx && (ox._autoSuspend = () => dx > 0 ? rx.Howler : Gx()), Promise.all([Hx.e(238), Hx.e(237)]).then((() => Hx(12020))).catch((xx => {
                            console.error("Button click sound failed to load", xx)
                          }))
                        }, 7143: (xx, Ex, Hx) => {
                          Hx.d(Ex, {
                            C: () => nx,
                            G: () => wx,
                            K: () => dx,
                            L: () => Bx,
                            P: () => ox,
                            Q: () => bx,
                            e: () => Ax,
                            g: () => ux,
                            k: () => Fx,
                            l: () => Dx,
                            p: () => Sx,
                            t: () => Rx,
                            v: () => Gx,
                            x: () => ax,
                            z: () => Qx
                          });
                          var Kx = Hx(7146);
                          const rx = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let vx = rx;

                          function Bx(xx) {
                            vx = null !== xx && void 0 !== xx ? xx : rx
                          }

                          function ox() {
                            return vx
                          }
                          const fx = new Set,
                            cx = new Set;
                          let Tx = -1;
                          const px = new Set,
                            hx = new Set;
                          let Px = 0,
                            Zx = 0;
                          const jx = new Set,
                            Yx = new Set;

                          function Sx(xx) {
                            return fx.add(xx), () => {
                              fx.delete(xx)
                            }
                          }

                          function dx(xx, Ex) {
                            for (const Kx of fx) try {
                              Kx(xx)
                            } catch (Hx) {
                              Ex(Hx)
                            }
                          }

                          function Gx(xx) {
                            return cx.add(xx), () => {
                              cx.delete(xx)
                            }
                          }

                          function ux(xx, Ex) {
                            const Hx = Tx < 0 ? 0 : xx - Tx;
                            Tx = xx;
                            for (const rx of cx) try {
                              rx(Hx)
                            } catch (Kx) {
                              Ex(Kx)
                            }
                          }

                          function ax(xx) {
                            return px.add(xx), () => {
                              px.delete(xx)
                            }
                          }

                          function Rx(xx) {
                            return hx.add(xx), () => {
                              hx.delete(xx)
                            }
                          }
                          let tx = 0;

                          function Ax(xx) {
                            tx += xx
                          }

                          function bx() {
                            const xx = tx;
                            return tx = 0, xx
                          }

                          function Qx(xx) {
                            return jx.add(xx), () => {
                              jx.delete(xx)
                            }
                          }

                          function nx(xx) {
                            return Yx.add(xx), () => {
                              Yx.delete(xx)
                            }
                          }

                          function wx() {
                            Px = 0, Zx = 0, Tx = -1
                          }

                          function Dx(xx, Ex) {
                            if ("paced" === xx) return Zx += Ex, null;
                            if ("drawn" !== xx && "skipped" !== xx) return null;
                            const Hx = Ex + Zx;
                            return Zx = 0, Hx
                          }

                          function Fx(xx, Ex, Hx, rx) {
                            const vx = (0, Kx.j)(Ex),
                              Bx = xx > 0 ? performance.now() : 0;
                            for (let Kx = 0; Kx < xx; Kx++)
                              for (const xx of jx) try {
                                xx()
                              } catch (ox) {
                                rx(ox)
                              }
                            if (xx > 0 && Ax(performance.now() - Bx), null !== Hx) {
                              for (const xx of px) try {
                                xx(Hx)
                              } catch (ox) {
                                rx(ox)
                              }
                              Px += Hx
                            }
                            if ("drawn" === Ex) {
                              const xx = Px;
                              Px = 0;
                              for (const Ex of hx) try {
                                Ex(xx)
                              } catch (ox) {
                                rx(ox)
                              }
                            }
                            for (const Kx of Yx) try {
                              Kx(xx, vx)
                            } catch (ox) {
                              rx(ox)
                            }
                          }
                        }, 7160: (xx, Ex, Hx) => {
                          Hx.d(Ex, {
                            c: () => fx,
                            d: () => vx,
                            f: () => ox
                          });
                          var Kx = Hx(3998),
                            rx = Hx(7162);

                          function vx(xx) {
                            let {
                              action: Ex,
                              flags: Hx
                            } = xx;
                            return "mid-fire" === Ex && 0 !== (Hx & Kx.d.AltLeftClick)
                          }
                          const Bx = new Set;

                          function ox(xx) {
                            return Bx.add(xx), () => {
                              Bx.delete(xx)
                            }
                          }

                          function fx(xx) {
                            const Ex = rx.e[255 & xx];
                            if (void 0 === Ex) return;
                            const Hx = xx >>> 8 & 255,
                              vx = {
                                action: Ex,
                                down: 0 !== (Hx & Kx.d.Down),
                                flags: Hx,
                                press: xx >>> 16
                              };
                            for (const Kx of Bx) Kx(vx)
                          }
                        }, 7162: (xx, Ex, Hx) => {
                          Hx.d(Ex, {
                            e: () => rx,
                            h: () => vx,
                            i: () => Bx,
                            m: () => Kx,
                            q: () => ox
                          });
                          const Kx = {
                              Mouse1: 1,
                              Mouse2: 2,
                              Mouse3: 3,
                              "Alt+Left Click": 4,
                              F2: 5,
                              F4: 6,
                              F5: 7,
                              F8: 8,
                              F9: 9,
                              Digit0: 10,
                              Digit1: 11,
                              Digit2: 12,
                              Digit3: 13,
                              Digit4: 14,
                              Digit5: 15,
                              Digit6: 16,
                              Digit7: 17,
                              Digit8: 18,
                              Digit9: 19,
                              KeyQ: 20,
                              KeyW: 21,
                              KeyE: 22,
                              KeyR: 23,
                              KeyT: 24,
                              KeyY: 25,
                              KeyU: 26,
                              KeyI: 27,
                              KeyO: 28,
                              KeyP: 29,
                              KeyA: 30,
                              KeyS: 31,
                              KeyD: 32,
                              KeyF: 33,
                              KeyG: 34,
                              KeyH: 35,
                              KeyJ: 36,
                              KeyK: 37,
                              KeyL: 38,
                              KeyZ: 39,
                              KeyX: 40,
                              KeyC: 41,
                              KeyV: 42,
                              KeyB: 43,
                              KeyN: 44,
                              KeyM: 45,
                              ArrowUp: 46,
                              ArrowLeft: 47,
                              ArrowRight: 48,
                              ArrowDown: 49,
                              ShiftLeft: 50,
                              ShiftRight: 51,
                              ControlLeft: 52,
                              ControlRight: 53,
                              Minus: 54,
                              Equal: 55,
                              BracketLeft: 56,
                              BracketRight: 57,
                              Tab: 58,
                              Space: 59,
                              CapsLock: 60,
                              Backslash: 61,
                              IntlBackslash: 62,
                              PageUp: 63,
                              PageDown: 64,
                              Backquote: 65,
                              Comma: 66,
                              IntlRo: 67,
                              IntlYen: 68,
                              Period: 69,
                              Quote: 70,
                              Semicolon: 71,
                              Slash: 72,
                              AltLeft: 73,
                              AltRight: 74,
                              Backspace: 75,
                              ContextMenu: 76,
                              Enter: 77,
                              MetaLeft: 78,
                              MetaRight: 79,
                              Convert: 80,
                              KanaMode: 81,
                              Lang1: 82,
                              Lang2: 83,
                              Lang3: 84,
                              Lang4: 85,
                              Lang5: 86,
                              NonConvert: 87,
                              Delete: 88,
                              End: 89,
                              Help: 90,
                              Home: 91,
                              Insert: 92,
                              NumLock: 93,
                              Numpad0: 94,
                              Numpad1: 95,
                              Numpad2: 96,
                              Numpad3: 97,
                              Numpad4: 98,
                              Numpad5: 99,
                              Numpad6: 100,
                              Numpad7: 101,
                              Numpad8: 102,
                              Numpad9: 103,
                              NumpadAdd: 104,
                              NumpadBackspace: 105,
                              NumpadClear: 106,
                              NumpadClearEntry: 107,
                              NumpadComma: 108,
                              NumpadDecimal: 109,
                              NumpadDivide: 110,
                              NumpadEnter: 111,
                              NumpadEqual: 112,
                              NumpadHash: 113,
                              NumpadMemoryAdd: 114,
                              NumpadMemoryClear: 115,
                              NumpadMemoryRecall: 116,
                              NumpadMemoryStore: 117,
                              NumpadMemorySubtract: 118,
                              NumpadMultiply: 119,
                              NumpadParenLeft: 120,
                              NumpadParenRight: 121,
                              NumpadStar: 122,
                              NumpadSubtract: 123,
                              Escape: 124,
                              F1: 125,
                              F3: 126,
                              F6: 127,
                              F7: 128,
                              F10: 129,
                              F11: 130,
                              F12: 131,
                              F13: 132,
                              F14: 133,
                              F15: 134,
                              F16: 135,
                              F17: 136,
                              F18: 137,
                              F19: 138,
                              F20: 139,
                              F21: 140,
                              F22: 141,
                              F23: 142,
                              F24: 143,
                              Fn: 144,
                              FnLock: 145,
                              PrintScreen: 146,
                              ScrollLock: 147,
                              Pause: 148,
                              BrowserBack: 149,
                              BrowserFavorites: 150,
                              BrowserForward: 151,
                              BrowserHome: 152,
                              BrowserRefresh: 153,
                              BrowserSearch: 154,
                              BrowserStop: 155,
                              Eject: 156,
                              LaunchApp1: 157,
                              LaunchApp2: 158,
                              LaunchMail: 159,
                              MediaPlayPause: 160,
                              MediaSelect: 161,
                              MediaStop: 162,
                              MediaTrackNext: 163,
                              MediaTrackPrevious: 164,
                              Power: 165,
                              Sleep: 166,
                              AudioVolumeDown: 167,
                              AudioVolumeMute: 168,
                              AudioVolumeUp: 169,
                              WakeUp: 170,
                              Hyper: 171,
                              Super: 172,
                              Turbo: 173,
                              Abort: 174,
                              Resume: 175,
                              Suspend: 176,
                              Again: 177,
                              Copy: 178,
                              Cut: 179,
                              Find: 180,
                              Open: 181,
                              Paste: 182,
                              Props: 183,
                              Select: 184,
                              Undo: 185,
                              Hiragana: 186,
                              Katakana: 187,
                              TouchJump: 188,
                              TouchCrouch: 189,
                              TouchPov: 190,
                              TouchZoom: 191,
                              TouchAction1: 192,
                              TouchAction2: 193,
                              TouchAction3: 194,
                              TouchAttack: 195,
                              TouchUse: 196
                            },
                            rx = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            vx = {
                              forward: [21, 46],
                              backward: [31, 49],
                              left: [30, 47],
                              right: [32, 48],
                              sprint: [50, 51],
                              jump: [59],
                              crouch: [52, 41, 60, 61, 62, 53],
                              "primary-fire": [1],
                              "alt-fire": [3, 22],
                              SpecialAction1: [23],
                              SpecialAction2: [33],
                              ReloadGun: [23],
                              DropItem: [20],
                              "mid-fire": [2, 4],
                              Zoom: [42],
                              SwapCameraZoom: [29, 7],
                              OpenInventory: [58],
                              OpenLobbyLeaderboard: [34],
                              OpenShop: [43],
                              OpenCharacterCustomization: [44],
                              OpenSettings: [28],
                              OpenInviteLink: [27],
                              OpenTasksAndLeaderboard: [45],
                              OpenCodeEditor: [8],
                              OpenEmoteWheel: [39, 2],
                              HideUi: [6],
                              ShowDebugOverlay: [5],
                              HotBarSlot1: [11],
                              HotBarSlot2: [12],
                              HotBarSlot3: [13],
                              HotBarSlot4: [14],
                              HotBarSlot5: [15],
                              HotBarSlot6: [16],
                              HotBarSlot7: [17],
                              HotBarSlot8: [18],
                              HotBarSlot9: [19],
                              HotBarSlot10: [10],
                              toggleFreeCam: [9],
                              freeCamForward: [46],
                              freeCamBackward: [49],
                              freeCamLeft: [47],
                              freeCamRight: [48],
                              freeCamUp: [63],
                              freeCamDown: [64],
                              recordGame: [56],
                              recordClip: [35],
                              replayViewerOpen: [26],
                              replayPlayPause: [42, 58],
                              replaySkipBack: [20],
                              replaySkipForward: [22],
                              replayChangeCameraMode: [23],
                              replayLoad: [38],
                              replaySave: [37],
                              replaySaveAs: [36],
                              replayExit: [29],
                              replaySpeedUp: [55],
                              replaySpeedDown: [54],
                              replayTimelineZoomIn: [10],
                              replayTimelineZoomOut: [19],
                              replayRecordKeyframe: [24],
                              replayExportVideo: [40]
                            },
                            Bx = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            ox = [16]
                        }, 7166: (xx, Ex, Hx) => {
                          Hx.d(Ex, {
                            d: () => ox,
                            e: () => Bx,
                            f: () => cx
                          });
                          var Kx = Hx(3998),
                            rx = Hx(4003);
                          const vx = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function Bx(xx) {
                            return xx instanceof HTMLElement && (!!(xx.isContentEditable || xx instanceof HTMLTextAreaElement || xx instanceof HTMLSelectElement) || xx instanceof HTMLInputElement && !vx.has(xx.type))
                          }

                          function ox(xx) {
                            let Ex = null;
                            const Hx = Hx => {
                                const rx = Bx(Hx);
                                rx !== Ex && (Ex = rx, xx(Kx.g.UiCapture, Kx.B.Keyboard, 0, 0, rx ? Kx.B.Keyboard : 0))
                              },
                              rx = xx => {
                                Hx(xx.target)
                              },
                              vx = xx => {
                                Hx(xx.relatedTarget)
                              },
                              ox = () => {
                                Hx(document.activeElement)
                              },
                              fx = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", rx, fx), document.addEventListener("focusout", vx, fx), document.addEventListener("keydown", ox, fx), Hx(document.activeElement), () => {
                              document.removeEventListener("focusin", rx, fx), document.removeEventListener("focusout", vx, fx), document.removeEventListener("keydown", ox, fx)
                            }
                          }
                          const fx = new Map;

                          function cx(xx, Ex) {
                            var Hx;
                            let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            fx.set(Kx, (null !== (Hx = fx.get(Kx)) && void 0 !== Hx ? Hx : 0) & ~xx | Ex & xx);
                            let vx = 0;
                            for (const rx of fx.values()) vx |= rx;
                            return (0, rx.y)(xx, vx & xx)
                          }
                        }, 7122: (xx, Ex, Hx) => {
                          Hx.d(Ex, {
                            b: () => Kx,
                            e: () => Bx,
                            g: () => Yx,
                            h: () => jx,
                            i: () => ox,
                            j: () => rx,
                            l: () => vx,
                            o: () => Zx,
                            s: () => Px,
                            v: () => hx
                          });
                          const Kx = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function rx(xx) {
                            try {
                              return decodeURIComponent(xx.slice(1))
                            } catch {
                              return xx.slice(1)
                            }
                          }

                          function vx(xx) {
                            return xx.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const Bx = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${Kx.source}`, "g");

                          function ox(xx, Ex) {
                            return 2 === xx.length ? Ex.replace(/^ (.*) $/, "$1") : Ex
                          }

                          function fx(xx) {
                            return "" === xx.trim()
                          }

                          function cx(xx) {
                            const Ex = [];
                            for (const Hx of xx.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Ex.length > 0 && Ex[Ex.length - 1].endsWith("\\") ? Ex[Ex.length - 1] += `|${Hx}` : Ex.push(Hx);
                            return Ex.map((xx => xx.trim().replaceAll("\\|", "|")))
                          }
                          const Tx = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function px(xx) {
                            const Ex = [],
                              Hx = [{
                                indent: -1,
                                items: Ex
                              }];
                            let Kx = null;
                            for (const rx of xx) {
                              const xx = rx.match(Tx);
                              if (!xx) {
                                Kx && (Kx.text += ` ${rx.trim()}`);
                                continue
                              }
                              const Ex = xx[1].replace(/\t/g, "  ").length;
                              for (; Ex <= Hx[Hx.length - 1].indent;) Hx.pop();
                              Kx = {
                                text: xx[3].trim(),
                                children: []
                              }, Hx[Hx.length - 1].items.push(Kx), Hx.push({
                                indent: Ex,
                                items: Kx.children
                              })
                            }
                            return Ex
                          }

                          function hx(xx) {
                            const Ex = xx.replace(/\r\n/g, "\n").split("\n"),
                              Hx = [];
                            let Kx = 0;
                            for (; Kx < Ex.length;) {
                              const xx = Ex[Kx];
                              if (fx(xx)) {
                                Kx++;
                                continue
                              }
                              const rx = xx.match(/^\s*```\s*(\w*)\s*$/);
                              if (rx) {
                                const xx = [];
                                for (Kx++; Kx < Ex.length && !/^\s*```\s*$/.test(Ex[Kx]);) xx.push(Ex[Kx]), Kx++;
                                Kx++, Hx.push({
                                  kind: "code",
                                  lang: rx[1] || "text",
                                  code: xx.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const Bx = xx.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (Bx) {
                                const xx = Bx[2].trim();
                                Hx.push({
                                  kind: "heading",
                                  level: Bx[1].length,
                                  text: xx,
                                  anchor: vx(xx)
                                }), Kx++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(xx)) {
                                Hx.push({
                                  kind: "rule"
                                }), Kx++;
                                continue
                              }
                              if (xx.trim().startsWith("|") && Kx + 1 < Ex.length && /^\s*\|[\s:|-]+\|\s*$/.test(Ex[Kx + 1])) {
                                const rx = cx(xx),
                                  vx = [];
                                for (Kx += 2; Kx < Ex.length && Ex[Kx].trim().startsWith("|");) vx.push(cx(Ex[Kx])), Kx++;
                                Hx.push({
                                  kind: "table",
                                  header: rx,
                                  rows: vx
                                });
                                continue
                              }
                              if (xx.startsWith(">")) {
                                const xx = [];
                                for (; Kx < Ex.length && Ex[Kx].startsWith(">");) xx.push(Ex[Kx].replace(/^>\s?/, "")), Kx++;
                                Hx.push({
                                  kind: "quote",
                                  blocks: hx(xx.join("\n"))
                                });
                                continue
                              }
                              if (Tx.test(xx)) {
                                const rx = [],
                                  vx = /^\s*\d+\./.test(xx);
                                for (; Kx < Ex.length && !fx(Ex[Kx]) && (Tx.test(Ex[Kx]) || /^\s+\S/.test(Ex[Kx]));) rx.push(Ex[Kx]), Kx++;
                                Hx.push({
                                  kind: "list",
                                  ordered: vx,
                                  items: px(rx)
                                });
                                continue
                              }
                              const ox = [];
                              for (; Kx < Ex.length && !fx(Ex[Kx]) && !/^\s*```/.test(Ex[Kx]) && !/^#{1,6}\s/.test(Ex[Kx]) && !Ex[Kx].startsWith(">") && !Tx.test(Ex[Kx]) && (!Ex[Kx].trim().startsWith("|") || 0 !== ox.length);) ox.push(Ex[Kx].trim()), Kx++;
                              0 === ox.length && (ox.push(Ex[Kx].trim()), Kx++), Hx.push({
                                kind: "paragraph",
                                text: ox.join(" ")
                              })
                            }
                            return Hx
                          }

                          function Px(xx) {
                            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const Hx = hx(xx);
                            let Kx = "";
                            const rx = [],
                              vx = [],
                              Bx = new Map;
                            for (const cx of Hx) {
                              if ("heading" === cx.kind) {
                                var ox;
                                const xx = (null !== (ox = Bx.get(cx.anchor)) && void 0 !== ox ? ox : 0) + 1;
                                Bx.set(cx.anchor, xx), xx > 1 && (cx.anchor = `${cx.anchor}-${xx}`)
                              }
                              if ("heading" === cx.kind && 1 === cx.level && !Kx) {
                                Kx = cx.text;
                                continue
                              }
                              if ("heading" === cx.kind && cx.level <= Ex) {
                                vx.push({
                                  heading: cx,
                                  blocks: []
                                });
                                continue
                              }
                              const xx = vx.at(-1);
                              xx ? xx.blocks.push(cx) : rx.push(cx)
                            }
                            const fx = xx => {
                              for (;
                                "rule" === (null === (Ex = xx.at(-1)) || void 0 === Ex ? void 0 : Ex.kind);) {
                                var Ex;
                                xx.pop()
                              }
                            };
                            fx(rx);
                            for (const cx of vx) fx(cx.blocks);
                            return {
                              title: Kx,
                              intro: rx,
                              sections: vx
                            }
                          }

                          function Zx(xx) {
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

                          function Yx(xx) {
                            switch (xx.kind) {
                              case "heading":
                              case "paragraph":
                                return xx.text;
                              case "code":
                                return xx.code;
                              case "table":
                                return [xx.header, ...xx.rows].map((xx => xx.join(" "))).join(" ");
                              case "list": {
                                const Ex = xx => xx.map((xx => `${xx.text} ${Ex(xx.children)}`)).join(" ");
                                return Ex(xx.items)
                              }
                              case "quote":
                                return xx.blocks.map(Yx).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 7172: (xx, Ex, Hx) => {
                          Hx.d(Ex, {
                            d: () => rx,
                            h: () => fx,
                            i: () => vx,
                            j: () => Bx,
                            l: () => ox,
                            m: () => Yx,
                            n: () => Tx,
                            o: () => px,
                            p: () => jx,
                            t: () => Px
                          });
                          var Kx = Hx(764);
                          const rx = 24e3,
                            vx = "/docs/llms.txt",
                            Bx = `${Kx.d}${vx}`,
                            ox = "/llms.txt",
                            fx = "/docs/llms-full.txt";

                          function cx(xx) {
                            return xx || "index"
                          }

                          function Tx(xx) {
                            return `/docs/${cx(xx)}.md`
                          }

                          function px(xx, Ex) {
                            return `/docs/${cx(xx)}/${Ex+1}.md`
                          }
                          const hx = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function Px(xx) {
                            const Ex = hx.exec(xx);
                            return null === Ex ? null : {
                              name: Ex[1],
                              part: void 0 === Ex[2] ? null : Number(Ex[2])
                            }
                          }
                          const Zx = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function jx(xx) {
                            const Ex = Zx.exec(xx);
                            if (null === Ex) return null;
                            const [, Hx = "", Kx] = Ex;
                            return void 0 === Kx ? Tx(Hx) : px(Hx, Number(Kx) - 1)
                          }

                          function Yx(xx) {
                            return `/docsHtml/${cx(xx)}.html`
                          }
                        }, 7250: (xx, Ex, Hx) => {
                          function Kx(xx) {
                            return {
                              notAfter: xx
                            }
                          }
                          Hx.d(Ex, {
                            b: () => fx,
                            f: () => cx,
                            j: () => ox,
                            n: () => Kx,
                            p: () => rx,
                            r: () => vx,
                            u: () => Bx,
                            v: () => Tx,
                            w: () => px
                          });
                          const rx = Kx("\\w$."),
                            vx = Kx("\\w.,");

                          function Bx(xx) {
                            return Ex => fx(Ex, xx)
                          }

                          function ox(xx) {
                            return Ex => !xx.test(Ex.input.slice(0, Ex.index))
                          }

                          function fx(xx, Ex) {
                            return xx.index > 0 && new RegExp(`[${Ex}]`).test(xx.input[xx.index - 1])
                          }

                          function cx(xx, Ex, Hx) {
                            return function(xx) {
                              return void 0 !== xx && "function" !== typeof xx
                            }(Hx) ? function(xx, Ex, Hx) {
                              const Kx = Ex.flags.replace(/[gy]/g, ""),
                                rx = new RegExp(`[^${Hx}](?:${Ex.source})`, `${Kx}g`),
                                vx = [],
                                Bx = Hx => {
                                  const Kx = Hx.index + Hx[0].length;
                                  return ("" === Hx[0] ? hx(xx, Ex, Kx) : Kx) - 1
                                },
                                ox = new RegExp(`(?:${Ex.source})`, `${Kx}y`).exec(xx);
                              if (ox) {
                                if (vx.push(ox), !Ex.global) return vx;
                                rx.lastIndex = Bx(ox)
                              }
                              for (let fx = rx.exec(xx); fx; fx = rx.exec(xx)) {
                                const Hx = hx(xx, Ex, fx.index) - fx.index;
                                if (fx[0] = fx[0].slice(Hx), fx.index += Hx, vx.push(fx), !Ex.global) break;
                                rx.lastIndex = Bx(fx)
                              }
                              return vx
                            }(xx, Ex, Hx.notAfter) : function(xx, Ex, Hx) {
                              const Kx = new RegExp(Ex.source, `${Ex.flags.replace(/[gy]/g,"")}g`),
                                rx = [];
                              for (let vx = Kx.exec(xx); vx; vx = Kx.exec(xx))
                                if (!Hx || Hx(vx)) {
                                  if (rx.push(vx), !Ex.global) break;
                                  "" === vx[0] && (Kx.lastIndex = hx(xx, Ex, Kx.lastIndex))
                                } else Kx.lastIndex = hx(xx, Ex, vx.index);
                              return rx
                            }(xx, Ex, Hx)
                          }

                          function Tx(xx, Ex, Hx, Kx) {
                            let rx = "",
                              vx = 0;
                            for (const Bx of cx(xx, Ex, Hx)) rx += xx.slice(vx, Bx.index) + Kx(Bx), vx = Bx.index + Bx[0].length;
                            return rx + xx.slice(vx)
                          }

                          function px(xx, Ex, Hx) {
                            const Kx = [];
                            let rx = 0;
                            for (const vx of cx(xx, Ex, Hx)) Kx.push(xx.slice(rx, vx.index)), rx = vx.index + vx[0].length;
                            return [...Kx, xx.slice(rx)]
                          }

                          function hx(xx, Ex, Hx) {
                            var Kx;
                            return Hx + (Ex.unicode && (null !== (Kx = xx.codePointAt(Hx)) && void 0 !== Kx ? Kx : 0) > 65535 ? 2 : 1)
                          }
                        }, 7195: (xx, Ex, Hx) => {
                          Hx.d(Ex, {
                            e: () => Kx
                          });
                          const Kx = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }
                      }; Object.freeze(modules);
                      for (const xx in modules) Object.freeze(modules[xx]);