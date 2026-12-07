export const id = 106;
export const ids = [106, 122];
export const modules = {
    6869: (xx, px, gx) => {
      gx.d(px, {
        b: () => Ix,
        f: () => cx
      });
      var Zx = gx(1352),
        Px = gx.n(Zx),
        Ux = gx(74),
        bx = gx(1429),
        Fx = gx(6872),
        fx = gx(2357),
        zx = gx(3876),
        kx = gx(6878),
        sx = gx(1526);
      const ax = new WeakMap;
      let wx = 0;

      function Nx(xx) {
        let px = ax.get(xx);
        return void 0 === px && (px = wx++, ax.set(xx, px)), px
      }

      function lx(xx) {
        let {
          piece: px
        } = xx;
        return "space" === px.kind ? (0, sx.jsx)(sx.Fragment, {
          children: px.text
        }) : (0, sx.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${px.delayMs}ms`
          },
          children: (0, sx.jsx)(Fx.e, {
            text: "icon" === px.kind ? `[[${px.icon}]]` : px.text
          })
        })
      }

      function Ix(xx) {
        let {
          display: px
        } = xx;
        const {
          selectedLanguage: gx
        } = (0, bx.D)(), Zx = (0, Ux.useMemo)((() => (0, kx.c)((0, kx.e)(px).plan.pieces)), [px, gx.code]);
        return (0, sx.jsxs)("div", {
          className: Px()("Dialogue", {
            DialogueAnimateIn: !1 !== px.animateIn
          }),
          children: [px.speakerName && (0, sx.jsx)(fx.e, {
            text: px.speakerName,
            className: "DialogueSpeaker"
          }), (0, sx.jsx)("p", {
            className: "DialogueLine",
            children: Zx.map(((xx, px) => 1 === xx.length && "space" === xx[0].kind ? xx[0].text : (0, sx.jsx)("span", {
              className: "DialogueGlue",
              children: xx.map(((xx, px) => (0, sx.jsx)(lx, {
                piece: xx
              }, px)))
            }, px)))
          })]
        })
      }
      const cx = (0, Ux.memo)((function() {
        const xx = (0, zx.p)("dialogue");
        return (0, sx.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: xx && (0, sx.jsx)(Ix, {
            display: xx
          }, Nx(xx))
        })
      }))
    },
    6731: (xx, px, gx) => {
        gx.r(px), gx.d(px, {
          default: () => AU
        });
        var Zx = gx(74),
          Px = gx(1352),
          Ux = gx.n(Px),
          bx = gx(1846),
          Fx = gx(1855),
          fx = gx(24),
          zx = gx(92),
          kx = gx(6736),
          sx = gx(6752),
          ax = gx(6761),
          wx = gx(5864),
          Nx = gx(1526);
        const lx = "/textures/docs/icons";

        function Ix(xx) {
          let {
            name: px,
            isTinted: gx,
            className: Zx,
            style: Px
          } = xx;
          const bx = `${lx}/${px}.png`;
          return gx ? (0, Nx.jsxs)("span", {
            className: Ux()("DocsPixelIcon", "Tinted", Zx),
            "aria-hidden": "true",
            style: Px,
            children: [(0, Nx.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${bx}")`,
                WebkitMaskImage: `url("${bx}")`
              }
            }), (0, Nx.jsx)("img", {
              src: bx,
              alt: ""
            })]
          }) : (0, Nx.jsx)("img", {
            className: Ux()("DocsPixelIcon", Zx),
            src: bx,
            alt: "",
            "aria-hidden": "true",
            style: Px
          })
        }
        const cx = 1500;

        function vx() {
          const [xx, px] = (0, Zx.useState)(null);
          (0, Zx.useEffect)((() => {
            if (null === xx) return;
            const gx = setTimeout((() => {
              px(null)
            }), cx);
            return () => {
              clearTimeout(gx)
            }
          }), [xx]);
          return [xx, xx => {
            (0, wx.c)(xx).then((() => {
              px({
                text: xx,
                failed: !1
              })
            }), (gx => {
              console.error("Could not copy to the clipboard", gx), px({
                text: xx,
                failed: !0
              })
            }))
          }]
        }

        function dx(xx) {
          let {
            text: px,
            label: gx,
            className: Zx
          } = xx;
          const [Px, bx] = vx(), Fx = !1 === (null === Px || void 0 === Px ? void 0 : Px.failed);
          return (0, Nx.jsxs)("button", {
            type: "button",
            className: Ux()("DocsCopyButton", Zx, {
              Copied: Fx
            }),
            title: "Copy to clipboard",
            "aria-label": gx ? void 0 : `Copy ${px}`,
            onClick: xx => {
              xx.stopPropagation(), bx(px)
            },
            children: [(0, Nx.jsx)(Ix, {
              name: Fx ? "check" : "copy"
            }), gx && (0, Nx.jsx)("span", {
              children: Fx ? "Copied" : null !== Px && void 0 !== Px && Px.failed ? "Copy failed" : gx
            })]
          })
        }
        kx.e.registerLanguage("javascript", sx.d), kx.e.registerLanguage("typescript", ax.b);
        const Yx = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          qx = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          hx = 24;

        function nx(xx) {
          let {
            code: px,
            lang: gx,
            compact: Px = !1
          } = xx;
          const bx = (0, Zx.useMemo)((() => function(xx, px) {
              const gx = Yx[px];
              return gx ? kx.e.highlight(xx, {
                language: gx
              }).value : xx.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(px, gx)), [px, gx]),
            Fx = px.split("\n").length,
            fx = !Px && Fx > hx + 6,
            [zx, sx] = (0, Zx.useState)(!1),
            ax = Yx[gx];
          return (0, Nx.jsxs)("div", {
            className: Ux()("DocsCodeBlock", {
              Compact: Px,
              Collapsed: fx && !zx
            }),
            children: [!Px && (0, Nx.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Nx.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: ax ? qx[ax] : "Text"
              }), (0, Nx.jsx)(dx, {
                text: px,
                label: "Copy"
              })]
            }), (0, Nx.jsx)("pre", {
              children: (0, Nx.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: bx
                }
              })
            }), fx && (0, Nx.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": zx,
              onClick: () => {
                sx(!zx)
              },
              children: [(0, Nx.jsx)(Ix, {
                name: zx ? "chevron-up" : "chevron-down"
              }), zx ? "Show less" : `Show all ${Fx} lines`]
            })]
          })
        }
        var ox = gx(6785);
        var Lx = gx(6766);
        const Tx = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function Cx(xx) {
          const px = new Map;
          let gx, Zx = [],
            Px = !1;
          const Ux = () => {
            gx && px.set(gx.name, gx.lines.join("\n").trimEnd())
          };
          for (const bx of xx.split("\n")) {
            const xx = bx.match(Tx);
            Px || bx.startsWith("/*") ? (Px || (Ux(), gx = void 0), Zx.push(bx), Px = !bx.includes("*/")) : xx ? (Ux(), gx = {
              name: xx[1],
              lines: [...Zx, bx]
            }, Zx = []) : gx && (bx.startsWith(" ") || bx.startsWith("\t") || /^[}\])|]/.test(bx)) ? gx.lines.push(bx) : gx && "" !== bx.trim() && (Ux(), gx = void 0)
          }
          return Ux(), px
        }

        function Hx(xx) {
          return "methods" === xx || "callbacks" === xx || "settings" === xx
        }
        const Bx = {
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
              setterSnippet: (xx, px) => `api.setClientOption(playerId, "${xx}", ${px})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (xx, px) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${xx}", ${px})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (xx, px) => `api.setMobSetting(mobId, "${xx}", ${px})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (xx, px) => `api.setVehicleSetting(vehicleId, "${xx}", ${px})`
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
          ex = {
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

        function yx(xx) {
          let px = !1;
          return xx.split("\n").map((xx => (xx.startsWith("```") && (px = !px), !px && /^#{3,} /.test(xx) ? xx.slice(1) : xx))).join("\n")
        }

        function Dx(xx) {
          return "readme" === xx ? "getting-started" : Xx(xx)
        }
        const Jx = "## Glossary of Referenced Types";
        const Qx = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...Lx.b.flatMap((xx => {
            const px = {
              id: xx.id,
              slug: Dx(xx.id),
              title: xx.title,
              markdown: xx.content,
              ...Bx[xx.id]
            };
            if ("readme" === xx.id) return function(xx) {
              const px = xx.markdown.indexOf(Jx),
                gx = xx.markdown.indexOf("\n```", px),
                Zx = xx.markdown.indexOf("\n```", gx + 1);
              if (-1 === px || -1 === gx || -1 === Zx) throw new Error(`Getting started has no "${Jx}" section with a code block`);
              const Px = xx.markdown.slice(px + 31, gx).trim(),
                Ux = [...Cx(xx.markdown.slice(xx.markdown.indexOf("\n", gx + 1) + 1, Zx))].map((xx => {
                  let [px, gx] = xx;
                  return `## ${px}\n\n\`\`\`ts\n${gx}\n\`\`\`\n`
                })),
                bx = xx.markdown.slice(xx.markdown.indexOf("\n", Zx + 1) + 1);
              return [{
                ...xx,
                markdown: `${xx.markdown.slice(0,px)}${bx}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${Px}\n\n${Ux.join("\n")}`
              }]
            }(px);
            if ("howTo" === xx.id) {
              const {
                parent: xx,
                guides: gx
              } = function(xx) {
                const [px, ...gx] = xx.markdown.split(/^(?=## )/m), Zx = [px], Px = [];
                for (const bx of gx) {
                  var Ux;
                  const px = bx.indexOf("\n"),
                    gx = bx.slice(3, px).trim(),
                    Fx = bx.slice(px + 1);
                  if (!Fx.includes("```")) {
                    Zx.push(bx);
                    continue
                  }
                  const fx = null !== (Ux = ex[gx]) && void 0 !== Ux ? Ux : {
                    icon: "lightbulb",
                    summary: `How to use ${gx.toLowerCase()} in World Code.`
                  };
                  Px.push({
                    id: `${xx.id}${gx.split(/[^A-Za-z0-9]+/).map((xx=>xx.charAt(0).toUpperCase()+xx.slice(1))).join("")}`,
                    slug: `${xx.slug}-${Xx(gx)}`,
                    title: gx,
                    layout: "article",
                    sourceAnchor: (0, ox.r)(gx),
                    markdown: `# ${gx}\n\n${yx(Fx)}`,
                    ...fx
                  })
                }
                return {
                  parent: {
                    ...xx,
                    markdown: Zx.join(""),
                    childPageIds: Px.map((xx => xx.id))
                  },
                  guides: Px
                }
              }(px);
              return [xx, ...gx]
            }
            return [px]
          }))],
          Kx = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...Qx.filter((xx => void 0 !== xx.sourceAnchor)).map((xx => xx.id))]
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

        function Wx(xx) {
          return Qx.find((px => px.id === xx))
        }
        const tx = new Map;

        function Ox(xx) {
          let px = tx.get(xx.id);
          return px || (px = (0, ox.w)(xx.markdown, "changelog" === xx.layout ? 3 : 2), tx.set(xx.id, px)), px
        }

        function Vx(xx, px) {
          return Ox(xx).sections.some((xx => xx.heading.anchor === px || xx.blocks.some((xx => "heading" === xx.kind && xx.anchor === px))))
        }

        function Mx(xx) {
          const [px, ...gx] = xx.replace(/^#/, "").split("-"), Zx = Qx.find((xx => xx.id === px));
          if (!Zx) return null;
          const Px = gx.length > 0 ? (0, ox.r)(gx.join("-")) : "";
          for (const bx of null !== (Ux = Zx.childPageIds) && void 0 !== Ux ? Ux : []) {
            var Ux;
            const xx = Wx(bx);
            if (xx.sourceAnchor === Px) return {
              page: xx,
              anchor: ""
            };
            if (Vx(xx, Px)) return {
              page: xx,
              anchor: Px
            }
          }
          return {
            page: Zx,
            anchor: Px
          }
        }
        const Gx = {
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

        function Sx(xx, px) {
          let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Zx = px.slug ? `${xx}/${px.slug}` : xx;
          return gx ? `${Zx}#${gx}` : Zx
        }
        var ux = gx(6793);
        const ix = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          rx = new Set(["GameApi", "Console", "_TypeOf"]),
          mx = 4;

        function Ex(xx) {
          let px = xx.length;
          for (; px > 0 && "" === xx[px - 1].trim();) px--;
          return xx.slice(0, px)
        }

        function jx(xx) {
          var px;
          const gx = Ex(xx);
          if (null === (px = gx.at(-1)) || void 0 === px || !px.trimEnd().endsWith("*/")) return {
            lines: gx,
            doc: ""
          };
          const Zx = gx.findLastIndex((xx => xx.startsWith("/**")));
          return -1 === Zx ? {
            lines: gx,
            doc: ""
          } : {
            lines: Ex(gx.slice(0, Zx)),
            doc: gx.slice(Zx).join("\n")
          }
        }

        function Rx(xx) {
          var px;
          const gx = xx.split("\n"),
            Zx = gx.flatMap(((xx, px) => ix.test(xx) ? [px] : []));
          let Px = jx(gx.slice(0, null !== (px = Zx[0]) && void 0 !== px ? px : gx.length)).doc;
          return Zx.map(((xx, px) => {
            var Ux;
            const bx = jx(gx.slice(xx, null !== (Ux = Zx[px + 1]) && void 0 !== Ux ? Ux : gx.length)),
              Fx = {
                name: gx[xx].match(ix)[1],
                doc: Px,
                lines: bx.lines
              };
            return Px = bx.doc, Fx
          }))
        }

        function Ax(xx) {
          var px;
          const gx = xx.match(/^readonly \[([\s\S]*)\]$/);
          return gx ? null !== (px = gx[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== px ? px : [] : null
        }

        function xp(xx) {
          if (!xx.startsWith("{") || !xx.endsWith("}")) return null;
          const px = {
              keys: [],
              values: []
            },
            gx = xx => {
              const gx = xx.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              gx && (px.keys.push(gx[1].startsWith('"') ? gx[1] : `"${gx[1]}"`), px.values.push(gx[2].trim()))
            };
          let Zx = 0,
            Px = "";
          for (const Ux of xx.slice(1, -1)) "{[(".includes(Ux) ? Zx++ : "}])".includes(Ux) && Zx--, ";" === Ux && 0 === Zx ? (gx(Px), Px = "") : Px += Ux;
          return gx(Px), px
        }

        function pp(xx) {
          return xx.length > mx ? `\n\t| ${xx.join("\n\t| ")}` : xx.join(" | ")
        }

        function gp(xx, px) {
          const gx = function(xx, px) {
            return xx.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((xx, gx) => {
              var Zx;
              const Px = null === (Zx = px.get(gx)) || void 0 === Zx ? void 0 : Zx.object;
              return Px ? pp(Px.values) : xx
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((xx, gx) => {
              var Zx, Px;
              const Ux = null === (Zx = px.get(gx)) || void 0 === Zx || null === (Px = Zx.object) || void 0 === Px ? void 0 : Px.values.map(Ax);
              return null !== Ux && void 0 !== Ux && Ux.every((xx => null !== xx)) ? pp([...new Set(Ux.flat())]) : xx
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((xx, gx) => {
              var Zx;
              const Px = null === (Zx = px.get(gx)) || void 0 === Zx ? void 0 : Zx.members;
              return Px ? pp(Px) : xx
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((xx, gx) => {
              var Zx;
              const Px = null === (Zx = px.get(gx)) || void 0 === Zx ? void 0 : Zx.object;
              return Px ? pp(Px.keys) : xx
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((xx, gx) => {
              var Zx, Px;
              return null !== (Zx = null === (Px = px.get(gx)) || void 0 === Px ? void 0 : Px.text) && void 0 !== Zx ? Zx : xx
            }))
          }(xx.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), px);
          return [xx.doc, gx].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function Zp(xx) {
          const px = Rx(xx),
            gx = function(xx) {
              const px = new Map,
                gx = xx.find((xx => "_TypeOf" === xx.name));
              let Zx = null;
              const Px = () => {
                if (Zx) {
                  const xx = Zx.lines.join("\n");
                  px.set(Zx.name, {
                    text: xx,
                    members: Ax(xx),
                    object: xp(xx)
                  })
                }
              };
              for (const Ux of gx.lines.slice(1, -1)) {
                const xx = Ux.match(/^\t([\w$]+): (.+)$/);
                xx ? (Px(), Zx = {
                  name: xx[1],
                  lines: [xx[2]]
                }) : Zx && Zx.lines.push(Ux.replace(/^\t/, ""))
              }
              return Px(), px
            }(px),
            Zx = new Map;
          for (const Px of px) rx.has(Px.name) || Zx.has(Px.name) || Zx.set(Px.name, gp(Px, gx));
          return Zx
        }
        let Pp, Up, bp;

        function Fp() {
          return Up ??= function(xx) {
            const px = Rx(xx).find((xx => "GameApi" === xx.name)),
              gx = new Map,
              Zx = px.lines;
            for (let Ux = 0; Ux < Zx.length; Ux++) {
              var Px;
              if (!Zx[Ux].trimStart().startsWith("/**")) continue;
              const xx = Ux;
              for (; Ux < Zx.length && !Zx[Ux].includes("*/");) Ux++;
              const px = null === (Px = Zx[Ux + 1]) || void 0 === Px ? void 0 : Px.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!px) continue;
              let bx = null;
              const Fx = [];
              let fx = "description",
                zx = !1;
              for (const gx of Zx.slice(xx, Ux + 1).join("\n").split("\n").map((xx => xx.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const xx = gx.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                xx ? (bx = xx[1].trim(), fx = "deprecation") : gx.startsWith("@") ? (fx = "otherTag", zx = !0) : "" === gx.trim() ? zx || (fx = "description", Fx.push(gx)) : "deprecation" !== fx || /^[A-Z]/.test(gx.trim()) ? "otherTag" !== fx && (fx = "description", Fx.push(gx)) : bx = `${bx} ${gx.trim()}`.trim()
              }
              gx.set(px[1], {
                deprecation: bx,
                description: Fx.join("\n").trim()
              })
            }
            return gx
          }(ux.default), Up
        }

        function fp() {
          if (!bp) {
            bp = new Map;
            for (const xx of Qx) {
              const px = (0, ox.s)(Ox(xx)).flatMap((xx => xx.blocks));
              for (const xx of (0, ox.i)(px))
                if ("ts" === xx.lang || "typescript" === xx.lang)
                  for (const [px, gx] of Cx(xx.code)) bp.set(px, gx)
            }
            for (const [xx, px] of(Pp ??= Zp(ux.default), Pp)) bp.has(xx) || bp.set(xx, px)
          }
          return bp
        }
        const zp = {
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
        let kp;

        function sp() {
          if (!kp) {
            kp = new Map;
            for (const xx of Qx)
              if (Hx(xx.layout))
                for (const px of Ox(xx).sections) kp.has(px.heading.text) || kp.set(px.heading.text, {
                  pageId: xx.id,
                  anchor: px.heading.anchor
                })
          }
          return kp
        }

        function ap(xx) {
          const px = xx.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return px ? sp().get(px[1]) : void 0
        }
        var wp = gx(1518);
        const Np = (0, Zx.createContext)("/docs"),
          lp = (0, Zx.createContext)(null),
          Ip = (0, Zx.createContext)(!1),
          cp = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function vp(xx) {
          const px = xx.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return px ? px[1] : null
        }

        function dp(xx) {
          let {
            colour: px
          } = xx;
          return (0, Nx.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: px
            },
            "aria-hidden": "true"
          })
        }

        function Yp(xx) {
          const px = [];
          let gx = 0;
          for (const Zx of xx.matchAll(cp)) px.push(xx.slice(gx, Zx.index), (0, Nx.jsx)(dp, {
            colour: Zx[0]
          }), Zx[0]), gx = Zx.index + Zx[0].length;
          return px.push(xx.slice(gx)), px
        }

        function qp(xx) {
          let {
            href: px,
            children: gx
          } = xx;
          const Px = (0, Zx.useContext)(Np);
          if (px.startsWith("#")) {
            const xx = Mx(px);
            if (xx) return (0, Nx.jsx)(bx.d, {
              to: Sx(Px, xx.page, xx.anchor),
              children: (0, Nx.jsx)(Ip.Provider, {
                value: !0,
                children: gx
              })
            })
          }
          return (0, Nx.jsx)("a", {
            href: px,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Nx.jsx)(Ip.Provider, {
              value: !0,
              children: gx
            })
          })
        }

        function hp(xx) {
          let {
            code: px
          } = xx;
          const gx = (0, Zx.useContext)(Np);
          if ((0, Zx.useContext)(Ip)) return (0, Nx.jsx)("code", {
            className: "DocsInlineCode",
            children: px
          });
          if (fp().has(px)) return (0, Nx.jsx)(Tp, {
            type: px
          });
          const Px = ap(px);
          if (Px) return (0, Nx.jsx)(bx.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: Sx(gx, Wx(Px.pageId), Px.anchor),
            children: px
          });
          const Ux = vp(px);
          return (0, Nx.jsxs)("code", {
            className: "DocsInlineCode",
            children: [Ux && (0, Nx.jsx)(dp, {
              colour: Ux
            }), px]
          })
        }

        function np(xx) {
          let {
            text: px
          } = xx;
          const gx = [];
          let Px = 0;
          for (const Zx of px.matchAll(ox.g)) {
            Zx.index > Px && gx.push(...Yp(px.slice(Px, Zx.index)));
            const [, xx, Ux, bx, Fx, fx] = Zx;
            xx ? gx.push((0, Nx.jsx)(hp, {
              code: (0, ox.j)(xx, Ux)
            })) : bx ? gx.push((0, Nx.jsx)("strong", {
              children: (0, Nx.jsx)(np, {
                text: bx
              })
            })) : gx.push((0, Nx.jsx)(qp, {
              href: fx,
              children: (0, Nx.jsx)(np, {
                text: Fx
              })
            })), Px = Zx.index + Zx[0].length
          }
          return Px < px.length && gx.push(...Yp(px.slice(Px))), (0, Nx.jsx)(Nx.Fragment, {
            children: gx.map(((xx, px) => (0, Nx.jsx)(Zx.Fragment, {
              children: xx
            }, px)))
          })
        }
        const op = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Lp = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function Tp(xx) {
          let {
            type: px
          } = xx;
          const gx = fp(),
            Px = [];
          for (const Zx of px.trim().matchAll(op)) {
            const [xx, px, Ux, bx, Fx] = Zx;
            px ? Px.push((0, Nx.jsx)("span", {
              className: "DocsTypeString",
              children: xx
            })) : Ux && gx.has(Ux) ? Px.push((0, Nx.jsx)(ep, {
              name: Ux,
              definition: gx.get(Ux)
            })) : Ux ? Px.push((0, Nx.jsx)("span", {
              className: Lp.has(Ux) ? "DocsTypeKeyword" : "DocsTypeName",
              children: xx
            })) : bx ? Px.push((0, Nx.jsx)("span", {
              className: "DocsTypeNumber",
              children: xx
            })) : Fx ? Px.push(" ") : Px.push((0, Nx.jsx)("span", {
              className: "DocsTypePunctuation",
              children: xx
            }))
          }
          return (0, Nx.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: Px.map(((xx, px) => (0, Nx.jsx)(Zx.Fragment, {
              children: xx
            }, px)))
          })
        }
        const Cp = 480,
          Hp = 6;
        let Bp = 0;

        function ep(xx) {
          let {
            name: px,
            definition: gx
          } = xx;
          const Px = (0, Zx.useContext)(Np),
            Ux = zp[px],
            Fx = (0, Zx.useRef)(null),
            fx = (0, Zx.useRef)(null),
            kx = (0, Zx.useRef)(null),
            [sx, ax] = (0, Zx.useState)(!1),
            [wx, lx] = (0, Zx.useState)(null),
            cx = (0, Zx.useRef)(),
            vx = (0, Zx.useContext)(lp),
            [dx] = (0, Zx.useState)((() => "DocsTypePopover-" + Bp++)),
            Yx = () => {
              clearTimeout(cx.current), ax(!0)
            },
            qx = () => {
              clearTimeout(cx.current), cx.current = setTimeout((() => {
                ax(!1)
              }), 120)
            };
          return (0, Zx.useEffect)((() => {
            if (!sx) return;
            const xx = xx => {
              if ("Escape" === xx.key) {
                var px, gx;
                if (null !== (px = fx.current) && void 0 !== px && px.contains(document.activeElement)) null === (gx = Fx.current) || void 0 === gx || gx.focus();
                ax(!1)
              }
            };
            return document.addEventListener("keydown", xx), () => {
              document.removeEventListener("keydown", xx)
            }
          }), [sx]), (0, Zx.useEffect)((() => () => {
            clearTimeout(cx.current)
          }), []), (0, Zx.useLayoutEffect)((() => {
            if (!sx || !Fx.current || !fx.current) return void lx(null);
            const xx = Fx.current.getBoundingClientRect(),
              px = fx.current.offsetHeight,
              gx = Math.min(Cp, window.innerWidth - 32),
              Zx = Math.min(Math.max(16, xx.left), window.innerWidth - gx - 16),
              Px = xx.bottom + Hp + px < window.innerHeight;
            lx({
              left: Zx,
              top: Px ? xx.bottom + Hp : Math.max(16, xx.top - Hp - px)
            })
          }), [sx]), (0, Nx.jsxs)(Nx.Fragment, {
            children: [(0, Nx.jsx)("button", {
              type: "button",
              ref: Fx,
              className: "DocsTypeLink",
              "aria-expanded": sx,
              "aria-describedby": sx ? dx : void 0,
              onMouseEnter: Yx,
              onMouseLeave: qx,
              onFocus: Yx,
              onBlur: qx,
              onKeyDown: xx => {
                "Tab" === xx.key && !xx.shiftKey && kx.current && (xx.preventDefault(), kx.current.focus())
              },
              onClick: Yx,
              children: px
            }), sx && (0, zx.createPortal)((0, Nx.jsxs)("span", {
              ref: fx,
              id: dx,
              className: "DocsTypePopover",
              role: "tooltip",
              style: wx ? {
                left: wx.left,
                top: wx.top,
                maxWidth: Cp
              } : {
                visibility: "hidden"
              },
              onMouseEnter: Yx,
              onMouseLeave: qx,
              onFocus: Yx,
              onBlur: qx,
              children: [(0, Nx.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Nx.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: px
                }), Ux && (0, Nx.jsxs)(bx.d, {
                  ref: kx,
                  className: "DocsTypePopoverLink",
                  to: Sx(Px, Wx(Ux)),
                  onClick: () => {
                    ax(!1)
                  },
                  onKeyDown: xx => {
                    if ("Tab" === xx.key) {
                      var px;
                      if (xx.preventDefault(), xx.shiftKey || !Fx.current || ! function(xx, px) {
                          const gx = [...document.querySelectorAll(wp.d)],
                            Zx = gx.slice(gx.indexOf(xx) + 1).find((xx => xx.getClientRects().length > 0 && !(null !== px && void 0 !== px && px.contains(xx))));
                          return null === Zx || void 0 === Zx || Zx.focus(), void 0 !== Zx
                        }(Fx.current, fx.current)) null === (px = Fx.current) || void 0 === px || px.focus();
                      xx.shiftKey || ax(!1)
                    }
                  },
                  children: [Wx(Ux).title, (0, Nx.jsx)(Ix, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Nx.jsx)(nx, {
                lang: "ts",
                code: gx,
                compact: !0
              })]
            }), null !== vx && void 0 !== vx ? vx : document.body)]
          })
        }
        var Xp = gx(909),
          yp = gx(6796),
          Dp = gx(6803),
          Jp = gx(6805);
        const Qp = {
          progressBar: {
            Ng: 30,
            lg: .075,
            Ig: 5,
            cg: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            vg: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Yg: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            qg: !0,
            scale: 3,
            rotation: 15,
            hg: !1
          },
          gravityBar: {
            Ng: 30,
            og: .25,
            Lg: 3,
            Tg: .8,
            gravity: 1,
            Cg: 1.5,
            Hg: 8,
            Bg: 4,
            cg: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            yg: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Jg: 5,
            Qg: 1200,
            Kg: .15,
            Wg: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var Kp = gx(475),
          Wp = gx(2386);

        function tp(xx) {
          return xx.startsWith("fa-")
        }
        const Op = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          Vp = {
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

        function Mp(xx) {
          return "string" === typeof xx ? "text" : "entityName" in xx || "translationKey" in xx ? "other" : (0, Kp.tb)(xx) ? "progressBar" : (0, Kp.rb)(xx) ? "keyBinding" : "icon" in xx ? "icon" : "str" in xx && "string" === typeof xx.str ? "text" : "other"
        }
        const Gp = [{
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
          Sp = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...Gp],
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
                options: Wp.l
              },
              isRequired: !0
            }, ...Gp],
            other: []
          };

        function ip(xx) {
          return "string" === typeof xx ? {
            str: xx
          } : xx
        }

        function rp(xx, px) {
          let gx = ip(xx);
          for (const Zx of px) gx = gx && "object" === typeof gx ? gx[Zx] : void 0;
          return gx
        }

        function mp(xx, px, gx) {
          const Zx = (xx, Px) => {
            var Ux;
            const bx = px[Px],
              Fx = {
                ...xx
              };
            if (Px === px.length - 1) return void 0 === gx ? delete Fx[bx] : Fx[bx] = gx, Fx;
            const fx = Zx(null !== (Ux = xx[bx]) && void 0 !== Ux ? Ux : {}, Px + 1);
            return 0 === Object.keys(fx).length ? delete Fx[bx] : Fx[bx] = fx, Fx
          };
          return function(xx) {
            const px = Object.keys(xx);
            return "string" === typeof xx.str && 1 === px.length ? xx.str : xx
          }(Zx(ip(xx), 0))
        }

        function Ep(xx, px) {
          const gx = Mp(xx),
            Zx = Sp[gx].find((xx => xx.path.join(".") === px.join("."))),
            Px = null !== Zx && void 0 !== Zx && Zx.isRequired && "other" !== gx ? rp(Vp[gx], px) : void 0;
          return mp(xx, px, Px)
        }

        function jp(xx) {
          switch (Mp(xx)) {
            case "text":
              return String(rp(xx, ["str"]));
            case "icon":
              return String(rp(xx, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(rp(xx,["progress"])))}%`;
            case "keyBinding":
              return String(rp(xx, ["action"]));
            case "other":
              return JSON.stringify(xx)
          }
        }
        const Rp = /^[A-Za-z_$][\w$]*$/;

        function Ap(xx) {
          if (Array.isArray(xx)) return `[${xx.map(Ap).join(", ")}]`;
          if (xx && "object" === typeof xx) {
            const px = Object.entries(xx).map((xx => {
              let [px, gx] = xx;
              return `${Rp.test(px)?px:JSON.stringify(px)}: ${Ap(gx)}`
            }));
            return 0 === px.length ? "{}" : `{ ${px.join(", ")} }`
          }
          return JSON.stringify(xx)
        }

        function xg(xx) {
          const px = xx.map(Ap),
            gx = `[${px.join(", ")}]`;
          return gx.length <= 60 ? gx : `[\n${px.map((xx=>`    ${xx},`)).join("\n")}\n]`
        }
        const pg = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function gg(xx) {
          let px = "";
          for (let Px = 0; Px < xx.length; Px++) {
            const Ux = xx[Px];
            if ("\\" === Ux) {
              var gx;
              const Zx = null !== (gx = xx[Px + 1]) && void 0 !== gx ? gx : "";
              px += "'" === Zx ? "'" : Ux + Zx, Px++
            } else if ('"' === Ux) px += '\\"';
            else {
              var Zx;
              px += null !== (Zx = pg[Ux]) && void 0 !== Zx ? Zx : Ux
            }
          }
          return `"${px}"`
        }

        function Zg(xx) {
          if ("string" === typeof xx) return !0;
          if (!xx || "object" !== typeof xx || Array.isArray(xx)) return !1;
          const px = xx;
          return "ProgressBar" === px.type ? "number" === typeof px.progress : "StyledKeyBinding" === px.type ? Wp.l.includes(px.action) : "string" === typeof px.icon || "string" === typeof px.str || "string" === typeof px.entityName || "string" === typeof px.translationKey
        }

        function Pg(xx) {
          let px;
          try {
            px = function(xx) {
              let px = "",
                gx = "",
                Zx = 0;
              const Px = () => {
                px += gx.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), gx = ""
              };
              for (; Zx < xx.length;) {
                const Ux = xx.slice(Zx).search(/["'`]|\/\//);
                if (-1 === Ux) {
                  gx += xx.slice(Zx);
                  break
                }
                gx += xx.slice(Zx, Zx + Ux);
                const bx = Zx + Ux,
                  Fx = xx[bx];
                if ("/" === Fx) {
                  const px = xx.indexOf("\n", bx);
                  Zx = -1 === px ? xx.length : px;
                  continue
                }
                if (Px(), "`" === Fx) throw new Error("Use quotes rather than template strings.");
                let fx = bx + 1;
                for (; fx < xx.length && xx[fx] !== Fx;) fx += "\\" === xx[fx] ? 2 : 1;
                if (fx >= xx.length) throw new Error("A string is missing its closing quote.");
                const zx = xx.slice(bx + 1, fx);
                px += gg(zx), Zx = fx + 1
              }
              return Px(), JSON.parse(px)
            }(xx.trim())
          } catch (Zx) {
            return {
              parts: null,
              error: Zx instanceof SyntaxError ? "This isn't a valid array yet." : Zx.message
            }
          }
          if (!Array.isArray(px)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const gx = px.findIndex((xx => !Zg(xx)));
          return -1 !== gx ? {
            parts: null,
            error: `Part ${gx+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: px,
            error: null
          }
        }
        const Ug = 1 / Xp.f.clientTicksPerSecond,
          bg = 700,
          Fg = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          fg = {
            progressBar: Qp.progressBar.vg,
            timedClick: Qp.timedClick.icon,
            gravityBar: Qp.gravityBar.icon,
            precisionBar: Qp.precisionBar.icon,
            rhythmClick: Qp.rhythmClick.icon
          };

        function zg(xx) {
          let {
            type: px
          } = xx;
          const [gx, Px] = (0, Zx.useState)("ready"), [bx, Fx] = (0, Zx.useState)(1), [fx, zx] = (0, Zx.useState)(!0), kx = (0, Zx.useRef)(null), sx = (0, Zx.useRef)(null), ax = (0, Zx.useRef)(null), wx = (0, Zx.useRef)(new Set), lx = (0, Zx.useRef)(!1), cx = fg[px], vx = (0, Zx.useMemo)((() => ({
            getState: () => {
              var xx, px;
              return null !== (xx = null === (px = ax.current) || void 0 === px ? void 0 : px.getState()) && void 0 !== xx ? xx : Fg
            },
            onFrame: xx => (wx.current.add(xx), () => {
              wx.current.delete(xx)
            })
          })), []);
          (0, Zx.useEffect)((() => {
            const xx = kx.current,
              px = sx.current;
            if (!xx || !px) return;
            const gx = new ResizeObserver((() => {
              Fx(xx.clientWidth / Math.max(1, px.offsetWidth))
            }));
            return gx.observe(xx), () => {
              gx.disconnect()
            }
          }), []), (0, Zx.useEffect)((() => {
            var xx;
            if ("playing" !== gx) return;
            let Zx = !1;
            const Ux = new Jp.i[px](Qp[px], (xx => {
              Zx = !0, zx(!1), Px(xx ? "succeeded" : "failed")
            }), (() => {}));
            ax.current = Ux;
            let bx = 0,
              Fx = performance.now(),
              fx = requestAnimationFrame((function xx(px) {
                for (bx += Math.min(.25, (px - Fx) / 1e3), Fx = px; bx >= Ug && !Zx;) bx -= Ug, Ux.handleTick(Ug);
                for (const gx of wx.current) gx();
                Zx || (fx = requestAnimationFrame(xx))
              }));
            return null === (xx = kx.current) || void 0 === xx || xx.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(fx), Ux.tearDown(), ax.current = null, lx.current = !1
            }
          }), [gx, px]), (0, Zx.useEffect)((() => {
            if (fx) return;
            const xx = setTimeout((() => {
              zx(!0)
            }), bg);
            return () => {
              clearTimeout(xx)
            }
          }), [fx]);
          const dx = xx => {
            var px;
            "playing" === gx && lx.current !== xx && (lx.current = xx, null === (px = ax.current) || void 0 === px || px.handleMouseInput(xx))
          };
          return (0, Nx.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Nx.jsxs)("div", {
              ref: kx,
              className: Ux()("DocsQteStage", {
                Playing: "playing" === gx
              }),
              tabIndex: "playing" === gx ? 0 : -1,
              role: "playing" === gx ? "button" : void 0,
              "aria-label": "playing" === gx ? `${px} quick time event: click or press Space` : void 0,
              onPointerDown: xx => {
                0 === xx.button && dx(!0)
              },
              onPointerUp: () => {
                dx(!1)
              },
              onPointerLeave: () => {
                dx(!1)
              },
              onPointerCancel: () => {
                dx(!1)
              },
              onKeyDown: xx => {
                "playing" !== gx || " " !== xx.key && "Enter" !== xx.key || (xx.preventDefault(), dx(!0))
              },
              onKeyUp: xx => {
                "playing" !== gx || " " !== xx.key && "Enter" !== xx.key || dx(!1)
              },
              children: [(0, Nx.jsx)("div", {
                ref: sx,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${bx})`
                },
                children: "playing" === gx && (0, Nx.jsx)(Dp.d.Provider, {
                  value: vx,
                  children: (0, Nx.jsx)(yp.d, {
                    qte: {
                      type: px,
                      parameters: Qp[px]
                    }
                  })
                })
              }), "playing" !== gx && (0, Nx.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== gx && (0, Nx.jsxs)("div", {
                  className: Ux()("DocsQteResult", "succeeded" === gx ? "Succeeded" : "Failed"),
                  children: [(0, Nx.jsx)(Ix, {
                    name: "succeeded" === gx ? "check" : "cross",
                    isTinted: !0
                  }), (0, Nx.jsx)("span", {
                    children: "succeeded" === gx ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Nx.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !fx,
                  onClick: () => {
                    Px("playing")
                  },
                  children: [(0, Nx.jsx)(Ix, {
                    name: "ready" === gx ? "play" : "replay"
                  }), (0, Nx.jsx)("span", {
                    children: "ready" === gx ? `Try ${px}` : "Play again"
                  })]
                })]
              })]
            }), cx && !tp(cx) && (0, Nx.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Nx.jsx)("code", {
                children: cx
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function kg(xx) {
          let {
            level: px,
            text: gx,
            anchor: Zx,
            className: Px
          } = xx;
          const bx = `h${Math.min(px,6)}`;
          return (0, Nx.jsxs)(bx, {
                id: Zx,
                className: Ux()("DocsHeading", Px),
                children: [(0, Nx.jsx)(np, {
                      text: gx
                    }), (0, Nx.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${Zx}`,
                        "aria-label": `Link to ${gx.replace(/`/g,"")}`,children:"#"})]})}function sg(xx){let{items:px,ordered:gx}=xx;const Zx=gx?"ol":"ul";return(0,Nx.jsx)(Zx,{className:"DocsList",children:px.map(((xx,px)=>(0,Nx.jsxs)("li",{children:[(0,Nx.jsx)(np,{text:xx.text}),xx.children.length>0&&(0,Nx.jsx)(sg,{items:xx.children,ordered:gx})]},px)))})}function ag(xx){const px=xx[0],gx="paragraph"===(null===px||void 0===px?void 0:px.kind)?px.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(gx)?"warning":/^\*\*(tip|prefer)/.test(gx)?"tip":"note"}function wg(xx){let{block:px}=xx;switch(px.kind){case"heading":return(0,Nx.jsx)(kg,{level:px.level,text:px.text,anchor:px.anchor});case"paragraph":return(0,Nx.jsx)("p",{children:(0,Nx.jsx)(np,{text:px.text})});case"code":{const xx="ts"===px.lang?function(xx){const px=xx.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return px&&Object.hasOwn(Qp,px[1])?px[1]:null}(px.code):null;return(0,Nx.jsxs)(Nx.Fragment,{children:[(0,Nx.jsx)(nx,{code:px.code,lang:px.lang}),xx&&(0,Nx.jsx)(zg,{type:xx})]})}case"table":return(0,Nx.jsx)("div",{className:"DocsTableScroll",children:(0,Nx.jsxs)("table",{className:"DocsTable",children:[(0,Nx.jsx)("thead",{children:(0,Nx.jsx)("tr",{children:px.header.map(((xx,px)=>(0,Nx.jsx)("th",{children:(0,Nx.jsx)(np,{text:xx})},px)))})}),(0,Nx.jsx)("tbody",{children:px.rows.map(((xx,px)=>(0,Nx.jsx)("tr",{children:xx.map(((xx,px)=>(0,Nx.jsx)("td",{children:(0,Nx.jsx)(np,{text:xx})},px)))},px)))})]})});case"list":return(0,Nx.jsx)(sg,{items:px.items,ordered:px.ordered});case"quote":return(0,Nx.jsx)("aside",{className:Ux()("DocsCallout",ag(px.blocks)),children:(0,Nx.jsx)(Ng,{blocks:px.blocks})});case"rule":return(0,Nx.jsx)("hr",{className:"DocsRule"})}}function Ng(xx){let{blocks:px}=xx;return(0,Nx.jsx)(Nx.Fragment,{children:px.map(((xx,px)=>(0,Nx.jsx)(wg,{block:xx},px)))})}var lg=gx(6772),Ig=gx(6777);function cg(xx){return"blocks"===xx||"items"===xx}const vg=new Map;function dg(xx){let px=vg.get(xx);return px||(px=function(xx){const px={entries:[],legend:[],notes:[],examples:[]};let gx=!1;for(const Ux of xx.split(/\r?\n/).slice(1)){if(Ux.startsWith("#")){const xx=Ux.replace(/^# ?/,""),Zx=xx.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);Zx?px.legend.push({code:Zx[1],meaning:Zx[2],usage:Zx[3].trim()}):/^Examples:/.test(xx.trim())?gx=!0:gx&&xx.trim()?px.examples.push(xx.trim()):xx.trim()&&!/^\s/.test(xx)&&px.notes.push(xx.trim());continue}const xx=Ux.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var Zx,Px;xx&&px.entries.push({name:xx[1],variants:null!==(Zx=null===(Px=xx[2])||void 0===Px?void 0:Px.split(","))&&void 0!==Zx?Zx:[]})}return px}("blocks"===xx?lg:Ig),vg.set(xx,px)),px}function Yg(xx){let{className:px,value:gx,placeholder:Zx,label:Px,onChange:Ux,count:bx,children:Fx}=xx;return(0,Nx.jsxs)("div",{className:px,children:[(0,Nx.jsx)(Ix,{name:"magnifying-glass"}),(0,Nx.jsx)("input",{type:"search",value:gx,placeholder:Zx,"aria-label":Px,onChange:xx=>{Ux(xx.target.value)}}),Fx,bx&&(0,Nx.jsxs)("span",{className:"DocsFilterCount",children:[bx.visible," of ",bx.total]})]})}var qg=gx(1693);function hg(xx){const px=xx.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return px?px[2]:null}function ng(xx){return"paragraph"===xx.kind&&""===xx.text.trim()}function og(xx){const px={name:xx.heading.text,description:[],params:[],returns:null};let gx="description";for(const Px of xx.blocks)if(!ng(Px))if("heading"===Px.kind&&/^Parameters:?$/.test(Px.text))gx="params";else if("heading"===Px.kind&&/^Returns:?$/.test(Px.text))gx="returns",px.returns={type:"",description:[]};else if("params"!==gx||"table"!==Px.kind){if("returns"===gx&&"paragraph"===Px.kind&&""===px.returns.type){const xx=hg(Px.text);if(null!==xx){px.returns.type=xx.replaceAll("\\|","|");continue}}"returns"===gx?px.returns.description.push(Px):px.description.push(Px)}else for(const[xx,gx,Ux]of Px.rows){var Zx;px.params.push({name:xx,type:null!==(Zx=hg(gx))&&void 0!==Zx?Zx:gx,description:null!==Ux&&void 0!==Ux?Ux:""})}return px}const Lg=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Tg(xx){return xx.filter((xx=>!ng(xx)))}const Cg=/^[\w][\w .'&!:()-]*$/,Hg=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Bg(xx){var px;if("code"===xx.kind&&"text"===xx.lang){const px=xx.code.split("\n").map((xx=>xx.trim())).filter(Boolean);return px.length>0&&px.every((xx=>Cg.test(xx)))?px.map((xx=>({name:xx}))):null}return"paragraph"===xx.kind&&Hg.test(xx.text.trim())?[...xx.text.matchAll(/`([ ^ `]+)` / g)].flatMap((xx => xx[1].split(/,\s*/).map((xx => ({
                              name: xx.trim()
                            }))))): "table" === xx.kind && null !== (px = xx.header[0]) && void 0 !== px && px.startsWith("Song") ? xx.rows.map((xx => {
                              let [px, gx] = xx;
                              return {
                                name: px.replace(/`/g, ""),
                                caption: gx
                              }
                            })) : null
                          }

                          function eg(xx) {
                            const px = [];
                            for (const gx of xx) {
                              const xx = Bg(gx),
                                Zx = px.at(-1),
                                Px = "table" === gx.kind;
                              xx ? "names" === (null === Zx || void 0 === Zx ? void 0 : Zx.kind) && Zx.isSongs === Px ? Zx.names.push(...xx) : px.push({
                                kind: "names",
                                names: xx,
                                isSongs: Px
                              }) : px.push({
                                kind: "block",
                                block: gx
                              })
                            }
                            return px
                          }
                          const Xg = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function yg(xx, px) {
                            return `${Xg[xx]}-${(0,ox.r)(px)}`
                          }
                          const Dg = new WeakMap;

                          function Jg(xx, px, gx) {
                            let Zx = Dg.get(px);
                            if (!Zx) {
                              Zx = new Map;
                              const gx = new Set;
                              for (const Px of (0, ox.s)(px)) {
                                const px = eg(Tg(Px.blocks)).map((px => {
                                  if ("block" === px.kind) return px;
                                  return {
                                    kind: "names",
                                    names: px.names.map((px => {
                                      var Zx, Ux;
                                      const bx = yg(xx, px.name);
                                      let Fx = bx;
                                      for (let xx = 2; gx.has(Fx); xx++) Fx = `${bx}-${xx}`;
                                      return gx.add(Fx), {
                                        ...px,
                                        anchor: Fx,
                                        heading: null !== (Zx = null === (Ux = Px.heading) || void 0 === Ux ? void 0 : Ux.text) && void 0 !== Zx ? Zx : ""
                                      }
                                    })),
                                    isSongs: px.isSongs
                                  }
                                }));
                                Zx.set(Px.blocks, px)
                              }
                              Dg.set(px, Zx)
                            }
                            const Px = Zx.get(gx);
                            if (!Px) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return Px
                          }
                          const Qg = "/textures/docs/skinPreviews",
                            Kg = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Wg = gx(3580),
                            tg = gx(3595);

                          function Og(xx) {
                            return Object.hasOwn(Wg.f, xx) ? Wg.f[xx] : null
                          }
                          const Vg = {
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
                            blendMode: tg.g.Standard
                          };

                          function Mg(xx, px, gx) {
                            return px + (gx - px) * xx()
                          }

                          function Gg(xx, px, gx) {
                            return xx + (px - xx) * gx
                          }

                          function Sg(xx) {
                            return xx.length > 0 && "timeFraction" in xx[0]
                          }

                          function ug(xx, px) {
                            if (0 === xx.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Sg(xx.colorGradients)) {
                              const gx = xx.colorGradients,
                                {
                                  color: Zx
                                } = gx[Math.floor(px() * gx.length) % gx.length];
                              return [{
                                at: 0,
                                colour: [Zx[0] / 255, Zx[1] / 255, Zx[2] / 255, 1]
                              }]
                            }
                            return [...xx.colorGradients].sort(((xx, px) => xx.timeFraction - px.timeFraction)).map((xx => {
                              var gx, Zx, Px;
                              const Ux = xx.minColor,
                                bx = null !== (gx = xx.maxColor) && void 0 !== gx ? gx : Ux,
                                Fx = px(),
                                fx = [Gg(Ux[0], bx[0], Fx) / 255, Gg(Ux[1], bx[1], Fx) / 255, Gg(Ux[2], bx[2], Fx) / 255, Gg(null !== (Zx = Ux[3]) && void 0 !== Zx ? Zx : 1, null !== (Px = bx[3]) && void 0 !== Px ? Px : 1, Fx)];
                              return {
                                at: xx.timeFraction,
                                colour: fx
                              }
                            }))
                          }

                          function ig(xx, px, gx, Zx) {
                            const Px = Mg(Zx, xx.minEmitPower, xx.maxEmitPower),
                              Ux = px => Mg(Zx, Math.min(xx.dir1[px], xx.dir2[px]), Math.max(xx.dir1[px], xx.dir2[px])) * Px,
                              bx = [...xx.velocityGradients].sort(((xx, px) => xx.timeFraction - px.timeFraction)).map((xx => ({
                                at: xx.timeFraction,
                                factor: Mg(Zx, xx.factor, xx.factor2)
                              })));
                            return {
                              pos: [Mg(Zx, px[0], gx[0]), Mg(Zx, px[1], gx[1]), Mg(Zx, px[2], gx[2])],
                              dir: [Ux(0), Ux(1), Ux(2)],
                              age: 0,
                              life: Mg(Zx, xx.minLifeTime, xx.maxLifeTime),
                              size: Mg(Zx, xx.minSize, xx.maxSize),
                              colours: ug(xx, Zx),
                              velocityFactors: bx
                            }
                          }

                          function rg(xx, px, gx, Zx) {
                            if (px < xx[0].at) return gx(Math.min(1, xx.length - 1));
                            for (let Px = 0; Px < xx.length - 1; Px++)
                              if (px <= xx[Px + 1].at) {
                                const Ux = xx[Px + 1].at - xx[Px].at;
                                return Zx(gx(Px), gx(Px + 1), Ux > 0 ? (px - xx[Px].at) / Ux : 1)
                              } return gx(xx.length - 1)
                          }

                          function mg(xx) {
                            return rg(xx.colours, xx.age / xx.life, (px => xx.colours[px].colour), ((xx, px, gx) => [Gg(xx[0], px[0], gx), Gg(xx[1], px[1], gx), Gg(xx[2], px[2], gx), Gg(xx[3], px[3], gx)]))
                          }

                          function Eg(xx, px, gx) {
                            if (xx.age += gx, xx.age >= xx.life) return !1;
                            const Zx = function(xx) {
                              return 0 === xx.velocityFactors.length ? 1 : rg(xx.velocityFactors, xx.age / xx.life, (px => xx.velocityFactors[px].factor), Gg)
                            }(xx) * gx;
                            for (let Ux = 0; Ux < 3; Ux++) {
                              var Px;
                              xx.pos[Ux] += xx.dir[Ux] * Zx, xx.dir[Ux] += (null !== (Px = px[Ux]) && void 0 !== Px ? Px : 0) * gx
                            }
                            return !0
                          }

                          function jg(xx) {
                            return String(Math.round(1e6 * xx) / 1e6)
                          }

                          function Rg(xx) {
                            return `[${xx.map(jg).join(", ")}]`
                          }

                          function Ag(xx, px) {
                            const gx = `${px}    `;
                            return `[\n${(Sg(xx)?xx.map((xx=>{const px=[`${gx}    timeFraction: ${jg(xx.timeFraction)},`,`${gx}    minColor: ${Rg(xx.minColor)},`];return xx.maxColor&&px.push(`${gx}    maxColor: ${Rg(xx.maxColor)},`),`${gx}{\n${px.join("\n")}\n${gx}},`})):xx.map((xx=>`
                            $ {
                              gx
                            } {
                              color: $ {
                                Rg(xx.color)
                              }
                            }, `))).join("\n")}\n${px}]`
                          }
                          const xZ = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            pZ = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const gZ = .6;

                          function ZZ(xx, px) {
                            return `${px?"song":"sound"}:${xx}`
                          }
                          let PZ = {
                              track: null,
                              volume: gZ
                            },
                            UZ = null,
                            bZ = 0,
                            FZ = 0;
                          const fZ = new Set;

                          function zZ(xx) {
                            PZ = {
                              ...PZ,
                              ...xx
                            }, fZ.forEach((xx => {
                              xx()
                            }))
                          }

                          function kZ(xx) {
                            PZ.track && zZ({
                              track: {
                                ...PZ.track,
                                ...xx
                              }
                            })
                          }

                          function sZ(xx) {
                            const [px, gx] = (0, Zx.useState)((() => xx(PZ))), Px = (0, Zx.useRef)(xx);
                            return Px.current = xx, (0, Zx.useEffect)((() => {
                              const xx = () => {
                                gx((() => Px.current(PZ)))
                              };
                              return fZ.add(xx), xx(), () => {
                                fZ.delete(xx)
                              }
                            }), []), px
                          }

                          function aZ() {
                            bZ++;
                            const xx = UZ;
                            UZ = null, null === xx || void 0 === xx || xx.stop()
                          }

                          function wZ(xx, px) {
                            let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            aZ();
                            const Px = bZ,
                              {
                                track: Ux
                              } = PZ,
                              bx = Ux && Ux.name === xx && Ux.isSong === px ? Ux.duration : 0;
                            FZ = Zx, zZ({
                              track: {
                                name: xx,
                                isSong: px,
                                status: "loading",
                                duration: bx
                              }
                            }), Promise.all([gx.e(285), gx.e(318)]).then((() => gx(43944))).then((gx => {
                              let {
                                playDocsSound: Ux
                              } = gx;
                              Px === bZ && (UZ = Ux(xx, px, PZ.volume, Zx, {
                                onPlay: xx => {
                                  Px === bZ && kZ({
                                    status: "playing",
                                    duration: xx
                                  })
                                },
                                onEnd: xx => {
                                  var px, gx;
                                  Px === bZ && (UZ = null, xx ? zZ({
                                    track: null
                                  }) : (FZ = null !== (px = null === (gx = PZ.track) || void 0 === gx ? void 0 : gx.duration) && void 0 !== px ? px : 0, kZ({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((px => {
                              console.error(`Could not play docs sound ${xx}`, px), Px === bZ && zZ({
                                track: null
                              })
                            }))
                          }

                          function NZ() {
                            const {
                              track: xx
                            } = PZ;
                            if (!xx) return;
                            if ("playing" === xx.status && UZ) return FZ = UZ.Qq(), UZ.pause(), void kZ({
                              status: "paused"
                            });
                            if ("loading" === xx.status) return aZ(), void kZ({
                              status: "paused"
                            });
                            if (UZ) return void UZ.resume();
                            const px = xx.duration > 0 && FZ >= xx.duration - .05;
                            wZ(xx.name, xx.isSong, px ? 0 : FZ)
                          }

                          function lZ() {
                            var xx;
                            return UZ && "playing" === (null === (xx = PZ.track) || void 0 === xx ? void 0 : xx.status) ? UZ.Qq() : FZ
                          }

                          function IZ(xx) {
                            var px;
                            null === (px = UZ) || void 0 === px || px.setVolume(xx), zZ({
                              volume: xx
                            })
                          }

                          function cZ() {
                            aZ(), FZ = 0, zZ({
                              track: null
                            })
                          }
                          const vZ = (0, Zx.createContext)(null);
                          let dZ = null;

                          function YZ() {
                            const [xx, px] = (0, Zx.useState)(null);
                            return (0, Zx.useEffect)((() => {
                              let xx = !1;
                              return dZ ??= Promise.all([gx.e(93), gx.e(97), gx.e(94), gx.e(98), gx.e(95), gx.e(96), gx.e(227), gx.e(39), gx.e(292)]).then((() => gx(43941))), dZ.then((gx => {
                                xx || px(gx)
                              }), (xx => {
                                console.error("Could not load the docs gallery's textures", xx), dZ = null
                              })), () => {
                                xx = !0
                              }
                            }), []), xx
                          }
                          const qZ = 24,
                            hZ = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function nZ(xx, px) {
                            const gx = "skins" === xx ? function(xx, px) {
                              const gx = Kg.find((px => xx.startsWith(px.heading)));
                              return gx ? function(xx, px) {
                                return `${xx}-${px}`
                              }(gx.prefix, px) : null
                            }(px.heading, px.name) : null;
                            return null === gx ? null : `${Qg}/${gx}.webp`
                          }

                          function oZ(xx) {
                            let {
                              kind: px,
                              entry: gx,
                              assets: Px,
                              renderedUrl: bx
                            } = xx;
                            const {
                              name: Fx
                            } = gx, [fx, zx] = (0, Zx.useState)(!1);
                            if ("icons" === px && tp(Fx)) return (0, Nx.jsx)(qg.b, {
                              className: "DocsTileIcon",
                              name: Fx
                            });
                            let kx = null;
                            var sx;
                            if ("icons" === px) kx = null !== (sx = null === Px || void 0 === Px ? void 0 : Px.getIngameIconUrl(Fx)) && void 0 !== sx ? sx : null;
                            else if ("particles" === px) {
                              var ax, wx, lx;
                              kx = null !== (ax = null === Px || void 0 === Px ? void 0 : Px.getParticleTextureUrl(null !== (wx = null === (lx = Og(Fx)) || void 0 === lx ? void 0 : lx.texture) && void 0 !== wx ? wx : Fx)) && void 0 !== ax ? ax : null
                            } else "skins" === px && (kx = null !== bx && void 0 !== bx ? bx : hZ.test(Fx) ? `/textures/charSkins/previews/${Fx}_preview.png` : null);
                            return !kx || fx ? (0, Nx.jsx)(Ix, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === px ? "person" : "image"
                            }) : (0, Nx.jsx)("img", {
                              className: Ux()("DocsTileImage", {
                                Pixelated: "skins" !== px
                              }),
                              src: kx,
                              srcSet: kx === bx ? `${kx} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${kx}`), zx(!0)
                              }
                            })
                          }

                          function LZ(xx) {
                            let {
                              entry: px,
                              isSong: gx
                            } = xx;
                            const Zx = sZ((xx => {
                                let {
                                  track: Zx
                                } = xx;
                                return (null === Zx || void 0 === Zx ? void 0 : Zx.name) === px.name && Zx.isSong === gx ? Zx.status : null
                              })),
                              Px = null !== Zx && "paused" !== Zx;
                            return (0, Nx.jsxs)("button", {
                              type: "button",
                              id: px.anchor,
                              className: Ux()("DocsSoundTile", {
                                Playing: Px
                              }),
                              "data-docs-track": ZZ(px.name, gx),
                              "aria-label": Px ? `Pause ${px.name}` : `Play ${px.name}`,
                              onClick: () => {
                                null !== Zx ? NZ() : wZ(px.name, gx)
                              },
                              children: [(0, Nx.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Nx.jsx)(Ix, {
                                  name: Px ? "pause" : "play"
                                })
                              }), (0, Nx.jsx)("code", {
                                className: "DocsSoundName",
                                children: px.name
                              }), px.caption && (0, Nx.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: px.caption
                              })]
                            })
                          }

                          function TZ(xx) {
                            let {
                              kind: px,
                              names: gx,
                              isSongs: Px
                            } = xx;
                            const bx = YZ(),
                              [Fx, fx] = vx(),
                              zx = !1 === (null === Fx || void 0 === Fx ? void 0 : Fx.failed) ? Fx.text : null,
                              kx = (0, Zx.useContext)(vZ),
                              [sx, ax] = (0, Zx.useState)(""),
                              wx = sx.trim().toLowerCase(),
                              lx = wx ? gx.filter((xx => xx.name.toLowerCase().includes(wx))) : gx;
                            return (0, Nx.jsxs)("div", {
                              className: "DocsGallery",
                              children: [gx.length > qZ && (0, Nx.jsx)(Yg, {
                                className: "DocsGalleryFilter",
                                value: sx,
                                placeholder: `Filter ${gx.length} names\u2026`,
                                label: "Filter names",
                                onChange: ax,
                                count: wx ? {
                                  visible: lx.length,
                                  total: gx.length
                                } : null
                              }), (0, Nx.jsx)("div", {
                                className: Ux()("DocsGalleryGrid", `Kind-${px}`, {
                                  Songs: Px
                                }),
                                children: lx.map((xx => {
                                  if ("sounds" === px) return (0, Nx.jsx)(LZ, {
                                    entry: xx,
                                    isSong: Px
                                  }, xx.anchor);
                                  if (kx && "particles" === px && Og(xx.name)) return (0, Nx.jsxs)("button", {
                                    type: "button",
                                    id: xx.anchor,
                                    className: Ux()("DocsTile Previewable", {
                                      Copied: zx === xx.name
                                    }),
                                    title: `Play "${xx.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      kx(xx.name), fx(xx.name)
                                    },
                                    children: [(0, Nx.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Nx.jsx)(oZ, {
                                        kind: px,
                                        entry: xx,
                                        assets: bx,
                                        renderedUrl: null
                                      }), (0, Nx.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Nx.jsx)(Ix, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Nx.jsx)("span", {
                                      className: "DocsTileName",
                                      children: zx === xx.name ? "Copied!" : xx.name
                                    })]
                                  }, xx.anchor);
                                  const gx = nZ(px, xx);
                                  return (0, Nx.jsxs)("button", {
                                    type: "button",
                                    id: xx.anchor,
                                    className: Ux()("DocsTile", {
                                      Copied: zx === xx.name
                                    }),
                                    title: `Copy "${xx.name}"`,
                                    onClick: () => {
                                      fx(xx.name)
                                    },
                                    children: [(0, Nx.jsx)("span", {
                                      className: Ux()("DocsTilePreview", {
                                        Rendered: null !== gx
                                      }),
                                      children: (0, Nx.jsx)(oZ, {
                                        kind: px,
                                        entry: xx,
                                        assets: bx,
                                        renderedUrl: gx
                                      })
                                    }), (0, Nx.jsx)("span", {
                                      className: "DocsTileName",
                                      children: zx === xx.name ? "Copied!" : xx.name
                                    })]
                                  }, xx.anchor)
                                }))
                              })]
                            })
                          }

                          function CZ(xx) {
                            let {
                              kind: px,
                              content: gx,
                              blocks: Zx
                            } = xx;
                            return (0, Nx.jsx)(Nx.Fragment, {
                              children: Jg(px, gx, Zx).map(((xx, gx) => "block" === xx.kind ? (0, Nx.jsx)(wg, {
                                block: xx.block
                              }, gx) : (0, Nx.jsx)(TZ, {
                                kind: px,
                                names: xx.names,
                                isSongs: xx.isSongs
                              }, gx)))
                            })
                          }
                          const HZ = [{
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

                          function BZ(xx) {
                            let {
                              cards: px = HZ,
                              label: gx = "Start here"
                            } = xx;
                            const Px = (0, Zx.useContext)(Np);
                            return (0, Nx.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": gx,
                              children: px.map((xx => {
                                let {
                                  pageId: px,
                                  countNoun: gx
                                } = xx;
                                const Zx = Wx(px);
                                return (0, Nx.jsxs)(bx.d, {
                                  to: Sx(Px, Zx),
                                  className: "DocsLandingCard",
                                  children: [(0, Nx.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Nx.jsx)(Ix, {
                                      name: Zx.icon
                                    })
                                  }), (0, Nx.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: Zx.title
                                  }), (0, Nx.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: Zx.summary
                                  }), gx && (0, Nx.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Ox(Zx).sections.length, " ", gx]
                                  })]
                                }, px)
                              }))
                            })
                          }
                          const eZ = 240;

                          function XZ(xx) {
                            let {
                              faces: px
                            } = xx;
                            return (0, Nx.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Nx.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${px.top}")`
                                }
                              }), (0, Nx.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${px.left}")`
                                }
                              }), (0, Nx.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${px.right}")`
                                }
                              })]
                            })
                          }

                          function yZ(xx) {
                            let {
                              src: px
                            } = xx;
                            const [gx, Px] = (0, Zx.useState)(!1);
                            return gx ? null : (0, Nx.jsx)("img", {
                              src: px,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${px}`), Px(!0)
                              }
                            })
                          }

                          function DZ(xx) {
                            let {
                              kind: px
                            } = xx;
                            const gx = dg(px),
                              Px = YZ(),
                              bx = (0, Fx.t)(),
                              [fx, zx] = (0, Zx.useState)(""),
                              [kx, sx] = (0, Zx.useState)(null),
                              [ax, wx] = (0, Zx.useState)(eZ),
                              [lx, cx] = (0, Zx.useState)(null),
                              vx = (0, Zx.useRef)(null),
                              Yx = fx.trim().toLowerCase();
                            (0, Zx.useEffect)((() => {
                              const xx = (0, ox.n)(bx.hash),
                                Zx = gx.entries.find((gx => yg(px, gx.name) === xx));
                              if (Zx) vx.current = Zx.name, zx(Zx.name), sx(null), cx(Zx.name);
                              else if (null !== vx.current) {
                                const xx = vx.current;
                                vx.current = null, zx((px => px === xx ? "" : px)), cx(null)
                              }
                            }), [gx, px, bx.hash, bx.key]), (0, Zx.useEffect)((() => {
                              var xx;
                              null !== lx && (null === (xx = document.getElementById(yg(px, lx))) || void 0 === xx || xx.scrollIntoView({
                                block: "center"
                              }))
                            }), [px, lx]);
                            const qx = gx.entries.filter((xx => (!Yx || xx.name.toLowerCase().includes(Yx)) && (!kx || xx.variants.includes(kx))));
                            return (0, Nx.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [gx.notes.length > 0 && (0, Nx.jsx)("div", {
                                className: "DocsProse",
                                children: gx.notes.map((xx => (0, Nx.jsx)("p", {
                                  children: xx
                                }, xx)))
                              }), gx.legend.length > 0 && (0, Nx.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, Nx.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, Nx.jsx)("thead", {
                                    children: (0, Nx.jsxs)("tr", {
                                      children: [(0, Nx.jsx)("th", {
                                        children: "Code"
                                      }), (0, Nx.jsx)("th", {
                                        children: "Variant"
                                      }), (0, Nx.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, Nx.jsx)("tbody", {
                                    children: gx.legend.map((xx => (0, Nx.jsxs)("tr", {
                                      children: [(0, Nx.jsx)("td", {
                                        children: (0, Nx.jsx)("button", {
                                          type: "button",
                                          className: Ux()("DocsVariantChip", {
                                            Active: kx === xx.code
                                          }),
                                          "aria-pressed": kx === xx.code,
                                          title: `Show only ${px} with ${xx.meaning} variants`,
                                          onClick: () => {
                                            sx(kx === xx.code ? null : xx.code)
                                          },
                                          children: xx.code
                                        })
                                      }), (0, Nx.jsx)("td", {
                                        children: xx.meaning
                                      }), (0, Nx.jsx)("td", {
                                        children: (0, Nx.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: xx.usage
                                        })
                                      })]
                                    }, xx.code)))
                                  })]
                                })
                              }), gx.examples.length > 0 && (0, Nx.jsx)(nx, {
                                lang: "text",
                                code: gx.examples.join("\n")
                              }), (0, Nx.jsx)(Yg, {
                                className: "DocsFilterBar",
                                value: fx,
                                placeholder: `Search ${gx.entries.length} ${px}\u2026`,
                                label: `Search ${px}`,
                                onChange: xx => {
                                  zx(xx), wx(eZ)
                                },
                                count: Yx || kx ? {
                                  visible: qx.length,
                                  total: gx.entries.length
                                } : null,
                                children: kx && (0, Nx.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    sx(null)
                                  },
                                  children: [kx, " ", (0, Nx.jsx)(Ix, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Nx.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: qx.slice(0, ax).map((xx => {
                                  const gx = "blocks" === px ? null === Px || void 0 === Px ? void 0 : Px.getBlockFaces(xx.name) : null,
                                    Zx = Px && !gx ? Px.getItemTextureUrl(xx.name) : null;
                                  return (0, Nx.jsxs)("div", {
                                    id: yg(px, xx.name),
                                    className: Ux()("DocsCatalogueTile", {
                                      Linked: xx.name === lx
                                    }),
                                    children: [(0, Nx.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [gx && (0, Nx.jsx)(XZ, {
                                        faces: gx
                                      }), Zx && (0, Nx.jsx)(yZ, {
                                        src: Zx
                                      })]
                                    }), (0, Nx.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: xx.name
                                    }), xx.variants.length > 0 && (0, Nx.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: xx.variants.map((xx => (0, Nx.jsx)("span", {
                                        children: xx
                                      }, xx)))
                                    }), (0, Nx.jsx)(dx, {
                                      text: xx.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, xx.name)
                                }))
                              }), qx.length > ax && (0, Nx.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  wx(qx.length)
                                },
                                children: ["Show all ", qx.length]
                              }), 0 === qx.length && (0, Nx.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", px, " match."]
                              })]
                            })
                          }
                          var JZ = gx(6846),
                            QZ = gx(800);
                          const KZ = .95 * JZ.d;

                          function WZ(xx) {
                            return /^\s*```/.test(xx)
                          }

                          function tZ(xx, px) {
                            const gx = [
                              []
                            ];
                            let Zx = !1;
                            for (const Px of xx.split("\n")) !Zx && px(Px) && gx.at(-1).length > 0 && gx.push([]), WZ(Px) && (Zx = !Zx), gx.at(-1).push(Px);
                            return gx.map((xx => xx.join("\n").trim())).filter(Boolean)
                          }

                          function OZ(xx, px) {
                            const gx = `${"#".repeat(px)} `,
                              Zx = [];
                            let Px = !1;
                            for (const Ux of xx.split("\n")) WZ(Ux) ? Px = !Px : !Px && Ux.startsWith(gx) && Zx.push(Ux.slice(gx.length).trim());
                            return Zx
                          }

                          function VZ(xx) {
                            return xx.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class MZ {
                            constructor(xx, px) {
                              this.origin = px, this.pages = void 0, this.partPaths = new Map;
                              const gx = xx.map((xx => {
                                const px = px => this.resolveLinks(xx, px).length,
                                  gx = function(xx, px) {
                                    const gx = xx.map((xx => px(xx.markdown) + 2)),
                                      Zx = gx.reduce(((xx, px) => xx + px), 0),
                                      Px = Zx / Math.ceil(Zx / KZ),
                                      Ux = [];
                                    let bx = 0;
                                    return xx.forEach(((xx, px) => {
                                      const Zx = gx[px];
                                      (0 === Ux.length || bx + Zx > KZ || bx + Zx / 2 > Px) && (Ux.push([]), bx = 0), Ux.at(-1).push(xx), bx += Zx
                                    })), Ux
                                  }(function(xx, px) {
                                    return tZ(xx, (xx => xx.startsWith("## "))).flatMap((xx => {
                                      var gx;
                                      const Zx = null !== (gx = OZ(xx, 2)[0]) && void 0 !== gx ? gx : "";
                                      if (px(xx) <= KZ) return [{
                                        markdown: xx,
                                        section: Zx
                                      }];
                                      let Px = !1,
                                        Ux = "";
                                      return tZ(xx, (xx => {
                                        const px = Px && "" !== xx.trim();
                                        return Px = "" === xx.trim(), px
                                      })).map((xx => {
                                        var px;
                                        const gx = OZ(xx, 3),
                                          Px = xx.startsWith("### ") ? gx[0] : Ux;
                                        return Ux = null !== (px = gx.at(-1)) && void 0 !== px ? px : Ux, {
                                          markdown: xx,
                                          section: Zx || Px
                                        }
                                      }))
                                    }))
                                  }(VZ(xx), px), px);
                                return {
                                  page: xx,
                                  groups: gx.length > 1 ? gx : []
                                }
                              }));
                              for (const {
                                  page: Zx,
                                  groups: Px
                                }
                                of gx) Px.forEach(((xx, px) => {
                                const gx = (0, JZ.v)(Zx.slug, px);
                                for (const Px of xx.flatMap((xx => [...OZ(xx.markdown, 2), ...OZ(xx.markdown, 3)]))) {
                                  const xx = `${Zx.id}#${(0,ox.r)(Px)}`;
                                  this.partPaths.has(xx) || this.partPaths.set(xx, gx)
                                }
                              }));
                              this.pages = gx.map((xx => {
                                let {
                                  page: px,
                                  groups: gx
                                } = xx;
                                return {
                                  page: px,
                                  path: (0, JZ.u)(px.slug),
                                  markdown: `# ${px.title}\n\n${this.resolveLinks(px,VZ(px))}\n`,
                                  parts: gx.map(((xx, Zx) => this.renderPart(px, xx, Zx, gx.length)))
                                }
                              }))
                            }
                            url(xx) {
                              return `${this.origin}${xx}`
                            }
                            getPage(xx) {
                              return this.pages.find((px => px.page.id === xx))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((xx => (xx.parts.length > 0 ? xx.parts : [{
                                path: xx.path,
                                label: "",
                                markdown: xx.markdown
                              }]).filter((xx => xx.markdown.length > JZ.d))))
                            }
                            markdownUrl(xx, px) {
                              const gx = px && this.partPaths.get(`${xx.id}#${px}`) || (0, JZ.u)(xx.slug);
                              return this.url(px ? `${gx}#${px}` : gx)
                            }
                            resolveLinks(xx, px) {
                              return px.replace(/\]\((#[^)]+)\)/g, ((px, gx) => {
                                var Zx;
                                const Px = null !== (Zx = Mx(gx)) && void 0 !== Zx ? Zx : this.samePageTarget(xx, gx);
                                return Px ? `](${this.markdownUrl(Px.page,Px.anchor)})` : px
                              }))
                            }
                            samePageTarget(xx, px) {
                              const gx = (0, ox.r)(px.slice(1));
                              return Vx(xx, gx) ? {
                                page: xx,
                                anchor: gx
                              } : null
                            }
                            renderPart(xx, px, gx, Zx) {
                              const Px = function(xx) {
                                  const px = xx.map((xx => xx.section)).filter(Boolean);
                                  if (0 === px.length) return "";
                                  const gx = px[0],
                                    Zx = px.at(-1);
                                  return gx === Zx ? gx : `${gx} to ${Zx}`
                                }(px),
                                Ux = px.map((xx => xx.markdown)).join("\n\n"),
                                bx = Px ? `It covers ${Px}. ` : "",
                                Fx = `Part ${gx+1} of ${Zx} of [${xx.title}](${this.url((0,JZ.u)(xx.slug))}). ${bx}[llms.txt](${this.url(JZ.j)}) lists every part.`;
                              return {
                                path: (0, JZ.v)(xx.slug, gx),
                                label: Px,
                                markdown: `# ${xx.title}, part ${gx+1} of ${Zx}\n\n${Fx}\n\n${this.resolveLinks(xx,Ux)}\n`
                              }
                            }
                            llmsTxt(xx) {
                              const px = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${GZ(JZ.d)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const gx of Kx) {
                                px.push("", `## ${gx.title}`, "");
                                for (const xx of gx.pageIds) {
                                  const gx = this.getPage(xx),
                                    {
                                      page: Zx,
                                      parts: Px
                                    } = gx,
                                    Ux = `About ${GZ(gx.markdown.length)} tokens${Px.length>0?`, in ${Px.length} parts:`:"."}`;
                                  px.push(`- [${Zx.title}](${this.url(gx.path)}): ${Zx.summary} ${Ux}`), Px.forEach(((xx, gx) => {
                                    px.push(`  - [Part ${gx+1}${xx.label?`: ${xx.label}`:""}](${this.url(xx.path)})`)
                                  }))
                                }
                              }
                              return px.push("", "## Optional", "", `- [Every page in one file](${this.url(JZ.h)}): About ${GZ(xx.length)} tokens, for a model with a large context window.`, ""), px.join("\n")
                            }
                            llmsFullTxt() {
                              return Kx.flatMap((xx => xx.pageIds.map((xx => this.getPage(xx).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const xx = this.llmsFullTxt(),
                                px = this.llmsTxt(xx),
                                gx = new Map([
                                  [JZ.o, px],
                                  [JZ.j, px],
                                  [JZ.h, xx]
                                ]);
                              for (const Zx of this.pages) {
                                gx.set(Zx.path, Zx.markdown);
                                for (const xx of Zx.parts) gx.set(xx.path, xx.markdown)
                              }
                              return gx
                            }
                          }

                          function GZ(xx) {
                            return `${Math.max(1,Math.round(xx/4e3))}K`
                          }
                          let SZ = null;

                          function uZ() {
                            return SZ ??= new MZ(Qx, QZ.d), SZ
                          }
                          var iZ = gx(6855);
                          const rZ = [iZ.g, iZ.p];

                          function mZ(xx) {
                            return uZ().getPage(xx.id).parts.length > 0 ? `Read ${JZ.n}, then the parts of the Bloxd Code API's ${xx.title} page it lists, so I can ask questions about it.` : `Read ${QZ.d}${(0,JZ.u)(xx.slug)} so I can ask questions about it. ${iZ.o}`
                          }

                          function EZ(xx) {
                            let {
                              page: px
                            } = xx;
                            const [gx, Zx] = vx();
                            return (0, Nx.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Nx.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  Zx(uZ().getPage(px.id).markdown)
                                },
                                children: [(0, Nx.jsx)(Ix, {
                                  name: !1 === (null === gx || void 0 === gx ? void 0 : gx.failed) ? "check" : "copy"
                                }), (0, Nx.jsx)("span", {
                                  children: gx ? gx.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), rZ.map((xx => (0, Nx.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, iZ.e)(xx, mZ(px)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Nx.jsx)(Ix, {
                                  name: "external-link"
                                }), (0, Nx.jsxs)("span", {
                                  children: ["Open in ", xx.name]
                                })]
                              }, xx.name)))]
                            })
                          }
                          var jZ = gx(6860);

                          function RZ(xx) {
                            let {
                              label: px,
                              min: gx,
                              max: Zx,
                              step: Px,
                              low: Ux,
                              high: bx,
                              onChange: Fx
                            } = xx;
                            return (0, Nx.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Nx.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Nx.jsx)("span", {
                                  children: px
                                }), (0, Nx.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Ux === bx ? Ux : `${Ux}\u2013${bx}`
                                })]
                              }), (0, Nx.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Nx.jsx)("input", {
                                  type: "range",
                                  min: gx,
                                  max: Zx,
                                  step: Px,
                                  value: Math.min(Zx, Ux),
                                  "aria-label": `Minimum ${px.toLowerCase()}`,
                                  onChange: xx => {
                                    const px = Number(xx.target.value);
                                    Fx(px, Math.max(px, bx))
                                  }
                                }), (0, Nx.jsx)("input", {
                                  type: "range",
                                  min: gx,
                                  max: Zx,
                                  step: Px,
                                  value: Math.min(Zx, bx),
                                  "aria-label": `Maximum ${px.toLowerCase()}`,
                                  onChange: xx => {
                                    const px = Number(xx.target.value);
                                    Fx(Math.min(px, Ux), px)
                                  }
                                })]
                              })]
                            })
                          }

                          function AZ(xx) {
                            let {
                              label: px,
                              min: gx,
                              max: Zx,
                              step: Px,
                              value: Ux,
                              onChange: bx,
                              format: Fx = String
                            } = xx;
                            return (0, Nx.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Nx.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Nx.jsx)("span", {
                                  children: px
                                }), (0, Nx.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Fx(Ux)
                                })]
                              }), (0, Nx.jsx)("input", {
                                type: "range",
                                min: gx,
                                max: Zx,
                                step: Px,
                                value: Math.min(Zx, Math.max(gx, Ux)),
                                "aria-label": px,
                                onChange: xx => {
                                  bx(Number(xx.target.value))
                                }
                              })]
                            })
                          }

                          function xP(xx) {
                            let {
                              opts: px,
                              onChange: gx
                            } = xx;
                            const Zx = px.colorGradients;
                            if (!Sg(Zx)) return (0, Nx.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Nx.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Nx.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Nx.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: Zx.map(((xx, px) => (0, Nx.jsx)("input", {
                                  type: "color",
                                  value: (0, jZ.d)(xx.color),
                                  "aria-label": `Colour ${px+1}`,
                                  onChange: xx => {
                                    const Px = [...Zx];
                                    Px[px] = {
                                      color: (0, jZ.c)(xx.target.value)
                                    }, gx(Px)
                                  }
                                }, px)))
                              })]
                            });
                            const Px = (xx, px) => {
                              const Px = [...Zx];
                              Px[xx] = px, gx(Px)
                            };
                            return (0, Nx.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Nx.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Nx.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, Nx.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), Zx.map(((xx, px) => {
                                var gx;
                                const Zx = null !== (gx = xx.maxColor) && void 0 !== gx ? gx : xx.minColor;
                                return (0, Nx.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Nx.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * xx.timeFraction), "%"]
                                  }), (0, Nx.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,jZ.d)(xx.minColor)}, ${(0,jZ.d)(Zx)})`
                                    }
                                  }), (0, Nx.jsx)("input", {
                                    type: "color",
                                    value: (0, jZ.d)(xx.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*xx.timeFraction)}%`,
                                    onChange: gx => {
                                      Px(px, {
                                        ...xx,
                                        minColor: [...(0, jZ.c)(gx.target.value), xx.minColor[3]]
                                      })
                                    }
                                  }), (0, Nx.jsx)("input", {
                                    type: "color",
                                    value: (0, jZ.d)(Zx),
                                    "aria-label": `Maximum colour at ${Math.round(100*xx.timeFraction)}%`,
                                    onChange: gx => {
                                      Px(px, {
                                        ...xx,
                                        maxColor: [...(0, jZ.c)(gx.target.value), Zx[3]]
                                      })
                                    }
                                  })]
                                }, px)
                              }))]
                            })
                          }
                          const pP = [-.5, -.5, -.5],
                            gP = [.5, .5, .5],
                            ZP = [0, 1, 2, 3, 4, 5, 6, 7].map((xx => [1 & xx ? gP[0] : pP[0], 2 & xx ? gP[1] : pP[1], 4 & xx ? gP[2] : pP[2]]));class PP {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(xx, px, gx, Zx) {
                              const Px = Math.round(31 * px),
                                Ux = Math.round(31 * gx),
                                bx = Math.round(31 * Zx),
                                Fx = `${Px}|${Ux}|${bx}`;
                              let fx = this.tints.get(xx);
                              (!fx || fx.size > 2e3) && (fx = new Map, this.tints.set(xx, fx));
                              let zx = fx.get(Fx);
                              if (zx) return zx;
                              zx = document.createElement("canvas"), zx.width = xx.naturalWidth || 16, zx.height = xx.naturalHeight || 16;
                              const kx = zx.getContext("2d");
                              return kx ? (kx.imageSmoothingEnabled = !1, kx.drawImage(xx, 0, 0, zx.width, zx.height), kx.globalCompositeOperation = "multiply", kx.fillStyle = `rgb(${Px/31*255}, ${Ux/31*255}, ${bx/31*255})`, kx.fillRect(0, 0, zx.width, zx.height), kx.globalCompositeOperation = "destination-in", kx.drawImage(xx, 0, 0, zx.width, zx.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), fx.set(Fx, zx), zx
                            }
                          }

                          function UP(xx) {
                            let {
                              opts: px,
                              textureUrl: gx,
                              burst: Px,
                              paused: Ux
                            } = xx;
                            const bx = (0, Zx.useRef)(null),
                              Fx = (0, Zx.useRef)(px);
                            Fx.current = px;
                            const fx = (0, Zx.useRef)(Ux);
                            fx.current = Ux;
                            const zx = (0, Zx.useRef)(null),
                              kx = (0, Zx.useRef)(null),
                              sx = (0, Zx.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(xx) {
                                let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const gx = [-.5, -.5, -.5],
                                  Zx = [.5, .5, .5];
                                let Px = .5;
                                for (let Ux = 0; Ux < 40; Ux++) {
                                  const Ux = ig(xx, gx, Zx, px),
                                    bx = Math.max(Ux.life / 30, .001);
                                  for (; Eg(Ux, xx.gravity, bx);) Px = Math.max(Px, Math.hypot(Ux.pos[0], Ux.pos[1], Ux.pos[2]) + Ux.size / 2)
                                }
                                return Px
                              }(px)))), [px]),
                              ax = (0, Zx.useRef)(sx);
                            return ax.current = sx, (0, Zx.useEffect)((() => {
                              if (zx.current = null, !gx) return;
                              const xx = new Image;
                              let px = !1;
                              return xx.onload = () => {
                                px || (zx.current = xx)
                              }, xx.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${gx}`)
                              }, xx.src = gx, () => {
                                px = !0
                              }
                            }), [gx]), (0, Zx.useEffect)((() => {
                              var xx;
                              null === (xx = kx.current) || void 0 === xx || xx.call(kx)
                            }), [px, Px]), (0, Zx.useEffect)((() => {
                              const xx = bx.current,
                                px = null === xx || void 0 === xx ? void 0 : xx.getContext("2d");
                              if (!xx || !px) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const gx = new PP;
                              let Zx = [],
                                Px = 0,
                                Ux = -.7,
                                sx = ax.current,
                                wx = performance.now(),
                                Nx = 0,
                                lx = !0,
                                Ix = null;
                              const cx = () => {
                                const xx = Fx.current,
                                  px = Math.min(400, Math.max(0, Math.ceil(xx.manualEmitCount)));
                                Zx = [];
                                for (let gx = 0; gx < px; gx++) Zx.push(ig(xx, pP, gP, Math.random));
                                Px = 0
                              };
                              kx.current = cx, cx();
                              const vx = bx => {
                                Nx = requestAnimationFrame(vx);
                                const kx = Math.min(.05, (bx - wx) / 1e3);
                                if (wx = bx, !lx) return;
                                const dx = window.devicePixelRatio || 1,
                                  Yx = Math.round(xx.clientWidth * dx),
                                  qx = Math.round(xx.clientHeight * dx);
                                if (0 === Yx || 0 === qx) return;
                                xx.width === Yx && xx.height === qx || (xx.width = Yx, xx.height = qx);
                                const hx = Fx.current;
                                null === Ix && (Ux += .18 * kx), sx += (ax.current - sx) * Math.min(1, 4 * kx);
                                const nx = .6 * kx;
                                Zx = Zx.filter((xx => Eg(xx, hx.gravity, nx))), 0 !== Zx.length || fx.current || (Px += kx, Px > .6 && cx());
                                const ox = function(xx, px, gx, Zx) {
                                  const Px = 3.2 * Zx,
                                    Ux = .44 * Math.min(xx, px) * Px / Zx,
                                    bx = Math.cos(gx),
                                    Fx = Math.sin(gx),
                                    fx = Math.cos(.42),
                                    zx = Math.sin(.42);
                                  return (gx, Zx, kx) => {
                                    const sx = gx * Fx + kx * bx,
                                      ax = Px - (Zx * zx + sx * fx);
                                    if (ax < .05) return null;
                                    const wx = Ux / ax;
                                    return {
                                      x: xx / 2 + (gx * bx - kx * Fx) * wx,
                                      y: px / 2 - (Zx * fx - sx * zx) * wx,
                                      scale: wx,
                                      depth: ax
                                    }
                                  }
                                }(Yx, qx, Ux, sx);
                                ! function(xx, px, gx, Zx, Px) {
                                  const Ux = xx.createLinearGradient(0, 0, 0, gx);
                                  Ux.addColorStop(0, "#23262d"), Ux.addColorStop(1, "#16181c"), xx.globalCompositeOperation = "source-over", xx.globalAlpha = 1, xx.fillStyle = Ux, xx.fillRect(0, 0, px, gx);
                                  const bx = (px, gx) => {
                                      const Px = Zx(px[0], px[1], px[2]),
                                        Ux = Zx(gx[0], gx[1], gx[2]);
                                      Px && Ux && (xx.beginPath(), xx.moveTo(Px.x, Px.y), xx.lineTo(Ux.x, Ux.y), xx.stroke())
                                    },
                                    Fx = Math.ceil(Px) + 1,
                                    fx = pP[1];
                                  xx.lineWidth = 1, xx.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let zx = -Fx; zx <= Fx; zx++) bx([zx + .5, fx, .5 - Fx], [zx + .5, fx, Fx + .5]), bx([.5 - Fx, fx, zx + .5], [Fx + .5, fx, zx + .5]);
                                  xx.strokeStyle = "rgba(255, 255, 255, 0.28)", xx.setLineDash([4, 4]);
                                  for (const zx of ZP)
                                    for (const xx of ZP) {
                                      const px = [0, 1, 2].filter((px => zx[px] !== xx[px]));
                                      1 === px.length && zx[px[0]] < xx[px[0]] && bx(zx, xx)
                                    }
                                  xx.setLineDash([])
                                }(px, Yx, qx, ox, sx);
                                const Lx = zx.current,
                                  Tx = Zx.map((xx => ({
                                    particle: xx,
                                    at: ox(xx.pos[0], xx.pos[1], xx.pos[2])
                                  }))).filter((xx => null !== xx.at)).sort(((xx, px) => px.at.depth - xx.at.depth));
                                px.imageSmoothingEnabled = !1;
                                for (const xx of function(xx) {
                                    switch (xx) {
                                      case tg.g.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case tg.g.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case tg.g.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case tg.g.MultiplyAdd:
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
                                  }(hx.blendMode)) {
                                  px.globalCompositeOperation = xx.operation;
                                  for (const {
                                      particle: Zx,
                                      at: Px
                                    }
                                    of Tx) {
                                    const [Ux, bx, Fx, fx] = mg(Zx), zx = Math.max(1, Zx.size * Px.scale);
                                    px.globalAlpha = xx.usesAlpha ? Math.min(1, Math.max(0, fx)) : 1, Lx ? px.drawImage(gx.get(Lx, Ux, bx, Fx), Px.x - zx / 2, Px.y - zx / 2, zx, zx) : (px.fillStyle = `rgb(${255*Ux}, ${255*bx}, ${255*Fx})`, px.fillRect(Px.x - zx / 2, Px.y - zx / 2, zx, zx))
                                  }
                                }
                                px.globalCompositeOperation = "source-over", px.globalAlpha = 1
                              };
                              Nx = requestAnimationFrame(vx);
                              const dx = new IntersectionObserver((xx => {
                                let [px] = xx;
                                lx = px.isIntersecting
                              }));
                              dx.observe(xx);
                              const Yx = px => {
                                  Ix = px.clientX, xx.setPointerCapture(px.pointerId)
                                },
                                qx = xx => {
                                  null !== Ix && (Ux += .01 * (xx.clientX - Ix), Ix = xx.clientX)
                                },
                                hx = () => {
                                  Ix = null
                                };
                              return xx.addEventListener("pointerdown", Yx), xx.addEventListener("pointermove", qx), xx.addEventListener("pointerup", hx), xx.addEventListener("pointercancel", hx), () => {
                                cancelAnimationFrame(Nx), dx.disconnect(), kx.current = null, xx.removeEventListener("pointerdown", Yx), xx.removeEventListener("pointermove", qx), xx.removeEventListener("pointerup", hx), xx.removeEventListener("pointercancel", hx)
                              }
                            }), []), (0, Nx.jsx)("canvas", {
                              ref: bx,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${px.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const bP = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            FP = [{
                              mode: tg.g.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: tg.g.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: tg.g.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: tg.g.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: tg.g.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            fP = (0, Zx.forwardRef)((function(xx, px) {
                              var gx, Px;
                              let {
                                textures: bx
                              } = xx;
                              const Fx = YZ(),
                                fx = (0, Zx.useRef)(null),
                                [zx, kx] = (0, Zx.useState)(Vg),
                                [sx, ax] = (0, Zx.useState)("example"),
                                [wx, lx] = (0, Zx.useState)(0),
                                [cx, vx] = (0, Zx.useState)(!1),
                                Yx = xx => {
                                  const px = "example" === xx ? Vg : Og(xx);
                                  px && (kx(px), ax(xx))
                                };
                              (0, Zx.useImperativeHandle)(px, (() => ({
                                preview: xx => {
                                  var px;
                                  Yx(xx), null === (px = fx.current) || void 0 === px || px.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const qx = xx => {
                                  kx({
                                    ...zx,
                                    ...xx
                                  }), ax(null)
                                },
                                hx = function(xx, px) {
                                  if (null !== px) return `${xZ}    presetId: "${px}",\n${pZ}\n})`;
                                  const gx = xx.velocityGradients.map((xx => `        {\n            timeFraction: ${jg(xx.timeFraction)},\n            factor: ${jg(xx.factor)},\n            factor2: ${jg(xx.factor2)},\n        },`)),
                                    Zx = [`    dir1: ${Rg(xx.dir1)},`, `    dir2: ${Rg(xx.dir2)},`, pZ, `    texture: "${xx.texture}",`, `    minLifeTime: ${jg(xx.minLifeTime)},`, `    maxLifeTime: ${jg(xx.maxLifeTime)},`, `    minEmitPower: ${jg(xx.minEmitPower)},`, `    maxEmitPower: ${jg(xx.maxEmitPower)},`, `    minSize: ${jg(xx.minSize)},`, `    maxSize: ${jg(xx.maxSize)},`, `    manualEmitCount: ${jg(xx.manualEmitCount)},`, `    gravity: ${Rg(xx.gravity)},`, `    colorGradients: ${Ag(xx.colorGradients,"    ")},`, `    velocityGradients: ${gx.length>0?`[\n${gx.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${jg(xx.blendMode)},`];
                                  return void 0 !== xx.hideDist && Zx.push(`    hideDist: ${jg(xx.hideDist)},`), `${xZ}${Zx.join("\n")}\n})`
                                }(zx, null === sx || "example" === sx ? null : sx),
                                ox = bx.includes(zx.texture) ? bx : [...bx, zx.texture];
                              return (0, Nx.jsxs)("section", {
                                ref: fx,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, Nx.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, Nx.jsxs)("div", {
                                    children: [(0, Nx.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, Nx.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, Nx.jsx)(dx, {
                                    text: hx,
                                    label: "Copy code"
                                  })]
                                }), (0, Nx.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Nx.jsx)("button", {
                                    type: "button",
                                    className: Ux()("DocsVariantChip", {
                                      Active: "example" === sx
                                    }),
                                    onClick: () => {
                                      Yx("example")
                                    },
                                    children: "Example"
                                  }), bP.filter((xx => null !== Og(xx))).map((xx => (0, Nx.jsx)("button", {
                                    type: "button",
                                    className: Ux()("DocsVariantChip", {
                                      Active: sx === xx
                                    }),
                                    onClick: () => {
                                      Yx(xx)
                                    },
                                    children: xx
                                  }, xx))), (0, Nx.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== sx && void 0 !== sx ? sx : "custom",
                                    "aria-label": "Preset",
                                    onChange: xx => {
                                      Yx(xx.target.value)
                                    },
                                    children: [(0, Nx.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === sx && (0, Nx.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Wg.d.map((xx => (0, Nx.jsx)("option", {
                                      value: xx,
                                      children: xx
                                    }, xx)))]
                                  })]
                                }), (0, Nx.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Nx.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Nx.jsx)(UP, {
                                      opts: zx,
                                      textureUrl: null !== (gx = null === Fx || void 0 === Fx ? void 0 : Fx.getParticleTextureUrl(zx.texture)) && void 0 !== gx ? gx : null,
                                      burst: wx,
                                      paused: cx
                                    }), (0, Nx.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Nx.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          lx(wx + 1)
                                        },
                                        children: [(0, Nx.jsx)(Ix, {
                                          name: "replay"
                                        }), (0, Nx.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Nx.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": cx,
                                        onClick: () => {
                                          vx(!cx)
                                        },
                                        children: [(0, Nx.jsx)(Ix, {
                                          name: cx ? "play" : "pause"
                                        }), (0, Nx.jsx)("span", {
                                          children: cx ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, Nx.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, Nx.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Nx.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, Nx.jsx)("span", {
                                          children: "Texture"
                                        }), (0, Nx.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: zx.texture
                                        })]
                                      }), (0, Nx.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: ox.map((xx => {
                                          var px;
                                          const gx = null !== (px = null === Fx || void 0 === Fx ? void 0 : Fx.getParticleTextureUrl(xx)) && void 0 !== px ? px : null;
                                          return (0, Nx.jsx)("button", {
                                            type: "button",
                                            className: Ux()("DocsParticleTexture", {
                                              Active: zx.texture === xx
                                            }),
                                            title: xx,
                                            "aria-label": xx,
                                            "aria-pressed": zx.texture === xx,
                                            onClick: () => {
                                              qx({
                                                texture: xx
                                              })
                                            },
                                            children: gx ? (0, Nx.jsx)("img", {
                                              src: gx,
                                              alt: ""
                                            }) : (0, Nx.jsx)(Ix, {
                                              name: "image"
                                            })
                                          }, xx)
                                        }))
                                      })]
                                    }), (0, Nx.jsx)(AZ, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: zx.manualEmitCount,
                                      onChange: xx => {
                                        qx({
                                          manualEmitCount: xx
                                        })
                                      }
                                    }), (0, Nx.jsx)(RZ, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: zx.minLifeTime,
                                      high: zx.maxLifeTime,
                                      onChange: (xx, px) => {
                                        qx({
                                          minLifeTime: xx,
                                          maxLifeTime: px
                                        })
                                      }
                                    }), (0, Nx.jsx)(RZ, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: zx.minEmitPower,
                                      high: zx.maxEmitPower,
                                      onChange: (xx, px) => {
                                        qx({
                                          minEmitPower: xx,
                                          maxEmitPower: px
                                        })
                                      }
                                    }), (0, Nx.jsx)(RZ, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: zx.minSize,
                                      high: zx.maxSize,
                                      onChange: (xx, px) => {
                                        qx({
                                          minSize: xx,
                                          maxSize: px
                                        })
                                      }
                                    }), (0, Nx.jsx)(AZ, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (Px = zx.gravity[1]) && void 0 !== Px ? Px : 0,
                                      onChange: xx => {
                                        var px, gx;
                                        qx({
                                          gravity: [null !== (px = zx.gravity[0]) && void 0 !== px ? px : 0, xx, null !== (gx = zx.gravity[2]) && void 0 !== gx ? gx : 0]
                                        })
                                      }
                                    }), (0, Nx.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Nx.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, Nx.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, Nx.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: zx.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: xx => {
                                          qx({
                                            blendMode: Number(xx.target.value)
                                          })
                                        },
                                        children: FP.map((xx => {
                                          let {
                                            mode: px,
                                            label: gx
                                          } = xx;
                                          return (0, Nx.jsx)("option", {
                                            value: px,
                                            children: gx
                                          }, px)
                                        }))
                                      })]
                                    }), (0, Nx.jsx)(xP, {
                                      opts: zx,
                                      onChange: xx => {
                                        qx({
                                          colorGradients: xx
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Nx.jsx)(nx, {
                                  code: hx,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var zP = gx(6042),
                            kP = gx(2357);

                          function sP(xx, px) {
                            return xx ? zP.d.includes(px) ? xx.getIngameIconUrl(px) : xx.getItemIconUrl(px) : null
                          }

                          function aP(xx) {
                            var px, gx, Zx;
                            let {
                              part: Px,
                              assets: bx
                            } = xx;
                            const Fx = sP(bx, Px.icon),
                              fx = null !== (px = null === (gx = Px.style) || void 0 === gx ? void 0 : gx.fontSize) && void 0 !== px ? px : "1.8em",
                              zx = (0, Kp.Ub)(Px.style);
                            return (0, Nx.jsxs)("span", {
                              className: Ux()("DocsBloxdTextIcon", {
                                Missing: !Fx
                              }),
                              style: {
                                width: fx,
                                height: fx,
                                opacity: null === (Zx = Px.style) || void 0 === Zx ? void 0 : Zx.opacity
                              },
                              title: Fx ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [Fx && zx && (0, Nx.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: zx,
                                  maskImage: `url("${Fx}")`,
                                  WebkitMaskImage: `url("${Fx}")`
                                }
                              }), Fx ? (0, Nx.jsx)("img", {
                                src: Fx,
                                alt: "",
                                className: Ux()({
                                  Tinted: zx
                                })
                              }) : (0, Nx.jsx)(Ix, {
                                name: "image"
                              })]
                            })
                          }

                          function wP(xx) {
                            let {
                              parts: px,
                              className: gx
                            } = xx;
                            const Zx = YZ(),
                              Px = [];
                            let bx = [];
                            const Fx = xx => {
                              bx.length > 0 && (Px.push((0, Nx.jsx)(kP.e, {
                                text: bx
                              }, `run-${xx}`)), bx = [])
                            };
                            return px.forEach(((xx, px) => {
                              "icon" !== Mp(xx) || tp(xx.icon) ? bx.push(xx) : (Fx(px), Px.push((0, Nx.jsx)(aP, {
                                part: xx,
                                assets: Zx
                              }, `icon-${px}`)))
                            })), Fx(px.length), (0, Nx.jsx)("div", {
                              className: Ux()("DocsStyledTextPreview", gx),
                              children: Px
                            })
                          }
                          const NP = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let lP = null;

                          function IP(xx) {
                            if (lP ??= document.createElement("canvas").getContext("2d"), !lP) return "#000000";
                            lP.fillStyle = "#000000", lP.fillStyle = xx;
                            const px = lP.fillStyle;
                            return px.startsWith("#") ? px : "#000000"
                          }

                          function cP(xx) {
                            let {
                              value: px,
                              label: gx,
                              onChange: Zx
                            } = xx;
                            return (0, Nx.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Nx.jsx)("input", {
                                type: "color",
                                value: IP(px),
                                "aria-label": `${gx} picker`,
                                onChange: xx => {
                                  Zx(xx.target.value)
                                }
                              }), (0, Nx.jsx)("input", {
                                type: "text",
                                value: px,
                                placeholder: "#ffb914 or gold",
                                "aria-label": gx,
                                spellCheck: !1,
                                onChange: xx => {
                                  Zx(xx.target.value)
                                }
                              })]
                            })
                          }

                          function vP(xx) {
                            let {
                              value: px,
                              fontAwesomeIcons: gx,
                              onChange: Px
                            } = xx;
                            const bx = YZ(),
                              [Fx, fx] = (0, Zx.useState)(tp(px) ? "fontAwesome" : "bloxd"),
                              [zx, kx] = (0, Zx.useState)(""),
                              sx = zx.trim().toLowerCase(),
                              ax = "bloxd" === Fx ? zP.d : gx,
                              wx = sx ? ax.filter((xx => xx.toLowerCase().includes(sx))) : ax;
                            return (0, Nx.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Nx.jsx)("input", {
                                type: "text",
                                value: px,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: xx => {
                                  Px(xx.target.value)
                                }
                              }), (0, Nx.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, Nx.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((xx => (0, Nx.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": Fx === xx,
                                    className: Ux()("DocsVariantChip", {
                                      Active: Fx === xx
                                    }),
                                    onClick: () => {
                                      fx(xx)
                                    },
                                    children: "bloxd" === xx ? `Bloxd icons (${zP.d.length})` : `Font Awesome (${gx.length})`
                                  }, xx))), (0, Nx.jsx)("input", {
                                    type: "search",
                                    value: zx,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: xx => {
                                      kx(xx.target.value)
                                    }
                                  })
                                ]
                              }), (0, Nx.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [wx.map((xx => {
                                  const gx = "bloxd" === Fx ? sP(bx, xx) : null;
                                  return (0, Nx.jsx)("button", {
                                    type: "button",
                                    title: xx,
                                    "aria-label": xx,
                                    "aria-pressed": xx === px,
                                    className: Ux()("DocsIconPickerOption", {
                                      Active: xx === px
                                    }),
                                    onClick: () => {
                                      Px(xx)
                                    },
                                    children: "fontAwesome" === Fx ? (0, Nx.jsx)(qg.b, {
                                      name: xx
                                    }) : gx ? (0, Nx.jsx)("img", {
                                      src: gx,
                                      alt: ""
                                    }) : (0, Nx.jsx)(Ix, {
                                      name: "image"
                                    })
                                  }, xx)
                                })), 0 === wx.length && (0, Nx.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", zx, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function dP(xx) {
                            let {
                              property: px,
                              value: gx,
                              fontAwesomeIcons: Zx,
                              onChange: Px
                            } = xx;
                            const {
                              field: Ux,
                              label: bx
                            } = px, Fx = xx => "" !== xx || px.isRequired ? xx : void 0;
                            switch (Ux.kind) {
                              case "text":
                                return Ux.multiline ? (0, Nx.jsx)("textarea", {
                                  value: String(null !== gx && void 0 !== gx ? gx : ""),
                                  rows: 2,
                                  "aria-label": bx,
                                  onChange: xx => {
                                    Px(xx.target.value)
                                  }
                                }) : (0, Nx.jsx)("input", {
                                  type: "text",
                                  value: String(null !== gx && void 0 !== gx ? gx : ""),
                                  "aria-label": bx,
                                  onChange: xx => {
                                    Px(Fx(xx.target.value))
                                  }
                                });
                              case "size":
                                return (0, Nx.jsx)("input", {
                                  type: "text",
                                  value: String(null !== gx && void 0 !== gx ? gx : ""),
                                  placeholder: px.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": bx,
                                  spellCheck: !1,
                                  onChange: xx => {
                                    Px(Fx(xx.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Nx.jsx)(cP, {
                                  value: String(null !== gx && void 0 !== gx ? gx : ""),
                                  label: bx,
                                  onChange: xx => {
                                    Px(Fx(xx))
                                  }
                                });
                              case "colours": {
                                const xx = Array.isArray(gx) ? gx : [],
                                  px = xx => {
                                    Px(xx.length > 0 ? xx : void 0)
                                  };
                                return (0, Nx.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [xx.map(((gx, Zx) => (0, Nx.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Nx.jsx)(cP, {
                                      value: gx,
                                      label: `${bx} ${Zx+1}`,
                                      onChange: gx => {
                                        px(xx.map(((xx, px) => px === Zx ? gx : xx)))
                                      }
                                    }), (0, Nx.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${Zx+1}`,
                                      onClick: () => {
                                        px(xx.filter(((xx, px) => px !== Zx)))
                                      },
                                      children: (0, Nx.jsx)(Ix, {
                                        name: "cross"
                                      })
                                    })]
                                  }, Zx))), (0, Nx.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var gx;
                                      px([...xx, null !== (gx = xx.at(-1)) && void 0 !== gx ? gx : "#ffffff"])
                                    },
                                    children: [(0, Nx.jsx)(Ix, {
                                      name: "plus"
                                    }), 0 === xx.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var fx;
                                const xx = "number" === typeof gx ? gx : Number(null !== (fx = px.defaultText) && void 0 !== fx ? fx : 0);
                                return (0, Nx.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Nx.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: xx,
                                    "aria-label": bx,
                                    onChange: xx => {
                                      Px(Number(xx.target.value))
                                    }
                                  }), (0, Nx.jsx)("output", {
                                    children: xx.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Nx.jsxs)("select", {
                                  value: String(null !== gx && void 0 !== gx ? gx : ""),
                                  "aria-label": bx,
                                  onChange: xx => {
                                    Px(Fx(xx.target.value))
                                  },
                                  children: [!px.isRequired && (0, Nx.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", px.defaultText, ")"]
                                  }), Ux.options.map((xx => (0, Nx.jsx)("option", {
                                    value: xx,
                                    children: xx
                                  }, xx)))]
                                });
                              case "icon":
                                return (0, Nx.jsx)(vP, {
                                  value: String(null !== gx && void 0 !== gx ? gx : ""),
                                  fontAwesomeIcons: Zx,
                                  onChange: Px
                                })
                            }
                          }

                          function YP(xx) {
                            let px;
                            try {
                              px = JSON.parse(xx)
                            } catch (gx) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${gx.message}`
                              }
                            }
                            return Zg(px) ? {
                              part: px,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function qP(xx) {
                            let {
                              parts: px,
                              index: gx,
                              fontAwesomeIcons: Px,
                              onChange: Ux,
                              fW: bx,
                              onClose: Fx
                            } = xx;
                            const fx = (0, Zx.useContext)(lp),
                              kx = (0, Zx.useRef)(null),
                              sx = px[gx],
                              ax = Mp(sx),
                              [wx, lx] = (0, Zx.useState)((() => JSON.stringify(sx, null, 2))),
                              cx = (0, Zx.useMemo)((() => "other" === ax ? YP(wx).error : null), [ax, wx]);
                            (0, Zx.useEffect)((() => {
                              var xx;
                              null === (xx = kx.current) || void 0 === xx || xx.focus()
                            }), []);
                            const vx = (0, Nx.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: xx => {
                                xx.target === xx.currentTarget && Fx()
                              },
                              children: (0, Nx.jsxs)("div", {
                                ref: kx,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${gx+1}: ${Op[ax]}`,
                                tabIndex: -1,
                                onKeyDown: xx => {
                                  "Escape" === xx.key ? (xx.stopPropagation(), Fx()) : "Tab" === xx.key && kx.current && function(xx, px) {
                                    const gx = Array.from(xx.querySelectorAll(wp.d)),
                                      Zx = gx[0],
                                      Px = gx.at(-1);
                                    if (!Zx || !Px) return;
                                    const Ux = document.activeElement;
                                    !px.shiftKey || Ux !== Zx && Ux !== xx ? px.shiftKey || Ux !== Px || (px.preventDefault(), Zx.focus()) : (px.preventDefault(), Px.focus())
                                  }(kx.current, xx)
                                },
                                children: [(0, Nx.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Nx.jsxs)("div", {
                                    children: [(0, Nx.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", gx + 1]
                                    }), (0, Nx.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Op[ax]
                                    })]
                                  }), (0, Nx.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: Fx,
                                    children: (0, Nx.jsx)(Ix, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Nx.jsx)(wP, {
                                  parts: px,
                                  className: "DocsTextDialogPreview"
                                }), (0, Nx.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === ax ? (0, Nx.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Nx.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Nx.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: wx,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: xx => {
                                        lx(xx.target.value);
                                        const px = YP(xx.target.value);
                                        null !== px.part && Ux(px.part)
                                      }
                                    }), cx && (0, Nx.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: cx
                                    })]
                                  }) : Sp[ax].map((xx => {
                                    const px = rp(sx, xx.path),
                                      gx = xx.isRequired ? JSON.stringify(Ep(sx, xx.path)) === JSON.stringify(sx) : void 0 === px;
                                    return (0, Nx.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Nx.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Nx.jsx)("span", {
                                          children: xx.label
                                        }), (0, Nx.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: gx,
                                          "aria-label": `Reset ${xx.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Ux(Ep(sx, xx.path))
                                          },
                                          children: [(0, Nx.jsx)(Ix, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Nx.jsx)(dP, {
                                        property: xx,
                                        value: px,
                                        fontAwesomeIcons: Px,
                                        onChange: px => {
                                          Ux(mp(sx, xx.path, px))
                                        }
                                      }), !xx.isRequired && (0, Nx.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", xx.defaultText]
                                      })]
                                    }, xx.path.join("."))
                                  }))
                                }), (0, Nx.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, Nx.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: bx,
                                    children: [(0, Nx.jsx)(Ix, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Nx.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: Fx,
                                    children: "Done"
                                  })]
                                }), (0, Nx.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: NP.map((xx => (0, Nx.jsx)("option", {
                                    value: xx
                                  }, xx)))
                                })]
                              })
                            });
                            return fx ? (0, zx.createPortal)(vx, fx) : vx
                          }
                          const hP = [{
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
                            nP = Object.keys(Vp);

                          function oP(xx) {
                            let {
                              fontAwesomeIcons: px
                            } = xx;
                            const [gx, Px] = (0, Zx.useState)(hP[0].parts), [bx, Fx] = (0, Zx.useState)((() => xg(hP[0].parts))), [fx, zx] = (0, Zx.useState)(null), [kx, sx] = (0, Zx.useState)(!1), [ax, wx] = (0, Zx.useState)(null), [lx, cx] = (0, Zx.useState)(!1), [vx, dx] = (0, Zx.useState)(null), Yx = (0, Zx.useRef)(null), qx = xg(gx);
                            (0, Zx.useLayoutEffect)((() => {
                              var xx;
                              if (!vx) return;
                              const px = xx => {
                                  var px;
                                  return null === (px = Yx.current) || void 0 === px ? void 0 : px.querySelector(`[data-focus-key="${xx}"]`)
                                },
                                gx = px(vx.key);
                              null === (xx = gx && !gx.disabled ? gx : px(vx.fallback)) || void 0 === xx || xx.focus(), dx(null)
                            }), [vx]);
                            const hx = xx => {
                                Px(xx), Fx(xg(xx)), zx(null)
                              },
                              ox = xx => {
                                hx(gx.filter(((px, gx) => gx !== xx))), dx({
                                  key: `edit-${Math.min(xx,gx.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              Lx = (xx, px) => {
                                const Zx = [...gx],
                                  [Px] = Zx.splice(xx, 1);
                                Zx.splice(xx + px, 0, Px), hx(Zx);
                                dx({
                                  key: `${px<0?"up":"down"}-${xx+px}`,
                                  fallback: `edit-${xx+px}`
                                })
                              };
                            return (0, Nx.jsxs)("section", {
                              ref: Yx,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, Nx.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, Nx.jsxs)("div", {
                                  children: [(0, Nx.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, Nx.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, Nx.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: hP.map((xx => (0, Nx.jsx)("button", {
                                  type: "button",
                                  className: Ux()("DocsVariantChip", {
                                    Active: qx === xg(xx.parts)
                                  }),
                                  onClick: () => {
                                    hx(xx.parts)
                                  },
                                  children: xx.label
                                }, xx.label)))
                              }), (0, Nx.jsx)(wP, {
                                parts: gx,
                                className: "DocsTextEditorPreview"
                              }), (0, Nx.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, Nx.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Nx.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, Nx.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [gx.map(((xx, px) => {
                                      const Zx = Mp(xx);
                                      return (0, Nx.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Nx.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${px}`,
                                          "aria-label": `Edit part ${px+1}, ${Op[Zx]}`,
                                          onClick: () => {
                                            wx(px)
                                          },
                                          children: [(0, Nx.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Op[Zx]
                                          }), (0, Nx.jsx)(wP, {
                                            parts: [xx],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== Zx && (0, Nx.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: jp(xx)
                                          })]
                                        }), (0, Nx.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Nx.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${px+1} up`,
                                            "data-focus-key": `up-${px}`,
                                            disabled: 0 === px,
                                            onClick: () => {
                                              Lx(px, -1)
                                            },
                                            children: (0, Nx.jsx)(Ix, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Nx.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${px+1} down`,
                                            "data-focus-key": `down-${px}`,
                                            disabled: px === gx.length - 1,
                                            onClick: () => {
                                              Lx(px, 1)
                                            },
                                            children: (0, Nx.jsx)(Ix, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Nx.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${px+1}`,
                                            onClick: () => {
                                              ox(px)
                                            },
                                            children: (0, Nx.jsx)(Ix, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, px)
                                    })), 0 === gx.length && (0, Nx.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Nx.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: xx => {
                                      "Escape" === xx.key && lx && (xx.stopPropagation(), cx(!1), dx({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Nx.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": lx,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        cx(!lx)
                                      },
                                      children: [(0, Nx.jsx)(Ix, {
                                        name: "plus"
                                      }), "Add a part", (0, Nx.jsx)(Ix, {
                                        name: lx ? "chevron-up" : "chevron-down"
                                      })]
                                    }), lx && (0, Nx.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: nP.map((xx => (0, Nx.jsx)("li", {
                                        children: (0, Nx.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (xx => {
                                              hx([...gx, Vp[xx]]), cx(!1), wx(gx.length)
                                            })(xx)
                                          },
                                          children: Op[xx]
                                        })
                                      }, xx)))
                                    })]
                                  })]
                                }), (0, Nx.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Nx.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, Nx.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": kx,
                                      onClick: () => {
                                        sx(!kx)
                                      },
                                      children: [(0, Nx.jsx)(Ix, {
                                        name: kx ? "check" : "pencil"
                                      }), kx ? "Done" : "Edit"]
                                    })]
                                  }), kx ? (0, Nx.jsxs)(Nx.Fragment, {
                                    children: [(0, Nx.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: bx,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: xx => {
                                        Fx(xx.target.value);
                                        const px = Pg(xx.target.value);
                                        zx(px.error), px.parts && Px(px.parts)
                                      }
                                    }), fx && (0, Nx.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: fx
                                    })]
                                  }) : (0, Nx.jsx)(nx, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${qx})`
                                  })]
                                })]
                              }), null !== ax && ax < gx.length && (0, Nx.jsx)(qP, {
                                parts: gx,
                                index: ax,
                                fontAwesomeIcons: px,
                                onChange: xx => {
                                  ((xx, px) => {
                                    hx(gx.map(((gx, Zx) => Zx === xx ? px : gx)))
                                  })(ax, xx)
                                },
                                fW: () => {
                                  ox(ax), wx(null)
                                },
                                onClose: () => {
                                  wx(null), dx({
                                    key: `edit-${ax}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var LP = gx(6886),
                            TP = gx(6869),
                            CP = gx(6878),
                            HP = gx(6892);
                          const BP = 40,
                            eP = 800,
                            XP = 150,
                            yP = 8e3,
                            DP = 2e3;

                          function JP(xx, px) {
                            return 12 * Math.log2(px / xx)
                          }

                          function QP(xx, px) {
                            return Math.round(xx * 2 ** (px / 12) * 10) / 10
                          }

                          function KP(xx) {
                            return `${xx} ms`
                          }

                          function WP(xx) {
                            return `${xx} st`
                          }
                          const tP = [{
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

                          function OP(xx) {
                            let {
                              synth: px,
                              onChange: gx
                            } = xx;
                            const Zx = (0, LP.h)(px);
                            return (0, Nx.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, Nx.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Nx.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, Nx.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, Nx.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, Nx.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, Nx.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: LP.d.map((xx => (0, Nx.jsx)("button", {
                                      type: "button",
                                      className: Ux()("DocsVariantChip", {
                                        Active: px.waveform === xx
                                      }),
                                      "aria-pressed": px.waveform === xx,
                                      onClick: () => {
                                        gx({
                                          waveform: xx
                                        })
                                      },
                                      children: xx
                                    }, xx)))
                                  })]
                                }), (0, Nx.jsx)(AZ, {
                                  label: "Pitch",
                                  min: 0,
                                  max: JP(BP, eP),
                                  step: .1,
                                  value: JP(BP, px.pitchHz),
                                  format: () => `${px.pitchHz} Hz`,
                                  onChange: xx => {
                                    gx({
                                      pitchHz: QP(BP, xx)
                                    })
                                  }
                                }), (0, Nx.jsx)(AZ, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: px.syllableMs,
                                  format: KP,
                                  onChange: xx => {
                                    gx({
                                      syllableMs: xx
                                    })
                                  }
                                }), (0, Nx.jsx)(AZ, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: px.volume,
                                  onChange: xx => {
                                    gx({
                                      volume: xx
                                    })
                                  }
                                })]
                              }), (0, Nx.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Nx.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Nx.jsx)(AZ, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: px.durationMs,
                                  format: KP,
                                  onChange: xx => {
                                    gx({
                                      durationMs: xx
                                    })
                                  }
                                }), (0, Nx.jsx)(AZ, {
                                  label: "Fade in",
                                  min: 0,
                                  max: Zx.durationMs,
                                  step: 1,
                                  value: Zx.attackMs,
                                  format: KP,
                                  onChange: xx => {
                                    gx({
                                      attackMs: xx
                                    })
                                  }
                                }), (0, Nx.jsx)(AZ, {
                                  label: "Fade out",
                                  min: 0,
                                  max: Zx.durationMs - Zx.attackMs,
                                  step: 1,
                                  value: Zx.releaseMs,
                                  format: KP,
                                  onChange: xx => {
                                    gx({
                                      releaseMs: xx
                                    })
                                  }
                                }), (0, Nx.jsx)(AZ, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: px.glideSemitones,
                                  format: WP,
                                  onChange: xx => {
                                    gx({
                                      glideSemitones: xx
                                    })
                                  }
                                }), (0, Nx.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Nx.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== px.lowpassHz,
                                    onChange: xx => {
                                      gx({
                                        lowpassHz: xx.target.checked ? DP : null
                                      })
                                    }
                                  }), (0, Nx.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== px.lowpassHz && (0, Nx.jsx)(AZ, {
                                  label: "Filter",
                                  min: 0,
                                  max: JP(XP, yP),
                                  step: .1,
                                  value: JP(XP, px.lowpassHz),
                                  format: () => `${px.lowpassHz} Hz`,
                                  onChange: xx => {
                                    gx({
                                      lowpassHz: QP(XP, xx)
                                    })
                                  }
                                })]
                              }), (0, Nx.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Nx.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), tP.map((xx => {
                                  let {
                                    key: Zx,
                                    label: Px,
                                    max: Ux
                                  } = xx;
                                  return (0, Nx.jsx)(AZ, {
                                    label: Px,
                                    min: 0,
                                    max: Ux,
                                    step: .1,
                                    value: px.intonation[Zx],
                                    format: WP,
                                    onChange: xx => {
                                      gx({
                                        intonation: {
                                          ...px.intonation,
                                          [Zx]: xx
                                        }
                                      })
                                    }
                                  }, Zx)
                                }))]
                              })]
                            })
                          }
                          const VP = Object.keys(LP.g),
                            MP = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function GP(xx) {
                            var px;
                            const gx = JSON.stringify((0, LP.h)(xx));
                            return null !== (px = VP.find((xx => JSON.stringify((0, LP.h)(LP.g[xx])) === gx))) && void 0 !== px ? px : null
                          }

                          function SP(xx) {
                            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof xx || null === xx) return JSON.stringify(xx);
                            return `{\n${Object.entries(xx).map((xx=>{let[gx,Zx]=xx;return`${px}    ${gx}: ${SP(Zx,`${px}    `)},`})).join("\n")}\n${px}}`
                          }

                          function uP(xx, px, gx) {
                            const Zx = GP(xx),
                              Px = [`    line: ${JSON.stringify(px)},`];
                            return gx && Px.push(`    speakerName: ${JSON.stringify(gx)},`), Px.push("    voice,"), `const voice = ${Zx?JSON.stringify(Zx):SP((0,LP.h)(xx))}\n\napi.setClientOption(playerId, "dialogue", {\n${Px.join("\n")}\n})`
                          }
                          const iP = 400,
                            rP = 90;
                          let mP = null;

                          function EP(xx, px, gx) {
                            return mP ??= new AudioContext, mP.resume(), (0, HP.b)(mP, mP.destination, xx, px, gx, (() => {}))
                          }

                          function jP() {
                            const [xx, px] = (0, Zx.useState)(LP.g.regular), [gx, Px] = (0, Zx.useState)(MP[0]), [bx, Fx] = (0, Zx.useState)("Innkeeper"), [fx, zx] = (0, Zx.useState)(0), kx = sZ((xx => xx.volume)), sx = (0, Zx.useRef)(null), ax = (0, Zx.useRef)(0), wx = (0, Zx.useRef)(0), lx = () => {
                              var xx;
                              null === (xx = sx.current) || void 0 === xx || xx.call(sx), sx.current = null
                            };
                            (0, Zx.useEffect)((() => () => {
                              var xx;
                              null === (xx = sx.current) || void 0 === xx || xx.call(sx), window.clearTimeout(ax.current)
                            }), []);
                            const cx = (0, Zx.useMemo)((() => ({
                                line: gx,
                                speakerName: bx || void 0,
                                voice: xx
                              })), [gx, bx, xx]),
                              vx = (0, Zx.useRef)(cx);
                            vx.current = cx;
                            const Yx = GP(xx),
                              qx = xx => {
                                window.clearTimeout(ax.current), lx();
                                const {
                                  plan: px,
                                  synth: gx
                                } = (0, CP.e)(xx);
                                gx && (sx.current = EP(gx, px.blips, kx)), zx((xx => xx + 1))
                              },
                              hx = uP(xx, gx, bx);
                            return (0, Nx.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, Nx.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, Nx.jsxs)("div", {
                                  children: [(0, Nx.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, Nx.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, Nx.jsx)(dx, {
                                  text: hx,
                                  label: "Copy code"
                                })]
                              }), (0, Nx.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [VP.map((xx => (0, Nx.jsx)("button", {
                                  type: "button",
                                  className: Ux()("DocsVariantChip", {
                                    Active: Yx === xx
                                  }),
                                  "aria-pressed": Yx === xx,
                                  onClick: () => {
                                    (xx => {
                                      const gx = LP.g[xx];
                                      px(gx), qx({
                                        ...cx,
                                        voice: gx
                                      })
                                    })(xx)
                                  },
                                  children: xx
                                }, xx))), !Yx && (0, Nx.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Nx.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Nx.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Nx.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Nx.jsx)(TP.b, {
                                      display: cx
                                    }, fx)
                                  }), (0, Nx.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: xx => {
                                      xx.preventDefault(), qx(cx)
                                    },
                                    children: [(0, Nx.jsx)("input", {
                                      value: gx,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: xx => {
                                        Px(xx.target.value)
                                      }
                                    }), (0, Nx.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Nx.jsx)(Ix, {
                                        name: "play"
                                      }), (0, Nx.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Nx.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: MP.map((xx => (0, Nx.jsx)("button", {
                                      type: "button",
                                      className: Ux()("DocsVariantChip", {
                                        Active: gx === xx
                                      }),
                                      onClick: () => {
                                        var px;
                                        Px(px = xx), qx({
                                          ...cx,
                                          line: px
                                        })
                                      },
                                      children: xx
                                    }, xx)))
                                  }), (0, Nx.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Nx.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Nx.jsx)("input", {
                                      value: bx,
                                      placeholder: "No name",
                                      onChange: xx => {
                                        Fx(xx.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Nx.jsx)(OP, {
                                  synth: xx,
                                  onChange: gx => {
                                    const Zx = {
                                      ...xx,
                                      ...gx
                                    };
                                    px(Zx);
                                    const Px = {
                                        ...cx,
                                        voice: Zx
                                      },
                                      Ux = performance.now();
                                    if (Ux - wx.current >= rP) {
                                      wx.current = Ux, lx();
                                      const xx = (0, CP.e)(Px).plan.blips[0];
                                      xx && (sx.current = EP((0, LP.h)(Zx), [{
                                        ...xx,
                                        atMs: 0
                                      }], kx))
                                    }
                                    window.clearTimeout(ax.current), ax.current = window.setTimeout((() => {
                                      qx(vx.current)
                                    }), iP)
                                  }
                                })]
                              }), (0, Nx.jsx)(nx, {
                                code: hx,
                                lang: "ts"
                              })]
                            })
                          }
                          var RP = gx(6914);
                          const AP = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            xU = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            pU = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${xU}`, "g"), RP.l],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, RP.l]
                            ];

                          function gU(xx) {
                            return `${xx.pageId}#${xx.anchor}`
                          }
                          let ZU, PU, UU;

                          function bU(xx) {
                            const px = (0, ox.h)(xx),
                              gx = new Set;
                            for (const [, , Zx] of px.matchAll(ox.d)) {
                              const xx = Zx.startsWith("#") ? Mx(Zx) : null,
                                px = xx ? gU({
                                  pageId: xx.page.id,
                                  anchor: xx.anchor
                                }) : null;
                              null !== px && (ZU || (ZU = new Set(Qx.flatMap((xx => Hx(xx.layout) ? Ox(xx).sections.map((px => gU({
                                pageId: xx.id,
                                anchor: px.heading.anchor
                              }))) : [])))), ZU).has(px) && gx.add(px)
                            }
                            for (const [, , Zx] of px.matchAll(AP)) {
                              const xx = ap(Zx);
                              xx && gx.add(gU(xx))
                            }
                            return gx
                          }

                          function FU(xx, px) {
                            const gx = new Set,
                              Zx = function(xx) {
                                return xx.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(xx);
                            for (const [, Px] of Zx.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) gx.add(Px);
                            for (const [Px, Ux] of pU)
                              for (const [, xx] of(0, RP.e)(Zx, Px, Ux)) px.has(xx) && gx.add(xx);
                            return gx
                          }

                          function fU(xx, px, gx, Zx) {
                            const Px = xx.get(px);
                            Px ? !Zx && Px.some((xx => xx.pageId === gx.pageId)) || Px.push(gx) : xx.set(px, [gx])
                          }
                          const zU = /^[A-Za-z_$][\w$]*$/;

                          function kU(xx) {
                            return zU.test(xx.name) ? xx.name : "options"
                          }

                          function sU(xx, px) {
                            const gx = xx.params.map(kU).join(", ");
                            return px ? `${xx.name} = (${gx}) => {\n\t\n}` : `api.${xx.name}(${gx})`
                          }

                          function aU(xx) {
                            let {
                              method: px,
                              isCallback: gx
                            } = xx;
                            return (0, Nx.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Nx.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [gx ? (0, Nx.jsxs)(Nx.Fragment, {
                                  children: [(0, Nx.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: px.name
                                  }), (0, Nx.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, Nx.jsxs)(Nx.Fragment, {
                                  children: [(0, Nx.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, Nx.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: px.name
                                  }), (0, Nx.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), px.params.map(((xx, gx) => (0, Nx.jsxs)(Zx.Fragment, {
                                  children: [gx > 0 && (0, Nx.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Nx.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${px.name}-${kU(xx)}`,
                                    children: xx.name
                                  })]
                                }, xx.name))), (0, Nx.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: gx ? ") => " : ")"
                                }), gx && !px.returns && (0, Nx.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), px.returns && px.returns.type && (0, Nx.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!gx && (0, Nx.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Nx.jsx)(Tp, {
                                  type: px.returns.type
                                })]
                              })]
                            })
                          }

                          function wU(xx) {
                            let {
                              title: px,
                              references: gx
                            } = xx;
                            const Px = (0, Zx.useContext)(Np);
                            return (0, Nx.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Nx.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: px
                              }), gx.map((xx => (0, Nx.jsx)(bx.d, {
                                to: Sx(Px, Wx(xx.pageId), xx.anchor),
                                children: xx.label
                              }, `${xx.pageId}#${xx.anchor}`)))]
                            })
                          }

                          function NU(xx) {
                            var px, gx;
                            let {
                              pageId: Zx,
                              anchor: Px
                            } = xx;
                            const Ux = gU({
                                pageId: Zx,
                                anchor: Px
                              }),
                              bx = null !== (px = function() {
                                if (!UU) {
                                  UU = new Map;
                                  const Zx = new Set(Qx.filter((xx => "callbacks" === xx.layout)).flatMap((xx => Ox(xx).sections.map((xx => xx.heading.text)))));
                                  for (const Px of Qx)
                                    if ("article" === Px.layout || "snippets" === Px.layout)
                                      for (const Ux of (0, ox.s)(Ox(Px)))
                                        for (const {
                                            code: bx
                                          }
                                          of(0, ox.i)(Ux.blocks))
                                          for (const Fx of FU(bx, Zx)) {
                                            const Zx = sp().get(Fx);
                                            if (Zx) {
                                              var xx, px, gx;
                                              const bx = {
                                                pageId: Px.id,
                                                anchor: null !== (xx = null === (px = Ux.heading) || void 0 === px ? void 0 : px.anchor) && void 0 !== xx ? xx : "",
                                                label: null !== (gx = Px.navTitle) && void 0 !== gx ? gx : Px.title
                                              };
                                              fU(UU, gU(Zx), bx, !1)
                                            }
                                          }
                                }
                                return UU
                              }().get(Ux)) && void 0 !== px ? px : [],
                              Fx = null !== (gx = function() {
                                if (!PU) {
                                  PU = new Map;
                                  const xx = Wx("changelog");
                                  for (const px of Ox(xx).sections) {
                                    const gx = new Set(px.blocks.flatMap((xx => [...bU(xx)])));
                                    for (const Zx of gx) {
                                      const gx = {
                                        pageId: xx.id,
                                        anchor: px.heading.anchor,
                                        label: px.heading.text
                                      };
                                      fU(PU, Zx, gx, !0)
                                    }
                                  }
                                }
                                return PU
                              }().get(Ux)) && void 0 !== gx ? gx : [];
                            return 0 === bx.length && 0 === Fx.length ? null : (0, Nx.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [bx.length > 0 && (0, Nx.jsx)(wU, {
                                title: "Used in",
                                references: bx
                              }), Fx.length > 0 && (0, Nx.jsx)(wU, {
                                title: "Changelog",
                                references: Fx
                              })]
                            })
                          }

                          function lU(xx) {
                            let {
                              method: px,
                              pageId: gx,
                              anchor: Zx,
                              isCallback: Px
                            } = xx;
                            const Ux = Px ? void 0 : Fp().get(px.name),
                              bx = px.description.length > 0 || null === Ux || void 0 === Ux || !Ux.description ? px.description : (0, ox.A)(Ux.description);
                            return (0, Nx.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Nx.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Nx.jsx)(kg, {
                                  level: 2,
                                  text: px.name,
                                  anchor: Zx,
                                  className: "DocsCardTitle"
                                }), (0, Nx.jsx)(dx, {
                                  text: sU(px, Px),
                                  label: Px ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Nx.jsx)(aU, {
                                method: px,
                                isCallback: Px
                              }), Ux && null !== Ux.deprecation && (0, Nx.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Nx.jsx)("strong", {
                                  children: "Deprecated"
                                }), Ux.deprecation && (0, Nx.jsxs)(Nx.Fragment, {
                                  children: [": ", (0, Nx.jsx)(np, {
                                    text: (Fx = Ux.deprecation, (0, RP.r)(Fx, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, RP.j)("`\\w"), (xx => {
                                      let [px] = xx;
                                      return sp().has(px) ? `\`${px}\`` : px
                                    })))
                                  })]
                                })]
                              }), bx.length > 0 && (0, Nx.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Nx.jsx)(Ng, {
                                  blocks: bx
                                })
                              }), px.params.length > 0 && (0, Nx.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Nx.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Nx.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: px.params.map((xx => (0, Nx.jsxs)("div", {
                                    id: `${px.name}-${kU(xx)}`,
                                    className: "DocsParam",
                                    children: [(0, Nx.jsxs)("dt", {
                                      children: [(0, Nx.jsx)("code", {
                                        className: "DocsParamName",
                                        children: xx.name
                                      }), (0, Nx.jsx)(Tp, {
                                        type: xx.type
                                      })]
                                    }), xx.description && (0, Nx.jsx)("dd", {
                                      children: (0, Nx.jsx)(np, {
                                        text: xx.description
                                      })
                                    })]
                                  }, xx.name)))
                                })]
                              }), px.returns && (px.returns.type || px.returns.description.length > 0) && (0, Nx.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Nx.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Nx.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [px.returns.type && (0, Nx.jsx)(Tp, {
                                    type: px.returns.type
                                  }), px.returns.description.length > 0 && (0, Nx.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Nx.jsx)(Ng, {
                                      blocks: px.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Nx.jsx)(NU, {
                                pageId: gx,
                                anchor: Zx
                              })]
                            });
                            var Fx
                          }

                          function IU(xx) {
                            var px;
                            return null !== xx.defaultValue && "undefined" !== xx.defaultValue ? xx.defaultValue : null !== (px = xx.example) && void 0 !== px ? px : "value"
                          }

                          function cU(xx) {
                            let {
                              setting: px,
                              pageId: gx,
                              anchor: Zx,
                              setterSnippet: Px
                            } = xx;
                            const Ux = null === px.defaultValue ? null : vp(px.defaultValue);
                            return (0, Nx.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Nx.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Nx.jsx)(kg, {
                                  level: 2,
                                  text: px.name,
                                  anchor: Zx,
                                  className: "DocsCardTitle"
                                }), (0, Nx.jsx)(dx, {
                                  text: Px(px.name, IU(px)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Nx.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Nx.jsxs)("div", {
                                  children: [(0, Nx.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Nx.jsx)("dd", {
                                    children: (0, Nx.jsx)(Tp, {
                                      type: px.type
                                    })
                                  })]
                                }), null !== px.defaultValue && (0, Nx.jsxs)("div", {
                                  children: [(0, Nx.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Nx.jsx)("dd", {
                                    children: (0, Nx.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Ux && (0, Nx.jsx)(dp, {
                                        colour: Ux
                                      }), px.defaultValue]
                                    })
                                  })]
                                }), null !== px.example && (0, Nx.jsxs)("div", {
                                  children: [(0, Nx.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Nx.jsx)("dd", {
                                    children: (0, Nx.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: px.example
                                    })
                                  })]
                                })]
                              }), px.description.length > 0 && (0, Nx.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Nx.jsx)(Ng, {
                                  blocks: px.description
                                })
                              }), (0, Nx.jsx)(NU, {
                                pageId: gx,
                                anchor: Zx
                              })]
                            })
                          }

                          function vU(xx) {
                            let {
                              section: px
                            } = xx;
                            return (0, Nx.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Nx.jsx)(kg, {
                                level: 2,
                                text: px.heading.text,
                                anchor: px.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Nx.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Nx.jsx)(Ng, {
                                  blocks: px.blocks
                                })
                              })]
                            })
                          }

                          function dU(xx) {
                            let {
                              section: px
                            } = xx;
                            return (0, Nx.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Nx.jsx)(kg, {
                                level: px.heading.level,
                                text: px.heading.text,
                                anchor: px.heading.anchor
                              }), (0, Nx.jsx)(Ng, {
                                blocks: px.blocks
                              })]
                            })
                          }
                          const YU = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function qU(xx) {
                            let {
                              page: px,
                              section: gx
                            } = xx;
                            if ("methods" === px.layout || "callbacks" === px.layout) return (0, Nx.jsx)(lU, {
                              method: og(gx),
                              pageId: px.id,
                              anchor: gx.heading.anchor,
                              isCallback: "callbacks" === px.layout
                            });
                            if ("settings" === px.layout) {
                              const xx = function(xx) {
                                const px = {
                                  name: xx.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const Zx of xx.blocks) {
                                  var gx;
                                  if (ng(Zx)) continue;
                                  const xx = "paragraph" === Zx.kind ? Zx.text.match(Lg) : null;
                                  if (!xx) {
                                    px.description.push(Zx);
                                    continue
                                  }
                                  const Px = null !== (gx = hg(xx[2])) && void 0 !== gx ? gx : xx[2];
                                  "Type" === xx[1] ? px.type = Px : "Default" === xx[1] ? px.defaultValue = Px : "" !== Px && (px.example = Px)
                                }
                                return px.type ? px : null
                              }(gx);
                              if (xx) return (0, Nx.jsx)(cU, {
                                setting: xx,
                                pageId: px.id,
                                anchor: gx.heading.anchor,
                                setterSnippet: px.setterSnippet
                              })
                            }
                            return "snippets" === px.layout ? (0, Nx.jsx)(vU, {
                              section: gx
                            }) : "changelog" === px.layout ? (0, Nx.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Nx.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Nx.jsx)(kg, {
                                  level: 2,
                                  text: gx.heading.text,
                                  anchor: gx.heading.anchor
                                })
                              }), (0, Nx.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Nx.jsx)(Ng, {
                                  blocks: Tg(gx.blocks)
                                })
                              })]
                            }) : px.gallery ? (0, Nx.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Nx.jsx)(kg, {
                                level: gx.heading.level,
                                text: gx.heading.text,
                                anchor: gx.heading.anchor
                              }), (0, Nx.jsx)(CZ, {
                                kind: px.gallery,
                                content: Ox(px),
                                blocks: gx.blocks
                              })]
                            }) : (0, Nx.jsx)(dU, {
                              section: gx
                            })
                          }

                          function hU(xx) {
                            let {
                              page: px,
                              onTocChange: gx
                            } = xx;
                            const Px = Ox(px),
                              [Ux, bx] = (0, Zx.useState)(""),
                              Fx = "article" !== px.layout,
                              fx = cg(px.gallery) ? px.gallery : null,
                              zx = null !== fx,
                              kx = Ux.trim().toLowerCase(),
                              sx = (0, Zx.useRef)(null),
                              ax = (0, Zx.useCallback)((xx => {
                                var px;
                                null === (px = sx.current) || void 0 === px || px.preview(xx)
                              }), []),
                              wx = (0, Zx.useMemo)((() => {
                                if (!px.hasParticlePlayground) return [];
                                const xx = eg(Px.intro).find((xx => "names" === xx.kind && !xx.names.some((xx => null !== Og(xx.name)))));
                                return "names" === (null === xx || void 0 === xx ? void 0 : xx.kind) ? xx.names.map((xx => xx.name)) : []
                              }), [px, Px]),
                              lx = (0, Zx.useMemo)((() => {
                                if (!px.hasTextPlayground) return [];
                                const xx = Px.sections.flatMap((xx => xx.blocks.flatMap((xx => {
                                  var px;
                                  return (null !== (px = Bg(xx)) && void 0 !== px ? px : []).flatMap((xx => tp(xx.name) ? [xx.name] : []))
                                }))));
                                return [...new Set(xx)]
                              }), [px, Px]),
                              Ix = (0, Zx.useMemo)((() => kx ? Px.sections.filter((xx => function(xx, px) {
                                return !!xx.heading.text.toLowerCase().includes(px) || xx.blocks.some((xx => (0, ox.h)(xx).toLowerCase().includes(px)))
                              }(xx, kx))) : Px.sections), [Px, kx]),
                              cx = (0, Zx.useMemo)((() => function(xx, px) {
                                return "article" !== xx.layout ? px.map((xx => ({
                                  anchor: xx.heading.anchor,
                                  text: xx.heading.text,
                                  level: 2
                                }))) : px.flatMap((xx => {
                                  const px = xx.blocks.flatMap((xx => "heading" === xx.kind && 3 === xx.level ? [{
                                    anchor: xx.anchor,
                                    text: xx.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: xx.heading.anchor,
                                    text: xx.heading.text,
                                    level: 2
                                  }, ...px]
                                }))
                              }(px, Ix)), [px, Ix]);
                            return (0, Zx.useEffect)((() => {
                              gx(cx)
                            }), [cx, gx]), (0, Nx.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Nx.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Nx.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: Px.title || px.title
                                }), (0, Nx.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: px.summary
                                }), (0, Nx.jsx)(EZ, {
                                  page: px
                                }), Fx && (0, Nx.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Nx.jsxs)("span", {
                                    children: [(0, Nx.jsx)("strong", {
                                      children: Px.sections.length
                                    }), " ", YU[px.layout]]
                                  })
                                })]
                              }), "" === px.slug && (0, Nx.jsx)(BZ, {}), fx && (0, Nx.jsx)(DZ, {
                                kind: fx
                              }, fx), px.hasParticlePlayground && (0, Nx.jsx)(fP, {
                                ref: sx,
                                textures: wx
                              }), !zx && Px.intro.length > 0 && (0, Nx.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: px.gallery ? (0, Nx.jsx)(vZ.Provider, {
                                  value: px.hasParticlePlayground ? ax : null,
                                  children: (0, Nx.jsx)(CZ, {
                                    kind: px.gallery,
                                    content: Px,
                                    blocks: Px.intro
                                  })
                                }) : (0, Nx.jsx)(Ng, {
                                  blocks: Tg(Px.intro)
                                })
                              }), px.hasTextPlayground && (0, Nx.jsx)(oP, {
                                fontAwesomeIcons: lx
                              }), px.hasVoicePlayground && (0, Nx.jsx)(jP, {}), px.childPageIds && (0, Nx.jsx)(BZ, {
                                cards: px.childPageIds.map((xx => ({
                                  pageId: xx
                                }))),
                                label: px.title
                              }), Fx && (0, Nx.jsx)(Yg, {
                                className: "DocsFilterBar",
                                value: Ux,
                                placeholder: `Filter ${Px.sections.length} ${YU[px.layout]}\u2026`,
                                label: `Filter ${YU[px.layout]}`,
                                onChange: bx,
                                count: kx ? {
                                  visible: Ix.length,
                                  total: Px.sections.length
                                } : null
                              }), !zx && (0, Nx.jsxs)("div", {
                                className: `DocsSections Layout-${px.layout}`,
                                children: [Ix.map((xx => (0, Nx.jsx)(qU, {
                                  page: px,
                                  section: xx
                                }, xx.heading.anchor))), 0 === Ix.length && (0, Nx.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", YU[px.layout], " match \u201c", Ux, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const nU = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function oU(xx) {
                            let {
                              entry: px,
                              isActive: gx,
                              onNavigate: Zx,
                              label: Px,
                              children: bx
                            } = xx;
                            return (0, Nx.jsx)("a", {
                              href: `#${px.anchor}`,
                              "aria-label": Px,
                              className: Ux()(`Level${px.level}`, {
                                Active: gx
                              }),
                              "aria-current": gx ? "location" : void 0,
                              onClick: xx => {
                                xx.preventDefault(), Zx(px.anchor)
                              },
                              children: bx
                            })
                          }

                          function LU(xx) {
                            let {
                              toc: px,
                              activeAnchor: gx,
                              onNavigate: Px
                            } = xx;
                            const bx = Math.max(0, px.findIndex((xx => xx.anchor === gx))),
                              Fx = (0, Zx.useRef)(null),
                              fx = (0, Zx.useRef)(!1);
                            (0, Zx.useEffect)((() => {
                              var xx, gx;
                              const Zx = null === (xx = Fx.current) || void 0 === xx ? void 0 : xx.closest(".DocsToc"),
                                Px = null === (gx = Fx.current) || void 0 === gx ? void 0 : gx.querySelector(".DocsTimelineNotch.Active");
                              if (!Zx || !Px) return;
                              let Ux = 0;
                              if (bx === px.length - 1) Ux = Zx.scrollHeight;
                              else if (bx > 0) {
                                const xx = Zx.getBoundingClientRect(),
                                  px = Px.getBoundingClientRect();
                                Ux = Zx.scrollTop + px.top + px.height / 2 - (xx.top + Zx.clientHeight / 2)
                              }
                              Zx.scrollTo({
                                top: Ux,
                                behavior: fx.current ? "smooth" : "auto"
                              }), fx.current = !0
                            }), [bx, px.length]);
                            const zx = [];
                            return px.forEach(((xx, px) => {
                              var gx, Zx, Px;
                              const Ux = function(xx) {
                                  const px = xx.trim().match(nU);
                                  return px ? {
                                    day: px[1],
                                    month: `${px[2]} ${px[3]}`
                                  } : null
                                }(xx.text),
                                bx = null !== (gx = null === Ux || void 0 === Ux ? void 0 : Ux.month) && void 0 !== gx ? gx : null;
                              null !== bx && (null === (Zx = zx.at(-1)) || void 0 === Zx ? void 0 : Zx.month) === bx || zx.push({
                                month: bx,
                                entries: []
                              }), zx.at(-1).entries.push({
                                entry: xx,
                                day: null !== (Px = null === Ux || void 0 === Ux ? void 0 : Ux.day) && void 0 !== Px ? Px : null,
                                index: px
                              })
                            })), (0, Nx.jsx)("ol", {
                              ref: Fx,
                              className: "DocsTimeline",
                              children: zx.map((xx => {
                                let {
                                  month: px,
                                  entries: gx
                                } = xx;
                                return (0, Nx.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [px && (0, Nx.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: px
                                  }), (0, Nx.jsx)("ol", {
                                    children: gx.map((xx => {
                                      let {
                                        entry: px,
                                        day: gx,
                                        index: Zx
                                      } = xx;
                                      return (0, Nx.jsx)("li", {
                                        className: Ux()("DocsTimelineNotch", {
                                          Passed: Zx < bx,
                                          Active: Zx === bx
                                        }),
                                        children: (0, Nx.jsx)(oU, {
                                          entry: px,
                                          isActive: Zx === bx,
                                          onNavigate: Px,
                                          label: px.text,
                                          children: (0, Nx.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== gx && void 0 !== gx ? gx : px.text
                                          })
                                        })
                                      }, px.anchor)
                                    }))
                                  })]
                                }, gx[0].entry.anchor)
                              }))
                            })
                          }

                          function TU(xx) {
                            let {
                              isChangelog: px,
                              toc: gx,
                              activeAnchor: Zx,
                              onNavigate: Px
                            } = xx;
                            return 0 === gx.length ? null : (0, Nx.jsxs)(Nx.Fragment, {
                              children: [(0, Nx.jsx)("div", {
                                className: "DocsTocTitle",
                                children: px ? "Updates" : "On this page"
                              }), px ? (0, Nx.jsx)(LU, {
                                toc: gx,
                                activeAnchor: Zx,
                                onNavigate: Px
                              }) : (0, Nx.jsx)("ul", {
                                children: gx.map((xx => (0, Nx.jsx)("li", {
                                  children: (0, Nx.jsx)(oU, {
                                    entry: xx,
                                    isActive: xx.anchor === Zx,
                                    onNavigate: Px,
                                    children: xx.text.replace(/`/g, "")
                                  })
                                }, xx.anchor)))
                              })]
                            })
                          }
                          const CU = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            HU = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            BU = 20,
                            eU = 10,
                            XU = 40,
                            yU = 120;
                          let DU;

                          function JU(xx) {
                            const px = xx.gallery;
                            if (!px) return [];
                            if (cg(px)) return function(xx) {
                              return dg(xx).entries.map((xx => xx.name))
                            }(px).map((gx => ({
                              page: xx,
                              anchor: yg(px, gx),
                              title: gx,
                              kind: HU[px],
                              text: "",
                              listedUnder: xx.title
                            })));
                            const gx = Ox(xx);
                            return (0, ox.s)(gx).flatMap((Zx => {
                              const Px = Zx.heading ? `${xx.title} \u203a ${Zx.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : xx.title;
                              return Jg(px, gx, Zx.blocks).flatMap((gx => "names" !== gx.kind ? [] : gx.names.map((Zx => {
                                const Ux = gx.isSongs ? "Song" : HU[px];
                                return {
                                  page: xx,
                                  anchor: Zx.anchor,
                                  title: Zx.name,
                                  kind: Ux,
                                  text: "",
                                  listedUnder: Px
                                }
                              }))))
                            }))
                          }

                          function QU(xx, px, gx) {
                            const Zx = xx.title.toLowerCase();
                            let Px = 0;
                            if (Zx === px) Px = 100;
                            else if (Zx.startsWith(px)) Px = 80;
                            else if (Zx.includes(px)) Px = 60;
                            else if (gx.every((xx => Zx.includes(xx)))) Px = 45;
                            else {
                              if (!xx.text.toLowerCase().includes(px)) return 0;
                              Px = 20
                            }
                            return Px - Math.min(Zx.length / 10, 9) + ("Page" === xx.kind ? 8 : "Method" === xx.kind ? 3 : 0) - (xx.listedUnder ? BU : 0)
                          }

                          function KU(xx, px) {
                            const gx = xx.toLowerCase().indexOf(px),
                              Zx = Math.max(0, gx - yU / 3);
                            return `${Zx>0?"\u2026":""}${xx.slice(Zx,Zx+yU)}${Zx+yU<xx.length?"\u2026":""}`
                          }

                          function WU(xx) {
                            let {
                              text: px,
                              query: gx
                            } = xx;
                            const Zx = gx ? px.toLowerCase().indexOf(gx) : -1;
                            return -1 === Zx ? (0, Nx.jsx)(Nx.Fragment, {
                              children: px
                            }) : (0, Nx.jsxs)(Nx.Fragment, {
                              children: [px.slice(0, Zx), (0, Nx.jsx)("mark", {
                                children: px.slice(Zx, Zx + gx.length)
                              }), px.slice(Zx + gx.length)]
                            })
                          }

                          function tU(xx) {
                            let {
                              basePath: px,
                              onClose: gx
                            } = xx;
                            const Px = (0, Fx.v)(),
                              [bx, fx] = (0, Zx.useState)(""),
                              [zx, kx] = (0, Zx.useState)(0),
                              sx = (0, Zx.useRef)(null),
                              ax = (0, Zx.useRef)(null),
                              wx = bx.trim().toLowerCase(),
                              lx = (0, Zx.useMemo)((() => {
                                const xx = (DU || (DU = Qx.flatMap((xx => {
                                  const px = Ox(xx);
                                  return [{
                                    page: xx,
                                    anchor: "",
                                    title: xx.title,
                                    kind: "Page",
                                    text: xx.summary
                                  }, ...px.sections.flatMap((px => {
                                    const gx = px.blocks.filter((xx => "paragraph" === xx.kind)).map(ox.h).join(" ").replace(/[`*]/g, ""),
                                      Zx = {
                                        page: xx,
                                        anchor: px.heading.anchor,
                                        title: px.heading.text.replace(/`/g, ""),
                                        kind: CU[xx.layout],
                                        text: gx
                                      },
                                      Px = px.blocks.flatMap((px => "article" === xx.layout && "heading" === px.kind && 3 === px.level ? [{
                                        page: xx,
                                        anchor: px.anchor,
                                        title: px.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: Zx.title
                                      }] : []));
                                    return [Zx, ...Px]
                                  })), ...JU(xx)]
                                }))), DU);
                                if (!wx) return xx.filter((xx => "Page" === xx.kind));
                                const px = wx.split(/\s+/);
                                let gx = 0;
                                return xx.map((xx => ({
                                  entry: xx,
                                  score: QU(xx, wx, px)
                                }))).filter((xx => xx.score > 0)).sort(((xx, px) => px.score - xx.score)).filter((xx => !xx.entry.listedUnder || (gx++, gx <= eU))).slice(0, XU).map((xx => xx.entry))
                              }), [wx]);
                            (0, Zx.useEffect)((() => {
                              kx(0)
                            }), [wx]), (0, Zx.useEffect)((() => {
                              const xx = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === xx || void 0 === xx || xx.focus()
                              }
                            }), []), (0, Zx.useEffect)((() => {
                              var xx, px;
                              null === (xx = sx.current) || void 0 === xx || null === (px = xx.querySelector(".Active")) || void 0 === px || px.scrollIntoView({
                                block: "nearest"
                              })
                            }), [zx]);
                            const cx = xx => {
                              Px(Sx(px, xx.page, xx.anchor)), gx()
                            };
                            return (0, Nx.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: xx => {
                                xx.target === xx.currentTarget && gx()
                              },
                              children: (0, Nx.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: xx => {
                                  xx.target !== ax.current && xx.preventDefault()
                                },
                                onKeyDown: xx => {
                                  if ("Escape" === xx.key) gx();
                                  else if ("Tab" === xx.key) {
                                    var px;
                                    xx.preventDefault(), null === (px = ax.current) || void 0 === px || px.focus()
                                  }
                                },
                                children: [(0, Nx.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Nx.jsx)(Ix, {
                                    name: "magnifying-glass"
                                  }), (0, Nx.jsx)("input", {
                                    ref: ax,
                                    autoFocus: !0,
                                    value: bx,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": lx.length > 0 ? `DocsSearchResult-${zx}` : void 0,
                                    onChange: xx => {
                                      fx(xx.target.value)
                                    },
                                    onKeyDown: xx => {
                                      if ("ArrowDown" === xx.key || "ArrowUp" === xx.key) {
                                        xx.preventDefault();
                                        const px = "ArrowDown" === xx.key ? 1 : -1;
                                        kx((zx + px + lx.length) % Math.max(lx.length, 1))
                                      } else "Enter" === xx.key && lx[zx] && cx(lx[zx])
                                    }
                                  }), (0, Nx.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Nx.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: sx,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!wx && (0, Nx.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), lx.map(((xx, px) => {
                                    var gx;
                                    return (0, Nx.jsxs)("li", {
                                      id: `DocsSearchResult-${px}`,
                                      role: "option",
                                      "aria-selected": px === zx,
                                      className: Ux()("DocsSearchResult", {
                                        Active: px === zx
                                      }),
                                      onMouseMove: () => {
                                        kx(px)
                                      },
                                      onClick: () => {
                                        cx(xx)
                                      },
                                      children: [(0, Nx.jsx)(Ix, {
                                        name: xx.page.icon
                                      }), (0, Nx.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Nx.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, Nx.jsx)(WU, {
                                            text: xx.title,
                                            query: wx
                                          })
                                        }), xx.text && (0, Nx.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Nx.jsx)(WU, {
                                            text: KU(xx.text, wx),
                                            query: wx
                                          })
                                        })]
                                      }), (0, Nx.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === xx.kind ? "Page" : null !== (gx = xx.listedUnder) && void 0 !== gx ? gx : `${xx.kind} \xb7 ${xx.page.title}`
                                      })]
                                    }, `${xx.page.id}#${xx.anchor}`)
                                  })), wx && 0 === lx.length && (0, Nx.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", bx, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function OU(xx, px) {
                            if (px < 10) return `${xx.toFixed(1)}s`;
                            const gx = Math.floor(xx);
                            return `${Math.floor(gx/60)}:${String(gx%60).padStart(2,"0")}`
                          }

                          function VU() {
                            const xx = sZ((xx => xx.track)),
                              px = sZ((xx => xx.volume)),
                              [gx, Px] = (0, Zx.useState)(0),
                              bx = (0, Zx.useRef)(gZ);
                            if ((0, Zx.useEffect)((() => {
                                if (!xx) return;
                                if (Px(lZ()), "playing" !== xx.status) return;
                                let px = 0;
                                const gx = () => {
                                  Px(lZ()), px = requestAnimationFrame(gx)
                                };
                                return px = requestAnimationFrame(gx), () => {
                                  cancelAnimationFrame(px)
                                }
                              }), [xx]), !xx) return null;
                            const Fx = "paused" !== xx.status,
                              fx = Math.min(gx, xx.duration);
                            return (0, Nx.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Nx.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Nx.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": Fx ? `Pause ${xx.name}` : `Play ${xx.name}`,
                                  onClick: NZ,
                                  children: (0, Nx.jsx)(Ix, {
                                    name: Fx ? "pause" : "play"
                                  })
                                }), (0, Nx.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, Nx.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, Nx.jsx)("code", {
                                      children: xx.name
                                    }), (0, Nx.jsx)("span", {
                                      children: xx.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, Nx.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, Nx.jsx)("span", {
                                      children: OU(fx, xx.duration)
                                    }), (0, Nx.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: xx.duration || 1,
                                      step: .01,
                                      value: fx,
                                      disabled: 0 === xx.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${OU(fx,xx.duration)} of ${OU(xx.duration,xx.duration)}`,
                                      onChange: xx => {
                                        const px = Number(xx.target.value);
                                        ! function(xx) {
                                          var px;
                                          FZ = xx, null === (px = UZ) || void 0 === px || px.seek(xx)
                                        }(px), Px(px)
                                      }
                                    }), (0, Nx.jsx)("span", {
                                      children: xx.duration > 0 ? OU(xx.duration, xx.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Nx.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Nx.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === px ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === px ? IZ(bx.current) : (bx.current = px, IZ(0))
                                    },
                                    children: (0, Nx.jsx)(Ix, {
                                      name: "volume",
                                      className: Ux()({
                                        Muted: 0 === px
                                      })
                                    })
                                  }), (0, Nx.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: px,
                                    "aria-label": "Volume",
                                    onChange: xx => {
                                      IZ(Number(xx.target.value))
                                    }
                                  })]
                                }), (0, Nx.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var px;
                                    null === (px = document.querySelector(`[data-docs-track="${CSS.escape(ZZ(xx.name,xx.isSong))}"]`)) || void 0 === px || px.focus(), cZ()
                                  },
                                  children: (0, Nx.jsx)(Ix, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var MU = gx(47);
                          const GU = "docsTheme",
                            SU = window.matchMedia("(prefers-color-scheme: light)");

                          function uU(xx) {
                            let {
                              theme: px,
                              onChange: gx
                            } = xx;
                            const Zx = "dark" === px ? "light" : "dark";
                            return (0, Nx.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${Zx} theme`,
                              title: `Switch to ${Zx} theme`,
                              onClick: () => {
                                gx(Zx)
                              },
                              children: (0, Nx.jsx)(Ix, {
                                name: "dark" === px ? "moon" : "sun"
                              })
                            })
                          }
                          const iU = "https://github.com/Bloxdy/code-api",
                            rU = "https://discord.gg/playbloxd",
                            mU = 180,
                            EU = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function jU(xx) {
                            let {
                              basePath: px,
                              activePageId: gx,
                              onNavigate: Zx
                            } = xx;
                            return (0, Nx.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: Kx.map((xx => (0, Nx.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Nx.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: xx.title
                                }), xx.pageIds.map((xx => {
                                  var Px;
                                  const Fx = Wx(xx);
                                  return (0, Nx.jsxs)(bx.d, {
                                    to: Sx(px, Fx),
                                    className: Ux()("DocsNavLink", {
                                      Active: Fx.id === gx
                                    }),
                                    "aria-current": Fx.id === gx ? "page" : void 0,
                                    onClick: Zx,
                                    children: [(0, Nx.jsx)(Ix, {
                                      name: Fx.icon
                                    }), (0, Nx.jsx)("span", {
                                      children: null !== (Px = Fx.navTitle) && void 0 !== Px ? Px : Fx.title
                                    })]
                                  }, Fx.id)
                                }))]
                              }, xx.title)))
                            })
                          }

                          function RU(xx) {
                            let {
                              basePath: px,
                              pageId: gx
                            } = xx;
                            const Zx = Kx.flatMap((xx => xx.pageIds)),
                              Px = Zx.indexOf(gx),
                              Ux = Px > 0 ? Wx(Zx[Px - 1]) : null,
                              Fx = Px < Zx.length - 1 ? Wx(Zx[Px + 1]) : null;
                            return (0, Nx.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [Ux ? (0, Nx.jsxs)(bx.d, {
                                className: "DocsPagerLink Previous",
                                to: Sx(px, Ux),
                                children: [(0, Nx.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Nx.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Ux.title
                                })]
                              }) : (0, Nx.jsx)("span", {}), Fx && (0, Nx.jsxs)(bx.d, {
                                className: "DocsPagerLink Next",
                                to: Sx(px, Fx),
                                children: [(0, Nx.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Nx.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Fx.title
                                })]
                              })]
                            })
                          }

                          function AU(xx) {
                            let {
                              basePath: px,
                              embedded: gx = !1
                            } = xx;
                            const {
                              pageSlug: Px = ""
                            } = (0, Fx.y)(), zx = (0, Fx.t)(), kx = (0, Fx.v)(), sx = (ax = Px, Qx.find((xx => xx.slug === ax)));
                            var ax;
                            const [wx, lx] = function() {
                              const [xx, px] = (0, Zx.useState)((() => {
                                const xx = MU.e.getItem(GU);
                                return "dark" === xx || "light" === xx ? xx : null
                              })), [gx, Px] = (0, Zx.useState)(SU.matches ? "light" : "dark");
                              return (0, Zx.useEffect)((() => {
                                const xx = () => {
                                  Px(SU.matches ? "light" : "dark")
                                };
                                return SU.addEventListener("change", xx), () => {
                                  SU.removeEventListener("change", xx)
                                }
                              }), []), [null !== xx && void 0 !== xx ? xx : gx, xx => {
                                MU.e.setItem(GU, xx), px(xx)
                              }]
                            }(), [cx, vx] = (0, Zx.useState)(null), [dx, Yx] = (0, Zx.useState)(!1), [qx, hx] = (0, Zx.useState)(!1), [nx, Lx] = (0, Zx.useState)([]), Tx = function(xx, px) {
                              const [gx, Px] = (0, Zx.useState)("");
                              return (0, Zx.useEffect)((() => {
                                if (!px) return;
                                let gx = 0;
                                const Zx = () => {
                                    var Zx, Ux;
                                    gx = 0;
                                    const bx = px.getBoundingClientRect().top + mU;
                                    let Fx = null !== (Zx = null === (Ux = xx[0]) || void 0 === Ux ? void 0 : Ux.anchor) && void 0 !== Zx ? Zx : "";
                                    for (const px of xx) {
                                      const xx = document.getElementById(px.anchor);
                                      xx && xx.getBoundingClientRect().top <= bx && (Fx = px.anchor)
                                    }
                                    px.scrollTop + px.clientHeight >= px.scrollHeight - 2 && px.scrollTop > 0 && xx.length > 0 && (Fx = xx[xx.length - 1].anchor), Px(Fx)
                                  },
                                  Ux = () => {
                                    gx || (gx = requestAnimationFrame(Zx))
                                  };
                                return Zx(), px.addEventListener("scroll", Ux, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(gx), px.removeEventListener("scroll", Ux)
                                }
                              }), [xx, px]), gx
                            }(nx, cx), Cx = "" === Px && zx.hash ? function(xx) {
                              const px = (0, ox.n)(xx);
                              if (Vx(Wx("welcome"), px)) return null;
                              const gx = Object.hasOwn(Gx, px) ? Gx[px] : null;
                              if (gx) return {
                                page: Wx(gx.pageId),
                                anchor: gx.anchor
                              };
                              const Zx = Wx("readme");
                              return Vx(Zx, px) ? {
                                page: Zx,
                                anchor: px
                              } : Mx(`#${px}`)
                            }(zx.hash) : null;
                            (0, Zx.useEffect)((() => (fx.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              fx.e.set({
                                musicOnFromPage: !0
                              }), cZ()
                            })), []), (0, Zx.useEffect)((() => {
                              const xx = xx => {
                                const px = xx.target;
                                if (px.closest(".DocsTextDialog")) return;
                                const gx = px.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(px.tagName);
                                "k" === xx.key && (xx.metaKey || xx.ctrlKey) || "/" === xx.key && !gx ? (xx.preventDefault(), hx(!0)) : "Escape" === xx.key && Yx(!1)
                              };
                              return window.addEventListener("keydown", xx), () => {
                                window.removeEventListener("keydown", xx)
                              }
                            }), []);
                            const Hx = (0, Zx.useRef)(null);
                            (0, Zx.useLayoutEffect)((() => {
                              var xx, px;
                              if (!cx) return;
                              const gx = Hx.current === zx.pathname;
                              Hx.current = zx.pathname;
                              const Zx = (0, ox.n)(zx.hash),
                                Px = Zx ? document.getElementById(Zx) : null;
                              if (null === (xx = cx.querySelector(".DocsTargeted")) || void 0 === xx || xx.classList.remove("DocsTargeted"), null === Px || void 0 === Px || null === (px = Px.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === px || px.classList.add("DocsTargeted"), Px) {
                                var Ux;
                                const xx = Px.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Ux = Px.closest(".DocsChangelogEntry")) && void 0 !== Ux ? Ux : Px).scrollIntoView({
                                  block: xx ? "center" : "start",
                                  behavior: gx ? "smooth" : "auto"
                                })
                              } else gx || cx.scrollTo({
                                top: 0
                              })
                            }), [cx, zx.pathname, zx.hash, zx.key]);
                            const Bx = (0, Zx.useCallback)((() => {
                                Yx(!1)
                              }), []),
                              ex = (0, Zx.useCallback)((xx => {
                                kx({
                                  hash: xx
                                })
                              }), [kx]);
                            if (Cx) return (0, Nx.jsx)(Fx.e, {
                              replace: !0,
                              to: Sx(px, Cx.page, Cx.anchor)
                            });
                            if (!sx) return (0, Nx.jsx)(Fx.e, {
                              replace: !0,
                              to: px
                            });
                            const Xx = gx ? "div" : "main";
                            return (0, Nx.jsx)(Np.Provider, {
                              value: px,
                              children: (0, Nx.jsx)(lp.Provider, {
                                value: cx,
                                children: (0, Nx.jsxs)("div", {
                                  ref: vx,
                                  className: Ux()("DocsSite", {
                                    Embedded: gx,
                                    NavOpen: dx
                                  }),
                                  "data-theme": wx,
                                  children: [(0, Nx.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Nx.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": dx ? "Close menu" : "Open menu",
                                      "aria-expanded": dx,
                                      onClick: () => {
                                        Yx(!dx)
                                      },
                                      children: (0, Nx.jsx)(Ix, {
                                        name: dx ? "cross" : "menu"
                                      })
                                    }), (0, Nx.jsxs)(bx.d, {
                                      to: px,
                                      className: "DocsBrand",
                                      children: [(0, Nx.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, Nx.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, Nx.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, Nx.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        hx(!0)
                                      },
                                      children: [(0, Nx.jsx)(Ix, {
                                        name: "magnifying-glass"
                                      }), (0, Nx.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Nx.jsxs)("kbd", {
                                        children: [EU ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Nx.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Nx.jsxs)("a", {
                                        href: rU,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Nx.jsx)(Ix, {
                                          name: "discord"
                                        }), (0, Nx.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, Nx.jsxs)("a", {
                                        href: iU,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Nx.jsx)(Ix, {
                                          name: "external-link"
                                        }), (0, Nx.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !gx && (0, Nx.jsxs)(bx.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Nx.jsx)(Ix, {
                                          name: "play"
                                        }), (0, Nx.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Nx.jsx)(uU, {
                                        theme: wx,
                                        onChange: lx
                                      })]
                                    })]
                                  }), (0, Nx.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Nx.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Nx.jsx)(jU, {
                                        basePath: px,
                                        activePageId: sx.id,
                                        onNavigate: Bx
                                      })
                                    }), (0, Nx.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: Bx
                                    }), (0, Nx.jsxs)(Xx, {
                                      className: "DocsMain",
                                      children: [(0, Nx.jsx)(hU, {
                                        page: sx,
                                        onTocChange: Lx
                                      }, sx.id), (0, Nx.jsx)(RU, {
                                        basePath: px,
                                        pageId: sx.id
                                      })]
                                    }), (0, Nx.jsx)("aside", {
                                      className: Ux()("DocsToc", {
                                        Timeline: "changelog" === sx.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Nx.jsx)(TU, {
                                        isChangelog: "changelog" === sx.layout,
                                        toc: nx,
                                        activeAnchor: Tx,
                                        onNavigate: ex
                                      })
                                    })]
                                  }), (0, Nx.jsx)(VU, {}), qx && (0, Nx.jsx)(tU, {
                                    basePath: px,
                                    onClose: () => {
                                      hx(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 6872: (xx, px, gx) => {
                          gx.d(px, {
                            e: () => Fx
                          });
                          var Zx = gx(74),
                            Px = gx(475),
                            Ux = gx(2556),
                            bx = gx(1526);

                          function Fx(xx) {
                            let {
                              text: px
                            } = xx;
                            const gx = [];
                            let Fx = "";
                            return (0, Px.bc)(px).forEach(((xx, px) => {
                              if ("string" === typeof xx || !(0, Ux.g)(xx.icon)) return void(Fx += "string" === typeof xx ? xx : xx.icon);
                              const Px = Math.max(0, Fx.trimEnd().search(/\S{1,12}$/));
                              gx.push((0, bx.jsxs)(Zx.Fragment, {
                                children: [Fx.slice(0, Px), (0, bx.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [Fx.slice(Px), (0, bx.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": xx.icon,
                                    children: (0, bx.jsx)(Ux.d, {
                                      itemName: xx.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, px)), Fx = ""
                            })), gx.push(Fx), (0, bx.jsx)(bx.Fragment, {
                              children: gx
                            })
                          }
                        }, 6796: (xx, px, gx) => {
                          gx.d(px, {
                            e: () => vx,
                            d: () => cx
                          });
                          var Zx = gx(74),
                            Px = gx(1764),
                            Ux = gx(2357),
                            bx = gx(6803),
                            Fx = gx(1526);
                          const fx = (0, Zx.memo)((function(xx) {
                            let {
                              initialParameters: px
                            } = xx;
                            const gx = (0, Zx.useRef)(null),
                              Px = (0, Zx.useRef)(null),
                              fx = (0, Zx.useRef)(0),
                              zx = (0, Zx.useRef)(null),
                              kx = px.description,
                              sx = px.vg,
                              {
                                scale: ax,
                                rotation: wx
                              } = null !== px && void 0 !== px ? px : {},
                              Nx = (0, bx.e)();
                            return (0, Zx.useEffect)((() => {
                              const xx = Nx.onFrame((() => {
                                const xx = Nx.getState();
                                if (!xx.isActive || !gx.current || !Px.current) return;
                                const px = xx.state;
                                if (gx.current.value = px.progress, px.clickCount > fx.current) {
                                  fx.current = px.clickCount;
                                  const xx = Px.current;
                                  xx.classList.add("pulse"), zx.current = setTimeout((() => {
                                    xx.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(zx.current), xx()
                              }
                            }), [Nx]), (0, Fx.jsx)(Fx.Fragment, {
                              children: (0, Fx.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== ax && {
                                    "--scale": ax
                                  },
                                  ...null !== wx && {
                                    "--rotation": `${wx}deg`
                                  }
                                },
                                children: [(0, Fx.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: gx
                                }), (0, Fx.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: Px,
                                  children: (0, Fx.jsx)(Ux.e, {
                                    text: [{
                                      icon: sx
                                    }]
                                  })
                                }), (0, Fx.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, Fx.jsx)(Ux.e, {
                                    text: kx
                                  })
                                })]
                              })
                            })
                          }));
                          var zx = gx(1352),
                            kx = gx.n(zx);
                          const sx = 2 * Math.PI * 90,
                            ax = (0, Zx.memo)((function(xx) {
                              let {
                                initialParameters: px
                              } = xx;
                              const gx = (0, Zx.useRef)(null),
                                Px = (0, Zx.useRef)(null),
                                fx = (0, Zx.useRef)(null),
                                zx = px.label,
                                ax = px.icon,
                                wx = px.qg,
                                {
                                  scale: Nx,
                                  rotation: lx,
                                  hg: Ix
                                } = null !== px && void 0 !== px ? px : {},
                                cx = (0, bx.e)();
                              return (0, Zx.useEffect)((() => {
                                const xx = cx.onFrame((() => {
                                  var xx, px;
                                  const Zx = cx.getState();
                                  if (!Zx.isActive || !Px.current) return;
                                  const Ux = Zx.state,
                                    bx = null !== (xx = Ux.timeRemaining) && void 0 !== xx ? xx : 0,
                                    Fx = null !== (px = Ux.Yg) && void 0 !== px ? px : 1,
                                    zx = sx * (1 - bx / Fx);
                                  Px.current.style.strokeDashoffset = `${zx}`, gx.current && (gx.current.style.opacity = bx > 0 ? "1" : "0"), fx.current && wx && (fx.current.textContent = `${(bx/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  xx()
                                }
                              }), [cx, wx]), (0, Fx.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: gx,
                                style: {
                                  ...null !== Nx && {
                                    "--scale": Nx
                                  },
                                  ...null !== lx && {
                                    "--rotation": `${lx}deg`
                                  }
                                },
                                children: [(0, Fx.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, Fx.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, Fx.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, Fx.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: sx,
                                      ref: Px
                                    })]
                                  }), (0, Fx.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, Fx.jsx)(Ux.e, {
                                      text: [{
                                        icon: ax
                                      }],
                                      className: kx()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: Ix
                                      })
                                    })
                                  })]
                                }), (0, Fx.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, Fx.jsx)(Ux.e, {
                                    text: zx,
                                    className: "QTETimedClickLabelText"
                                  }), wx && (0, Fx.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: fx
                                  })]
                                })]
                              })
                            })),
                            wx = (0, Zx.memo)((function(xx) {
                              let {
                                initialParameters: px
                              } = xx;
                              const gx = (0, Zx.useRef)(null),
                                Px = (0, Zx.useRef)(null),
                                fx = (0, Zx.useRef)(null),
                                zx = (0, Zx.useRef)(!1),
                                kx = px.description,
                                sx = null === px || void 0 === px ? void 0 : px.icon,
                                ax = (0, bx.e)();
                              return (0, Zx.useEffect)((() => {
                                const xx = ax.onFrame((() => {
                                  const xx = ax.getState();
                                  if (!xx.isActive) return;
                                  const px = xx.state;
                                  if (gx.current) {
                                    const xx = 100 * (px.catchZonePosition - px.og / 2);
                                    gx.current.style.left = `${xx}%`, gx.current.style.width = 100 * px.og + "%", px.isCatching !== zx.current && (zx.current = px.isCatching, px.isCatching ? gx.current.classList.add("catching") : gx.current.classList.remove("catching"))
                                  }
                                  Px.current && (Px.current.style.left = 100 * px.moverPosition + "%"), fx.current && (fx.current.value = px.progress)
                                }));
                                return () => {
                                  xx()
                                }
                              }), [ax]), (0, Fx.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, Fx.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, Fx.jsx)(Ux.e, {
                                    text: kx
                                  })
                                }), (0, Fx.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: fx
                                }), (0, Fx.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, Fx.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: gx
                                  }), (0, Fx.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: Px,
                                    children: (0, Fx.jsx)("span", {
                                      children: sx && (0, Fx.jsx)(Ux.e, {
                                        text: [{
                                          icon: sx,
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
                          var Nx = gx(757);
                          const lx = (0, Zx.memo)((function(xx) {
                              let {
                                initialParameters: px
                              } = xx;
                              const gx = (0, Zx.useRef)(null),
                                Px = px.label,
                                fx = px.yg,
                                {
                                  icon: zx,
                                  scale: kx,
                                  rotation: sx
                                } = null !== px && void 0 !== px ? px : {},
                                ax = 100 * (.5 - fx / 2),
                                wx = 100 * fx,
                                lx = (0, bx.e)();
                              return (0, Zx.useEffect)((() => {
                                const xx = lx.onFrame((() => {
                                  const xx = lx.getState();
                                  if (!xx.isActive || !gx.current) return;
                                  const px = xx.state;
                                  gx.current.style.left = 100 * px.markerPosition + "%"
                                }));
                                return () => {
                                  xx()
                                }
                              }), [lx]), (0, Fx.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, Nx.P)(kx) && {
                                    "--scale": kx
                                  },
                                  ...!(0, Nx.P)(sx) && {
                                    "--rotation": `${sx}deg`
                                  }
                                },
                                children: [zx && (0, Fx.jsx)(Ux.e, {
                                  text: [{
                                    icon: zx
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, Fx.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, Fx.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${ax}%`,
                                      width: `${wx}%`
                                    }
                                  }), (0, Fx.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: gx
                                  })]
                                }), (0, Fx.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, Fx.jsx)(Ux.e, {
                                    text: Px
                                  })
                                })]
                              })
                            })),
                            Ix = (0, Zx.memo)((function(xx) {
                              let {
                                initialParameters: px
                              } = xx;
                              const gx = (0, Zx.useRef)(null),
                                [Px, fx] = (0, Zx.useState)((() => new Array(px.Jg).fill("pending"))),
                                [zx, kx] = (0, Zx.useState)((() => {
                                  const xx = px.Wg;
                                  return (0, Nx.P)(xx) || xx <= 0 ? [] : new Array(xx).fill("pending")
                                })),
                                sx = px.label,
                                {
                                  icon: ax
                                } = px,
                                wx = (0, Zx.useRef)(0),
                                lx = (0, Zx.useRef)(0),
                                Ix = (0, Zx.useRef)([]),
                                cx = (0, bx.e)();
                              return (0, Zx.useEffect)((() => {
                                const xx = cx.onFrame((() => {
                                  const xx = cx.getState();
                                  if (!xx.isActive || !gx.current) return;
                                  const px = xx.state,
                                    Zx = 30 + 60 * px.outerCircleProgress;
                                  if (gx.current.setAttribute("r", String(Zx)), !0 === px.lastClickResult && px.successes > wx.current) {
                                    gx.current.classList.remove("QTERhythmClickOuterCircle--miss"), gx.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const xx = setTimeout((() => {
                                      var xx;
                                      null === (xx = gx.current) || void 0 === xx || xx.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    Ix.current.push(xx)
                                  } else if (!1 === px.lastClickResult && px.misses > lx.current) {
                                    gx.current.classList.remove("QTERhythmClickOuterCircle--hit"), gx.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const xx = setTimeout((() => {
                                      var xx;
                                      null === (xx = gx.current) || void 0 === xx || xx.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    Ix.current.push(xx)
                                  }
                                  px.successes === wx.current && px.misses === lx.current || (wx.current = px.successes, lx.current = px.misses, fx((xx => {
                                    const gx = [...xx];
                                    for (let Zx = 0; Zx < px.Jg; Zx++) gx[Zx] = Zx < px.successes ? "success" : "pending";
                                    return gx
                                  })), kx((xx => {
                                    if (0 === xx.length) return xx;
                                    const gx = [...xx];
                                    for (let Zx = 0; Zx < gx.length; Zx++) gx[Zx] = Zx < px.misses ? "miss" : "pending";
                                    return gx
                                  })))
                                }));
                                return () => {
                                  xx();
                                  for (const xx of Ix.current) clearTimeout(xx);
                                  Ix.current = []
                                }
                              }), [cx]), (0, Fx.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, Fx.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: Px.map(((xx, px) => (0, Fx.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === xx ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, px)))
                                }), (0, Fx.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, Fx.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, Fx.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, Fx.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: gx
                                    })]
                                  }), ax && (0, Fx.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, Fx.jsx)(Ux.e, {
                                      text: [{
                                        icon: ax
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), zx.length > 0 && (0, Fx.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: zx.map(((xx, px) => (0, Fx.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === xx ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, px)))
                                }), (0, Fx.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, Fx.jsx)(Ux.e, {
                                    text: sx
                                  })
                                })]
                              })
                            }));

                          function cx(xx) {
                            let {
                              qte: px
                            } = xx;
                            switch (px.type) {
                              case "progressBar":
                                return (0, Fx.jsx)(fx, {
                                  initialParameters: px.parameters
                                });
                              case "timedClick":
                                return (0, Fx.jsx)(ax, {
                                  initialParameters: px.parameters
                                });
                              case "gravityBar":
                                return (0, Fx.jsx)(wx, {
                                  initialParameters: px.parameters
                                });
                              case "precisionBar":
                                return (0, Fx.jsx)(lx, {
                                  initialParameters: px.parameters
                                });
                              case "rhythmClick":
                                return (0, Fx.jsx)(Ix, {
                                  initialParameters: px.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const vx = (0, Zx.memo)((function() {
                            const [xx, px] = (0, Zx.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, Px.g)("qteStateUpdated", (xx => {
                              px(xx)
                            })), xx.isActive && xx.type ? (0, Fx.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, Fx.jsx)(cx, {
                                qte: xx
                              })
                            }) : null
                          }))
                        }, 6803: (xx, px, gx) => {
                          gx.d(px, {
                            d: () => Fx,
                            e: () => fx
                          });
                          var Zx = gx(74),
                            Px = gx(1547),
                            Ux = gx(6805);
                          const bx = {
                              getState: () => Ux.e.getCurrentState(),
                              onFrame: Px.G
                            },
                            Fx = (0, Zx.createContext)(bx);

                          function fx() {
                            return (0, Zx.useContext)(Fx)
                          }
                        }, 6878: (xx, px, gx) => {
                          gx.d(px, {
                            c: () => Dx,
                            e: () => yx
                          });
                          var Zx = gx(6886),
                            Px = gx(475);
                          const Ux = 120,
                            bx = 260,
                            Fx = 1.15,
                            fx = 1.2,
                            zx = 2,
                            kx = 1.08,
                            sx = .8,
                            ax = .95,
                            wx = 8,
                            Nx = "[\"')\\]\u300d\u300f\uff09]*",
                            lx = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Nx}$`),
                            Ix = new RegExp(`[?\uff1f]${Nx}$`),
                            cx = new RegExp(`[!\uff01]${Nx}$`),
                            vx = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            dx = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            Yx = new RegExp(`[${dx}]`),
                            qx = new RegExp(`[${dx}]|[^${dx}]+`, "g"),
                            hx = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function nx(xx) {
                            let px = 2166136261;
                            for (let gx = 0; gx < xx.length; gx++) px ^= xx.charCodeAt(gx), px = Math.imul(px, 16777619);
                            return (px >>> 0) / 4294967295 * 2 - 1
                          }

                          function ox(xx) {
                            var px;
                            if (Yx.test(xx)) return 1;
                            const gx = xx.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              Zx = gx.replace(/[^0-9]/g, "");
                            if (Zx.length > 0 && !/\p{L}/u.test(gx)) return Math.min(Zx.length, 4);
                            const Px = null !== (px = gx.match(hx)) && void 0 !== px ? px : [];
                            if (0 === Px.length) {
                              var Ux, bx;
                              const xx = null !== (Ux = null === (bx = gx.match(/\p{L}/gu)) || void 0 === bx ? void 0 : bx.length) && void 0 !== Ux ? Ux : 0;
                              return 0 === xx ? 0 : Math.min(Math.max(1, Math.round(xx / 2.5)), wx)
                            }
                            const Fx = gx.replace(/[^\p{L}]/gu, ""),
                              fx = Px.length > 1 && "e" === Px.at(-1) && Fx.endsWith("e") && !Fx.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(xx.replace(/[^\p{L}]/gu, ""));
                            return Math.min(Px.length - (fx ? 1 : 0), wx)
                          }

                          function Lx(xx) {
                            return xx.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function Tx(xx) {
                            const px = xx.replace(/[^\p{L}]/gu, "");
                            return px.length >= 2 && px === px.toUpperCase() && px !== px.toLowerCase()
                          }

                          function Cx(xx, px) {
                            var gx;
                            const wx = px && (0, Zx.h)(px),
                              Nx = null !== (gx = null === wx || void 0 === wx ? void 0 : wx.syllableMs) && void 0 !== gx ? gx : Zx.b,
                              dx = function(xx) {
                                const px = [];
                                for (const Zx of (0, Px.bc)(xx))
                                  if ("string" === typeof Zx)
                                    for (const xx of Zx.split(/(\s+)/)) {
                                      if ("" === xx) continue;
                                      if (/^\s+$/.test(xx)) {
                                        px.push({
                                          kind: "space",
                                          text: xx
                                        });
                                        continue
                                      }
                                      if (!Yx.test(xx)) {
                                        px.push({
                                          kind: "word",
                                          text: xx,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let Zx = !0;
                                      for (const Px of null !== (gx = xx.match(qx)) && void 0 !== gx ? gx : []) {
                                        var gx;
                                        const xx = px.at(-1);
                                        Zx || "word" !== (null === xx || void 0 === xx ? void 0 : xx.kind) || Yx.test(Px) || /[\p{L}\p{N}]/u.test(Px) ? (Zx || px.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), px.push({
                                          kind: "word",
                                          text: Px,
                                          delayMs: 0
                                        }), Zx = !1) : xx.text += Px
                                      }
                                    } else px.push({
                                      kind: "icon",
                                      text: Zx.icon,
                                      delayMs: 0
                                    });
                                return px
                              }(xx),
                              hx = [];
                            let Cx = [];
                            for (const Zx of dx) "space" !== Zx.kind && (Cx.push(Zx), lx.test(Zx.text) && (hx.push(Cx), Cx = []));
                            hx.push(Cx);
                            const Hx = [];
                            let Bx = 0;
                            for (const Zx of hx) {
                              var ex, Xx;
                              const xx = null !== (ex = null === (Xx = Zx.at(-1)) || void 0 === Xx ? void 0 : Xx.text) && void 0 !== ex ? ex : "",
                                px = Ix.test(xx),
                                gx = cx.test(xx),
                                Px = Zx.map((xx => "word" === xx.kind ? ox(xx.text) : 1)),
                                dx = Px.findLastIndex((xx => xx > 0));
                              for (const [Ix, cx] of Zx.entries()) {
                                const xx = "word" === cx.kind,
                                  Zx = Px[Ix];
                                cx.delayMs = Bx;
                                for (let Px = 0; wx && Px < Zx; Px++) {
                                  const {
                                    intonation: Ux
                                  } = wx;
                                  let bx = dx > 0 ? -Ux.declineSemitones * (Ix / dx) : 0;
                                  bx += nx(`${Lx(cx.text)}|${Px}`) * Ux.variationSemitones;
                                  const lx = Math.min(1, Ux.variationSemitones);
                                  let vx = wx.glideSemitones,
                                    Yx = 1;
                                  gx && (bx += Ux.exclaimLiftSemitones, Yx *= Fx), px && Ix === dx && (bx += Ux.questionRiseSemitones * (Zx > 1 ? .5 + .5 * Px / (Zx - 1) : 1), Px === Zx - 1 && (vx = Math.abs(vx) + Ux.questionRiseSemitones / 2)), xx && Tx(cx.text) && (bx += zx * lx, Yx *= fx), Zx > 1 && 0 === Px && (bx += sx * lx, Yx *= kx), Hx.push({
                                    atMs: Bx + Px * Nx,
                                    semitones: bx,
                                    glideSemitones: vx,
                                    durationMs: Px < Zx - 1 ? Math.min(wx.durationMs, Nx * ax) : wx.durationMs,
                                    level: Yx
                                  })
                                }
                                Bx += Zx * Nx + (lx.test(cx.text) ? bx : vx.test(cx.text) ? Ux : 0)
                              }
                            }
                            return {
                              pieces: dx.map((xx => "space" === xx.kind ? xx : "icon" === xx.kind ? {
                                kind: "icon",
                                icon: xx.text,
                                delayMs: xx.delayMs
                              } : {
                                kind: "word",
                                text: xx.text,
                                delayMs: xx.delayMs
                              })),
                              blips: Hx
                            }
                          }
                          var Hx = gx(1429),
                            Bx = gx(1480),
                            ex = gx(2411);

                          function Xx(xx) {
                            if ("string" === typeof xx) return xx;
                            const px = Bx.g.get().getCurrentLanguageCode();
                            return (0, Hx.w)(px, xx.translationKey, (0, Hx.s)(xx.params, ex.b.shown))
                          }

                          function yx(xx) {
                            const px = void 0 === xx.voice ? null : (0, Zx.j)(xx.voice),
                              gx = px && (0, Zx.h)(px);
                            return {
                              plan: Cx(Xx(xx.line), gx),
                              synth: gx
                            }
                          }

                          function Dx(xx) {
                            const px = [];
                            let gx = [];
                            for (const [Px, Ux] of xx.entries()) {
                              var Zx;
                              "space" === Ux.kind && (" " !== Ux.text || "icon" !== (null === (Zx = xx[Px + 1]) || void 0 === Zx ? void 0 : Zx.kind)) ? (gx.length > 0 && px.push(gx), px.push([Ux]), gx = []) : gx.push(Ux)
                            }
                            return gx.length > 0 && px.push(gx), px
                          }
                        }, 6892: (xx, px, gx) => {
                          gx.d(px, {
                            b: () => kx,
                            e: () => sx
                          });
                          var Zx = gx(6900),
                            Px = gx(24);
                          const Ux = .25,
                            bx = .85,
                            Fx = .02,
                            fx = .01;

                          function zx(xx, px, gx, Zx, Px, Ux, Fx) {
                            const {
                              waveform: fx,
                              pitchHz: zx,
                              attackMs: kx,
                              releaseMs: sx,
                              lowpassHz: ax
                            } = gx, wx = Px + Zx.durationMs / 1e3, Nx = zx * 2 ** (Zx.semitones / 12), lx = xx.createOscillator();
                            lx.type = fx, lx.frequency.setValueAtTime(Nx, Px), lx.frequency.exponentialRampToValueAtTime(Nx * 2 ** (Zx.glideSemitones / 12), wx);
                            const Ix = Px + Math.min(kx, Zx.durationMs) / 1e3,
                              cx = xx.createGain();
                            cx.gain.setValueAtTime(0, Px), cx.gain.linearRampToValueAtTime(Ux, Ix), cx.gain.linearRampToValueAtTime(Ux * bx, Math.max(Ix, wx - sx / 1e3)), cx.gain.linearRampToValueAtTime(0, wx);
                            const vx = [lx];
                            if (null !== ax) {
                              const px = xx.createBiquadFilter();
                              px.type = "lowpass", px.frequency.value = ax, vx.push(px)
                            }
                            vx.push(cx, px);
                            for (let bx = 1; bx < vx.length; bx++) vx[bx - 1].connect(vx[bx]);
                            return lx.onended = () => {
                              for (const xx of vx.slice(0, -1)) xx.disconnect();
                              Fx()
                            }, lx.start(Px), lx.stop(wx), lx
                          }

                          function kx(xx, px, gx, Zx, Px, bx) {
                            if (0 === Zx.length) return bx(), () => {};
                            const kx = Ux * gx.volume * Px,
                              sx = xx.createGain();
                            sx.connect(px);
                            const ax = xx.currentTime + Fx,
                              wx = new Set;
                            for (const Ux of Zx) {
                              const px = zx(xx, sx, gx, Ux, ax + Ux.atMs / 1e3, kx * Ux.level, (() => {
                                wx.delete(px), 0 === wx.size && (sx.disconnect(), bx())
                              }));
                              wx.add(px)
                            }
                            return () => {
                              const px = xx.currentTime;
                              sx.gain.setTargetAtTime(0, px, fx);
                              for (const xx of wx) try {
                                xx.stop(px + 5 * fx)
                              } catch {}
                            }
                          }

                          function sx(xx, px) {
                            var gx;
                            const Ux = Zx.Howler.ctx,
                              bx = Zx.Howler.masterGain;
                            if (!Ux || !bx || !Px.e.get("soundOnFromAd")) return () => {};
                            const Fx = Zx.Howler;
                            return null === (gx = Fx._autoResume) || void 0 === gx || gx.call(Fx), kx(Ux, bx, xx, px, Px.e.get("soundVolume"), (() => {
                              var xx;
                              null === (xx = Fx._autoSuspend) || void 0 === xx || xx.call(Fx)
                            }))
                          }
                        }, 6855: (xx, px, gx) => {
                          gx.d(px, {
                            e: () => Fx,
                            g: () => Px,
                            k: () => fx,
                            o: () => bx,
                            p: () => Ux
                          });
                          var Zx = gx(6846);
                          const Px = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Ux = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            bx = `${Zx.n} lists every page of the Bloxd Code API docs.`;

                          function Fx(xx, px) {
                            return `${xx.url}${encodeURIComponent(px.toWellFormed())}`
                          }

                          function fx(xx) {
                            const px = Fx(Px, xx);
                            return px.length <= 3e4 ? {
                              url: px,
                              sendsPrompt: !0
                            } : {
                              url: new URL(Px.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 6860: (xx, px, gx) => {
                          function Zx(xx) {
                            return `#${[0,1,2].map((px=>Math.round(Math.min(255,Math.max(0,xx[px]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function Px(xx) {
                            return [parseInt(xx.slice(1, 3), 16), parseInt(xx.slice(3, 5), 16), parseInt(xx.slice(5, 7), 16)]
                          }
                          gx.d(px, {
                            c: () => Px,
                            d: () => Zx
                          })
                        }, 6900: (xx, px, gx) => {
                          gx.r(px), gx.d(px, {
                            Howl: () => Px.Howl,
                            Howler: () => Px.Howler,
                            howlerOutput: () => fx,
                            howlerResumed: () => nx,
                            musicOutput: () => Yx,
                            readyAudioContext: () => Lx,
                            resumeHowler: () => hx,
                            whenAudioOutput: () => Ix
                          });
                          var Zx, Px = gx(6906),
                            Ux = gx(5493),
                            bx = gx(6272);
                          const Fx = Px.Howler,
                            fx = Fx;

                          function zx() {
                            var xx, px;
                            if (Fx.ctx || !Fx.usingWebAudio || "undefined" === typeof AudioContext || !(0, bx.f)()) return;
                            const gx = navigator.audioSession;
                            let Zx;
                            "auto" === (null === gx || void 0 === gx ? void 0 : gx.type) && (gx.type = "ambient");
                            try {
                              Zx = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const Px = Zx.createGain();
                            Px.gain.setValueAtTime(Fx._muted ? 0 : null !== (xx = Fx._volume) && void 0 !== xx ? xx : 1, Zx.currentTime), Px.connect(Zx.destination), Fx.ctx = Zx, Fx.masterGain = Px, null === (px = Fx._setup) || void 0 === px || px.call(Fx)
                          }
                          Fx._mobileUnloaded = !0;
                          const kx = Fx.volume.bind(Px.Howler);
                          Fx.volume = function() {
                            return zx(), kx(...arguments)
                          };
                          const sx = Fx.mute.bind(Px.Howler);
                          Fx.mute = xx => (zx(), sx(xx));
                          const ax = Px.Howl.prototype,
                            wx = ax.init;
                          ax.init = function(xx) {
                            return zx(), wx.call(this, xx)
                          };
                          let Nx = [];
                          const lx = Fx._setup;

                          function Ix(xx) {
                            Fx.ctx && Fx.masterGain ? xx() : Nx.push(xx)
                          }

                          function cx() {
                            for (; Fx._html5AudioPool.length < Fx.html5PoolSize;) {
                              const xx = new Audio;
                              xx._unlocked = !0, Fx._releaseHtml5Audio(xx)
                            }
                            for (const px of Fx._howls)
                              if (!px._webAudio)
                                for (const gx of px._getSoundIds()) {
                                  var xx;
                                  const Zx = null === (xx = px._soundById(gx)) || void 0 === xx ? void 0 : xx._node;
                                  Zx && !Zx._unlocked && (Zx._unlocked = !0, Zx.load())
                                }
                          }
                          Fx._setup = function() {
                            if (null === lx || void 0 === lx || lx.call(this), Fx.ctx && Fx.masterGain && Nx.length > 0) {
                              const px = Nx;
                              Nx = [];
                              for (const gx of px) try {
                                gx()
                              } catch (xx) {
                                console.error("Audio output waiter failed", xx)
                              }
                            }
                          }, (0, bx.f)() && (Fx._unlockAudio = () => {
                            const xx = Fx.ctx;
                            if (Fx._audioUnlocked || !xx) return;
                            Fx.autoUnlock = !1;
                            const px = xx.createBuffer(1, 1, 22050);
                            Fx._scratchBuffer = px;
                            const gx = new AbortController;
                            let Zx = "afterPaint";
                            const Px = () => {
                                var Zx;
                                if (Fx._audioUnlocked) return;
                                null === (Zx = Fx._autoResume) || void 0 === Zx || Zx.call(Fx);
                                const Px = xx.createBufferSource();
                                Px.buffer = px, Px.connect(xx.destination), Px.start(0), xx.resume().catch((() => {})), Px.onended = () => {
                                  Px.disconnect(0), Fx._audioUnlocked = !0, gx.abort();
                                  for (const xx of Fx._howls) xx._emit("unlock")
                                }
                              },
                              fx = () => {
                                cx(), Px()
                              },
                              zx = px => {
                                if (cx(), "inTap" === Zx) {
                                  if ("running" === xx.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Px()
                                } else "afterPaint" === Zx && (Zx = "queued", (0, Ux.c)(px.timeStamp, (() => {
                                  Zx = "inTap", Px()
                                })))
                              };
                            for (const Ux of ["touchstart", "touchend"]) document.addEventListener(Ux, fx, {
                              capture: !0,
                              signal: gx.signal
                            });
                            for (const Ux of bx.b) document.addEventListener(Ux, zx, {
                              capture: !0,
                              signal: gx.signal
                            })
                          });
                          let vx = 0;
                          const dx = null === (Zx = Fx._autoSuspend) || void 0 === Zx ? void 0 : Zx.bind(Px.Howler);

                          function Yx() {
                            Lx();
                            const {
                              ctx: xx,
                              masterGain: px
                            } = Fx;
                            return xx && px ? {
                              ctx: xx,
                              destination: px,
                              holdAwake: xx => {
                                var px, gx;
                                (vx += xx ? 1 : -1, xx) ? null === (px = Fx._autoResume) || void 0 === px || px.call(Fx): null === (gx = Fx._autoSuspend) || void 0 === gx || gx.call(Fx)
                              },
                              sleep: () => {
                                var px;
                                if (vx > 0 || "suspending" === Fx.state || "running" !== xx.state) return;
                                qx(), null === (px = Fx._autoSuspend) || void 0 === px || px.call(Fx);
                                const gx = Fx._suspendTimer;
                                if (null === gx || void 0 === gx) return;
                                clearTimeout(gx), Fx._suspendTimer = null, Fx.state = "suspending";
                                const Zx = () => {
                                  var xx, px;
                                  (Fx.state = "suspended", Fx._resumeAfterSuspend) && (delete Fx._resumeAfterSuspend, null === (xx = Fx._autoResume) || void 0 === xx || xx.call(Fx), null === (px = Fx._autoSuspend) || void 0 === px || px.call(Fx))
                                };
                                xx.suspend().then(Zx, Zx)
                              },
                              wake: hx
                            } : null
                          }

                          function qx() {
                            Fx._suspendTimer && (clearTimeout(Fx._suspendTimer), Fx._suspendTimer = null)
                          }

                          function hx() {
                            const xx = Fx.ctx;
                            if (xx && "running" !== xx.state) {
                              if ("suspending" === Fx.state) return Fx._resumeAfterSuspend = !0, void xx.resume().catch((() => {}));
                              qx(), xx.resume().then(ox, (() => {}))
                            }
                          }

                          function nx() {
                            "suspending" !== Fx.state ? ox() : Fx._resumeAfterSuspend = !0
                          }

                          function ox() {
                            var xx;
                            Fx.state = "running";
                            for (const px of Fx._howls) px._emit("resume");
                            null === (xx = Fx._autoSuspend) || void 0 === xx || xx.call(Fx)
                          }

                          function Lx() {
                            var xx;
                            (Fx.volume(), Fx.ctx && Fx.autoUnlock) && (null === (xx = Fx._unlockAudio) || void 0 === xx || xx.call(Fx))
                          }
                          dx && (Fx._autoSuspend = () => vx > 0 ? Px.Howler : dx())
                        }, 6785: (xx, px, gx) => {
                          gx.d(px, {
                            A: () => ax,
                            d: () => Zx,
                            g: () => bx,
                            h: () => Ix,
                            i: () => lx,
                            j: () => Fx,
                            n: () => Px,
                            r: () => Ux,
                            s: () => Nx,
                            w: () => wx
                          });
                          const Zx = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function Px(xx) {
                            try {
                              return decodeURIComponent(xx.slice(1))
                            } catch {
                              return xx.slice(1)
                            }
                          }

                          function Ux(xx) {
                            return xx.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const bx = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${Zx.source}`, "g");

                          function Fx(xx, px) {
                            return 2 === xx.length ? px.replace(/^ (.*) $/, "$1") : px
                          }

                          function fx(xx) {
                            return "" === xx.trim()
                          }

                          function zx(xx) {
                            const px = [];
                            for (const gx of xx.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) px.length > 0 && px[px.length - 1].endsWith("\\") ? px[px.length - 1] += `|${gx}` : px.push(gx);
                            return px.map((xx => xx.trim().replaceAll("\\|", "|")))
                          }
                          const kx = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function sx(xx) {
                            const px = [],
                              gx = [{
                                indent: -1,
                                items: px
                              }];
                            let Zx = null;
                            for (const Px of xx) {
                              const xx = Px.match(kx);
                              if (!xx) {
                                Zx && (Zx.text += ` ${Px.trim()}`);
                                continue
                              }
                              const px = xx[1].replace(/\t/g, "  ").length;
                              for (; px <= gx[gx.length - 1].indent;) gx.pop();
                              Zx = {
                                text: xx[3].trim(),
                                children: []
                              }, gx[gx.length - 1].items.push(Zx), gx.push({
                                indent: px,
                                items: Zx.children
                              })
                            }
                            return px
                          }

                          function ax(xx) {
                            const px = xx.replace(/\r\n/g, "\n").split("\n"),
                              gx = [];
                            let Zx = 0;
                            for (; Zx < px.length;) {
                              const xx = px[Zx];
                              if (fx(xx)) {
                                Zx++;
                                continue
                              }
                              const Px = xx.match(/^\s*```\s*(\w*)\s*$/);
                              if (Px) {
                                const xx = [];
                                for (Zx++; Zx < px.length && !/^\s*```\s*$/.test(px[Zx]);) xx.push(px[Zx]), Zx++;
                                Zx++, gx.push({
                                  kind: "code",
                                  lang: Px[1] || "text",
                                  code: xx.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const bx = xx.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (bx) {
                                const xx = bx[2].trim();
                                gx.push({
                                  kind: "heading",
                                  level: bx[1].length,
                                  text: xx,
                                  anchor: Ux(xx)
                                }), Zx++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(xx)) {
                                gx.push({
                                  kind: "rule"
                                }), Zx++;
                                continue
                              }
                              if (xx.trim().startsWith("|") && Zx + 1 < px.length && /^\s*\|[\s:|-]+\|\s*$/.test(px[Zx + 1])) {
                                const Px = zx(xx),
                                  Ux = [];
                                for (Zx += 2; Zx < px.length && px[Zx].trim().startsWith("|");) Ux.push(zx(px[Zx])), Zx++;
                                gx.push({
                                  kind: "table",
                                  header: Px,
                                  rows: Ux
                                });
                                continue
                              }
                              if (xx.startsWith(">")) {
                                const xx = [];
                                for (; Zx < px.length && px[Zx].startsWith(">");) xx.push(px[Zx].replace(/^>\s?/, "")), Zx++;
                                gx.push({
                                  kind: "quote",
                                  blocks: ax(xx.join("\n"))
                                });
                                continue
                              }
                              if (kx.test(xx)) {
                                const Px = [],
                                  Ux = /^\s*\d+\./.test(xx);
                                for (; Zx < px.length && !fx(px[Zx]) && (kx.test(px[Zx]) || /^\s+\S/.test(px[Zx]));) Px.push(px[Zx]), Zx++;
                                gx.push({
                                  kind: "list",
                                  ordered: Ux,
                                  items: sx(Px)
                                });
                                continue
                              }
                              const Fx = [];
                              for (; Zx < px.length && !fx(px[Zx]) && !/^\s*```/.test(px[Zx]) && !/^#{1,6}\s/.test(px[Zx]) && !px[Zx].startsWith(">") && !kx.test(px[Zx]) && (!px[Zx].trim().startsWith("|") || 0 !== Fx.length);) Fx.push(px[Zx].trim()), Zx++;
                              0 === Fx.length && (Fx.push(px[Zx].trim()), Zx++), gx.push({
                                kind: "paragraph",
                                text: Fx.join(" ")
                              })
                            }
                            return gx
                          }

                          function wx(xx) {
                            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const gx = ax(xx);
                            let Zx = "";
                            const Px = [],
                              Ux = [],
                              bx = new Map;
                            for (const zx of gx) {
                              if ("heading" === zx.kind) {
                                var Fx;
                                const xx = (null !== (Fx = bx.get(zx.anchor)) && void 0 !== Fx ? Fx : 0) + 1;
                                bx.set(zx.anchor, xx), xx > 1 && (zx.anchor = `${zx.anchor}-${xx}`)
                              }
                              if ("heading" === zx.kind && 1 === zx.level && !Zx) {
                                Zx = zx.text;
                                continue
                              }
                              if ("heading" === zx.kind && zx.level <= px) {
                                Ux.push({
                                  heading: zx,
                                  blocks: []
                                });
                                continue
                              }
                              const xx = Ux.at(-1);
                              xx ? xx.blocks.push(zx) : Px.push(zx)
                            }
                            const fx = xx => {
                              for (;
                                "rule" === (null === (px = xx.at(-1)) || void 0 === px ? void 0 : px.kind);) {
                                var px;
                                xx.pop()
                              }
                            };
                            fx(Px);
                            for (const zx of Ux) fx(zx.blocks);
                            return {
                              title: Zx,
                              intro: Px,
                              sections: Ux
                            }
                          }

                          function Nx(xx) {
                            return [{
                              heading: null,
                              blocks: xx.intro
                            }, ...xx.sections.map((xx => ({
                              heading: xx.heading,
                              blocks: xx.blocks
                            })))]
                          }

                          function lx(xx) {
                            return xx.flatMap((xx => "code" === xx.kind ? [xx] : "quote" === xx.kind ? lx(xx.blocks) : []))
                          }

                          function Ix(xx) {
                            switch (xx.kind) {
                              case "heading":
                              case "paragraph":
                                return xx.text;
                              case "code":
                                return xx.code;
                              case "table":
                                return [xx.header, ...xx.rows].map((xx => xx.join(" "))).join(" ");
                              case "list": {
                                const px = xx => xx.map((xx => `${xx.text} ${px(xx.children)}`)).join(" ");
                                return px(xx.items)
                              }
                              case "quote":
                                return xx.blocks.map(Ix).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 6846: (xx, px, gx) => {
                          gx.d(px, {
                            A: () => wx,
                            d: () => Px,
                            h: () => fx,
                            j: () => Ux,
                            n: () => bx,
                            o: () => Fx,
                            r: () => Ix,
                            u: () => kx,
                            v: () => sx,
                            y: () => lx
                          });
                          var Zx = gx(800);
                          const Px = 24e3,
                            Ux = "/docs/llms.txt",
                            bx = `${Zx.d}${Ux}`,
                            Fx = "/llms.txt",
                            fx = "/docs/llms-full.txt";

                          function zx(xx) {
                            return xx || "index"
                          }

                          function kx(xx) {
                            return `/docs/${zx(xx)}.md`
                          }

                          function sx(xx, px) {
                            return `/docs/${zx(xx)}/${px+1}.md`
                          }
                          const ax = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function wx(xx) {
                            const px = ax.exec(xx);
                            return null === px ? null : {
                              name: px[1],
                              part: void 0 === px[2] ? null : Number(px[2])
                            }
                          }
                          const Nx = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function lx(xx) {
                            const px = Nx.exec(xx);
                            if (null === px) return null;
                            const [, gx = "", Zx] = px;
                            return void 0 === Zx ? kx(gx) : sx(gx, Number(Zx) - 1)
                          }

                          function Ix(xx) {
                            return `/docsHtml/${zx(xx)}.html`
                          }
                        }, 6914: (xx, px, gx) => {
                          function Zx(xx) {
                            return {
                              notAfter: xx
                            }
                          }
                          gx.d(px, {
                            d: () => fx,
                            e: () => zx,
                            i: () => Fx,
                            j: () => Zx,
                            l: () => Px,
                            n: () => Ux,
                            q: () => bx,
                            r: () => kx,
                            t: () => sx
                          });
                          const Px = Zx("\\w$."),
                            Ux = Zx("\\w.,");

                          function bx(xx) {
                            return px => fx(px, xx)
                          }

                          function Fx(xx) {
                            return px => !xx.test(px.input.slice(0, px.index))
                          }

                          function fx(xx, px) {
                            return xx.index > 0 && new RegExp(`[${px}]`).test(xx.input[xx.index - 1])
                          }

                          function zx(xx, px, gx) {
                            return function(xx) {
                              return void 0 !== xx && "function" !== typeof xx
                            }(gx) ? function(xx, px, gx) {
                              const Zx = px.flags.replace(/[gy]/g, ""),
                                Px = new RegExp(`[^${gx}](?:${px.source})`, `${Zx}g`),
                                Ux = [],
                                bx = gx => {
                                  const Zx = gx.index + gx[0].length;
                                  return ("" === gx[0] ? ax(xx, px, Zx) : Zx) - 1
                                },
                                Fx = new RegExp(`(?:${px.source})`, `${Zx}y`).exec(xx);
                              if (Fx) {
                                if (Ux.push(Fx), !px.global) return Ux;
                                Px.lastIndex = bx(Fx)
                              }
                              for (let fx = Px.exec(xx); fx; fx = Px.exec(xx)) {
                                const gx = ax(xx, px, fx.index) - fx.index;
                                if (fx[0] = fx[0].slice(gx), fx.index += gx, Ux.push(fx), !px.global) break;
                                Px.lastIndex = bx(fx)
                              }
                              return Ux
                            }(xx, px, gx.notAfter) : function(xx, px, gx) {
                              const Zx = new RegExp(px.source, `${px.flags.replace(/[gy]/g,"")}g`),
                                Px = [];
                              for (let Ux = Zx.exec(xx); Ux; Ux = Zx.exec(xx))
                                if (!gx || gx(Ux)) {
                                  if (Px.push(Ux), !px.global) break;
                                  "" === Ux[0] && (Zx.lastIndex = ax(xx, px, Zx.lastIndex))
                                } else Zx.lastIndex = ax(xx, px, Ux.index);
                              return Px
                            }(xx, px, gx)
                          }

                          function kx(xx, px, gx, Zx) {
                            let Px = "",
                              Ux = 0;
                            for (const bx of zx(xx, px, gx)) Px += xx.slice(Ux, bx.index) + Zx(bx), Ux = bx.index + bx[0].length;
                            return Px + xx.slice(Ux)
                          }

                          function sx(xx, px, gx) {
                            const Zx = [];
                            let Px = 0;
                            for (const Ux of zx(xx, px, gx)) Zx.push(xx.slice(Px, Ux.index)), Px = Ux.index + Ux[0].length;
                            return [...Zx, xx.slice(Px)]
                          }

                          function ax(xx, px, gx) {
                            var Zx;
                            return gx + (px.unicode && (null !== (Zx = xx.codePointAt(gx)) && void 0 !== Zx ? Zx : 0) > 65535 ? 2 : 1)
                          }
                        }, 6886: (xx, px, gx) => {
                          gx.d(px, {
                            b: () => Px,
                            d: () => Zx,
                            g: () => Ux,
                            h: () => fx,
                            j: () => bx
                          });
                          const Zx = ["sine", "triangle", "square", "sawtooth"],
                            Px = 55,
                            Ux = {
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

                          function bx(xx) {
                            return "string" !== typeof xx ? xx : Object.hasOwn(Ux, xx) ? Ux[xx] : null
                          }

                          function Fx(xx, px, gx) {
                            return Math.min(gx, Math.max(px, xx))
                          }

                          function fx(xx) {
                            const px = Fx(xx.durationMs, 10, 500),
                              gx = Fx(xx.attackMs, 0, px),
                              {
                                intonation: Px
                              } = xx;
                            return {
                              waveform: Zx.includes(xx.waveform) ? xx.waveform : "sine",
                              pitchHz: Fx(xx.pitchHz, 20, 4e3),
                              glideSemitones: Fx(xx.glideSemitones, -24, 24),
                              durationMs: px,
                              attackMs: gx,
                              releaseMs: Fx(xx.releaseMs, 0, px - gx),
                              lowpassHz: null === xx.lowpassHz ? null : Fx(xx.lowpassHz, 20, 2e4),
                              volume: Fx(xx.volume, 0, 2),
                              intonation: {
                                variationSemitones: Fx(Px.variationSemitones, 0, 6),
                                declineSemitones: Fx(Px.declineSemitones, 0, 12),
                                questionRiseSemitones: Fx(Px.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: Fx(Px.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: Fx(xx.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const xx in modules) Object.freeze(modules[xx]);