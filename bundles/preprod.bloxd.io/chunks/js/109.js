export const id = 109;
export const ids = [109, 127];
export const modules = {
    7333: (pp, op, gp) => {
        gp.r(op), gp.d(op, {
          default: () => gO
        });
        var Zp = gp(64),
          Tp = gp(1396),
          zp = gp.n(Tp),
          Op = gp(2028),
          Dp = gp(2030),
          ap = gp(18),
          Bp = gp(79),
          Ip = gp(7337),
          lp = gp(7354),
          bp = gp(7360),
          jp = gp(5225),
          qp = gp(1620);
        const Cp = "/textures/docs/icons";

        function ip(pp) {
          let {
            name: op,
            isTinted: gp,
            className: Zp,
            style: Tp
          } = pp;
          const Op = `${Cp}/${op}.png`;
          return gp ? (0, qp.jsxs)("span", {
            className: zp()("DocsPixelIcon", "Tinted", Zp),
            "aria-hidden": "true",
            style: Tp,
            children: [(0, qp.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${Op}")`,
                WebkitMaskImage: `url("${Op}")`
              }
            }), (0, qp.jsx)("img", {
              src: Op,
              alt: ""
            })]
          }) : (0, qp.jsx)("img", {
            className: zp()("DocsPixelIcon", Zp),
            src: Op,
            alt: "",
            "aria-hidden": "true",
            style: Tp
          })
        }
        const Up = 1500;

        function rp() {
          const [pp, op] = (0, Zp.useState)(null);
          (0, Zp.useEffect)((() => {
            if (null === pp) return;
            const gp = setTimeout((() => {
              op(null)
            }), Up);
            return () => {
              clearTimeout(gp)
            }
          }), [pp]);
          return [pp, pp => {
            (0, jp.h)(pp).then((() => {
              op({
                text: pp,
                failed: !1
              })
            }), (gp => {
              console.error("Could not copy to the clipboard", gp), op({
                text: pp,
                failed: !0
              })
            }))
          }]
        }

        function dp(pp) {
          let {
            text: op,
            label: gp,
            className: Zp
          } = pp;
          const [Tp, Op] = rp(), Dp = !1 === (null === Tp || void 0 === Tp ? void 0 : Tp.failed);
          return (0, qp.jsxs)("button", {
            type: "button",
            className: zp()("DocsCopyButton", Zp, {
              Copied: Dp
            }),
            title: "Copy to clipboard",
            "aria-label": gp ? void 0 : `Copy ${op}`,
            onClick: pp => {
              pp.stopPropagation(), Op(op)
            },
            children: [(0, qp.jsx)(ip, {
              name: Dp ? "check" : "copy"
            }), gp && (0, qp.jsx)("span", {
              children: Dp ? "Copied" : null !== Tp && void 0 !== Tp && Tp.failed ? "Copy failed" : gp
            })]
          })
        }
        Ip.d.registerLanguage("javascript", lp.e), Ip.d.registerLanguage("typescript", bp.b);
        const Vp = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          vp = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          Sp = 24;

        function Rp(pp) {
          let {
            code: op,
            lang: gp,
            compact: Tp = !1
          } = pp;
          const Op = (0, Zp.useMemo)((() => function(pp, op) {
              const gp = Vp[op];
              return gp ? Ip.d.highlight(pp, {
                language: gp
              }).value : pp.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(op, gp)), [op, gp]),
            Dp = op.split("\n").length,
            ap = !Tp && Dp > Sp + 6,
            [Bp, lp] = (0, Zp.useState)(!1),
            bp = Vp[gp];
          return (0, qp.jsxs)("div", {
            className: zp()("DocsCodeBlock", {
              Compact: Tp,
              Collapsed: ap && !Bp
            }),
            children: [!Tp && (0, qp.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, qp.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: bp ? vp[bp] : "Text"
              }), (0, qp.jsx)(dp, {
                text: op,
                label: "Copy"
              })]
            }), (0, qp.jsx)("pre", {
              children: (0, qp.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: Op
                }
              })
            }), ap && (0, qp.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": Bp,
              onClick: () => {
                lp(!Bp)
              },
              children: [(0, qp.jsx)(ip, {
                name: Bp ? "chevron-up" : "chevron-down"
              }), Bp ? "Show less" : `Show all ${Dp} lines`]
            })]
          })
        }
        var Fp = gp(7389);
        var Ap = gp(7369);
        const yp = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function sp(pp) {
          const op = new Map;
          let gp, Zp = [],
            Tp = !1;
          const zp = () => {
            gp && op.set(gp.name, gp.lines.join("\n").trimEnd())
          };
          for (const Op of pp.split("\n")) {
            const pp = Op.match(yp);
            Tp || Op.startsWith("/*") ? (Tp || (zp(), gp = void 0), Zp.push(Op), Tp = !Op.includes("*/")) : pp ? (zp(), gp = {
              name: pp[1],
              lines: [...Zp, Op]
            }, Zp = []) : gp && (Op.startsWith(" ") || Op.startsWith("\t") || /^[}\])|]/.test(Op)) ? gp.lines.push(Op) : gp && "" !== Op.trim() && (zp(), gp = void 0)
          }
          return zp(), op
        }

        function Jp(pp) {
          return "methods" === pp || "callbacks" === pp || "settings" === pp
        }
        const Lp = {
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
              setterSnippet: (pp, op) => `api.setClientOption(playerId, "${pp}", ${op})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (pp, op) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${pp}", ${op})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (pp, op) => `api.setMobSetting(mobId, "${pp}", ${op})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (pp, op) => `api.setVehicleSetting(vehicleId, "${pp}", ${op})`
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
          kp = {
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

        function Mp(pp) {
          return pp.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function np(pp) {
          let op = !1;
          return pp.split("\n").map((pp => (pp.startsWith("```") && (op = !op), !op && /^#{3,} /.test(pp) ? pp.slice(1) : pp))).join("\n")
        }

        function Xp(pp) {
          return "readme" === pp ? "getting-started" : Mp(pp)
        }
        const mp = "## Glossary of Referenced Types";
        const Wp = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...Ap.b.flatMap((pp => {
            const op = {
              id: pp.id,
              slug: Xp(pp.id),
              title: pp.title,
              markdown: pp.content,
              ...Lp[pp.id]
            };
            if ("readme" === pp.id) return function(pp) {
              const op = pp.markdown.indexOf(mp),
                gp = pp.markdown.indexOf("\n```", op),
                Zp = pp.markdown.indexOf("\n```", gp + 1);
              if (-1 === op || -1 === gp || -1 === Zp) throw new Error(`Getting started has no "${mp}" section with a code block`);
              const Tp = pp.markdown.slice(op + 31, gp).trim(),
                zp = [...sp(pp.markdown.slice(pp.markdown.indexOf("\n", gp + 1) + 1, Zp))].map((pp => {
                  let [op, gp] = pp;
                  return `## ${op}\n\n\`\`\`ts\n${gp}\n\`\`\`\n`
                })),
                Op = pp.markdown.slice(pp.markdown.indexOf("\n", Zp + 1) + 1);
              return [{
                ...pp,
                markdown: `${pp.markdown.slice(0,op)}${Op}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${Tp}\n\n${zp.join("\n")}`
              }]
            }(op);
            if ("howTo" === pp.id) {
              const {
                parent: pp,
                guides: gp
              } = function(pp) {
                const [op, ...gp] = pp.markdown.split(/^(?=## )/m), Zp = [op], Tp = [];
                for (const Op of gp) {
                  var zp;
                  const op = Op.indexOf("\n"),
                    gp = Op.slice(3, op).trim(),
                    Dp = Op.slice(op + 1);
                  if (!Dp.includes("```")) {
                    Zp.push(Op);
                    continue
                  }
                  const ap = null !== (zp = kp[gp]) && void 0 !== zp ? zp : {
                    icon: "lightbulb",
                    summary: `How to use ${gp.toLowerCase()} in World Code.`
                  };
                  Tp.push({
                    id: `${pp.id}${gp.split(/[^A-Za-z0-9]+/).map((pp=>pp.charAt(0).toUpperCase()+pp.slice(1))).join("")}`,
                    slug: `${pp.slug}-${Mp(gp)}`,
                    title: gp,
                    layout: "article",
                    sourceAnchor: (0, Fp.w)(gp),
                    markdown: `# ${gp}\n\n${np(Dp)}`,
                    ...ap
                  })
                }
                return {
                  parent: {
                    ...pp,
                    markdown: Zp.join(""),
                    childPageIds: Tp.map((pp => pp.id))
                  },
                  guides: Tp
                }
              }(op);
              return [pp, ...gp]
            }
            return [op]
          }))],
          cp = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...Wp.filter((pp => void 0 !== pp.sourceAnchor)).map((pp => pp.id))]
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

        function Gp(pp) {
          return Wp.find((op => op.id === pp))
        }
        const wp = new Map;

        function Pp(pp) {
          let op = wp.get(pp.id);
          return op || (op = (0, Fp.E)(pp.markdown, "changelog" === pp.layout ? 3 : 2), wp.set(pp.id, op)), op
        }

        function Hp(pp, op) {
          return Pp(pp).sections.some((pp => pp.heading.anchor === op || pp.blocks.some((pp => "heading" === pp.kind && pp.anchor === op))))
        }

        function Yp(pp) {
          const [op, ...gp] = pp.replace(/^#/, "").split("-"), Zp = Wp.find((pp => pp.id === op));
          if (!Zp) return null;
          const Tp = gp.length > 0 ? (0, Fp.w)(gp.join("-")) : "";
          for (const Op of null !== (zp = Zp.childPageIds) && void 0 !== zp ? zp : []) {
            var zp;
            const pp = Gp(Op);
            if (pp.sourceAnchor === Tp) return {
              page: pp,
              anchor: ""
            };
            if (Hp(pp, Tp)) return {
              page: pp,
              anchor: Tp
            }
          }
          return {
            page: Zp,
            anchor: Tp
          }
        }
        const xp = {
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

        function Qp(pp, op) {
          let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Zp = op.slug ? `${pp}/${op.slug}` : pp;
          return gp ? `${Zp}#${gp}` : Zp
        }
        var Ep = gp(7392);
        const hp = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          tp = new Set(["GameApi", "Console", "_TypeOf"]),
          ep = 4;

        function fp(pp) {
          let op = pp.length;
          for (; op > 0 && "" === pp[op - 1].trim();) op--;
          return pp.slice(0, op)
        }

        function Kp(pp) {
          var op;
          const gp = fp(pp);
          if (null === (op = gp.at(-1)) || void 0 === op || !op.trimEnd().endsWith("*/")) return {
            lines: gp,
            doc: ""
          };
          const Zp = gp.findLastIndex((pp => pp.startsWith("/**")));
          return -1 === Zp ? {
            lines: gp,
            doc: ""
          } : {
            lines: fp(gp.slice(0, Zp)),
            doc: gp.slice(Zp).join("\n")
          }
        }

        function Np(pp) {
          var op;
          const gp = pp.split("\n"),
            Zp = gp.flatMap(((pp, op) => hp.test(pp) ? [op] : []));
          let Tp = Kp(gp.slice(0, null !== (op = Zp[0]) && void 0 !== op ? op : gp.length)).doc;
          return Zp.map(((pp, op) => {
            var zp;
            const Op = Kp(gp.slice(pp, null !== (zp = Zp[op + 1]) && void 0 !== zp ? zp : gp.length)),
              Dp = {
                name: gp[pp].match(hp)[1],
                doc: Tp,
                lines: Op.lines
              };
            return Tp = Op.doc, Dp
          }))
        }

        function po(pp) {
          var op;
          const gp = pp.match(/^readonly \[([\s\S]*)\]$/);
          return gp ? null !== (op = gp[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== op ? op : [] : null
        }

        function oo(pp) {
          if (!pp.startsWith("{") || !pp.endsWith("}")) return null;
          const op = {
              keys: [],
              values: []
            },
            gp = pp => {
              const gp = pp.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              gp && (op.keys.push(gp[1].startsWith('"') ? gp[1] : `"${gp[1]}"`), op.values.push(gp[2].trim()))
            };
          let Zp = 0,
            Tp = "";
          for (const zp of pp.slice(1, -1)) "{[(".includes(zp) ? Zp++ : "}])".includes(zp) && Zp--, ";" === zp && 0 === Zp ? (gp(Tp), Tp = "") : Tp += zp;
          return gp(Tp), op
        }

        function go(pp) {
          return pp.length > ep ? `\n\t| ${pp.join("\n\t| ")}` : pp.join(" | ")
        }

        function Zo(pp, op) {
          const gp = function(pp, op) {
            return pp.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((pp, gp) => {
              var Zp;
              const Tp = null === (Zp = op.get(gp)) || void 0 === Zp ? void 0 : Zp.object;
              return Tp ? go(Tp.values) : pp
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((pp, gp) => {
              var Zp, Tp;
              const zp = null === (Zp = op.get(gp)) || void 0 === Zp || null === (Tp = Zp.object) || void 0 === Tp ? void 0 : Tp.values.map(po);
              return null !== zp && void 0 !== zp && zp.every((pp => null !== pp)) ? go([...new Set(zp.flat())]) : pp
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((pp, gp) => {
              var Zp;
              const Tp = null === (Zp = op.get(gp)) || void 0 === Zp ? void 0 : Zp.members;
              return Tp ? go(Tp) : pp
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((pp, gp) => {
              var Zp;
              const Tp = null === (Zp = op.get(gp)) || void 0 === Zp ? void 0 : Zp.object;
              return Tp ? go(Tp.keys) : pp
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((pp, gp) => {
              var Zp, Tp;
              return null !== (Zp = null === (Tp = op.get(gp)) || void 0 === Tp ? void 0 : Tp.text) && void 0 !== Zp ? Zp : pp
            }))
          }(pp.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), op);
          return [pp.doc, gp].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function To(pp) {
          const op = Np(pp),
            gp = function(pp) {
              const op = new Map,
                gp = pp.find((pp => "_TypeOf" === pp.name));
              let Zp = null;
              const Tp = () => {
                if (Zp) {
                  const pp = Zp.lines.join("\n");
                  op.set(Zp.name, {
                    text: pp,
                    members: po(pp),
                    object: oo(pp)
                  })
                }
              };
              for (const zp of gp.lines.slice(1, -1)) {
                const pp = zp.match(/^\t([\w$]+): (.+)$/);
                pp ? (Tp(), Zp = {
                  name: pp[1],
                  lines: [pp[2]]
                }) : Zp && Zp.lines.push(zp.replace(/^\t/, ""))
              }
              return Tp(), op
            }(op),
            Zp = new Map;
          for (const Tp of op) tp.has(Tp.name) || Zp.has(Tp.name) || Zp.set(Tp.name, Zo(Tp, gp));
          return Zp
        }
        let zo, Oo, Do;

        function ao() {
          return Oo ??= function(pp) {
            const op = Np(pp).find((pp => "GameApi" === pp.name)),
              gp = new Map,
              Zp = op.lines;
            for (let zp = 0; zp < Zp.length; zp++) {
              var Tp;
              if (!Zp[zp].trimStart().startsWith("/**")) continue;
              const pp = zp;
              for (; zp < Zp.length && !Zp[zp].includes("*/");) zp++;
              const op = null === (Tp = Zp[zp + 1]) || void 0 === Tp ? void 0 : Tp.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!op) continue;
              let Op = null;
              const Dp = [];
              let ap = "description",
                Bp = !1;
              for (const gp of Zp.slice(pp, zp + 1).join("\n").split("\n").map((pp => pp.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const pp = gp.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                pp ? (Op = pp[1].trim(), ap = "deprecation") : gp.startsWith("@") ? (ap = "otherTag", Bp = !0) : "" === gp.trim() ? Bp || (ap = "description", Dp.push(gp)) : "deprecation" !== ap || /^[A-Z]/.test(gp.trim()) ? "otherTag" !== ap && (ap = "description", Dp.push(gp)) : Op = `${Op} ${gp.trim()}`.trim()
              }
              gp.set(op[1], {
                deprecation: Op,
                description: Dp.join("\n").trim()
              })
            }
            return gp
          }(Ep.default), Oo
        }

        function Bo() {
          if (!Do) {
            Do = new Map;
            for (const pp of Wp) {
              const op = (0, Fp.A)(Pp(pp)).flatMap((pp => pp.blocks));
              for (const pp of (0, Fp.n)(op))
                if ("ts" === pp.lang || "typescript" === pp.lang)
                  for (const [op, gp] of sp(pp.code)) Do.set(op, gp)
            }
            for (const [pp, op] of(zo ??= To(Ep.default), zo)) Do.has(pp) || Do.set(pp, op)
          }
          return Do
        }
        const Io = {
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
        let bo;

        function jo() {
          if (!bo) {
            bo = new Map;
            for (const pp of Wp)
              if (Jp(pp.layout))
                for (const op of Pp(pp).sections) bo.has(op.heading.text) || bo.set(op.heading.text, {
                  pageId: pp.id,
                  anchor: op.heading.anchor
                })
          }
          return bo
        }

        function qo(pp) {
          const op = pp.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return op ? jo().get(op[1]) : void 0
        }
        var Co = gp(1647);
        const io = (0, Zp.createContext)("/docs"),
          Uo = (0, Zp.createContext)(null),
          ro = (0, Zp.createContext)(!1),
          Vo = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function vo(pp) {
          const op = pp.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return op ? op[1] : null
        }

        function So(pp) {
          let {
            colour: op
          } = pp;
          return (0, qp.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: op
            },
            "aria-hidden": "true"
          })
        }

        function Ro(pp) {
          const op = [];
          let gp = 0;
          for (const Zp of pp.matchAll(Vo)) op.push(pp.slice(gp, Zp.index), (0, qp.jsx)(So, {
            colour: Zp[0]
          }), Zp[0]), gp = Zp.index + Zp[0].length;
          return op.push(pp.slice(gp)), op
        }

        function Fo(pp) {
          let {
            href: op,
            children: gp
          } = pp;
          const Tp = (0, Zp.useContext)(io);
          if (op.startsWith("#")) {
            const pp = Yp(op);
            if (pp) return (0, qp.jsx)(Op.c, {
              to: Qp(Tp, pp.page, pp.anchor),
              children: (0, qp.jsx)(ro.Provider, {
                value: !0,
                children: gp
              })
            })
          }
          return (0, qp.jsx)("a", {
            href: op,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, qp.jsx)(ro.Provider, {
              value: !0,
              children: gp
            })
          })
        }

        function Ao(pp) {
          let {
            code: op
          } = pp;
          const gp = (0, Zp.useContext)(io);
          if ((0, Zp.useContext)(ro)) return (0, qp.jsx)("code", {
            className: "DocsInlineCode",
            children: op
          });
          if (Bo().has(op)) return (0, qp.jsx)(Lo, {
            type: op
          });
          const Tp = qo(op);
          if (Tp) return (0, qp.jsx)(Op.c, {
            className: "DocsInlineCode DocsSymbolLink",
            to: Qp(gp, Gp(Tp.pageId), Tp.anchor),
            children: op
          });
          const zp = vo(op);
          return (0, qp.jsxs)("code", {
            className: "DocsInlineCode",
            children: [zp && (0, qp.jsx)(So, {
              colour: zp
            }), op]
          })
        }

        function yo(pp) {
          let {
            text: op
          } = pp;
          const gp = [];
          let Tp = 0;
          for (const Zp of op.matchAll(Fp.h)) {
            Zp.index > Tp && gp.push(...Ro(op.slice(Tp, Zp.index)));
            const [, pp, zp, Op, Dp, ap] = Zp;
            pp ? gp.push((0, qp.jsx)(Ao, {
              code: (0, Fp.r)(pp, zp)
            })) : Op ? gp.push((0, qp.jsx)("strong", {
              children: (0, qp.jsx)(yo, {
                text: Op
              })
            })) : gp.push((0, qp.jsx)(Fo, {
              href: ap,
              children: (0, qp.jsx)(yo, {
                text: Dp
              })
            })), Tp = Zp.index + Zp[0].length
          }
          return Tp < op.length && gp.push(...Ro(op.slice(Tp))), (0, qp.jsx)(qp.Fragment, {
            children: gp.map(((pp, op) => (0, qp.jsx)(Zp.Fragment, {
              children: pp
            }, op)))
          })
        }
        const so = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Jo = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function Lo(pp) {
          let {
            type: op
          } = pp;
          const gp = Bo(),
            Tp = [];
          for (const Zp of op.trim().matchAll(so)) {
            const [pp, op, zp, Op, Dp] = Zp;
            op ? Tp.push((0, qp.jsx)("span", {
              className: "DocsTypeString",
              children: pp
            })) : zp && gp.has(zp) ? Tp.push((0, qp.jsx)(Xo, {
              name: zp,
              definition: gp.get(zp)
            })) : zp ? Tp.push((0, qp.jsx)("span", {
              className: Jo.has(zp) ? "DocsTypeKeyword" : "DocsTypeName",
              children: pp
            })) : Op ? Tp.push((0, qp.jsx)("span", {
              className: "DocsTypeNumber",
              children: pp
            })) : Dp ? Tp.push(" ") : Tp.push((0, qp.jsx)("span", {
              className: "DocsTypePunctuation",
              children: pp
            }))
          }
          return (0, qp.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: Tp.map(((pp, op) => (0, qp.jsx)(Zp.Fragment, {
              children: pp
            }, op)))
          })
        }
        const ko = 480,
          Mo = 6;
        let no = 0;

        function Xo(pp) {
          let {
            name: op,
            definition: gp
          } = pp;
          const Tp = (0, Zp.useContext)(io),
            zp = Io[op],
            Dp = (0, Zp.useRef)(null),
            ap = (0, Zp.useRef)(null),
            Ip = (0, Zp.useRef)(null),
            [lp, bp] = (0, Zp.useState)(!1),
            [jp, Cp] = (0, Zp.useState)(null),
            Up = (0, Zp.useRef)(),
            rp = (0, Zp.useContext)(Uo),
            [dp] = (0, Zp.useState)((() => "DocsTypePopover-" + no++)),
            Vp = () => {
              clearTimeout(Up.current), bp(!0)
            },
            vp = () => {
              clearTimeout(Up.current), Up.current = setTimeout((() => {
                bp(!1)
              }), 120)
            };
          return (0, Zp.useEffect)((() => {
            if (!lp) return;
            const pp = pp => {
              if ("Escape" === pp.key) {
                var op, gp;
                if (null !== (op = ap.current) && void 0 !== op && op.contains(document.activeElement)) null === (gp = Dp.current) || void 0 === gp || gp.focus();
                bp(!1)
              }
            };
            return document.addEventListener("keydown", pp), () => {
              document.removeEventListener("keydown", pp)
            }
          }), [lp]), (0, Zp.useEffect)((() => () => {
            clearTimeout(Up.current)
          }), []), (0, Zp.useLayoutEffect)((() => {
            if (!lp || !Dp.current || !ap.current) return void Cp(null);
            const pp = Dp.current.getBoundingClientRect(),
              op = ap.current.offsetHeight,
              gp = Math.min(ko, window.innerWidth - 32),
              Zp = Math.min(Math.max(16, pp.left), window.innerWidth - gp - 16),
              Tp = pp.bottom + Mo + op < window.innerHeight;
            Cp({
              left: Zp,
              top: Tp ? pp.bottom + Mo : Math.max(16, pp.top - Mo - op)
            })
          }), [lp]), (0, qp.jsxs)(qp.Fragment, {
            children: [(0, qp.jsx)("button", {
              type: "button",
              ref: Dp,
              className: "DocsTypeLink",
              "aria-expanded": lp,
              "aria-describedby": lp ? dp : void 0,
              onMouseEnter: Vp,
              onMouseLeave: vp,
              onFocus: Vp,
              onBlur: vp,
              onKeyDown: pp => {
                "Tab" === pp.key && !pp.shiftKey && Ip.current && (pp.preventDefault(), Ip.current.focus())
              },
              onClick: Vp,
              children: op
            }), lp && (0, Bp.createPortal)((0, qp.jsxs)("span", {
              ref: ap,
              id: dp,
              className: "DocsTypePopover",
              role: "tooltip",
              style: jp ? {
                left: jp.left,
                top: jp.top,
                maxWidth: ko
              } : {
                visibility: "hidden"
              },
              onMouseEnter: Vp,
              onMouseLeave: vp,
              onFocus: Vp,
              onBlur: vp,
              children: [(0, qp.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, qp.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: op
                }), zp && (0, qp.jsxs)(Op.c, {
                  ref: Ip,
                  className: "DocsTypePopoverLink",
                  to: Qp(Tp, Gp(zp)),
                  onClick: () => {
                    bp(!1)
                  },
                  onKeyDown: pp => {
                    if ("Tab" === pp.key) {
                      var op;
                      if (pp.preventDefault(), pp.shiftKey || !Dp.current || ! function(pp, op) {
                          const gp = [...document.querySelectorAll(Co.c)],
                            Zp = gp.slice(gp.indexOf(pp) + 1).find((pp => pp.getClientRects().length > 0 && !(null !== op && void 0 !== op && op.contains(pp))));
                          return null === Zp || void 0 === Zp || Zp.focus(), void 0 !== Zp
                        }(Dp.current, ap.current)) null === (op = Dp.current) || void 0 === op || op.focus();
                      pp.shiftKey || bp(!1)
                    }
                  },
                  children: [Gp(zp).title, (0, qp.jsx)(ip, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, qp.jsx)(Rp, {
                lang: "ts",
                code: gp,
                compact: !0
              })]
            }), null !== rp && void 0 !== rp ? rp : document.body)]
          })
        }
        var mo = gp(937),
          Wo = gp(7395),
          co = gp(7398),
          Go = gp(7403);
        const wo = {
          progressBar: {
            Pg: 30,
            Hg: .075,
            ug: 5,
            Yg: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            xg: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Eg: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            hg: !0,
            scale: 3,
            rotation: 15,
            tg: !1
          },
          gravityBar: {
            Pg: 30,
            Kg: .25,
            Ng: 3,
            pZ: .8,
            gravity: 1,
            oZ: 1.5,
            gZ: 8,
            ZZ: 4,
            Yg: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            zZ: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            DZ: 5,
            aZ: 1200,
            BZ: .15,
            IZ: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var Po = gp(432),
          Ho = gp(2581);

        function uo(pp) {
          return pp.startsWith("fa-")
        }
        const Yo = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          xo = {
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

        function Qo(pp) {
          return "string" === typeof pp ? "text" : "entityName" in pp || "translationKey" in pp ? "other" : (0, Po.wb)(pp) ? "progressBar" : (0, Po.vb)(pp) ? "keyBinding" : "icon" in pp ? "icon" : "str" in pp && "string" === typeof pp.str ? "text" : "other"
        }
        const Eo = [{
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
          ho = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...Eo],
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
                options: Ho.k
              },
              isRequired: !0
            }, ...Eo],
            other: []
          };

        function to(pp) {
          return "string" === typeof pp ? {
            str: pp
          } : pp
        }

        function eo(pp, op) {
          let gp = to(pp);
          for (const Zp of op) gp = gp && "object" === typeof gp ? gp[Zp] : void 0;
          return gp
        }

        function fo(pp, op, gp) {
          const Zp = (pp, Tp) => {
            var zp;
            const Op = op[Tp],
              Dp = {
                ...pp
              };
            if (Tp === op.length - 1) return void 0 === gp ? delete Dp[Op] : Dp[Op] = gp, Dp;
            const ap = Zp(null !== (zp = pp[Op]) && void 0 !== zp ? zp : {}, Tp + 1);
            return 0 === Object.keys(ap).length ? delete Dp[Op] : Dp[Op] = ap, Dp
          };
          return function(pp) {
            const op = Object.keys(pp);
            return "string" === typeof pp.str && 1 === op.length ? pp.str : pp
          }(Zp(to(pp), 0))
        }

        function Ko(pp, op) {
          const gp = Qo(pp),
            Zp = ho[gp].find((pp => pp.path.join(".") === op.join("."))),
            Tp = null !== Zp && void 0 !== Zp && Zp.isRequired && "other" !== gp ? eo(xo[gp], op) : void 0;
          return fo(pp, op, Tp)
        }

        function No(pp) {
          switch (Qo(pp)) {
            case "text":
              return String(eo(pp, ["str"]));
            case "icon":
              return String(eo(pp, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(eo(pp,["progress"])))}%`;
            case "keyBinding":
              return String(eo(pp, ["action"]));
            case "other":
              return JSON.stringify(pp)
          }
        }
        const pg = /^[A-Za-z_$][\w$]*$/;

        function og(pp) {
          if (Array.isArray(pp)) return `[${pp.map(og).join(", ")}]`;
          if (pp && "object" === typeof pp) {
            const op = Object.entries(pp).map((pp => {
              let [op, gp] = pp;
              return `${pg.test(op)?op:JSON.stringify(op)}: ${og(gp)}`
            }));
            return 0 === op.length ? "{}" : `{ ${op.join(", ")} }`
          }
          return JSON.stringify(pp)
        }

        function gg(pp) {
          const op = pp.map(og),
            gp = `[${op.join(", ")}]`;
          return gp.length <= 60 ? gp : `[\n${op.map((pp=>`    ${pp},`)).join("\n")}\n]`
        }
        const Zg = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Tg(pp) {
          let op = "";
          for (let Tp = 0; Tp < pp.length; Tp++) {
            const zp = pp[Tp];
            if ("\\" === zp) {
              var gp;
              const Zp = null !== (gp = pp[Tp + 1]) && void 0 !== gp ? gp : "";
              op += "'" === Zp ? "'" : zp + Zp, Tp++
            } else if ('"' === zp) op += '\\"';
            else {
              var Zp;
              op += null !== (Zp = Zg[zp]) && void 0 !== Zp ? Zp : zp
            }
          }
          return `"${op}"`
        }

        function zg(pp) {
          if ("string" === typeof pp) return !0;
          if (!pp || "object" !== typeof pp || Array.isArray(pp)) return !1;
          const op = pp;
          return "ProgressBar" === op.type ? "number" === typeof op.progress : "StyledKeyBinding" === op.type ? Ho.k.includes(op.action) : "string" === typeof op.icon || "string" === typeof op.str || "string" === typeof op.entityName || "string" === typeof op.translationKey
        }

        function Og(pp) {
          let op;
          try {
            op = function(pp) {
              let op = "",
                gp = "",
                Zp = 0;
              const Tp = () => {
                op += gp.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), gp = ""
              };
              for (; Zp < pp.length;) {
                const zp = pp.slice(Zp).search(/["'`]|\/\//);
                if (-1 === zp) {
                  gp += pp.slice(Zp);
                  break
                }
                gp += pp.slice(Zp, Zp + zp);
                const Op = Zp + zp,
                  Dp = pp[Op];
                if ("/" === Dp) {
                  const op = pp.indexOf("\n", Op);
                  Zp = -1 === op ? pp.length : op;
                  continue
                }
                if (Tp(), "`" === Dp) throw new Error("Use quotes rather than template strings.");
                let ap = Op + 1;
                for (; ap < pp.length && pp[ap] !== Dp;) ap += "\\" === pp[ap] ? 2 : 1;
                if (ap >= pp.length) throw new Error("A string is missing its closing quote.");
                const Bp = pp.slice(Op + 1, ap);
                op += Tg(Bp), Zp = ap + 1
              }
              return Tp(), JSON.parse(op)
            }(pp.trim())
          } catch (Zp) {
            return {
              parts: null,
              error: Zp instanceof SyntaxError ? "This isn't a valid array yet." : Zp.message
            }
          }
          if (!Array.isArray(op)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const gp = op.findIndex((pp => !zg(pp)));
          return -1 !== gp ? {
            parts: null,
            error: `Part ${gp+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: op,
            error: null
          }
        }
        const Dg = 1 / mo.e.clientTicksPerSecond,
          ag = 700,
          Bg = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          Ig = {
            progressBar: wo.progressBar.xg,
            timedClick: wo.timedClick.icon,
            gravityBar: wo.gravityBar.icon,
            precisionBar: wo.precisionBar.icon,
            rhythmClick: wo.rhythmClick.icon
          };

        function lg(pp) {
          let {
            type: op
          } = pp;
          const [gp, Tp] = (0, Zp.useState)("ready"), [Op, Dp] = (0, Zp.useState)(1), [ap, Bp] = (0, Zp.useState)(!0), Ip = (0, Zp.useRef)(null), lp = (0, Zp.useRef)(null), bp = (0, Zp.useRef)(null), jp = (0, Zp.useRef)(new Set), Cp = (0, Zp.useRef)(!1), Up = Ig[op], rp = (0, Zp.useMemo)((() => ({
            getState: () => {
              var pp, op;
              return null !== (pp = null === (op = bp.current) || void 0 === op ? void 0 : op.getState()) && void 0 !== pp ? pp : Bg
            },
            onFrame: pp => (jp.current.add(pp), () => {
              jp.current.delete(pp)
            })
          })), []);
          (0, Zp.useEffect)((() => {
            const pp = Ip.current,
              op = lp.current;
            if (!pp || !op) return;
            const gp = new ResizeObserver((() => {
              Dp(pp.clientWidth / Math.max(1, op.offsetWidth))
            }));
            return gp.observe(pp), () => {
              gp.disconnect()
            }
          }), []), (0, Zp.useEffect)((() => {
            var pp;
            if ("playing" !== gp) return;
            let Zp = !1;
            const zp = new Go.g[op](wo[op], (pp => {
              Zp = !0, Bp(!1), Tp(pp ? "succeeded" : "failed")
            }), (() => {}));
            bp.current = zp;
            let Op = 0,
              Dp = performance.now(),
              ap = requestAnimationFrame((function pp(op) {
                for (Op += Math.min(.25, (op - Dp) / 1e3), Dp = op; Op >= Dg && !Zp;) Op -= Dg, zp.handleTick(Dg);
                for (const gp of jp.current) gp();
                Zp || (ap = requestAnimationFrame(pp))
              }));
            return null === (pp = Ip.current) || void 0 === pp || pp.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(ap), zp.tearDown(), bp.current = null, Cp.current = !1
            }
          }), [gp, op]), (0, Zp.useEffect)((() => {
            if (ap) return;
            const pp = setTimeout((() => {
              Bp(!0)
            }), ag);
            return () => {
              clearTimeout(pp)
            }
          }), [ap]);
          const dp = pp => {
            var op;
            "playing" === gp && Cp.current !== pp && (Cp.current = pp, null === (op = bp.current) || void 0 === op || op.handleMouseInput(pp))
          };
          return (0, qp.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, qp.jsxs)("div", {
              ref: Ip,
              className: zp()("DocsQteStage", {
                Playing: "playing" === gp
              }),
              tabIndex: "playing" === gp ? 0 : -1,
              role: "playing" === gp ? "button" : void 0,
              "aria-label": "playing" === gp ? `${op} quick time event: click or press Space` : void 0,
              onPointerDown: pp => {
                0 === pp.button && dp(!0)
              },
              onPointerUp: () => {
                dp(!1)
              },
              onPointerLeave: () => {
                dp(!1)
              },
              onPointerCancel: () => {
                dp(!1)
              },
              onKeyDown: pp => {
                "playing" !== gp || " " !== pp.key && "Enter" !== pp.key || (pp.preventDefault(), dp(!0))
              },
              onKeyUp: pp => {
                "playing" !== gp || " " !== pp.key && "Enter" !== pp.key || dp(!1)
              },
              children: [(0, qp.jsx)("div", {
                ref: lp,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${Op})`
                },
                children: "playing" === gp && (0, qp.jsx)(co.b.Provider, {
                  value: rp,
                  children: (0, qp.jsx)(Wo.d, {
                    qte: {
                      type: op,
                      parameters: wo[op]
                    }
                  })
                })
              }), "playing" !== gp && (0, qp.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== gp && (0, qp.jsxs)("div", {
                  className: zp()("DocsQteResult", "succeeded" === gp ? "Succeeded" : "Failed"),
                  children: [(0, qp.jsx)(ip, {
                    name: "succeeded" === gp ? "check" : "cross",
                    isTinted: !0
                  }), (0, qp.jsx)("span", {
                    children: "succeeded" === gp ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, qp.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !ap,
                  onClick: () => {
                    Tp("playing")
                  },
                  children: [(0, qp.jsx)(ip, {
                    name: "ready" === gp ? "play" : "replay"
                  }), (0, qp.jsx)("span", {
                    children: "ready" === gp ? `Try ${op}` : "Play again"
                  })]
                })]
              })]
            }), Up && !uo(Up) && (0, qp.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, qp.jsx)("code", {
                children: Up
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function bg(pp) {
          let {
            level: op,
            text: gp,
            anchor: Zp,
            className: Tp
          } = pp;
          const Op = `h${Math.min(op,6)}`;
          return (0, qp.jsxs)(Op, {
                id: Zp,
                className: zp()("DocsHeading", Tp),
                children: [(0, qp.jsx)(yo, {
                      text: gp
                    }), (0, qp.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${Zp}`,
                        "aria-label": `Link to ${gp.replace(/`/g,"")}`,children:"#"})]})}function jg(pp){let{items:op,ordered:gp}=pp;const Zp=gp?"ol":"ul";return(0,qp.jsx)(Zp,{className:"DocsList",children:op.map(((pp,op)=>(0,qp.jsxs)("li",{children:[(0,qp.jsx)(yo,{text:pp.text}),pp.children.length>0&&(0,qp.jsx)(jg,{items:pp.children,ordered:gp})]},op)))})}function qg(pp){const op=pp[0],gp="paragraph"===(null===op||void 0===op?void 0:op.kind)?op.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(gp)?"warning":/^\*\*(tip|prefer)/.test(gp)?"tip":"note"}function Cg(pp){let{block:op}=pp;switch(op.kind){case"heading":return(0,qp.jsx)(bg,{level:op.level,text:op.text,anchor:op.anchor});case"paragraph":return(0,qp.jsx)("p",{children:(0,qp.jsx)(yo,{text:op.text})});case"code":{const pp="ts"===op.lang?function(pp){const op=pp.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return op&&Object.hasOwn(wo,op[1])?op[1]:null}(op.code):null;return(0,qp.jsxs)(qp.Fragment,{children:[(0,qp.jsx)(Rp,{code:op.code,lang:op.lang}),pp&&(0,qp.jsx)(lg,{type:pp})]})}case"table":return(0,qp.jsx)("div",{className:"DocsTableScroll",children:(0,qp.jsxs)("table",{className:"DocsTable",children:[(0,qp.jsx)("thead",{children:(0,qp.jsx)("tr",{children:op.header.map(((pp,op)=>(0,qp.jsx)("th",{children:(0,qp.jsx)(yo,{text:pp})},op)))})}),(0,qp.jsx)("tbody",{children:op.rows.map(((pp,op)=>(0,qp.jsx)("tr",{children:pp.map(((pp,op)=>(0,qp.jsx)("td",{children:(0,qp.jsx)(yo,{text:pp})},op)))},op)))})]})});case"list":return(0,qp.jsx)(jg,{items:op.items,ordered:op.ordered});case"quote":return(0,qp.jsx)("aside",{className:zp()("DocsCallout",qg(op.blocks)),children:(0,qp.jsx)(ig,{blocks:op.blocks})});case"rule":return(0,qp.jsx)("hr",{className:"DocsRule"})}}function ig(pp){let{blocks:op}=pp;return(0,qp.jsx)(qp.Fragment,{children:op.map(((pp,op)=>(0,qp.jsx)(Cg,{block:pp},op)))})}var Ug=gp(7377),rg=gp(7386);function dg(pp){return"blocks"===pp||"items"===pp}const Vg=new Map;function vg(pp){let op=Vg.get(pp);return op||(op=function(pp){const op={entries:[],legend:[],notes:[],examples:[]};let gp=!1;for(const zp of pp.split(/\r?\n/).slice(1)){if(zp.startsWith("#")){const pp=zp.replace(/^# ?/,""),Zp=pp.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);Zp?op.legend.push({code:Zp[1],meaning:Zp[2],usage:Zp[3].trim()}):/^Examples:/.test(pp.trim())?gp=!0:gp&&pp.trim()?op.examples.push(pp.trim()):pp.trim()&&!/^\s/.test(pp)&&op.notes.push(pp.trim());continue}const pp=zp.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var Zp,Tp;pp&&op.entries.push({name:pp[1],variants:null!==(Zp=null===(Tp=pp[2])||void 0===Tp?void 0:Tp.split(","))&&void 0!==Zp?Zp:[]})}return op}("blocks"===pp?Ug:rg),Vg.set(pp,op)),op}function Sg(pp){let{className:op,value:gp,placeholder:Zp,label:Tp,onChange:zp,count:Op,children:Dp}=pp;return(0,qp.jsxs)("div",{className:op,children:[(0,qp.jsx)(ip,{name:"magnifying-glass"}),(0,qp.jsx)("input",{type:"search",value:gp,placeholder:Zp,"aria-label":Tp,onChange:pp=>{zp(pp.target.value)}}),Dp,Op&&(0,qp.jsxs)("span",{className:"DocsFilterCount",children:[Op.visible," of ",Op.total]})]})}var Rg=gp(1875);function Fg(pp){const op=pp.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return op?op[2]:null}function Ag(pp){return"paragraph"===pp.kind&&""===pp.text.trim()}function yg(pp){const op={name:pp.heading.text,description:[],params:[],returns:null};let gp="description";for(const Tp of pp.blocks)if(!Ag(Tp))if("heading"===Tp.kind&&/^Parameters:?$/.test(Tp.text))gp="params";else if("heading"===Tp.kind&&/^Returns:?$/.test(Tp.text))gp="returns",op.returns={type:"",description:[]};else if("params"!==gp||"table"!==Tp.kind){if("returns"===gp&&"paragraph"===Tp.kind&&""===op.returns.type){const pp=Fg(Tp.text);if(null!==pp){op.returns.type=pp.replaceAll("\\|","|");continue}}"returns"===gp?op.returns.description.push(Tp):op.description.push(Tp)}else for(const[pp,gp,zp]of Tp.rows){var Zp;op.params.push({name:pp,type:null!==(Zp=Fg(gp))&&void 0!==Zp?Zp:gp,description:null!==zp&&void 0!==zp?zp:""})}return op}const sg=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Jg(pp){return pp.filter((pp=>!Ag(pp)))}const Lg=/^[\w][\w .'&!:()-]*$/,kg=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Mg(pp){var op;if("code"===pp.kind&&"text"===pp.lang){const op=pp.code.split("\n").map((pp=>pp.trim())).filter(Boolean);return op.length>0&&op.every((pp=>Lg.test(pp)))?op.map((pp=>({name:pp}))):null}return"paragraph"===pp.kind&&kg.test(pp.text.trim())?[...pp.text.matchAll(/`([ ^ `]+)` / g)].flatMap((pp => pp[1].split(/,\s*/).map((pp => ({
                              name: pp.trim()
                            }))))): "table" === pp.kind && null !== (op = pp.header[0]) && void 0 !== op && op.startsWith("Song") ? pp.rows.map((pp => {
                              let [op, gp] = pp;
                              return {
                                name: op.replace(/`/g, ""),
                                caption: gp
                              }
                            })) : null
                          }

                          function ng(pp) {
                            const op = [];
                            for (const gp of pp) {
                              const pp = Mg(gp),
                                Zp = op.at(-1),
                                Tp = "table" === gp.kind;
                              pp ? "names" === (null === Zp || void 0 === Zp ? void 0 : Zp.kind) && Zp.isSongs === Tp ? Zp.names.push(...pp) : op.push({
                                kind: "names",
                                names: pp,
                                isSongs: Tp
                              }) : op.push({
                                kind: "block",
                                block: gp
                              })
                            }
                            return op
                          }
                          const Xg = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function mg(pp, op) {
                            return `${Xg[pp]}-${(0,Fp.w)(op)}`
                          }
                          const Wg = new WeakMap;

                          function cg(pp, op, gp) {
                            let Zp = Wg.get(op);
                            if (!Zp) {
                              Zp = new Map;
                              const gp = new Set;
                              for (const Tp of (0, Fp.A)(op)) {
                                const op = ng(Jg(Tp.blocks)).map((op => {
                                  if ("block" === op.kind) return op;
                                  return {
                                    kind: "names",
                                    names: op.names.map((op => {
                                      var Zp, zp;
                                      const Op = mg(pp, op.name);
                                      let Dp = Op;
                                      for (let pp = 2; gp.has(Dp); pp++) Dp = `${Op}-${pp}`;
                                      return gp.add(Dp), {
                                        ...op,
                                        anchor: Dp,
                                        heading: null !== (Zp = null === (zp = Tp.heading) || void 0 === zp ? void 0 : zp.text) && void 0 !== Zp ? Zp : ""
                                      }
                                    })),
                                    isSongs: op.isSongs
                                  }
                                }));
                                Zp.set(Tp.blocks, op)
                              }
                              Wg.set(op, Zp)
                            }
                            const Tp = Zp.get(gp);
                            if (!Tp) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return Tp
                          }
                          const Gg = "/textures/docs/skinPreviews",
                            wg = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Pg = gp(3922),
                            Hg = gp(3944);

                          function ug(pp) {
                            return Object.hasOwn(Pg.f, pp) ? Pg.f[pp] : null
                          }
                          const Yg = {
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
                            blendMode: Hg.e.Standard
                          };

                          function xg(pp, op, gp) {
                            return op + (gp - op) * pp()
                          }

                          function Qg(pp, op, gp) {
                            return pp + (op - pp) * gp
                          }

                          function Eg(pp) {
                            return pp.length > 0 && "timeFraction" in pp[0]
                          }

                          function hg(pp, op) {
                            if (0 === pp.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Eg(pp.colorGradients)) {
                              const gp = pp.colorGradients,
                                {
                                  color: Zp
                                } = gp[Math.floor(op() * gp.length) % gp.length];
                              return [{
                                at: 0,
                                colour: [Zp[0] / 255, Zp[1] / 255, Zp[2] / 255, 1]
                              }]
                            }
                            return [...pp.colorGradients].sort(((pp, op) => pp.timeFraction - op.timeFraction)).map((pp => {
                              var gp, Zp, Tp;
                              const zp = pp.minColor,
                                Op = null !== (gp = pp.maxColor) && void 0 !== gp ? gp : zp,
                                Dp = op(),
                                ap = [Qg(zp[0], Op[0], Dp) / 255, Qg(zp[1], Op[1], Dp) / 255, Qg(zp[2], Op[2], Dp) / 255, Qg(null !== (Zp = zp[3]) && void 0 !== Zp ? Zp : 1, null !== (Tp = Op[3]) && void 0 !== Tp ? Tp : 1, Dp)];
                              return {
                                at: pp.timeFraction,
                                colour: ap
                              }
                            }))
                          }

                          function tg(pp, op, gp, Zp) {
                            const Tp = xg(Zp, pp.minEmitPower, pp.maxEmitPower),
                              zp = op => xg(Zp, Math.min(pp.dir1[op], pp.dir2[op]), Math.max(pp.dir1[op], pp.dir2[op])) * Tp,
                              Op = [...pp.velocityGradients].sort(((pp, op) => pp.timeFraction - op.timeFraction)).map((pp => ({
                                at: pp.timeFraction,
                                factor: xg(Zp, pp.factor, pp.factor2)
                              })));
                            return {
                              pos: [xg(Zp, op[0], gp[0]), xg(Zp, op[1], gp[1]), xg(Zp, op[2], gp[2])],
                              dir: [zp(0), zp(1), zp(2)],
                              age: 0,
                              life: xg(Zp, pp.minLifeTime, pp.maxLifeTime),
                              size: xg(Zp, pp.minSize, pp.maxSize),
                              colours: hg(pp, Zp),
                              velocityFactors: Op
                            }
                          }

                          function eg(pp, op, gp, Zp) {
                            if (op < pp[0].at) return gp(Math.min(1, pp.length - 1));
                            for (let Tp = 0; Tp < pp.length - 1; Tp++)
                              if (op <= pp[Tp + 1].at) {
                                const zp = pp[Tp + 1].at - pp[Tp].at;
                                return Zp(gp(Tp), gp(Tp + 1), zp > 0 ? (op - pp[Tp].at) / zp : 1)
                              } return gp(pp.length - 1)
                          }

                          function fg(pp) {
                            return eg(pp.colours, pp.age / pp.life, (op => pp.colours[op].colour), ((pp, op, gp) => [Qg(pp[0], op[0], gp), Qg(pp[1], op[1], gp), Qg(pp[2], op[2], gp), Qg(pp[3], op[3], gp)]))
                          }

                          function Kg(pp, op, gp) {
                            if (pp.age += gp, pp.age >= pp.life) return !1;
                            const Zp = function(pp) {
                              return 0 === pp.velocityFactors.length ? 1 : eg(pp.velocityFactors, pp.age / pp.life, (op => pp.velocityFactors[op].factor), Qg)
                            }(pp) * gp;
                            for (let zp = 0; zp < 3; zp++) {
                              var Tp;
                              pp.pos[zp] += pp.dir[zp] * Zp, pp.dir[zp] += (null !== (Tp = op[zp]) && void 0 !== Tp ? Tp : 0) * gp
                            }
                            return !0
                          }

                          function Ng(pp) {
                            return String(Math.round(1e6 * pp) / 1e6)
                          }

                          function pZ(pp) {
                            return `[${pp.map(Ng).join(", ")}]`
                          }

                          function oZ(pp, op) {
                            const gp = `${op}    `;
                            return `[\n${(Eg(pp)?pp.map((pp=>{const op=[`${gp}    timeFraction: ${Ng(pp.timeFraction)},`,`${gp}    minColor: ${pZ(pp.minColor)},`];return pp.maxColor&&op.push(`${gp}    maxColor: ${pZ(pp.maxColor)},`),`${gp}{\n${op.join("\n")}\n${gp}},`})):pp.map((pp=>`
                            $ {
                              gp
                            } {
                              color: $ {
                                pZ(pp.color)
                              }
                            }, `))).join("\n")}\n${op}]`
                          }
                          const gZ = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            ZZ = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const TZ = .6;

                          function zZ(pp, op) {
                            return `${op?"song":"sound"}:${pp}`
                          }
                          let OZ = {
                              track: null,
                              volume: TZ
                            },
                            DZ = null,
                            aZ = 0,
                            BZ = 0;
                          const IZ = new Set;

                          function lZ(pp) {
                            OZ = {
                              ...OZ,
                              ...pp
                            }, IZ.forEach((pp => {
                              pp()
                            }))
                          }

                          function bZ(pp) {
                            OZ.track && lZ({
                              track: {
                                ...OZ.track,
                                ...pp
                              }
                            })
                          }

                          function jZ(pp) {
                            const [op, gp] = (0, Zp.useState)((() => pp(OZ))), Tp = (0, Zp.useRef)(pp);
                            return Tp.current = pp, (0, Zp.useEffect)((() => {
                              const pp = () => {
                                gp((() => Tp.current(OZ)))
                              };
                              return IZ.add(pp), pp(), () => {
                                IZ.delete(pp)
                              }
                            }), []), op
                          }

                          function qZ() {
                            aZ++;
                            const pp = DZ;
                            DZ = null, null === pp || void 0 === pp || pp.stop()
                          }

                          function CZ(pp, op) {
                            let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            qZ();
                            const Tp = aZ,
                              {
                                track: zp
                              } = OZ,
                              Op = zp && zp.name === pp && zp.isSong === op ? zp.duration : 0;
                            BZ = Zp, lZ({
                              track: {
                                name: pp,
                                isSong: op,
                                status: "loading",
                                duration: Op
                              }
                            }), Promise.all([gp.e(241), gp.e(318)]).then((() => gp(42101))).then((gp => {
                              let {
                                playDocsSound: zp
                              } = gp;
                              Tp === aZ && (DZ = zp(pp, op, OZ.volume, Zp, {
                                onPlay: pp => {
                                  Tp === aZ && bZ({
                                    status: "playing",
                                    duration: pp
                                  })
                                },
                                onEnd: pp => {
                                  var op, gp;
                                  Tp === aZ && (DZ = null, pp ? lZ({
                                    track: null
                                  }) : (BZ = null !== (op = null === (gp = OZ.track) || void 0 === gp ? void 0 : gp.duration) && void 0 !== op ? op : 0, bZ({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((op => {
                              console.error(`Could not play docs sound ${pp}`, op), Tp === aZ && lZ({
                                track: null
                              })
                            }))
                          }

                          function iZ() {
                            const {
                              track: pp
                            } = OZ;
                            if (!pp) return;
                            if ("playing" === pp.status && DZ) return BZ = DZ.kS(), DZ.pause(), void bZ({
                              status: "paused"
                            });
                            if ("loading" === pp.status) return qZ(), void bZ({
                              status: "paused"
                            });
                            if (DZ) return void DZ.resume();
                            const op = pp.duration > 0 && BZ >= pp.duration - .05;
                            CZ(pp.name, pp.isSong, op ? 0 : BZ)
                          }

                          function UZ() {
                            var pp;
                            return DZ && "playing" === (null === (pp = OZ.track) || void 0 === pp ? void 0 : pp.status) ? DZ.kS() : BZ
                          }

                          function rZ(pp) {
                            var op;
                            null === (op = DZ) || void 0 === op || op.setVolume(pp), lZ({
                              volume: pp
                            })
                          }

                          function dZ() {
                            qZ(), BZ = 0, lZ({
                              track: null
                            })
                          }
                          const VZ = (0, Zp.createContext)(null);
                          let vZ = null;

                          function SZ() {
                            const [pp, op] = (0, Zp.useState)(null);
                            return (0, Zp.useEffect)((() => {
                              let pp = !1;
                              return vZ ??= Promise.all([gp.e(97), gp.e(98), gp.e(101), gp.e(100), gp.e(102), gp.e(99), gp.e(247), gp.e(40), gp.e(317)]).then((() => gp(42057))), vZ.then((gp => {
                                pp || op(gp)
                              }), (pp => {
                                console.error("Could not load the docs gallery's textures", pp), vZ = null
                              })), () => {
                                pp = !0
                              }
                            }), []), pp
                          }
                          const RZ = 24,
                            FZ = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function AZ(pp, op) {
                            const gp = "skins" === pp ? function(pp, op) {
                              const gp = wg.find((op => pp.startsWith(op.heading)));
                              return gp ? function(pp, op) {
                                return `${pp}-${op}`
                              }(gp.prefix, op) : null
                            }(op.heading, op.name) : null;
                            return null === gp ? null : `${Gg}/${gp}.webp`
                          }

                          function yZ(pp) {
                            let {
                              kind: op,
                              entry: gp,
                              assets: Tp,
                              renderedUrl: Op
                            } = pp;
                            const {
                              name: Dp
                            } = gp, [ap, Bp] = (0, Zp.useState)(!1);
                            if ("icons" === op && uo(Dp)) return (0, qp.jsx)(Rg.e, {
                              className: "DocsTileIcon",
                              name: Dp
                            });
                            let Ip = null;
                            var lp;
                            if ("icons" === op) Ip = null !== (lp = null === Tp || void 0 === Tp ? void 0 : Tp.getIngameIconUrl(Dp)) && void 0 !== lp ? lp : null;
                            else if ("particles" === op) {
                              var bp, jp, Cp;
                              Ip = null !== (bp = null === Tp || void 0 === Tp ? void 0 : Tp.getParticleTextureUrl(null !== (jp = null === (Cp = ug(Dp)) || void 0 === Cp ? void 0 : Cp.texture) && void 0 !== jp ? jp : Dp)) && void 0 !== bp ? bp : null
                            } else "skins" === op && (Ip = null !== Op && void 0 !== Op ? Op : FZ.test(Dp) ? `/textures/charSkins/previews/${Dp}_preview.png` : null);
                            return !Ip || ap ? (0, qp.jsx)(ip, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === op ? "person" : "image"
                            }) : (0, qp.jsx)("img", {
                              className: zp()("DocsTileImage", {
                                Pixelated: "skins" !== op
                              }),
                              src: Ip,
                              srcSet: Ip === Op ? `${Ip} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Ip}`), Bp(!0)
                              }
                            })
                          }

                          function sZ(pp) {
                            let {
                              entry: op,
                              isSong: gp
                            } = pp;
                            const Zp = jZ((pp => {
                                let {
                                  track: Zp
                                } = pp;
                                return (null === Zp || void 0 === Zp ? void 0 : Zp.name) === op.name && Zp.isSong === gp ? Zp.status : null
                              })),
                              Tp = null !== Zp && "paused" !== Zp;
                            return (0, qp.jsxs)("button", {
                              type: "button",
                              id: op.anchor,
                              className: zp()("DocsSoundTile", {
                                Playing: Tp
                              }),
                              "data-docs-track": zZ(op.name, gp),
                              "aria-label": Tp ? `Pause ${op.name}` : `Play ${op.name}`,
                              onClick: () => {
                                null !== Zp ? iZ() : CZ(op.name, gp)
                              },
                              children: [(0, qp.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, qp.jsx)(ip, {
                                  name: Tp ? "pause" : "play"
                                })
                              }), (0, qp.jsx)("code", {
                                className: "DocsSoundName",
                                children: op.name
                              }), op.caption && (0, qp.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: op.caption
                              })]
                            })
                          }

                          function JZ(pp) {
                            let {
                              kind: op,
                              names: gp,
                              isSongs: Tp
                            } = pp;
                            const Op = SZ(),
                              [Dp, ap] = rp(),
                              Bp = !1 === (null === Dp || void 0 === Dp ? void 0 : Dp.failed) ? Dp.text : null,
                              Ip = (0, Zp.useContext)(VZ),
                              [lp, bp] = (0, Zp.useState)(""),
                              jp = lp.trim().toLowerCase(),
                              Cp = jp ? gp.filter((pp => pp.name.toLowerCase().includes(jp))) : gp;
                            return (0, qp.jsxs)("div", {
                              className: "DocsGallery",
                              children: [gp.length > RZ && (0, qp.jsx)(Sg, {
                                className: "DocsGalleryFilter",
                                value: lp,
                                placeholder: `Filter ${gp.length} names\u2026`,
                                label: "Filter names",
                                onChange: bp,
                                count: jp ? {
                                  visible: Cp.length,
                                  total: gp.length
                                } : null
                              }), (0, qp.jsx)("div", {
                                className: zp()("DocsGalleryGrid", `Kind-${op}`, {
                                  Songs: Tp
                                }),
                                children: Cp.map((pp => {
                                  if ("sounds" === op) return (0, qp.jsx)(sZ, {
                                    entry: pp,
                                    isSong: Tp
                                  }, pp.anchor);
                                  if (Ip && "particles" === op && ug(pp.name)) return (0, qp.jsxs)("button", {
                                    type: "button",
                                    id: pp.anchor,
                                    className: zp()("DocsTile Previewable", {
                                      Copied: Bp === pp.name
                                    }),
                                    title: `Play "${pp.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Ip(pp.name), ap(pp.name)
                                    },
                                    children: [(0, qp.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, qp.jsx)(yZ, {
                                        kind: op,
                                        entry: pp,
                                        assets: Op,
                                        renderedUrl: null
                                      }), (0, qp.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, qp.jsx)(ip, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, qp.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Bp === pp.name ? "Copied!" : pp.name
                                    })]
                                  }, pp.anchor);
                                  const gp = AZ(op, pp);
                                  return (0, qp.jsxs)("button", {
                                    type: "button",
                                    id: pp.anchor,
                                    className: zp()("DocsTile", {
                                      Copied: Bp === pp.name
                                    }),
                                    title: `Copy "${pp.name}"`,
                                    onClick: () => {
                                      ap(pp.name)
                                    },
                                    children: [(0, qp.jsx)("span", {
                                      className: zp()("DocsTilePreview", {
                                        Rendered: null !== gp
                                      }),
                                      children: (0, qp.jsx)(yZ, {
                                        kind: op,
                                        entry: pp,
                                        assets: Op,
                                        renderedUrl: gp
                                      })
                                    }), (0, qp.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Bp === pp.name ? "Copied!" : pp.name
                                    })]
                                  }, pp.anchor)
                                }))
                              })]
                            })
                          }

                          function LZ(pp) {
                            let {
                              kind: op,
                              content: gp,
                              blocks: Zp
                            } = pp;
                            return (0, qp.jsx)(qp.Fragment, {
                              children: cg(op, gp, Zp).map(((pp, gp) => "block" === pp.kind ? (0, qp.jsx)(Cg, {
                                block: pp.block
                              }, gp) : (0, qp.jsx)(JZ, {
                                kind: op,
                                names: pp.names,
                                isSongs: pp.isSongs
                              }, gp)))
                            })
                          }
                          const kZ = [{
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

                          function MZ(pp) {
                            let {
                              cards: op = kZ,
                              label: gp = "Start here"
                            } = pp;
                            const Tp = (0, Zp.useContext)(io);
                            return (0, qp.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": gp,
                              children: op.map((pp => {
                                let {
                                  pageId: op,
                                  countNoun: gp
                                } = pp;
                                const Zp = Gp(op);
                                return (0, qp.jsxs)(Op.c, {
                                  to: Qp(Tp, Zp),
                                  className: "DocsLandingCard",
                                  children: [(0, qp.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, qp.jsx)(ip, {
                                      name: Zp.icon
                                    })
                                  }), (0, qp.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: Zp.title
                                  }), (0, qp.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: Zp.summary
                                  }), gp && (0, qp.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Pp(Zp).sections.length, " ", gp]
                                  })]
                                }, op)
                              }))
                            })
                          }
                          const nZ = 240;

                          function XZ(pp) {
                            let {
                              faces: op
                            } = pp;
                            return (0, qp.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, qp.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${op.top}")`
                                }
                              }), (0, qp.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${op.left}")`
                                }
                              }), (0, qp.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${op.right}")`
                                }
                              })]
                            })
                          }

                          function mZ(pp) {
                            let {
                              src: op
                            } = pp;
                            const [gp, Tp] = (0, Zp.useState)(!1);
                            return gp ? null : (0, qp.jsx)("img", {
                              src: op,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${op}`), Tp(!0)
                              }
                            })
                          }

                          function WZ(pp) {
                            let {
                              kind: op
                            } = pp;
                            const gp = vg(op),
                              Tp = SZ(),
                              Op = (0, Dp.r)(),
                              [ap, Bp] = (0, Zp.useState)(""),
                              [Ip, lp] = (0, Zp.useState)(null),
                              [bp, jp] = (0, Zp.useState)(nZ),
                              [Cp, Up] = (0, Zp.useState)(null),
                              rp = (0, Zp.useRef)(null),
                              Vp = ap.trim().toLowerCase();
                            (0, Zp.useEffect)((() => {
                              const pp = (0, Fp.u)(Op.hash),
                                Zp = gp.entries.find((gp => mg(op, gp.name) === pp));
                              if (Zp) rp.current = Zp.name, Bp(Zp.name), lp(null), Up(Zp.name);
                              else if (null !== rp.current) {
                                const pp = rp.current;
                                rp.current = null, Bp((op => op === pp ? "" : op)), Up(null)
                              }
                            }), [gp, op, Op.hash, Op.key]), (0, Zp.useEffect)((() => {
                              var pp;
                              null !== Cp && (null === (pp = document.getElementById(mg(op, Cp))) || void 0 === pp || pp.scrollIntoView({
                                block: "center"
                              }))
                            }), [op, Cp]);
                            const vp = gp.entries.filter((pp => (!Vp || pp.name.toLowerCase().includes(Vp)) && (!Ip || pp.variants.includes(Ip))));
                            return (0, qp.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [gp.notes.length > 0 && (0, qp.jsx)("div", {
                                className: "DocsProse",
                                children: gp.notes.map((pp => (0, qp.jsx)("p", {
                                  children: pp
                                }, pp)))
                              }), gp.legend.length > 0 && (0, qp.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, qp.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, qp.jsx)("thead", {
                                    children: (0, qp.jsxs)("tr", {
                                      children: [(0, qp.jsx)("th", {
                                        children: "Code"
                                      }), (0, qp.jsx)("th", {
                                        children: "Variant"
                                      }), (0, qp.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, qp.jsx)("tbody", {
                                    children: gp.legend.map((pp => (0, qp.jsxs)("tr", {
                                      children: [(0, qp.jsx)("td", {
                                        children: (0, qp.jsx)("button", {
                                          type: "button",
                                          className: zp()("DocsVariantChip", {
                                            Active: Ip === pp.code
                                          }),
                                          "aria-pressed": Ip === pp.code,
                                          title: `Show only ${op} with ${pp.meaning} variants`,
                                          onClick: () => {
                                            lp(Ip === pp.code ? null : pp.code)
                                          },
                                          children: pp.code
                                        })
                                      }), (0, qp.jsx)("td", {
                                        children: pp.meaning
                                      }), (0, qp.jsx)("td", {
                                        children: (0, qp.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: pp.usage
                                        })
                                      })]
                                    }, pp.code)))
                                  })]
                                })
                              }), gp.examples.length > 0 && (0, qp.jsx)(Rp, {
                                lang: "text",
                                code: gp.examples.join("\n")
                              }), (0, qp.jsx)(Sg, {
                                className: "DocsFilterBar",
                                value: ap,
                                placeholder: `Search ${gp.entries.length} ${op}\u2026`,
                                label: `Search ${op}`,
                                onChange: pp => {
                                  Bp(pp), jp(nZ)
                                },
                                count: Vp || Ip ? {
                                  visible: vp.length,
                                  total: gp.entries.length
                                } : null,
                                children: Ip && (0, qp.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    lp(null)
                                  },
                                  children: [Ip, " ", (0, qp.jsx)(ip, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, qp.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: vp.slice(0, bp).map((pp => {
                                  const gp = "blocks" === op ? null === Tp || void 0 === Tp ? void 0 : Tp.getBlockFaces(pp.name) : null,
                                    Zp = Tp && !gp ? Tp.getItemTextureUrl(pp.name) : null;
                                  return (0, qp.jsxs)("div", {
                                    id: mg(op, pp.name),
                                    className: zp()("DocsCatalogueTile", {
                                      Linked: pp.name === Cp
                                    }),
                                    children: [(0, qp.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [gp && (0, qp.jsx)(XZ, {
                                        faces: gp
                                      }), Zp && (0, qp.jsx)(mZ, {
                                        src: Zp
                                      })]
                                    }), (0, qp.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: pp.name
                                    }), pp.variants.length > 0 && (0, qp.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: pp.variants.map((pp => (0, qp.jsx)("span", {
                                        children: pp
                                      }, pp)))
                                    }), (0, qp.jsx)(dp, {
                                      text: pp.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, pp.name)
                                }))
                              }), vp.length > bp && (0, qp.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  jp(vp.length)
                                },
                                children: ["Show all ", vp.length]
                              }), 0 === vp.length && (0, qp.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", op, " match."]
                              })]
                            })
                          }
                          var cZ = gp(7449),
                            GZ = gp(821);
                          const wZ = .95 * cZ.c;

                          function PZ(pp) {
                            return /^\s*```/.test(pp)
                          }

                          function HZ(pp, op) {
                            const gp = [
                              []
                            ];
                            let Zp = !1;
                            for (const Tp of pp.split("\n")) !Zp && op(Tp) && gp.at(-1).length > 0 && gp.push([]), PZ(Tp) && (Zp = !Zp), gp.at(-1).push(Tp);
                            return gp.map((pp => pp.join("\n").trim())).filter(Boolean)
                          }

                          function uZ(pp, op) {
                            const gp = `${"#".repeat(op)} `,
                              Zp = [];
                            let Tp = !1;
                            for (const zp of pp.split("\n")) PZ(zp) ? Tp = !Tp : !Tp && zp.startsWith(gp) && Zp.push(zp.slice(gp.length).trim());
                            return Zp
                          }

                          function YZ(pp) {
                            return pp.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class xZ {
                            constructor(pp, op) {
                              this.origin = op, this.pages = void 0, this.partPaths = new Map;
                              const gp = pp.map((pp => {
                                const op = op => this.resolveLinks(pp, op).length,
                                  gp = function(pp, op) {
                                    const gp = pp.map((pp => op(pp.markdown) + 2)),
                                      Zp = gp.reduce(((pp, op) => pp + op), 0),
                                      Tp = Zp / Math.ceil(Zp / wZ),
                                      zp = [];
                                    let Op = 0;
                                    return pp.forEach(((pp, op) => {
                                      const Zp = gp[op];
                                      (0 === zp.length || Op + Zp > wZ || Op + Zp / 2 > Tp) && (zp.push([]), Op = 0), zp.at(-1).push(pp), Op += Zp
                                    })), zp
                                  }(function(pp, op) {
                                    return HZ(pp, (pp => pp.startsWith("## "))).flatMap((pp => {
                                      var gp;
                                      const Zp = null !== (gp = uZ(pp, 2)[0]) && void 0 !== gp ? gp : "";
                                      if (op(pp) <= wZ) return [{
                                        markdown: pp,
                                        section: Zp
                                      }];
                                      let Tp = !1,
                                        zp = "";
                                      return HZ(pp, (pp => {
                                        const op = Tp && "" !== pp.trim();
                                        return Tp = "" === pp.trim(), op
                                      })).map((pp => {
                                        var op;
                                        const gp = uZ(pp, 3),
                                          Tp = pp.startsWith("### ") ? gp[0] : zp;
                                        return zp = null !== (op = gp.at(-1)) && void 0 !== op ? op : zp, {
                                          markdown: pp,
                                          section: Zp || Tp
                                        }
                                      }))
                                    }))
                                  }(YZ(pp), op), op);
                                return {
                                  page: pp,
                                  groups: gp.length > 1 ? gp : []
                                }
                              }));
                              for (const {
                                  page: Zp,
                                  groups: Tp
                                }
                                of gp) Tp.forEach(((pp, op) => {
                                const gp = (0, cZ.s)(Zp.slug, op);
                                for (const Tp of pp.flatMap((pp => [...uZ(pp.markdown, 2), ...uZ(pp.markdown, 3)]))) {
                                  const pp = `${Zp.id}#${(0,Fp.w)(Tp)}`;
                                  this.partPaths.has(pp) || this.partPaths.set(pp, gp)
                                }
                              }));
                              this.pages = gp.map((pp => {
                                let {
                                  page: op,
                                  groups: gp
                                } = pp;
                                return {
                                  page: op,
                                  path: (0, cZ.o)(op.slug),
                                  markdown: `# ${op.title}\n\n${this.resolveLinks(op,YZ(op))}\n`,
                                  parts: gp.map(((pp, Zp) => this.renderPart(op, pp, Zp, gp.length)))
                                }
                              }))
                            }
                            url(pp) {
                              return `${this.origin}${pp}`
                            }
                            getPage(pp) {
                              return this.pages.find((op => op.page.id === pp))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((pp => (pp.parts.length > 0 ? pp.parts : [{
                                path: pp.path,
                                label: "",
                                markdown: pp.markdown
                              }]).filter((pp => pp.markdown.length > cZ.c))))
                            }
                            markdownUrl(pp, op) {
                              const gp = op && this.partPaths.get(`${pp.id}#${op}`) || (0, cZ.o)(pp.slug);
                              return this.url(op ? `${gp}#${op}` : gp)
                            }
                            resolveLinks(pp, op) {
                              return op.replace(/\]\((#[^)]+)\)/g, ((op, gp) => {
                                var Zp;
                                const Tp = null !== (Zp = Yp(gp)) && void 0 !== Zp ? Zp : this.samePageTarget(pp, gp);
                                return Tp ? `](${this.markdownUrl(Tp.page,Tp.anchor)})` : op
                              }))
                            }
                            samePageTarget(pp, op) {
                              const gp = (0, Fp.w)(op.slice(1));
                              return Hp(pp, gp) ? {
                                page: pp,
                                anchor: gp
                              } : null
                            }
                            renderPart(pp, op, gp, Zp) {
                              const Tp = function(pp) {
                                  const op = pp.map((pp => pp.section)).filter(Boolean);
                                  if (0 === op.length) return "";
                                  const gp = op[0],
                                    Zp = op.at(-1);
                                  return gp === Zp ? gp : `${gp} to ${Zp}`
                                }(op),
                                zp = op.map((pp => pp.markdown)).join("\n\n"),
                                Op = Tp ? `It covers ${Tp}. ` : "",
                                Dp = `Part ${gp+1} of ${Zp} of [${pp.title}](${this.url((0,cZ.o)(pp.slug))}). ${Op}[llms.txt](${this.url(cZ.h)}) lists every part.`;
                              return {
                                path: (0, cZ.s)(pp.slug, gp),
                                label: Tp,
                                markdown: `# ${pp.title}, part ${gp+1} of ${Zp}\n\n${Dp}\n\n${this.resolveLinks(pp,zp)}\n`
                              }
                            }
                            llmsTxt(pp) {
                              const op = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${QZ(cZ.c)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const gp of cp) {
                                op.push("", `## ${gp.title}`, "");
                                for (const pp of gp.pageIds) {
                                  const gp = this.getPage(pp),
                                    {
                                      page: Zp,
                                      parts: Tp
                                    } = gp,
                                    zp = `About ${QZ(gp.markdown.length)} tokens${Tp.length>0?`, in ${Tp.length} parts:`:"."}`;
                                  op.push(`- [${Zp.title}](${this.url(gp.path)}): ${Zp.summary} ${zp}`), Tp.forEach(((pp, gp) => {
                                    op.push(`  - [Part ${gp+1}${pp.label?`: ${pp.label}`:""}](${this.url(pp.path)})`)
                                  }))
                                }
                              }
                              return op.push("", "## Optional", "", `- [Every page in one file](${this.url(cZ.e)}): About ${QZ(pp.length)} tokens, for a model with a large context window.`, ""), op.join("\n")
                            }
                            llmsFullTxt() {
                              return cp.flatMap((pp => pp.pageIds.map((pp => this.getPage(pp).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const pp = this.llmsFullTxt(),
                                op = this.llmsTxt(pp),
                                gp = new Map([
                                  [cZ.k, op],
                                  [cZ.h, op],
                                  [cZ.e, pp]
                                ]);
                              for (const Zp of this.pages) {
                                gp.set(Zp.path, Zp.markdown);
                                for (const pp of Zp.parts) gp.set(pp.path, pp.markdown)
                              }
                              return gp
                            }
                          }

                          function QZ(pp) {
                            return `${Math.max(1,Math.round(pp/4e3))}K`
                          }
                          let EZ = null;

                          function hZ() {
                            return EZ ??= new xZ(Wp, GZ.b), EZ
                          }
                          var tZ = gp(7453);
                          const eZ = [tZ.i, tZ.p];

                          function fZ(pp) {
                            return hZ().getPage(pp.id).parts.length > 0 ? `Read ${cZ.j}, then the parts of the Bloxd Code API's ${pp.title} page it lists, so I can ask questions about it.` : `Read ${GZ.b}${(0,cZ.o)(pp.slug)} so I can ask questions about it. ${tZ.m}`
                          }

                          function KZ(pp) {
                            let {
                              page: op
                            } = pp;
                            const [gp, Zp] = rp();
                            return (0, qp.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, qp.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  Zp(hZ().getPage(op.id).markdown)
                                },
                                children: [(0, qp.jsx)(ip, {
                                  name: !1 === (null === gp || void 0 === gp ? void 0 : gp.failed) ? "check" : "copy"
                                }), (0, qp.jsx)("span", {
                                  children: gp ? gp.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), eZ.map((pp => (0, qp.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, tZ.e)(pp, fZ(op)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, qp.jsx)(ip, {
                                  name: "external-link"
                                }), (0, qp.jsxs)("span", {
                                  children: ["Open in ", pp.name]
                                })]
                              }, pp.name)))]
                            })
                          }
                          var NZ = gp(7461);

                          function pT(pp) {
                            let {
                              label: op,
                              min: gp,
                              max: Zp,
                              step: Tp,
                              low: zp,
                              high: Op,
                              onChange: Dp
                            } = pp;
                            return (0, qp.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, qp.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, qp.jsx)("span", {
                                  children: op
                                }), (0, qp.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: zp === Op ? zp : `${zp}\u2013${Op}`
                                })]
                              }), (0, qp.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, qp.jsx)("input", {
                                  type: "range",
                                  min: gp,
                                  max: Zp,
                                  step: Tp,
                                  value: Math.min(Zp, zp),
                                  "aria-label": `Minimum ${op.toLowerCase()}`,
                                  onChange: pp => {
                                    const op = Number(pp.target.value);
                                    Dp(op, Math.max(op, Op))
                                  }
                                }), (0, qp.jsx)("input", {
                                  type: "range",
                                  min: gp,
                                  max: Zp,
                                  step: Tp,
                                  value: Math.min(Zp, Op),
                                  "aria-label": `Maximum ${op.toLowerCase()}`,
                                  onChange: pp => {
                                    const op = Number(pp.target.value);
                                    Dp(Math.min(op, zp), op)
                                  }
                                })]
                              })]
                            })
                          }

                          function oT(pp) {
                            let {
                              label: op,
                              min: gp,
                              max: Zp,
                              step: Tp,
                              value: zp,
                              onChange: Op,
                              format: Dp = String
                            } = pp;
                            return (0, qp.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, qp.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, qp.jsx)("span", {
                                  children: op
                                }), (0, qp.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Dp(zp)
                                })]
                              }), (0, qp.jsx)("input", {
                                type: "range",
                                min: gp,
                                max: Zp,
                                step: Tp,
                                value: Math.min(Zp, Math.max(gp, zp)),
                                "aria-label": op,
                                onChange: pp => {
                                  Op(Number(pp.target.value))
                                }
                              })]
                            })
                          }

                          function gT(pp) {
                            let {
                              opts: op,
                              onChange: gp
                            } = pp;
                            const Zp = op.colorGradients;
                            if (!Eg(Zp)) return (0, qp.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, qp.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, qp.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, qp.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: Zp.map(((pp, op) => (0, qp.jsx)("input", {
                                  type: "color",
                                  value: (0, NZ.h)(pp.color),
                                  "aria-label": `Colour ${op+1}`,
                                  onChange: pp => {
                                    const Tp = [...Zp];
                                    Tp[op] = {
                                      color: (0, NZ.d)(pp.target.value)
                                    }, gp(Tp)
                                  }
                                }, op)))
                              })]
                            });
                            const Tp = (pp, op) => {
                              const Tp = [...Zp];
                              Tp[pp] = op, gp(Tp)
                            };
                            return (0, qp.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, qp.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, qp.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, qp.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), Zp.map(((pp, op) => {
                                var gp;
                                const Zp = null !== (gp = pp.maxColor) && void 0 !== gp ? gp : pp.minColor;
                                return (0, qp.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, qp.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * pp.timeFraction), "%"]
                                  }), (0, qp.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,NZ.h)(pp.minColor)}, ${(0,NZ.h)(Zp)})`
                                    }
                                  }), (0, qp.jsx)("input", {
                                    type: "color",
                                    value: (0, NZ.h)(pp.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*pp.timeFraction)}%`,
                                    onChange: gp => {
                                      Tp(op, {
                                        ...pp,
                                        minColor: [...(0, NZ.d)(gp.target.value), pp.minColor[3]]
                                      })
                                    }
                                  }), (0, qp.jsx)("input", {
                                    type: "color",
                                    value: (0, NZ.h)(Zp),
                                    "aria-label": `Maximum colour at ${Math.round(100*pp.timeFraction)}%`,
                                    onChange: gp => {
                                      Tp(op, {
                                        ...pp,
                                        maxColor: [...(0, NZ.d)(gp.target.value), Zp[3]]
                                      })
                                    }
                                  })]
                                }, op)
                              }))]
                            })
                          }
                          const ZT = [-.5, -.5, -.5],
                            TT = [.5, .5, .5],
                            zT = [0, 1, 2, 3, 4, 5, 6, 7].map((pp => [1 & pp ? TT[0] : ZT[0], 2 & pp ? TT[1] : ZT[1], 4 & pp ? TT[2] : ZT[2]]));class OT {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(pp, op, gp, Zp) {
                              const Tp = Math.round(31 * op),
                                zp = Math.round(31 * gp),
                                Op = Math.round(31 * Zp),
                                Dp = `${Tp}|${zp}|${Op}`;
                              let ap = this.tints.get(pp);
                              (!ap || ap.size > 2e3) && (ap = new Map, this.tints.set(pp, ap));
                              let Bp = ap.get(Dp);
                              if (Bp) return Bp;
                              Bp = document.createElement("canvas"), Bp.width = pp.naturalWidth || 16, Bp.height = pp.naturalHeight || 16;
                              const Ip = Bp.getContext("2d");
                              return Ip ? (Ip.imageSmoothingEnabled = !1, Ip.drawImage(pp, 0, 0, Bp.width, Bp.height), Ip.globalCompositeOperation = "multiply", Ip.fillStyle = `rgb(${Tp/31*255}, ${zp/31*255}, ${Op/31*255})`, Ip.fillRect(0, 0, Bp.width, Bp.height), Ip.globalCompositeOperation = "destination-in", Ip.drawImage(pp, 0, 0, Bp.width, Bp.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), ap.set(Dp, Bp), Bp
                            }
                          }

                          function DT(pp) {
                            let {
                              opts: op,
                              textureUrl: gp,
                              burst: Tp,
                              paused: zp
                            } = pp;
                            const Op = (0, Zp.useRef)(null),
                              Dp = (0, Zp.useRef)(op);
                            Dp.current = op;
                            const ap = (0, Zp.useRef)(zp);
                            ap.current = zp;
                            const Bp = (0, Zp.useRef)(null),
                              Ip = (0, Zp.useRef)(null),
                              lp = (0, Zp.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(pp) {
                                let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const gp = [-.5, -.5, -.5],
                                  Zp = [.5, .5, .5];
                                let Tp = .5;
                                for (let zp = 0; zp < 40; zp++) {
                                  const zp = tg(pp, gp, Zp, op),
                                    Op = Math.max(zp.life / 30, .001);
                                  for (; Kg(zp, pp.gravity, Op);) Tp = Math.max(Tp, Math.hypot(zp.pos[0], zp.pos[1], zp.pos[2]) + zp.size / 2)
                                }
                                return Tp
                              }(op)))), [op]),
                              bp = (0, Zp.useRef)(lp);
                            return bp.current = lp, (0, Zp.useEffect)((() => {
                              if (Bp.current = null, !gp) return;
                              const pp = new Image;
                              let op = !1;
                              return pp.onload = () => {
                                op || (Bp.current = pp)
                              }, pp.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${gp}`)
                              }, pp.src = gp, () => {
                                op = !0
                              }
                            }), [gp]), (0, Zp.useEffect)((() => {
                              var pp;
                              null === (pp = Ip.current) || void 0 === pp || pp.call(Ip)
                            }), [op, Tp]), (0, Zp.useEffect)((() => {
                              const pp = Op.current,
                                op = null === pp || void 0 === pp ? void 0 : pp.getContext("2d");
                              if (!pp || !op) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const gp = new OT;
                              let Zp = [],
                                Tp = 0,
                                zp = -.7,
                                lp = bp.current,
                                jp = performance.now(),
                                qp = 0,
                                Cp = !0,
                                ip = null;
                              const Up = () => {
                                const pp = Dp.current,
                                  op = Math.min(400, Math.max(0, Math.ceil(pp.manualEmitCount)));
                                Zp = [];
                                for (let gp = 0; gp < op; gp++) Zp.push(tg(pp, ZT, TT, Math.random));
                                Tp = 0
                              };
                              Ip.current = Up, Up();
                              const rp = Op => {
                                qp = requestAnimationFrame(rp);
                                const Ip = Math.min(.05, (Op - jp) / 1e3);
                                if (jp = Op, !Cp) return;
                                const dp = window.devicePixelRatio || 1,
                                  Vp = Math.round(pp.clientWidth * dp),
                                  vp = Math.round(pp.clientHeight * dp);
                                if (0 === Vp || 0 === vp) return;
                                pp.width === Vp && pp.height === vp || (pp.width = Vp, pp.height = vp);
                                const Sp = Dp.current;
                                null === ip && (zp += .18 * Ip), lp += (bp.current - lp) * Math.min(1, 4 * Ip);
                                const Rp = .6 * Ip;
                                Zp = Zp.filter((pp => Kg(pp, Sp.gravity, Rp))), 0 !== Zp.length || ap.current || (Tp += Ip, Tp > .6 && Up());
                                const Fp = function(pp, op, gp, Zp) {
                                  const Tp = 3.2 * Zp,
                                    zp = .44 * Math.min(pp, op) * Tp / Zp,
                                    Op = Math.cos(gp),
                                    Dp = Math.sin(gp),
                                    ap = Math.cos(.42),
                                    Bp = Math.sin(.42);
                                  return (gp, Zp, Ip) => {
                                    const lp = gp * Dp + Ip * Op,
                                      bp = Tp - (Zp * Bp + lp * ap);
                                    if (bp < .05) return null;
                                    const jp = zp / bp;
                                    return {
                                      x: pp / 2 + (gp * Op - Ip * Dp) * jp,
                                      y: op / 2 - (Zp * ap - lp * Bp) * jp,
                                      scale: jp,
                                      depth: bp
                                    }
                                  }
                                }(Vp, vp, zp, lp);
                                ! function(pp, op, gp, Zp, Tp) {
                                  const zp = pp.createLinearGradient(0, 0, 0, gp);
                                  zp.addColorStop(0, "#23262d"), zp.addColorStop(1, "#16181c"), pp.globalCompositeOperation = "source-over", pp.globalAlpha = 1, pp.fillStyle = zp, pp.fillRect(0, 0, op, gp);
                                  const Op = (op, gp) => {
                                      const Tp = Zp(op[0], op[1], op[2]),
                                        zp = Zp(gp[0], gp[1], gp[2]);
                                      Tp && zp && (pp.beginPath(), pp.moveTo(Tp.x, Tp.y), pp.lineTo(zp.x, zp.y), pp.stroke())
                                    },
                                    Dp = Math.ceil(Tp) + 1,
                                    ap = ZT[1];
                                  pp.lineWidth = 1, pp.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let Bp = -Dp; Bp <= Dp; Bp++) Op([Bp + .5, ap, .5 - Dp], [Bp + .5, ap, Dp + .5]), Op([.5 - Dp, ap, Bp + .5], [Dp + .5, ap, Bp + .5]);
                                  pp.strokeStyle = "rgba(255, 255, 255, 0.28)", pp.setLineDash([4, 4]);
                                  for (const Bp of zT)
                                    for (const pp of zT) {
                                      const op = [0, 1, 2].filter((op => Bp[op] !== pp[op]));
                                      1 === op.length && Bp[op[0]] < pp[op[0]] && Op(Bp, pp)
                                    }
                                  pp.setLineDash([])
                                }(op, Vp, vp, Fp, lp);
                                const Ap = Bp.current,
                                  yp = Zp.map((pp => ({
                                    particle: pp,
                                    at: Fp(pp.pos[0], pp.pos[1], pp.pos[2])
                                  }))).filter((pp => null !== pp.at)).sort(((pp, op) => op.at.depth - pp.at.depth));
                                op.imageSmoothingEnabled = !1;
                                for (const pp of function(pp) {
                                    switch (pp) {
                                      case Hg.e.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case Hg.e.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case Hg.e.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case Hg.e.MultiplyAdd:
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
                                  }(Sp.blendMode)) {
                                  op.globalCompositeOperation = pp.operation;
                                  for (const {
                                      particle: Zp,
                                      at: Tp
                                    }
                                    of yp) {
                                    const [zp, Op, Dp, ap] = fg(Zp), Bp = Math.max(1, Zp.size * Tp.scale);
                                    op.globalAlpha = pp.usesAlpha ? Math.min(1, Math.max(0, ap)) : 1, Ap ? op.drawImage(gp.get(Ap, zp, Op, Dp), Tp.x - Bp / 2, Tp.y - Bp / 2, Bp, Bp) : (op.fillStyle = `rgb(${255*zp}, ${255*Op}, ${255*Dp})`, op.fillRect(Tp.x - Bp / 2, Tp.y - Bp / 2, Bp, Bp))
                                  }
                                }
                                op.globalCompositeOperation = "source-over", op.globalAlpha = 1
                              };
                              qp = requestAnimationFrame(rp);
                              const dp = new IntersectionObserver((pp => {
                                let [op] = pp;
                                Cp = op.isIntersecting
                              }));
                              dp.observe(pp);
                              const Vp = op => {
                                  ip = op.clientX, pp.setPointerCapture(op.pointerId)
                                },
                                vp = pp => {
                                  null !== ip && (zp += .01 * (pp.clientX - ip), ip = pp.clientX)
                                },
                                Sp = () => {
                                  ip = null
                                };
                              return pp.addEventListener("pointerdown", Vp), pp.addEventListener("pointermove", vp), pp.addEventListener("pointerup", Sp), pp.addEventListener("pointercancel", Sp), () => {
                                cancelAnimationFrame(qp), dp.disconnect(), Ip.current = null, pp.removeEventListener("pointerdown", Vp), pp.removeEventListener("pointermove", vp), pp.removeEventListener("pointerup", Sp), pp.removeEventListener("pointercancel", Sp)
                              }
                            }), []), (0, qp.jsx)("canvas", {
                              ref: Op,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${op.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const aT = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            BT = [{
                              mode: Hg.e.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: Hg.e.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: Hg.e.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: Hg.e.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: Hg.e.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            IT = (0, Zp.forwardRef)((function(pp, op) {
                              var gp, Tp;
                              let {
                                textures: Op
                              } = pp;
                              const Dp = SZ(),
                                ap = (0, Zp.useRef)(null),
                                [Bp, Ip] = (0, Zp.useState)(Yg),
                                [lp, bp] = (0, Zp.useState)("example"),
                                [jp, Cp] = (0, Zp.useState)(0),
                                [Up, rp] = (0, Zp.useState)(!1),
                                Vp = pp => {
                                  const op = "example" === pp ? Yg : ug(pp);
                                  op && (Ip(op), bp(pp))
                                };
                              (0, Zp.useImperativeHandle)(op, (() => ({
                                preview: pp => {
                                  var op;
                                  Vp(pp), null === (op = ap.current) || void 0 === op || op.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const vp = pp => {
                                  Ip({
                                    ...Bp,
                                    ...pp
                                  }), bp(null)
                                },
                                Sp = function(pp, op) {
                                  if (null !== op) return `${gZ}    presetId: "${op}",\n${ZZ}\n})`;
                                  const gp = pp.velocityGradients.map((pp => `        {\n            timeFraction: ${Ng(pp.timeFraction)},\n            factor: ${Ng(pp.factor)},\n            factor2: ${Ng(pp.factor2)},\n        },`)),
                                    Zp = [`    dir1: ${pZ(pp.dir1)},`, `    dir2: ${pZ(pp.dir2)},`, ZZ, `    texture: "${pp.texture}",`, `    minLifeTime: ${Ng(pp.minLifeTime)},`, `    maxLifeTime: ${Ng(pp.maxLifeTime)},`, `    minEmitPower: ${Ng(pp.minEmitPower)},`, `    maxEmitPower: ${Ng(pp.maxEmitPower)},`, `    minSize: ${Ng(pp.minSize)},`, `    maxSize: ${Ng(pp.maxSize)},`, `    manualEmitCount: ${Ng(pp.manualEmitCount)},`, `    gravity: ${pZ(pp.gravity)},`, `    colorGradients: ${oZ(pp.colorGradients,"    ")},`, `    velocityGradients: ${gp.length>0?`[\n${gp.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Ng(pp.blendMode)},`];
                                  return void 0 !== pp.hideDist && Zp.push(`    hideDist: ${Ng(pp.hideDist)},`), `${gZ}${Zp.join("\n")}\n})`
                                }(Bp, null === lp || "example" === lp ? null : lp),
                                Fp = Op.includes(Bp.texture) ? Op : [...Op, Bp.texture];
                              return (0, qp.jsxs)("section", {
                                ref: ap,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, qp.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, qp.jsxs)("div", {
                                    children: [(0, qp.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, qp.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, qp.jsx)(dp, {
                                    text: Sp,
                                    label: "Copy code"
                                  })]
                                }), (0, qp.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, qp.jsx)("button", {
                                    type: "button",
                                    className: zp()("DocsVariantChip", {
                                      Active: "example" === lp
                                    }),
                                    onClick: () => {
                                      Vp("example")
                                    },
                                    children: "Example"
                                  }), aT.filter((pp => null !== ug(pp))).map((pp => (0, qp.jsx)("button", {
                                    type: "button",
                                    className: zp()("DocsVariantChip", {
                                      Active: lp === pp
                                    }),
                                    onClick: () => {
                                      Vp(pp)
                                    },
                                    children: pp
                                  }, pp))), (0, qp.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== lp && void 0 !== lp ? lp : "custom",
                                    "aria-label": "Preset",
                                    onChange: pp => {
                                      Vp(pp.target.value)
                                    },
                                    children: [(0, qp.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === lp && (0, qp.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Pg.d.map((pp => (0, qp.jsx)("option", {
                                      value: pp,
                                      children: pp
                                    }, pp)))]
                                  })]
                                }), (0, qp.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, qp.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, qp.jsx)(DT, {
                                      opts: Bp,
                                      textureUrl: null !== (gp = null === Dp || void 0 === Dp ? void 0 : Dp.getParticleTextureUrl(Bp.texture)) && void 0 !== gp ? gp : null,
                                      burst: jp,
                                      paused: Up
                                    }), (0, qp.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, qp.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          Cp(jp + 1)
                                        },
                                        children: [(0, qp.jsx)(ip, {
                                          name: "replay"
                                        }), (0, qp.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, qp.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": Up,
                                        onClick: () => {
                                          rp(!Up)
                                        },
                                        children: [(0, qp.jsx)(ip, {
                                          name: Up ? "play" : "pause"
                                        }), (0, qp.jsx)("span", {
                                          children: Up ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, qp.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, qp.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, qp.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, qp.jsx)("span", {
                                          children: "Texture"
                                        }), (0, qp.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: Bp.texture
                                        })]
                                      }), (0, qp.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: Fp.map((pp => {
                                          var op;
                                          const gp = null !== (op = null === Dp || void 0 === Dp ? void 0 : Dp.getParticleTextureUrl(pp)) && void 0 !== op ? op : null;
                                          return (0, qp.jsx)("button", {
                                            type: "button",
                                            className: zp()("DocsParticleTexture", {
                                              Active: Bp.texture === pp
                                            }),
                                            title: pp,
                                            "aria-label": pp,
                                            "aria-pressed": Bp.texture === pp,
                                            onClick: () => {
                                              vp({
                                                texture: pp
                                              })
                                            },
                                            children: gp ? (0, qp.jsx)("img", {
                                              src: gp,
                                              alt: ""
                                            }) : (0, qp.jsx)(ip, {
                                              name: "image"
                                            })
                                          }, pp)
                                        }))
                                      })]
                                    }), (0, qp.jsx)(oT, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: Bp.manualEmitCount,
                                      onChange: pp => {
                                        vp({
                                          manualEmitCount: pp
                                        })
                                      }
                                    }), (0, qp.jsx)(pT, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: Bp.minLifeTime,
                                      high: Bp.maxLifeTime,
                                      onChange: (pp, op) => {
                                        vp({
                                          minLifeTime: pp,
                                          maxLifeTime: op
                                        })
                                      }
                                    }), (0, qp.jsx)(pT, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: Bp.minEmitPower,
                                      high: Bp.maxEmitPower,
                                      onChange: (pp, op) => {
                                        vp({
                                          minEmitPower: pp,
                                          maxEmitPower: op
                                        })
                                      }
                                    }), (0, qp.jsx)(pT, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: Bp.minSize,
                                      high: Bp.maxSize,
                                      onChange: (pp, op) => {
                                        vp({
                                          minSize: pp,
                                          maxSize: op
                                        })
                                      }
                                    }), (0, qp.jsx)(oT, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (Tp = Bp.gravity[1]) && void 0 !== Tp ? Tp : 0,
                                      onChange: pp => {
                                        var op, gp;
                                        vp({
                                          gravity: [null !== (op = Bp.gravity[0]) && void 0 !== op ? op : 0, pp, null !== (gp = Bp.gravity[2]) && void 0 !== gp ? gp : 0]
                                        })
                                      }
                                    }), (0, qp.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, qp.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, qp.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, qp.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: Bp.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: pp => {
                                          vp({
                                            blendMode: Number(pp.target.value)
                                          })
                                        },
                                        children: BT.map((pp => {
                                          let {
                                            mode: op,
                                            label: gp
                                          } = pp;
                                          return (0, qp.jsx)("option", {
                                            value: op,
                                            children: gp
                                          }, op)
                                        }))
                                      })]
                                    }), (0, qp.jsx)(gT, {
                                      opts: Bp,
                                      onChange: pp => {
                                        vp({
                                          colorGradients: pp
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, qp.jsx)(Rp, {
                                  code: Sp,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var lT = gp(7465),
                            bT = gp(2552);

                          function jT(pp, op) {
                            return pp ? lT.e.includes(op) ? pp.getIngameIconUrl(op) : pp.getItemIconUrl(op) : null
                          }

                          function qT(pp) {
                            var op, gp, Zp;
                            let {
                              part: Tp,
                              assets: Op
                            } = pp;
                            const Dp = jT(Op, Tp.icon),
                              ap = null !== (op = null === (gp = Tp.style) || void 0 === gp ? void 0 : gp.fontSize) && void 0 !== op ? op : "1.8em",
                              Bp = (0, Po.ac)(Tp.style);
                            return (0, qp.jsxs)("span", {
                              className: zp()("DocsBloxdTextIcon", {
                                Missing: !Dp
                              }),
                              style: {
                                width: ap,
                                height: ap,
                                opacity: null === (Zp = Tp.style) || void 0 === Zp ? void 0 : Zp.opacity
                              },
                              title: Dp ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [Dp && Bp && (0, qp.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: Bp,
                                  maskImage: `url("${Dp}")`,
                                  WebkitMaskImage: `url("${Dp}")`
                                }
                              }), Dp ? (0, qp.jsx)("img", {
                                src: Dp,
                                alt: "",
                                className: zp()({
                                  Tinted: Bp
                                })
                              }) : (0, qp.jsx)(ip, {
                                name: "image"
                              })]
                            })
                          }

                          function CT(pp) {
                            let {
                              parts: op,
                              className: gp
                            } = pp;
                            const Zp = SZ(),
                              Tp = [];
                            let Op = [];
                            const Dp = pp => {
                              Op.length > 0 && (Tp.push((0, qp.jsx)(bT.d, {
                                text: Op
                              }, `run-${pp}`)), Op = [])
                            };
                            return op.forEach(((pp, op) => {
                              "icon" !== Qo(pp) || uo(pp.icon) ? Op.push(pp) : (Dp(op), Tp.push((0, qp.jsx)(qT, {
                                part: pp,
                                assets: Zp
                              }, `icon-${op}`)))
                            })), Dp(op.length), (0, qp.jsx)("div", {
                              className: zp()("DocsStyledTextPreview", gp),
                              children: Tp
                            })
                          }
                          const iT = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let UT = null;

                          function rT(pp) {
                            if (UT ??= document.createElement("canvas").getContext("2d"), !UT) return "#000000";
                            UT.fillStyle = "#000000", UT.fillStyle = pp;
                            const op = UT.fillStyle;
                            return op.startsWith("#") ? op : "#000000"
                          }

                          function dT(pp) {
                            let {
                              value: op,
                              label: gp,
                              onChange: Zp
                            } = pp;
                            return (0, qp.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, qp.jsx)("input", {
                                type: "color",
                                value: rT(op),
                                "aria-label": `${gp} picker`,
                                onChange: pp => {
                                  Zp(pp.target.value)
                                }
                              }), (0, qp.jsx)("input", {
                                type: "text",
                                value: op,
                                placeholder: "#ffb914 or gold",
                                "aria-label": gp,
                                spellCheck: !1,
                                onChange: pp => {
                                  Zp(pp.target.value)
                                }
                              })]
                            })
                          }

                          function VT(pp) {
                            let {
                              value: op,
                              fontAwesomeIcons: gp,
                              onChange: Tp
                            } = pp;
                            const Op = SZ(),
                              [Dp, ap] = (0, Zp.useState)(uo(op) ? "fontAwesome" : "bloxd"),
                              [Bp, Ip] = (0, Zp.useState)(""),
                              lp = Bp.trim().toLowerCase(),
                              bp = "bloxd" === Dp ? lT.e : gp,
                              jp = lp ? bp.filter((pp => pp.toLowerCase().includes(lp))) : bp;
                            return (0, qp.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, qp.jsx)("input", {
                                type: "text",
                                value: op,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: pp => {
                                  Tp(pp.target.value)
                                }
                              }), (0, qp.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, qp.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((pp => (0, qp.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": Dp === pp,
                                    className: zp()("DocsVariantChip", {
                                      Active: Dp === pp
                                    }),
                                    onClick: () => {
                                      ap(pp)
                                    },
                                    children: "bloxd" === pp ? `Bloxd icons (${lT.e.length})` : `Font Awesome (${gp.length})`
                                  }, pp))), (0, qp.jsx)("input", {
                                    type: "search",
                                    value: Bp,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: pp => {
                                      Ip(pp.target.value)
                                    }
                                  })
                                ]
                              }), (0, qp.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [jp.map((pp => {
                                  const gp = "bloxd" === Dp ? jT(Op, pp) : null;
                                  return (0, qp.jsx)("button", {
                                    type: "button",
                                    title: pp,
                                    "aria-label": pp,
                                    "aria-pressed": pp === op,
                                    className: zp()("DocsIconPickerOption", {
                                      Active: pp === op
                                    }),
                                    onClick: () => {
                                      Tp(pp)
                                    },
                                    children: "fontAwesome" === Dp ? (0, qp.jsx)(Rg.e, {
                                      name: pp
                                    }) : gp ? (0, qp.jsx)("img", {
                                      src: gp,
                                      alt: ""
                                    }) : (0, qp.jsx)(ip, {
                                      name: "image"
                                    })
                                  }, pp)
                                })), 0 === jp.length && (0, qp.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", Bp, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function vT(pp) {
                            let {
                              property: op,
                              value: gp,
                              fontAwesomeIcons: Zp,
                              onChange: Tp
                            } = pp;
                            const {
                              field: zp,
                              label: Op
                            } = op, Dp = pp => "" !== pp || op.isRequired ? pp : void 0;
                            switch (zp.kind) {
                              case "text":
                                return zp.multiline ? (0, qp.jsx)("textarea", {
                                  value: String(null !== gp && void 0 !== gp ? gp : ""),
                                  rows: 2,
                                  "aria-label": Op,
                                  onChange: pp => {
                                    Tp(pp.target.value)
                                  }
                                }) : (0, qp.jsx)("input", {
                                  type: "text",
                                  value: String(null !== gp && void 0 !== gp ? gp : ""),
                                  "aria-label": Op,
                                  onChange: pp => {
                                    Tp(Dp(pp.target.value))
                                  }
                                });
                              case "size":
                                return (0, qp.jsx)("input", {
                                  type: "text",
                                  value: String(null !== gp && void 0 !== gp ? gp : ""),
                                  placeholder: op.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": Op,
                                  spellCheck: !1,
                                  onChange: pp => {
                                    Tp(Dp(pp.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, qp.jsx)(dT, {
                                  value: String(null !== gp && void 0 !== gp ? gp : ""),
                                  label: Op,
                                  onChange: pp => {
                                    Tp(Dp(pp))
                                  }
                                });
                              case "colours": {
                                const pp = Array.isArray(gp) ? gp : [],
                                  op = pp => {
                                    Tp(pp.length > 0 ? pp : void 0)
                                  };
                                return (0, qp.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [pp.map(((gp, Zp) => (0, qp.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, qp.jsx)(dT, {
                                      value: gp,
                                      label: `${Op} ${Zp+1}`,
                                      onChange: gp => {
                                        op(pp.map(((pp, op) => op === Zp ? gp : pp)))
                                      }
                                    }), (0, qp.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${Zp+1}`,
                                      onClick: () => {
                                        op(pp.filter(((pp, op) => op !== Zp)))
                                      },
                                      children: (0, qp.jsx)(ip, {
                                        name: "cross"
                                      })
                                    })]
                                  }, Zp))), (0, qp.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var gp;
                                      op([...pp, null !== (gp = pp.at(-1)) && void 0 !== gp ? gp : "#ffffff"])
                                    },
                                    children: [(0, qp.jsx)(ip, {
                                      name: "plus"
                                    }), 0 === pp.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var ap;
                                const pp = "number" === typeof gp ? gp : Number(null !== (ap = op.defaultText) && void 0 !== ap ? ap : 0);
                                return (0, qp.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, qp.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: pp,
                                    "aria-label": Op,
                                    onChange: pp => {
                                      Tp(Number(pp.target.value))
                                    }
                                  }), (0, qp.jsx)("output", {
                                    children: pp.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, qp.jsxs)("select", {
                                  value: String(null !== gp && void 0 !== gp ? gp : ""),
                                  "aria-label": Op,
                                  onChange: pp => {
                                    Tp(Dp(pp.target.value))
                                  },
                                  children: [!op.isRequired && (0, qp.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", op.defaultText, ")"]
                                  }), zp.options.map((pp => (0, qp.jsx)("option", {
                                    value: pp,
                                    children: pp
                                  }, pp)))]
                                });
                              case "icon":
                                return (0, qp.jsx)(VT, {
                                  value: String(null !== gp && void 0 !== gp ? gp : ""),
                                  fontAwesomeIcons: Zp,
                                  onChange: Tp
                                })
                            }
                          }

                          function ST(pp) {
                            let op;
                            try {
                              op = JSON.parse(pp)
                            } catch (gp) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${gp.message}`
                              }
                            }
                            return zg(op) ? {
                              part: op,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function RT(pp) {
                            let {
                              parts: op,
                              index: gp,
                              fontAwesomeIcons: Tp,
                              onChange: zp,
                              BX: Op,
                              onClose: Dp
                            } = pp;
                            const ap = (0, Zp.useContext)(Uo),
                              Ip = (0, Zp.useRef)(null),
                              lp = op[gp],
                              bp = Qo(lp),
                              [jp, Cp] = (0, Zp.useState)((() => JSON.stringify(lp, null, 2))),
                              Up = (0, Zp.useMemo)((() => "other" === bp ? ST(jp).error : null), [bp, jp]);
                            (0, Zp.useEffect)((() => {
                              var pp;
                              null === (pp = Ip.current) || void 0 === pp || pp.focus()
                            }), []);
                            const rp = (0, qp.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: pp => {
                                pp.target === pp.currentTarget && Dp()
                              },
                              children: (0, qp.jsxs)("div", {
                                ref: Ip,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${gp+1}: ${Yo[bp]}`,
                                tabIndex: -1,
                                onKeyDown: pp => {
                                  "Escape" === pp.key ? (pp.stopPropagation(), Dp()) : "Tab" === pp.key && Ip.current && function(pp, op) {
                                    const gp = Array.from(pp.querySelectorAll(Co.c)),
                                      Zp = gp[0],
                                      Tp = gp.at(-1);
                                    if (!Zp || !Tp) return;
                                    const zp = document.activeElement;
                                    !op.shiftKey || zp !== Zp && zp !== pp ? op.shiftKey || zp !== Tp || (op.preventDefault(), Zp.focus()) : (op.preventDefault(), Tp.focus())
                                  }(Ip.current, pp)
                                },
                                children: [(0, qp.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, qp.jsxs)("div", {
                                    children: [(0, qp.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", gp + 1]
                                    }), (0, qp.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Yo[bp]
                                    })]
                                  }), (0, qp.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: Dp,
                                    children: (0, qp.jsx)(ip, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, qp.jsx)(CT, {
                                  parts: op,
                                  className: "DocsTextDialogPreview"
                                }), (0, qp.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === bp ? (0, qp.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, qp.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, qp.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: jp,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: pp => {
                                        Cp(pp.target.value);
                                        const op = ST(pp.target.value);
                                        null !== op.part && zp(op.part)
                                      }
                                    }), Up && (0, qp.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: Up
                                    })]
                                  }) : ho[bp].map((pp => {
                                    const op = eo(lp, pp.path),
                                      gp = pp.isRequired ? JSON.stringify(Ko(lp, pp.path)) === JSON.stringify(lp) : void 0 === op;
                                    return (0, qp.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, qp.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, qp.jsx)("span", {
                                          children: pp.label
                                        }), (0, qp.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: gp,
                                          "aria-label": `Reset ${pp.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            zp(Ko(lp, pp.path))
                                          },
                                          children: [(0, qp.jsx)(ip, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, qp.jsx)(vT, {
                                        property: pp,
                                        value: op,
                                        fontAwesomeIcons: Tp,
                                        onChange: op => {
                                          zp(fo(lp, pp.path, op))
                                        }
                                      }), !pp.isRequired && (0, qp.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", pp.defaultText]
                                      })]
                                    }, pp.path.join("."))
                                  }))
                                }), (0, qp.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, qp.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: Op,
                                    children: [(0, qp.jsx)(ip, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, qp.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: Dp,
                                    children: "Done"
                                  })]
                                }), (0, qp.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: iT.map((pp => (0, qp.jsx)("option", {
                                    value: pp
                                  }, pp)))
                                })]
                              })
                            });
                            return ap ? (0, Bp.createPortal)(rp, ap) : rp
                          }
                          const FT = [{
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
                            AT = Object.keys(xo);

                          function yT(pp) {
                            let {
                              fontAwesomeIcons: op
                            } = pp;
                            const [gp, Tp] = (0, Zp.useState)(FT[0].parts), [Op, Dp] = (0, Zp.useState)((() => gg(FT[0].parts))), [ap, Bp] = (0, Zp.useState)(null), [Ip, lp] = (0, Zp.useState)(!1), [bp, jp] = (0, Zp.useState)(null), [Cp, Up] = (0, Zp.useState)(!1), [rp, dp] = (0, Zp.useState)(null), Vp = (0, Zp.useRef)(null), vp = gg(gp);
                            (0, Zp.useLayoutEffect)((() => {
                              var pp;
                              if (!rp) return;
                              const op = pp => {
                                  var op;
                                  return null === (op = Vp.current) || void 0 === op ? void 0 : op.querySelector(`[data-focus-key="${pp}"]`)
                                },
                                gp = op(rp.key);
                              null === (pp = gp && !gp.disabled ? gp : op(rp.fallback)) || void 0 === pp || pp.focus(), dp(null)
                            }), [rp]);
                            const Sp = pp => {
                                Tp(pp), Dp(gg(pp)), Bp(null)
                              },
                              Fp = pp => {
                                Sp(gp.filter(((op, gp) => gp !== pp))), dp({
                                  key: `edit-${Math.min(pp,gp.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              Ap = (pp, op) => {
                                const Zp = [...gp],
                                  [Tp] = Zp.splice(pp, 1);
                                Zp.splice(pp + op, 0, Tp), Sp(Zp);
                                dp({
                                  key: `${op<0?"up":"down"}-${pp+op}`,
                                  fallback: `edit-${pp+op}`
                                })
                              };
                            return (0, qp.jsxs)("section", {
                              ref: Vp,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, qp.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, qp.jsxs)("div", {
                                  children: [(0, qp.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, qp.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, qp.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: FT.map((pp => (0, qp.jsx)("button", {
                                  type: "button",
                                  className: zp()("DocsVariantChip", {
                                    Active: vp === gg(pp.parts)
                                  }),
                                  onClick: () => {
                                    Sp(pp.parts)
                                  },
                                  children: pp.label
                                }, pp.label)))
                              }), (0, qp.jsx)(CT, {
                                parts: gp,
                                className: "DocsTextEditorPreview"
                              }), (0, qp.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, qp.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, qp.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, qp.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [gp.map(((pp, op) => {
                                      const Zp = Qo(pp);
                                      return (0, qp.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, qp.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${op}`,
                                          "aria-label": `Edit part ${op+1}, ${Yo[Zp]}`,
                                          onClick: () => {
                                            jp(op)
                                          },
                                          children: [(0, qp.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Yo[Zp]
                                          }), (0, qp.jsx)(CT, {
                                            parts: [pp],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== Zp && (0, qp.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: No(pp)
                                          })]
                                        }), (0, qp.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, qp.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${op+1} up`,
                                            "data-focus-key": `up-${op}`,
                                            disabled: 0 === op,
                                            onClick: () => {
                                              Ap(op, -1)
                                            },
                                            children: (0, qp.jsx)(ip, {
                                              name: "chevron-up"
                                            })
                                          }), (0, qp.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${op+1} down`,
                                            "data-focus-key": `down-${op}`,
                                            disabled: op === gp.length - 1,
                                            onClick: () => {
                                              Ap(op, 1)
                                            },
                                            children: (0, qp.jsx)(ip, {
                                              name: "chevron-down"
                                            })
                                          }), (0, qp.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${op+1}`,
                                            onClick: () => {
                                              Fp(op)
                                            },
                                            children: (0, qp.jsx)(ip, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, op)
                                    })), 0 === gp.length && (0, qp.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, qp.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: pp => {
                                      "Escape" === pp.key && Cp && (pp.stopPropagation(), Up(!1), dp({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, qp.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": Cp,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        Up(!Cp)
                                      },
                                      children: [(0, qp.jsx)(ip, {
                                        name: "plus"
                                      }), "Add a part", (0, qp.jsx)(ip, {
                                        name: Cp ? "chevron-up" : "chevron-down"
                                      })]
                                    }), Cp && (0, qp.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: AT.map((pp => (0, qp.jsx)("li", {
                                        children: (0, qp.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (pp => {
                                              Sp([...gp, xo[pp]]), Up(!1), jp(gp.length)
                                            })(pp)
                                          },
                                          children: Yo[pp]
                                        })
                                      }, pp)))
                                    })]
                                  })]
                                }), (0, qp.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, qp.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, qp.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Ip,
                                      onClick: () => {
                                        lp(!Ip)
                                      },
                                      children: [(0, qp.jsx)(ip, {
                                        name: Ip ? "check" : "pencil"
                                      }), Ip ? "Done" : "Edit"]
                                    })]
                                  }), Ip ? (0, qp.jsxs)(qp.Fragment, {
                                    children: [(0, qp.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: Op,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: pp => {
                                        Dp(pp.target.value);
                                        const op = Og(pp.target.value);
                                        Bp(op.error), op.parts && Tp(op.parts)
                                      }
                                    }), ap && (0, qp.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: ap
                                    })]
                                  }) : (0, qp.jsx)(Rp, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${vp})`
                                  })]
                                })]
                              }), null !== bp && bp < gp.length && (0, qp.jsx)(RT, {
                                parts: gp,
                                index: bp,
                                fontAwesomeIcons: op,
                                onChange: pp => {
                                  ((pp, op) => {
                                    Sp(gp.map(((gp, Zp) => Zp === pp ? op : gp)))
                                  })(bp, pp)
                                },
                                BX: () => {
                                  Fp(bp), jp(null)
                                },
                                onClose: () => {
                                  jp(null), dp({
                                    key: `edit-${bp}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var sT = gp(7489),
                            JT = gp(7469),
                            LT = gp(7482),
                            kT = gp(7497),
                            MT = gp(6499);
                          const nT = 40,
                            XT = 800,
                            mT = 150,
                            WT = 8e3,
                            cT = 2e3;

                          function GT(pp, op) {
                            return 12 * Math.log2(op / pp)
                          }

                          function wT(pp, op) {
                            return Math.round(pp * 2 ** (op / 12) * 10) / 10
                          }

                          function PT(pp) {
                            return `${pp} ms`
                          }

                          function HT(pp) {
                            return `${pp} st`
                          }
                          const uT = [{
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

                          function YT(pp) {
                            let {
                              synth: op,
                              onChange: gp
                            } = pp;
                            const Zp = (0, sT.m)(op);
                            return (0, qp.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, qp.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, qp.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, qp.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, qp.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, qp.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, qp.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: sT.i.map((pp => (0, qp.jsx)("button", {
                                      type: "button",
                                      className: zp()("DocsVariantChip", {
                                        Active: op.waveform === pp
                                      }),
                                      "aria-pressed": op.waveform === pp,
                                      onClick: () => {
                                        gp({
                                          waveform: pp
                                        })
                                      },
                                      children: pp
                                    }, pp)))
                                  })]
                                }), (0, qp.jsx)(oT, {
                                  label: "Pitch",
                                  min: 0,
                                  max: GT(nT, XT),
                                  step: .1,
                                  value: GT(nT, op.pitchHz),
                                  format: () => `${op.pitchHz} Hz`,
                                  onChange: pp => {
                                    gp({
                                      pitchHz: wT(nT, pp)
                                    })
                                  }
                                }), (0, qp.jsx)(oT, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: op.syllableMs,
                                  format: PT,
                                  onChange: pp => {
                                    gp({
                                      syllableMs: pp
                                    })
                                  }
                                }), (0, qp.jsx)(oT, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: op.volume,
                                  onChange: pp => {
                                    gp({
                                      volume: pp
                                    })
                                  }
                                })]
                              }), (0, qp.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, qp.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, qp.jsx)(oT, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: op.durationMs,
                                  format: PT,
                                  onChange: pp => {
                                    gp({
                                      durationMs: pp
                                    })
                                  }
                                }), (0, qp.jsx)(oT, {
                                  label: "Fade in",
                                  min: 0,
                                  max: Zp.durationMs,
                                  step: 1,
                                  value: Zp.attackMs,
                                  format: PT,
                                  onChange: pp => {
                                    gp({
                                      attackMs: pp
                                    })
                                  }
                                }), (0, qp.jsx)(oT, {
                                  label: "Fade out",
                                  min: 0,
                                  max: Zp.durationMs - Zp.attackMs,
                                  step: 1,
                                  value: Zp.releaseMs,
                                  format: PT,
                                  onChange: pp => {
                                    gp({
                                      releaseMs: pp
                                    })
                                  }
                                }), (0, qp.jsx)(oT, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: op.glideSemitones,
                                  format: HT,
                                  onChange: pp => {
                                    gp({
                                      glideSemitones: pp
                                    })
                                  }
                                }), (0, qp.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, qp.jsx)(MT.d, {
                                    checked: null !== op.lowpassHz,
                                    onChange: pp => {
                                      gp({
                                        lowpassHz: pp.target.checked ? cT : null
                                      })
                                    }
                                  }), (0, qp.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== op.lowpassHz && (0, qp.jsx)(oT, {
                                  label: "Filter",
                                  min: 0,
                                  max: GT(mT, WT),
                                  step: .1,
                                  value: GT(mT, op.lowpassHz),
                                  format: () => `${op.lowpassHz} Hz`,
                                  onChange: pp => {
                                    gp({
                                      lowpassHz: wT(mT, pp)
                                    })
                                  }
                                })]
                              }), (0, qp.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, qp.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), uT.map((pp => {
                                  let {
                                    key: Zp,
                                    label: Tp,
                                    max: zp
                                  } = pp;
                                  return (0, qp.jsx)(oT, {
                                    label: Tp,
                                    min: 0,
                                    max: zp,
                                    step: .1,
                                    value: op.intonation[Zp],
                                    format: HT,
                                    onChange: pp => {
                                      gp({
                                        intonation: {
                                          ...op.intonation,
                                          [Zp]: pp
                                        }
                                      })
                                    }
                                  }, Zp)
                                }))]
                              })]
                            })
                          }
                          const xT = Object.keys(sT.l),
                            QT = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function ET(pp) {
                            var op;
                            const gp = JSON.stringify((0, sT.m)(pp));
                            return null !== (op = xT.find((pp => JSON.stringify((0, sT.m)(sT.l[pp])) === gp))) && void 0 !== op ? op : null
                          }

                          function hT(pp) {
                            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof pp || null === pp) return JSON.stringify(pp);
                            return `{\n${Object.entries(pp).map((pp=>{let[gp,Zp]=pp;return`${op}    ${gp}: ${hT(Zp,`${op}    `)},`})).join("\n")}\n${op}}`
                          }

                          function tT(pp, op, gp) {
                            const Zp = ET(pp),
                              Tp = [`    line: ${JSON.stringify(op)},`];
                            return gp && Tp.push(`    speakerName: ${JSON.stringify(gp)},`), Tp.push("    voice,"), `const voice = ${Zp?JSON.stringify(Zp):hT((0,sT.m)(pp))}\n\napi.setClientOption(playerId, "dialogue", {\n${Tp.join("\n")}\n})`
                          }
                          const eT = 400,
                            fT = 90;
                          let KT = null;

                          function NT(pp, op, gp) {
                            return KT ??= new AudioContext, KT.resume(), (0, kT.c)(KT, KT.destination, pp, op, gp, (() => {}))
                          }

                          function pz() {
                            const [pp, op] = (0, Zp.useState)(sT.l.regular), [gp, Tp] = (0, Zp.useState)(QT[0]), [Op, Dp] = (0, Zp.useState)("Innkeeper"), [ap, Bp] = (0, Zp.useState)(0), Ip = jZ((pp => pp.volume)), lp = (0, Zp.useRef)(null), bp = (0, Zp.useRef)(0), jp = (0, Zp.useRef)(0), Cp = () => {
                              var pp;
                              null === (pp = lp.current) || void 0 === pp || pp.call(lp), lp.current = null
                            };
                            (0, Zp.useEffect)((() => () => {
                              var pp;
                              null === (pp = lp.current) || void 0 === pp || pp.call(lp), window.clearTimeout(bp.current)
                            }), []);
                            const Up = (0, Zp.useMemo)((() => ({
                                line: gp,
                                speakerName: Op || void 0,
                                voice: pp
                              })), [gp, Op, pp]),
                              rp = (0, Zp.useRef)(Up);
                            rp.current = Up;
                            const Vp = ET(pp),
                              vp = pp => {
                                window.clearTimeout(bp.current), Cp();
                                const {
                                  plan: op,
                                  synth: gp
                                } = (0, LT.d)(pp);
                                gp && (lp.current = NT(gp, op.blips, Ip)), Bp((pp => pp + 1))
                              },
                              Sp = tT(pp, gp, Op);
                            return (0, qp.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, qp.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, qp.jsxs)("div", {
                                  children: [(0, qp.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, qp.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, qp.jsx)(dp, {
                                  text: Sp,
                                  label: "Copy code"
                                })]
                              }), (0, qp.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [xT.map((pp => (0, qp.jsx)("button", {
                                  type: "button",
                                  className: zp()("DocsVariantChip", {
                                    Active: Vp === pp
                                  }),
                                  "aria-pressed": Vp === pp,
                                  onClick: () => {
                                    (pp => {
                                      const gp = sT.l[pp];
                                      op(gp), vp({
                                        ...Up,
                                        voice: gp
                                      })
                                    })(pp)
                                  },
                                  children: pp
                                }, pp))), !Vp && (0, qp.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, qp.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, qp.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, qp.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, qp.jsx)(JT.e, {
                                      display: Up
                                    }, ap)
                                  }), (0, qp.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: pp => {
                                      pp.preventDefault(), vp(Up)
                                    },
                                    children: [(0, qp.jsx)("input", {
                                      value: gp,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: pp => {
                                        Tp(pp.target.value)
                                      }
                                    }), (0, qp.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, qp.jsx)(ip, {
                                        name: "play"
                                      }), (0, qp.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, qp.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: QT.map((pp => (0, qp.jsx)("button", {
                                      type: "button",
                                      className: zp()("DocsVariantChip", {
                                        Active: gp === pp
                                      }),
                                      onClick: () => {
                                        var op;
                                        Tp(op = pp), vp({
                                          ...Up,
                                          line: op
                                        })
                                      },
                                      children: pp
                                    }, pp)))
                                  }), (0, qp.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, qp.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, qp.jsx)("input", {
                                      value: Op,
                                      placeholder: "No name",
                                      onChange: pp => {
                                        Dp(pp.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, qp.jsx)(YT, {
                                  synth: pp,
                                  onChange: gp => {
                                    const Zp = {
                                      ...pp,
                                      ...gp
                                    };
                                    op(Zp);
                                    const Tp = {
                                        ...Up,
                                        voice: Zp
                                      },
                                      zp = performance.now();
                                    if (zp - jp.current >= fT) {
                                      jp.current = zp, Cp();
                                      const pp = (0, LT.d)(Tp).plan.blips[0];
                                      pp && (lp.current = NT((0, sT.m)(Zp), [{
                                        ...pp,
                                        atMs: 0
                                      }], Ip))
                                    }
                                    window.clearTimeout(bp.current), bp.current = window.setTimeout((() => {
                                      vp(rp.current)
                                    }), eT)
                                  }
                                })]
                              }), (0, qp.jsx)(Rp, {
                                code: Sp,
                                lang: "ts"
                              })]
                            })
                          }
                          var oz = gp(7513);
                          const gz = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            Zz = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Tz = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${Zz}`, "g"), oz.l],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, oz.l]
                            ];

                          function zz(pp) {
                            return `${pp.pageId}#${pp.anchor}`
                          }
                          let Oz, Dz, az;

                          function Bz(pp) {
                            const op = (0, Fp.k)(pp),
                              gp = new Set;
                            for (const [, , Zp] of op.matchAll(Fp.e)) {
                              const pp = Zp.startsWith("#") ? Yp(Zp) : null,
                                op = pp ? zz({
                                  pageId: pp.page.id,
                                  anchor: pp.anchor
                                }) : null;
                              null !== op && (Oz || (Oz = new Set(Wp.flatMap((pp => Jp(pp.layout) ? Pp(pp).sections.map((op => zz({
                                pageId: pp.id,
                                anchor: op.heading.anchor
                              }))) : [])))), Oz).has(op) && gp.add(op)
                            }
                            for (const [, , Zp] of op.matchAll(gz)) {
                              const pp = qo(Zp);
                              pp && gp.add(zz(pp))
                            }
                            return gp
                          }

                          function Iz(pp, op) {
                            const gp = new Set,
                              Zp = function(pp) {
                                return pp.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(pp);
                            for (const [, Tp] of Zp.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) gp.add(Tp);
                            for (const [Tp, zp] of Tz)
                              for (const [, pp] of(0, oz.f)(Zp, Tp, zp)) op.has(pp) && gp.add(pp);
                            return gp
                          }

                          function lz(pp, op, gp, Zp) {
                            const Tp = pp.get(op);
                            Tp ? !Zp && Tp.some((pp => pp.pageId === gp.pageId)) || Tp.push(gp) : pp.set(op, [gp])
                          }
                          const bz = /^[A-Za-z_$][\w$]*$/;

                          function jz(pp) {
                            return bz.test(pp.name) ? pp.name : "options"
                          }

                          function qz(pp, op) {
                            const gp = pp.params.map(jz).join(", ");
                            return op ? `${pp.name} = (${gp}) => {\n\t\n}` : `api.${pp.name}(${gp})`
                          }

                          function Cz(pp) {
                            let {
                              method: op,
                              isCallback: gp
                            } = pp;
                            return (0, qp.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, qp.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [gp ? (0, qp.jsxs)(qp.Fragment, {
                                  children: [(0, qp.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: op.name
                                  }), (0, qp.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, qp.jsxs)(qp.Fragment, {
                                  children: [(0, qp.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, qp.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: op.name
                                  }), (0, qp.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), op.params.map(((pp, gp) => (0, qp.jsxs)(Zp.Fragment, {
                                  children: [gp > 0 && (0, qp.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, qp.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${op.name}-${jz(pp)}`,
                                    children: pp.name
                                  })]
                                }, pp.name))), (0, qp.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: gp ? ") => " : ")"
                                }), gp && !op.returns && (0, qp.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), op.returns && op.returns.type && (0, qp.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!gp && (0, qp.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, qp.jsx)(Lo, {
                                  type: op.returns.type
                                })]
                              })]
                            })
                          }

                          function iz(pp) {
                            let {
                              title: op,
                              references: gp
                            } = pp;
                            const Tp = (0, Zp.useContext)(io);
                            return (0, qp.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, qp.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: op
                              }), gp.map((pp => (0, qp.jsx)(Op.c, {
                                to: Qp(Tp, Gp(pp.pageId), pp.anchor),
                                children: pp.label
                              }, `${pp.pageId}#${pp.anchor}`)))]
                            })
                          }

                          function Uz(pp) {
                            var op, gp;
                            let {
                              pageId: Zp,
                              anchor: Tp
                            } = pp;
                            const zp = zz({
                                pageId: Zp,
                                anchor: Tp
                              }),
                              Op = null !== (op = function() {
                                if (!az) {
                                  az = new Map;
                                  const Zp = new Set(Wp.filter((pp => "callbacks" === pp.layout)).flatMap((pp => Pp(pp).sections.map((pp => pp.heading.text)))));
                                  for (const Tp of Wp)
                                    if ("article" === Tp.layout || "snippets" === Tp.layout)
                                      for (const zp of (0, Fp.A)(Pp(Tp)))
                                        for (const {
                                            code: Op
                                          }
                                          of(0, Fp.n)(zp.blocks))
                                          for (const Dp of Iz(Op, Zp)) {
                                            const Zp = jo().get(Dp);
                                            if (Zp) {
                                              var pp, op, gp;
                                              const Op = {
                                                pageId: Tp.id,
                                                anchor: null !== (pp = null === (op = zp.heading) || void 0 === op ? void 0 : op.anchor) && void 0 !== pp ? pp : "",
                                                label: null !== (gp = Tp.navTitle) && void 0 !== gp ? gp : Tp.title
                                              };
                                              lz(az, zz(Zp), Op, !1)
                                            }
                                          }
                                }
                                return az
                              }().get(zp)) && void 0 !== op ? op : [],
                              Dp = null !== (gp = function() {
                                if (!Dz) {
                                  Dz = new Map;
                                  const pp = Gp("changelog");
                                  for (const op of Pp(pp).sections) {
                                    const gp = new Set(op.blocks.flatMap((pp => [...Bz(pp)])));
                                    for (const Zp of gp) {
                                      const gp = {
                                        pageId: pp.id,
                                        anchor: op.heading.anchor,
                                        label: op.heading.text
                                      };
                                      lz(Dz, Zp, gp, !0)
                                    }
                                  }
                                }
                                return Dz
                              }().get(zp)) && void 0 !== gp ? gp : [];
                            return 0 === Op.length && 0 === Dp.length ? null : (0, qp.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [Op.length > 0 && (0, qp.jsx)(iz, {
                                title: "Used in",
                                references: Op
                              }), Dp.length > 0 && (0, qp.jsx)(iz, {
                                title: "Changelog",
                                references: Dp
                              })]
                            })
                          }

                          function rz(pp) {
                            let {
                              method: op,
                              pageId: gp,
                              anchor: Zp,
                              isCallback: Tp
                            } = pp;
                            const zp = Tp ? void 0 : ao().get(op.name),
                              Op = op.description.length > 0 || null === zp || void 0 === zp || !zp.description ? op.description : (0, Fp.F)(zp.description);
                            return (0, qp.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, qp.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, qp.jsx)(bg, {
                                  level: 2,
                                  text: op.name,
                                  anchor: Zp,
                                  className: "DocsCardTitle"
                                }), (0, qp.jsx)(dp, {
                                  text: qz(op, Tp),
                                  label: Tp ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, qp.jsx)(Cz, {
                                method: op,
                                isCallback: Tp
                              }), zp && null !== zp.deprecation && (0, qp.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, qp.jsx)("strong", {
                                  children: "Deprecated"
                                }), zp.deprecation && (0, qp.jsxs)(qp.Fragment, {
                                  children: [": ", (0, qp.jsx)(yo, {
                                    text: (Dp = zp.deprecation, (0, oz.t)(Dp, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, oz.h)("`\\w"), (pp => {
                                      let [op] = pp;
                                      return jo().has(op) ? `\`${op}\`` : op
                                    })))
                                  })]
                                })]
                              }), Op.length > 0 && (0, qp.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, qp.jsx)(ig, {
                                  blocks: Op
                                })
                              }), op.params.length > 0 && (0, qp.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, qp.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, qp.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: op.params.map((pp => (0, qp.jsxs)("div", {
                                    id: `${op.name}-${jz(pp)}`,
                                    className: "DocsParam",
                                    children: [(0, qp.jsxs)("dt", {
                                      children: [(0, qp.jsx)("code", {
                                        className: "DocsParamName",
                                        children: pp.name
                                      }), (0, qp.jsx)(Lo, {
                                        type: pp.type
                                      })]
                                    }), pp.description && (0, qp.jsx)("dd", {
                                      children: (0, qp.jsx)(yo, {
                                        text: pp.description
                                      })
                                    })]
                                  }, pp.name)))
                                })]
                              }), op.returns && (op.returns.type || op.returns.description.length > 0) && (0, qp.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, qp.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, qp.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [op.returns.type && (0, qp.jsx)(Lo, {
                                    type: op.returns.type
                                  }), op.returns.description.length > 0 && (0, qp.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, qp.jsx)(ig, {
                                      blocks: op.returns.description
                                    })
                                  })]
                                })]
                              }), (0, qp.jsx)(Uz, {
                                pageId: gp,
                                anchor: Zp
                              })]
                            });
                            var Dp
                          }

                          function dz(pp) {
                            var op;
                            return null !== pp.defaultValue && "undefined" !== pp.defaultValue ? pp.defaultValue : null !== (op = pp.example) && void 0 !== op ? op : "value"
                          }

                          function Vz(pp) {
                            let {
                              setting: op,
                              pageId: gp,
                              anchor: Zp,
                              setterSnippet: Tp
                            } = pp;
                            const zp = null === op.defaultValue ? null : vo(op.defaultValue);
                            return (0, qp.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, qp.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, qp.jsx)(bg, {
                                  level: 2,
                                  text: op.name,
                                  anchor: Zp,
                                  className: "DocsCardTitle"
                                }), (0, qp.jsx)(dp, {
                                  text: Tp(op.name, dz(op)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, qp.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, qp.jsxs)("div", {
                                  children: [(0, qp.jsx)("dt", {
                                    children: "Type"
                                  }), (0, qp.jsx)("dd", {
                                    children: (0, qp.jsx)(Lo, {
                                      type: op.type
                                    })
                                  })]
                                }), null !== op.defaultValue && (0, qp.jsxs)("div", {
                                  children: [(0, qp.jsx)("dt", {
                                    children: "Default"
                                  }), (0, qp.jsx)("dd", {
                                    children: (0, qp.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [zp && (0, qp.jsx)(So, {
                                        colour: zp
                                      }), op.defaultValue]
                                    })
                                  })]
                                }), null !== op.example && (0, qp.jsxs)("div", {
                                  children: [(0, qp.jsx)("dt", {
                                    children: "Example"
                                  }), (0, qp.jsx)("dd", {
                                    children: (0, qp.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: op.example
                                    })
                                  })]
                                })]
                              }), op.description.length > 0 && (0, qp.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, qp.jsx)(ig, {
                                  blocks: op.description
                                })
                              }), (0, qp.jsx)(Uz, {
                                pageId: gp,
                                anchor: Zp
                              })]
                            })
                          }

                          function vz(pp) {
                            let {
                              section: op
                            } = pp;
                            return (0, qp.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, qp.jsx)(bg, {
                                level: 2,
                                text: op.heading.text,
                                anchor: op.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, qp.jsx)("div", {
                                className: "DocsProse",
                                children: (0, qp.jsx)(ig, {
                                  blocks: op.blocks
                                })
                              })]
                            })
                          }

                          function Sz(pp) {
                            let {
                              section: op
                            } = pp;
                            return (0, qp.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, qp.jsx)(bg, {
                                level: op.heading.level,
                                text: op.heading.text,
                                anchor: op.heading.anchor
                              }), (0, qp.jsx)(ig, {
                                blocks: op.blocks
                              })]
                            })
                          }
                          const Rz = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function Fz(pp) {
                            let {
                              page: op,
                              section: gp
                            } = pp;
                            if ("methods" === op.layout || "callbacks" === op.layout) return (0, qp.jsx)(rz, {
                              method: yg(gp),
                              pageId: op.id,
                              anchor: gp.heading.anchor,
                              isCallback: "callbacks" === op.layout
                            });
                            if ("settings" === op.layout) {
                              const pp = function(pp) {
                                const op = {
                                  name: pp.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const Zp of pp.blocks) {
                                  var gp;
                                  if (Ag(Zp)) continue;
                                  const pp = "paragraph" === Zp.kind ? Zp.text.match(sg) : null;
                                  if (!pp) {
                                    op.description.push(Zp);
                                    continue
                                  }
                                  const Tp = null !== (gp = Fg(pp[2])) && void 0 !== gp ? gp : pp[2];
                                  "Type" === pp[1] ? op.type = Tp : "Default" === pp[1] ? op.defaultValue = Tp : "" !== Tp && (op.example = Tp)
                                }
                                return op.type ? op : null
                              }(gp);
                              if (pp) return (0, qp.jsx)(Vz, {
                                setting: pp,
                                pageId: op.id,
                                anchor: gp.heading.anchor,
                                setterSnippet: op.setterSnippet
                              })
                            }
                            return "snippets" === op.layout ? (0, qp.jsx)(vz, {
                              section: gp
                            }) : "changelog" === op.layout ? (0, qp.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, qp.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, qp.jsx)(bg, {
                                  level: 2,
                                  text: gp.heading.text,
                                  anchor: gp.heading.anchor
                                })
                              }), (0, qp.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, qp.jsx)(ig, {
                                  blocks: Jg(gp.blocks)
                                })
                              })]
                            }) : op.gallery ? (0, qp.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, qp.jsx)(bg, {
                                level: gp.heading.level,
                                text: gp.heading.text,
                                anchor: gp.heading.anchor
                              }), (0, qp.jsx)(LZ, {
                                kind: op.gallery,
                                content: Pp(op),
                                blocks: gp.blocks
                              })]
                            }) : (0, qp.jsx)(Sz, {
                              section: gp
                            })
                          }

                          function Az(pp) {
                            let {
                              page: op,
                              onTocChange: gp
                            } = pp;
                            const Tp = Pp(op),
                              [zp, Op] = (0, Zp.useState)(""),
                              Dp = "article" !== op.layout,
                              ap = dg(op.gallery) ? op.gallery : null,
                              Bp = null !== ap,
                              Ip = zp.trim().toLowerCase(),
                              lp = (0, Zp.useRef)(null),
                              bp = (0, Zp.useCallback)((pp => {
                                var op;
                                null === (op = lp.current) || void 0 === op || op.preview(pp)
                              }), []),
                              jp = (0, Zp.useMemo)((() => {
                                if (!op.hasParticlePlayground) return [];
                                const pp = ng(Tp.intro).find((pp => "names" === pp.kind && !pp.names.some((pp => null !== ug(pp.name)))));
                                return "names" === (null === pp || void 0 === pp ? void 0 : pp.kind) ? pp.names.map((pp => pp.name)) : []
                              }), [op, Tp]),
                              Cp = (0, Zp.useMemo)((() => {
                                if (!op.hasTextPlayground) return [];
                                const pp = Tp.sections.flatMap((pp => pp.blocks.flatMap((pp => {
                                  var op;
                                  return (null !== (op = Mg(pp)) && void 0 !== op ? op : []).flatMap((pp => uo(pp.name) ? [pp.name] : []))
                                }))));
                                return [...new Set(pp)]
                              }), [op, Tp]),
                              ip = (0, Zp.useMemo)((() => Ip ? Tp.sections.filter((pp => function(pp, op) {
                                return !!pp.heading.text.toLowerCase().includes(op) || pp.blocks.some((pp => (0, Fp.k)(pp).toLowerCase().includes(op)))
                              }(pp, Ip))) : Tp.sections), [Tp, Ip]),
                              Up = (0, Zp.useMemo)((() => function(pp, op) {
                                return "article" !== pp.layout ? op.map((pp => ({
                                  anchor: pp.heading.anchor,
                                  text: pp.heading.text,
                                  level: 2
                                }))) : op.flatMap((pp => {
                                  const op = pp.blocks.flatMap((pp => "heading" === pp.kind && 3 === pp.level ? [{
                                    anchor: pp.anchor,
                                    text: pp.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: pp.heading.anchor,
                                    text: pp.heading.text,
                                    level: 2
                                  }, ...op]
                                }))
                              }(op, ip)), [op, ip]);
                            return (0, Zp.useEffect)((() => {
                              gp(Up)
                            }), [Up, gp]), (0, qp.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, qp.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, qp.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: Tp.title || op.title
                                }), (0, qp.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: op.summary
                                }), (0, qp.jsx)(KZ, {
                                  page: op
                                }), Dp && (0, qp.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, qp.jsxs)("span", {
                                    children: [(0, qp.jsx)("strong", {
                                      children: Tp.sections.length
                                    }), " ", Rz[op.layout]]
                                  })
                                })]
                              }), "" === op.slug && (0, qp.jsx)(MZ, {}), ap && (0, qp.jsx)(WZ, {
                                kind: ap
                              }, ap), op.hasParticlePlayground && (0, qp.jsx)(IT, {
                                ref: lp,
                                textures: jp
                              }), !Bp && Tp.intro.length > 0 && (0, qp.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: op.gallery ? (0, qp.jsx)(VZ.Provider, {
                                  value: op.hasParticlePlayground ? bp : null,
                                  children: (0, qp.jsx)(LZ, {
                                    kind: op.gallery,
                                    content: Tp,
                                    blocks: Tp.intro
                                  })
                                }) : (0, qp.jsx)(ig, {
                                  blocks: Jg(Tp.intro)
                                })
                              }), op.hasTextPlayground && (0, qp.jsx)(yT, {
                                fontAwesomeIcons: Cp
                              }), op.hasVoicePlayground && (0, qp.jsx)(pz, {}), op.childPageIds && (0, qp.jsx)(MZ, {
                                cards: op.childPageIds.map((pp => ({
                                  pageId: pp
                                }))),
                                label: op.title
                              }), Dp && (0, qp.jsx)(Sg, {
                                className: "DocsFilterBar",
                                value: zp,
                                placeholder: `Filter ${Tp.sections.length} ${Rz[op.layout]}\u2026`,
                                label: `Filter ${Rz[op.layout]}`,
                                onChange: Op,
                                count: Ip ? {
                                  visible: ip.length,
                                  total: Tp.sections.length
                                } : null
                              }), !Bp && (0, qp.jsxs)("div", {
                                className: `DocsSections Layout-${op.layout}`,
                                children: [ip.map((pp => (0, qp.jsx)(Fz, {
                                  page: op,
                                  section: pp
                                }, pp.heading.anchor))), 0 === ip.length && (0, qp.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", Rz[op.layout], " match \u201c", zp, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const yz = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function sz(pp) {
                            let {
                              entry: op,
                              isActive: gp,
                              onNavigate: Zp,
                              label: Tp,
                              children: Op
                            } = pp;
                            return (0, qp.jsx)("a", {
                              href: `#${op.anchor}`,
                              "aria-label": Tp,
                              className: zp()(`Level${op.level}`, {
                                Active: gp
                              }),
                              "aria-current": gp ? "location" : void 0,
                              onClick: pp => {
                                pp.preventDefault(), Zp(op.anchor)
                              },
                              children: Op
                            })
                          }

                          function Jz(pp) {
                            let {
                              toc: op,
                              activeAnchor: gp,
                              onNavigate: Tp
                            } = pp;
                            const Op = Math.max(0, op.findIndex((pp => pp.anchor === gp))),
                              Dp = (0, Zp.useRef)(null),
                              ap = (0, Zp.useRef)(!1);
                            (0, Zp.useEffect)((() => {
                              var pp, gp;
                              const Zp = null === (pp = Dp.current) || void 0 === pp ? void 0 : pp.closest(".DocsToc"),
                                Tp = null === (gp = Dp.current) || void 0 === gp ? void 0 : gp.querySelector(".DocsTimelineNotch.Active");
                              if (!Zp || !Tp) return;
                              let zp = 0;
                              if (Op === op.length - 1) zp = Zp.scrollHeight;
                              else if (Op > 0) {
                                const pp = Zp.getBoundingClientRect(),
                                  op = Tp.getBoundingClientRect();
                                zp = Zp.scrollTop + op.top + op.height / 2 - (pp.top + Zp.clientHeight / 2)
                              }
                              Zp.scrollTo({
                                top: zp,
                                behavior: ap.current ? "smooth" : "auto"
                              }), ap.current = !0
                            }), [Op, op.length]);
                            const Bp = [];
                            return op.forEach(((pp, op) => {
                              var gp, Zp, Tp;
                              const zp = function(pp) {
                                  const op = pp.trim().match(yz);
                                  return op ? {
                                    day: op[1],
                                    month: `${op[2]} ${op[3]}`
                                  } : null
                                }(pp.text),
                                Op = null !== (gp = null === zp || void 0 === zp ? void 0 : zp.month) && void 0 !== gp ? gp : null;
                              null !== Op && (null === (Zp = Bp.at(-1)) || void 0 === Zp ? void 0 : Zp.month) === Op || Bp.push({
                                month: Op,
                                entries: []
                              }), Bp.at(-1).entries.push({
                                entry: pp,
                                day: null !== (Tp = null === zp || void 0 === zp ? void 0 : zp.day) && void 0 !== Tp ? Tp : null,
                                index: op
                              })
                            })), (0, qp.jsx)("ol", {
                              ref: Dp,
                              className: "DocsTimeline",
                              children: Bp.map((pp => {
                                let {
                                  month: op,
                                  entries: gp
                                } = pp;
                                return (0, qp.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [op && (0, qp.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: op
                                  }), (0, qp.jsx)("ol", {
                                    children: gp.map((pp => {
                                      let {
                                        entry: op,
                                        day: gp,
                                        index: Zp
                                      } = pp;
                                      return (0, qp.jsx)("li", {
                                        className: zp()("DocsTimelineNotch", {
                                          Passed: Zp < Op,
                                          Active: Zp === Op
                                        }),
                                        children: (0, qp.jsx)(sz, {
                                          entry: op,
                                          isActive: Zp === Op,
                                          onNavigate: Tp,
                                          label: op.text,
                                          children: (0, qp.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== gp && void 0 !== gp ? gp : op.text
                                          })
                                        })
                                      }, op.anchor)
                                    }))
                                  })]
                                }, gp[0].entry.anchor)
                              }))
                            })
                          }

                          function Lz(pp) {
                            let {
                              isChangelog: op,
                              toc: gp,
                              activeAnchor: Zp,
                              onNavigate: Tp
                            } = pp;
                            return 0 === gp.length ? null : (0, qp.jsxs)(qp.Fragment, {
                              children: [(0, qp.jsx)("div", {
                                className: "DocsTocTitle",
                                children: op ? "Updates" : "On this page"
                              }), op ? (0, qp.jsx)(Jz, {
                                toc: gp,
                                activeAnchor: Zp,
                                onNavigate: Tp
                              }) : (0, qp.jsx)("ul", {
                                children: gp.map((pp => (0, qp.jsx)("li", {
                                  children: (0, qp.jsx)(sz, {
                                    entry: pp,
                                    isActive: pp.anchor === Zp,
                                    onNavigate: Tp,
                                    children: pp.text.replace(/`/g, "")
                                  })
                                }, pp.anchor)))
                              })]
                            })
                          }
                          const kz = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            Mz = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            nz = 20,
                            Xz = 10,
                            mz = 40,
                            Wz = 120;
                          let cz;

                          function Gz(pp) {
                            const op = pp.gallery;
                            if (!op) return [];
                            if (dg(op)) return function(pp) {
                              return vg(pp).entries.map((pp => pp.name))
                            }(op).map((gp => ({
                              page: pp,
                              anchor: mg(op, gp),
                              title: gp,
                              kind: Mz[op],
                              text: "",
                              listedUnder: pp.title
                            })));
                            const gp = Pp(pp);
                            return (0, Fp.A)(gp).flatMap((Zp => {
                              const Tp = Zp.heading ? `${pp.title} \u203a ${Zp.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : pp.title;
                              return cg(op, gp, Zp.blocks).flatMap((gp => "names" !== gp.kind ? [] : gp.names.map((Zp => {
                                const zp = gp.isSongs ? "Song" : Mz[op];
                                return {
                                  page: pp,
                                  anchor: Zp.anchor,
                                  title: Zp.name,
                                  kind: zp,
                                  text: "",
                                  listedUnder: Tp
                                }
                              }))))
                            }))
                          }

                          function wz(pp, op, gp) {
                            const Zp = pp.title.toLowerCase();
                            let Tp = 0;
                            if (Zp === op) Tp = 100;
                            else if (Zp.startsWith(op)) Tp = 80;
                            else if (Zp.includes(op)) Tp = 60;
                            else if (gp.every((pp => Zp.includes(pp)))) Tp = 45;
                            else {
                              if (!pp.text.toLowerCase().includes(op)) return 0;
                              Tp = 20
                            }
                            return Tp - Math.min(Zp.length / 10, 9) + ("Page" === pp.kind ? 8 : "Method" === pp.kind ? 3 : 0) - (pp.listedUnder ? nz : 0)
                          }

                          function Pz(pp, op) {
                            const gp = pp.toLowerCase().indexOf(op),
                              Zp = Math.max(0, gp - Wz / 3);
                            return `${Zp>0?"\u2026":""}${pp.slice(Zp,Zp+Wz)}${Zp+Wz<pp.length?"\u2026":""}`
                          }

                          function Hz(pp) {
                            let {
                              text: op,
                              query: gp
                            } = pp;
                            const Zp = gp ? op.toLowerCase().indexOf(gp) : -1;
                            return -1 === Zp ? (0, qp.jsx)(qp.Fragment, {
                              children: op
                            }) : (0, qp.jsxs)(qp.Fragment, {
                              children: [op.slice(0, Zp), (0, qp.jsx)("mark", {
                                children: op.slice(Zp, Zp + gp.length)
                              }), op.slice(Zp + gp.length)]
                            })
                          }

                          function uz(pp) {
                            let {
                              basePath: op,
                              onClose: gp
                            } = pp;
                            const Tp = (0, Dp.s)(),
                              [Op, ap] = (0, Zp.useState)(""),
                              [Bp, Ip] = (0, Zp.useState)(0),
                              lp = (0, Zp.useRef)(null),
                              bp = (0, Zp.useRef)(null),
                              jp = Op.trim().toLowerCase(),
                              Cp = (0, Zp.useMemo)((() => {
                                const pp = (cz || (cz = Wp.flatMap((pp => {
                                  const op = Pp(pp);
                                  return [{
                                    page: pp,
                                    anchor: "",
                                    title: pp.title,
                                    kind: "Page",
                                    text: pp.summary
                                  }, ...op.sections.flatMap((op => {
                                    const gp = op.blocks.filter((pp => "paragraph" === pp.kind)).map(Fp.k).join(" ").replace(/[`*]/g, ""),
                                      Zp = {
                                        page: pp,
                                        anchor: op.heading.anchor,
                                        title: op.heading.text.replace(/`/g, ""),
                                        kind: kz[pp.layout],
                                        text: gp
                                      },
                                      Tp = op.blocks.flatMap((op => "article" === pp.layout && "heading" === op.kind && 3 === op.level ? [{
                                        page: pp,
                                        anchor: op.anchor,
                                        title: op.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: Zp.title
                                      }] : []));
                                    return [Zp, ...Tp]
                                  })), ...Gz(pp)]
                                }))), cz);
                                if (!jp) return pp.filter((pp => "Page" === pp.kind));
                                const op = jp.split(/\s+/);
                                let gp = 0;
                                return pp.map((pp => ({
                                  entry: pp,
                                  score: wz(pp, jp, op)
                                }))).filter((pp => pp.score > 0)).sort(((pp, op) => op.score - pp.score)).filter((pp => !pp.entry.listedUnder || (gp++, gp <= Xz))).slice(0, mz).map((pp => pp.entry))
                              }), [jp]);
                            (0, Zp.useEffect)((() => {
                              Ip(0)
                            }), [jp]), (0, Zp.useEffect)((() => {
                              const pp = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === pp || void 0 === pp || pp.focus()
                              }
                            }), []), (0, Zp.useEffect)((() => {
                              var pp, op;
                              null === (pp = lp.current) || void 0 === pp || null === (op = pp.querySelector(".Active")) || void 0 === op || op.scrollIntoView({
                                block: "nearest"
                              })
                            }), [Bp]);
                            const Up = pp => {
                              Tp(Qp(op, pp.page, pp.anchor)), gp()
                            };
                            return (0, qp.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: pp => {
                                pp.target === pp.currentTarget && gp()
                              },
                              children: (0, qp.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: pp => {
                                  pp.target !== bp.current && pp.preventDefault()
                                },
                                onKeyDown: pp => {
                                  if ("Escape" === pp.key) gp();
                                  else if ("Tab" === pp.key) {
                                    var op;
                                    pp.preventDefault(), null === (op = bp.current) || void 0 === op || op.focus()
                                  }
                                },
                                children: [(0, qp.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, qp.jsx)(ip, {
                                    name: "magnifying-glass"
                                  }), (0, qp.jsx)("input", {
                                    ref: bp,
                                    autoFocus: !0,
                                    value: Op,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": Cp.length > 0 ? `DocsSearchResult-${Bp}` : void 0,
                                    onChange: pp => {
                                      ap(pp.target.value)
                                    },
                                    onKeyDown: pp => {
                                      if ("ArrowDown" === pp.key || "ArrowUp" === pp.key) {
                                        pp.preventDefault();
                                        const op = "ArrowDown" === pp.key ? 1 : -1;
                                        Ip((Bp + op + Cp.length) % Math.max(Cp.length, 1))
                                      } else "Enter" === pp.key && Cp[Bp] && Up(Cp[Bp])
                                    }
                                  }), (0, qp.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, qp.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: lp,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!jp && (0, qp.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), Cp.map(((pp, op) => {
                                    var gp;
                                    return (0, qp.jsxs)("li", {
                                      id: `DocsSearchResult-${op}`,
                                      role: "option",
                                      "aria-selected": op === Bp,
                                      className: zp()("DocsSearchResult", {
                                        Active: op === Bp
                                      }),
                                      onMouseMove: () => {
                                        Ip(op)
                                      },
                                      onClick: () => {
                                        Up(pp)
                                      },
                                      children: [(0, qp.jsx)(ip, {
                                        name: pp.page.icon
                                      }), (0, qp.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, qp.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, qp.jsx)(Hz, {
                                            text: pp.title,
                                            query: jp
                                          })
                                        }), pp.text && (0, qp.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, qp.jsx)(Hz, {
                                            text: Pz(pp.text, jp),
                                            query: jp
                                          })
                                        })]
                                      }), (0, qp.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === pp.kind ? "Page" : null !== (gp = pp.listedUnder) && void 0 !== gp ? gp : `${pp.kind} \xb7 ${pp.page.title}`
                                      })]
                                    }, `${pp.page.id}#${pp.anchor}`)
                                  })), jp && 0 === Cp.length && (0, qp.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Op, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function Yz(pp, op) {
                            if (op < 10) return `${pp.toFixed(1)}s`;
                            const gp = Math.floor(pp);
                            return `${Math.floor(gp/60)}:${String(gp%60).padStart(2,"0")}`
                          }

                          function xz() {
                            const pp = jZ((pp => pp.track)),
                              op = jZ((pp => pp.volume)),
                              [gp, Tp] = (0, Zp.useState)(0),
                              Op = (0, Zp.useRef)(TZ);
                            if ((0, Zp.useEffect)((() => {
                                if (!pp) return;
                                if (Tp(UZ()), "playing" !== pp.status) return;
                                let op = 0;
                                const gp = () => {
                                  Tp(UZ()), op = requestAnimationFrame(gp)
                                };
                                return op = requestAnimationFrame(gp), () => {
                                  cancelAnimationFrame(op)
                                }
                              }), [pp]), !pp) return null;
                            const Dp = "paused" !== pp.status,
                              ap = Math.min(gp, pp.duration);
                            return (0, qp.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, qp.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, qp.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": Dp ? `Pause ${pp.name}` : `Play ${pp.name}`,
                                  onClick: iZ,
                                  children: (0, qp.jsx)(ip, {
                                    name: Dp ? "pause" : "play"
                                  })
                                }), (0, qp.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, qp.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, qp.jsx)("code", {
                                      children: pp.name
                                    }), (0, qp.jsx)("span", {
                                      children: pp.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, qp.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, qp.jsx)("span", {
                                      children: Yz(ap, pp.duration)
                                    }), (0, qp.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: pp.duration || 1,
                                      step: .01,
                                      value: ap,
                                      disabled: 0 === pp.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${Yz(ap,pp.duration)} of ${Yz(pp.duration,pp.duration)}`,
                                      onChange: pp => {
                                        const op = Number(pp.target.value);
                                        ! function(pp) {
                                          var op;
                                          BZ = pp, null === (op = DZ) || void 0 === op || op.seek(pp)
                                        }(op), Tp(op)
                                      }
                                    }), (0, qp.jsx)("span", {
                                      children: pp.duration > 0 ? Yz(pp.duration, pp.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, qp.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, qp.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === op ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === op ? rZ(Op.current) : (Op.current = op, rZ(0))
                                    },
                                    children: (0, qp.jsx)(ip, {
                                      name: "volume",
                                      className: zp()({
                                        Muted: 0 === op
                                      })
                                    })
                                  }), (0, qp.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: op,
                                    "aria-label": "Volume",
                                    onChange: pp => {
                                      rZ(Number(pp.target.value))
                                    }
                                  })]
                                }), (0, qp.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var op;
                                    null === (op = document.querySelector(`[data-docs-track="${CSS.escape(zZ(pp.name,pp.isSong))}"]`)) || void 0 === op || op.focus(), dZ()
                                  },
                                  children: (0, qp.jsx)(ip, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var Qz = gp(33);
                          const Ez = "docsTheme",
                            hz = window.matchMedia("(prefers-color-scheme: light)");

                          function tz(pp) {
                            let {
                              theme: op,
                              onChange: gp
                            } = pp;
                            const Zp = "dark" === op ? "light" : "dark";
                            return (0, qp.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${Zp} theme`,
                              title: `Switch to ${Zp} theme`,
                              onClick: () => {
                                gp(Zp)
                              },
                              children: (0, qp.jsx)(ip, {
                                name: "dark" === op ? "moon" : "sun"
                              })
                            })
                          }
                          const ez = "https://github.com/Bloxdy/code-api",
                            fz = "https://discord.gg/playbloxd",
                            Kz = 180,
                            Nz = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function pO(pp) {
                            let {
                              basePath: op,
                              activePageId: gp,
                              onNavigate: Zp
                            } = pp;
                            return (0, qp.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: cp.map((pp => (0, qp.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, qp.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: pp.title
                                }), pp.pageIds.map((pp => {
                                  var Tp;
                                  const Dp = Gp(pp);
                                  return (0, qp.jsxs)(Op.c, {
                                    to: Qp(op, Dp),
                                    className: zp()("DocsNavLink", {
                                      Active: Dp.id === gp
                                    }),
                                    "aria-current": Dp.id === gp ? "page" : void 0,
                                    onClick: Zp,
                                    children: [(0, qp.jsx)(ip, {
                                      name: Dp.icon
                                    }), (0, qp.jsx)("span", {
                                      children: null !== (Tp = Dp.navTitle) && void 0 !== Tp ? Tp : Dp.title
                                    })]
                                  }, Dp.id)
                                }))]
                              }, pp.title)))
                            })
                          }

                          function oO(pp) {
                            let {
                              basePath: op,
                              pageId: gp
                            } = pp;
                            const Zp = cp.flatMap((pp => pp.pageIds)),
                              Tp = Zp.indexOf(gp),
                              zp = Tp > 0 ? Gp(Zp[Tp - 1]) : null,
                              Dp = Tp < Zp.length - 1 ? Gp(Zp[Tp + 1]) : null;
                            return (0, qp.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [zp ? (0, qp.jsxs)(Op.c, {
                                className: "DocsPagerLink Previous",
                                to: Qp(op, zp),
                                children: [(0, qp.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, qp.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: zp.title
                                })]
                              }) : (0, qp.jsx)("span", {}), Dp && (0, qp.jsxs)(Op.c, {
                                className: "DocsPagerLink Next",
                                to: Qp(op, Dp),
                                children: [(0, qp.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, qp.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Dp.title
                                })]
                              })]
                            })
                          }

                          function gO(pp) {
                            let {
                              basePath: op,
                              embedded: gp = !1
                            } = pp;
                            const {
                              pageSlug: Tp = ""
                            } = (0, Dp.x)(), Bp = (0, Dp.r)(), Ip = (0, Dp.s)(), lp = (bp = Tp, Wp.find((pp => pp.slug === bp)));
                            var bp;
                            const [jp, Cp] = function() {
                              const [pp, op] = (0, Zp.useState)((() => {
                                const pp = Qz.j.getItem(Ez);
                                return "dark" === pp || "light" === pp ? pp : null
                              })), [gp, Tp] = (0, Zp.useState)(hz.matches ? "light" : "dark");
                              return (0, Zp.useEffect)((() => {
                                const pp = () => {
                                  Tp(hz.matches ? "light" : "dark")
                                };
                                return hz.addEventListener("change", pp), () => {
                                  hz.removeEventListener("change", pp)
                                }
                              }), []), [null !== pp && void 0 !== pp ? pp : gp, pp => {
                                Qz.j.setItem(Ez, pp), op(pp)
                              }]
                            }(), [Up, rp] = (0, Zp.useState)(null), [dp, Vp] = (0, Zp.useState)(!1), [vp, Sp] = (0, Zp.useState)(!1), [Rp, Ap] = (0, Zp.useState)([]), yp = function(pp, op) {
                              const [gp, Tp] = (0, Zp.useState)("");
                              return (0, Zp.useEffect)((() => {
                                if (!op) return;
                                let gp = 0;
                                const Zp = () => {
                                    var Zp, zp;
                                    gp = 0;
                                    const Op = op.getBoundingClientRect().top + Kz;
                                    let Dp = null !== (Zp = null === (zp = pp[0]) || void 0 === zp ? void 0 : zp.anchor) && void 0 !== Zp ? Zp : "";
                                    for (const op of pp) {
                                      const pp = document.getElementById(op.anchor);
                                      pp && pp.getBoundingClientRect().top <= Op && (Dp = op.anchor)
                                    }
                                    op.scrollTop + op.clientHeight >= op.scrollHeight - 2 && op.scrollTop > 0 && pp.length > 0 && (Dp = pp[pp.length - 1].anchor), Tp(Dp)
                                  },
                                  zp = () => {
                                    gp || (gp = requestAnimationFrame(Zp))
                                  };
                                return Zp(), op.addEventListener("scroll", zp, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(gp), op.removeEventListener("scroll", zp)
                                }
                              }), [pp, op]), gp
                            }(Rp, Up), sp = "" === Tp && Bp.hash ? function(pp) {
                              const op = (0, Fp.u)(pp);
                              if (Hp(Gp("welcome"), op)) return null;
                              const gp = Object.hasOwn(xp, op) ? xp[op] : null;
                              if (gp) return {
                                page: Gp(gp.pageId),
                                anchor: gp.anchor
                              };
                              const Zp = Gp("readme");
                              return Hp(Zp, op) ? {
                                page: Zp,
                                anchor: op
                              } : Yp(`#${op}`)
                            }(Bp.hash) : null;
                            (0, Zp.useEffect)((() => (ap.b.set({
                              musicOnFromPage: !1
                            }), () => {
                              ap.b.set({
                                musicOnFromPage: !0
                              }), dZ()
                            })), []), (0, Zp.useEffect)((() => {
                              const pp = pp => {
                                const op = pp.target;
                                if (op.closest(".DocsTextDialog")) return;
                                const gp = op.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(op.tagName);
                                "k" === pp.key && (pp.metaKey || pp.ctrlKey) || "/" === pp.key && !gp ? (pp.preventDefault(), Sp(!0)) : "Escape" === pp.key && Vp(!1)
                              };
                              return window.addEventListener("keydown", pp), () => {
                                window.removeEventListener("keydown", pp)
                              }
                            }), []);
                            const Jp = (0, Zp.useRef)(null);
                            (0, Zp.useLayoutEffect)((() => {
                              var pp, op;
                              if (!Up) return;
                              const gp = Jp.current === Bp.pathname;
                              Jp.current = Bp.pathname;
                              const Zp = (0, Fp.u)(Bp.hash),
                                Tp = Zp ? document.getElementById(Zp) : null;
                              if (null === (pp = Up.querySelector(".DocsTargeted")) || void 0 === pp || pp.classList.remove("DocsTargeted"), null === Tp || void 0 === Tp || null === (op = Tp.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === op || op.classList.add("DocsTargeted"), Tp) {
                                var zp;
                                const pp = Tp.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (zp = Tp.closest(".DocsChangelogEntry")) && void 0 !== zp ? zp : Tp).scrollIntoView({
                                  block: pp ? "center" : "start",
                                  behavior: gp ? "smooth" : "auto"
                                })
                              } else gp || Up.scrollTo({
                                top: 0
                              })
                            }), [Up, Bp.pathname, Bp.hash, Bp.key]);
                            const Lp = (0, Zp.useCallback)((() => {
                                Vp(!1)
                              }), []),
                              kp = (0, Zp.useCallback)((pp => {
                                Ip({
                                  hash: pp
                                })
                              }), [Ip]);
                            if (sp) return (0, qp.jsx)(Dp.c, {
                              replace: !0,
                              to: Qp(op, sp.page, sp.anchor)
                            });
                            if (!lp) return (0, qp.jsx)(Dp.c, {
                              replace: !0,
                              to: op
                            });
                            const Mp = gp ? "div" : "main";
                            return (0, qp.jsx)(io.Provider, {
                              value: op,
                              children: (0, qp.jsx)(Uo.Provider, {
                                value: Up,
                                children: (0, qp.jsxs)("div", {
                                  ref: rp,
                                  className: zp()("DocsSite", {
                                    Embedded: gp,
                                    NavOpen: dp
                                  }),
                                  "data-theme": jp,
                                  children: [(0, qp.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, qp.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": dp ? "Close menu" : "Open menu",
                                      "aria-expanded": dp,
                                      onClick: () => {
                                        Vp(!dp)
                                      },
                                      children: (0, qp.jsx)(ip, {
                                        name: dp ? "cross" : "menu"
                                      })
                                    }), (0, qp.jsxs)(Op.c, {
                                      to: op,
                                      className: "DocsBrand",
                                      children: [(0, qp.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, qp.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, qp.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, qp.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        Sp(!0)
                                      },
                                      children: [(0, qp.jsx)(ip, {
                                        name: "magnifying-glass"
                                      }), (0, qp.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, qp.jsxs)("kbd", {
                                        children: [Nz ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, qp.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, qp.jsxs)("a", {
                                        href: fz,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, qp.jsx)(ip, {
                                          name: "discord"
                                        }), (0, qp.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, qp.jsxs)("a", {
                                        href: ez,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, qp.jsx)(ip, {
                                          name: "external-link"
                                        }), (0, qp.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !gp && (0, qp.jsxs)(Op.c, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, qp.jsx)(ip, {
                                          name: "play"
                                        }), (0, qp.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, qp.jsx)(tz, {
                                        theme: jp,
                                        onChange: Cp
                                      })]
                                    })]
                                  }), (0, qp.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, qp.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, qp.jsx)(pO, {
                                        basePath: op,
                                        activePageId: lp.id,
                                        onNavigate: Lp
                                      })
                                    }), (0, qp.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: Lp
                                    }), (0, qp.jsxs)(Mp, {
                                      className: "DocsMain",
                                      children: [(0, qp.jsx)(Az, {
                                        page: lp,
                                        onTocChange: Ap
                                      }, lp.id), (0, qp.jsx)(oO, {
                                        basePath: op,
                                        pageId: lp.id
                                      })]
                                    }), (0, qp.jsx)("aside", {
                                      className: zp()("DocsToc", {
                                        Timeline: "changelog" === lp.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, qp.jsx)(Lz, {
                                        isChangelog: "changelog" === lp.layout,
                                        toc: Rp,
                                        activeAnchor: yp,
                                        onNavigate: kp
                                      })
                                    })]
                                  }), (0, qp.jsx)(xz, {}), vp && (0, qp.jsx)(uz, {
                                    basePath: op,
                                    onClose: () => {
                                      Sp(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7497: (pp, op, gp) => {
                          gp.d(op, {
                            c: () => Ip,
                            f: () => lp
                          });
                          var Zp = gp(7501),
                            Tp = gp(18);
                          const zp = .25,
                            Op = .85,
                            Dp = .02,
                            ap = .01;

                          function Bp(pp, op, gp, Zp, Tp, zp, Dp) {
                            const {
                              waveform: ap,
                              pitchHz: Bp,
                              attackMs: Ip,
                              releaseMs: lp,
                              lowpassHz: bp
                            } = gp, jp = Tp + Zp.durationMs / 1e3, qp = Bp * 2 ** (Zp.semitones / 12), Cp = pp.createOscillator();
                            Cp.type = ap, Cp.frequency.setValueAtTime(qp, Tp), Cp.frequency.exponentialRampToValueAtTime(qp * 2 ** (Zp.glideSemitones / 12), jp);
                            const ip = Tp + Math.min(Ip, Zp.durationMs) / 1e3,
                              Up = pp.createGain();
                            Up.gain.setValueAtTime(0, Tp), Up.gain.linearRampToValueAtTime(zp, ip), Up.gain.linearRampToValueAtTime(zp * Op, Math.max(ip, jp - lp / 1e3)), Up.gain.linearRampToValueAtTime(0, jp);
                            const rp = [Cp];
                            if (null !== bp) {
                              const op = pp.createBiquadFilter();
                              op.type = "lowpass", op.frequency.value = bp, rp.push(op)
                            }
                            rp.push(Up, op);
                            for (let Op = 1; Op < rp.length; Op++) rp[Op - 1].connect(rp[Op]);
                            return Cp.onended = () => {
                              for (const pp of rp.slice(0, -1)) pp.disconnect();
                              Dp()
                            }, Cp.start(Tp), Cp.stop(jp), Cp
                          }

                          function Ip(pp, op, gp, Zp, Tp, Op) {
                            if (0 === Zp.length) return Op(), () => {};
                            const Ip = zp * gp.volume * Tp,
                              lp = pp.createGain();
                            lp.connect(op);
                            const bp = pp.currentTime + Dp,
                              jp = new Set;
                            for (const zp of Zp) {
                              const op = Bp(pp, lp, gp, zp, bp + zp.atMs / 1e3, Ip * zp.level, (() => {
                                jp.delete(op), 0 === jp.size && (lp.disconnect(), Op())
                              }));
                              jp.add(op)
                            }
                            return () => {
                              const op = pp.currentTime;
                              lp.gain.setTargetAtTime(0, op, ap);
                              for (const pp of jp) try {
                                pp.stop(op + 5 * ap)
                              } catch {}
                            }
                          }

                          function lp(pp, op) {
                            var gp;
                            const zp = Zp.Howler.ctx,
                              Op = Zp.Howler.masterGain;
                            if (!zp || !Op || !Tp.b.get("soundOnFromAd")) return () => {};
                            const Dp = Zp.Howler;
                            return null === (gp = Dp._autoResume) || void 0 === gp || gp.call(Dp), Ip(zp, Op, pp, op, Tp.b.get("soundVolume"), (() => {
                              var pp;
                              null === (pp = Dp._autoSuspend) || void 0 === pp || pp.call(Dp)
                            }))
                          }
                        }, 7453: (pp, op, gp) => {
                          gp.d(op, {
                            e: () => Dp,
                            i: () => Tp,
                            k: () => ap,
                            m: () => Op,
                            p: () => zp
                          });
                          var Zp = gp(7449);
                          const Tp = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            zp = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            Op = `${Zp.j} lists every page of the Bloxd Code API docs.`;

                          function Dp(pp, op) {
                            return `${pp.url}${encodeURIComponent(op.toWellFormed())}`
                          }

                          function ap(pp) {
                            const op = Dp(Tp, pp);
                            return op.length <= 3e4 ? {
                              url: op,
                              sendsPrompt: !0
                            } : {
                              url: new URL(Tp.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7501: (pp, op, gp) => {
                          gp.r(op), gp.d(op, {
                            Howl: () => Tp.Howl,
                            Howler: () => Tp.Howler,
                            howlerOutput: () => ap,
                            howlerResumed: () => Rp,
                            musicOutput: () => Vp,
                            readyAudioContext: () => Ap,
                            resumeHowler: () => Sp,
                            whenAudioOutput: () => ip
                          });
                          var Zp, Tp = gp(7509),
                            zp = gp(6194),
                            Op = gp(6865);
                          const Dp = Tp.Howler,
                            ap = Dp;

                          function Bp() {
                            var pp, op;
                            if (Dp.ctx || !Dp.usingWebAudio || "undefined" === typeof AudioContext || !(0, Op.m)()) return;
                            const gp = navigator.audioSession;
                            let Zp;
                            "auto" === (null === gp || void 0 === gp ? void 0 : gp.type) && (gp.type = "ambient");
                            try {
                              Zp = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const Tp = Zp.createGain();
                            Tp.gain.setValueAtTime(Dp._muted ? 0 : null !== (pp = Dp._volume) && void 0 !== pp ? pp : 1, Zp.currentTime), Tp.connect(Zp.destination), Dp.ctx = Zp, Dp.masterGain = Tp, null === (op = Dp._setup) || void 0 === op || op.call(Dp)
                          }
                          Dp._mobileUnloaded = !0;
                          const Ip = Dp.volume.bind(Tp.Howler);
                          Dp.volume = function() {
                            return Bp(), Ip(...arguments)
                          };
                          const lp = Dp.mute.bind(Tp.Howler);
                          Dp.mute = pp => (Bp(), lp(pp));
                          const bp = Tp.Howl.prototype,
                            jp = bp.init;
                          bp.init = function(pp) {
                            return Bp(), jp.call(this, pp)
                          };
                          let qp = [];
                          const Cp = Dp._setup;

                          function ip(pp) {
                            Dp.ctx && Dp.masterGain ? pp() : qp.push(pp)
                          }

                          function Up() {
                            for (; Dp._html5AudioPool.length < Dp.html5PoolSize;) {
                              const pp = new Audio;
                              pp._unlocked = !0, Dp._releaseHtml5Audio(pp)
                            }
                            for (const op of Dp._howls)
                              if (!op._webAudio)
                                for (const gp of op._getSoundIds()) {
                                  var pp;
                                  const Zp = null === (pp = op._soundById(gp)) || void 0 === pp ? void 0 : pp._node;
                                  Zp && !Zp._unlocked && (Zp._unlocked = !0, Zp.load())
                                }
                          }
                          Dp._setup = function() {
                            if (null === Cp || void 0 === Cp || Cp.call(this), Dp.ctx && Dp.masterGain && qp.length > 0) {
                              const op = qp;
                              qp = [];
                              for (const gp of op) try {
                                gp()
                              } catch (pp) {
                                console.error("Audio output waiter failed", pp)
                              }
                            }
                          }, (0, Op.m)() && (Dp._unlockAudio = () => {
                            const pp = Dp.ctx;
                            if (Dp._audioUnlocked || !pp) return;
                            Dp.autoUnlock = !1;
                            const op = pp.createBuffer(1, 1, 22050);
                            Dp._scratchBuffer = op;
                            const gp = new AbortController;
                            let Zp = "afterPaint";
                            const Tp = () => {
                                var Zp;
                                if (Dp._audioUnlocked) return;
                                null === (Zp = Dp._autoResume) || void 0 === Zp || Zp.call(Dp);
                                const Tp = pp.createBufferSource();
                                Tp.buffer = op, Tp.connect(pp.destination), Tp.start(0), pp.resume().catch((() => {})), Tp.onended = () => {
                                  Tp.disconnect(0), Dp._audioUnlocked = !0, gp.abort();
                                  for (const pp of Dp._howls) pp._emit("unlock")
                                }
                              },
                              ap = () => {
                                Up(), Tp()
                              },
                              Bp = op => {
                                if (Up(), "inTap" === Zp) {
                                  if ("running" === pp.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Tp()
                                } else "afterPaint" === Zp && (Zp = "queued", (0, zp.c)(op.timeStamp, (() => {
                                  Zp = "inTap", Tp()
                                })))
                              };
                            for (const zp of ["touchstart", "touchend"]) document.addEventListener(zp, ap, {
                              capture: !0,
                              signal: gp.signal
                            });
                            for (const zp of Op.c) document.addEventListener(zp, Bp, {
                              capture: !0,
                              signal: gp.signal
                            })
                          });
                          let rp = 0;
                          const dp = null === (Zp = Dp._autoSuspend) || void 0 === Zp ? void 0 : Zp.bind(Tp.Howler);

                          function Vp() {
                            Ap();
                            const {
                              ctx: pp,
                              masterGain: op
                            } = Dp;
                            return pp && op ? {
                              ctx: pp,
                              destination: op,
                              holdAwake: pp => {
                                var op, gp;
                                (rp += pp ? 1 : -1, pp) ? null === (op = Dp._autoResume) || void 0 === op || op.call(Dp): null === (gp = Dp._autoSuspend) || void 0 === gp || gp.call(Dp)
                              },
                              sleep: () => {
                                var op;
                                if (rp > 0 || "suspending" === Dp.state || "running" !== pp.state) return;
                                vp(), null === (op = Dp._autoSuspend) || void 0 === op || op.call(Dp);
                                const gp = Dp._suspendTimer;
                                if (null === gp || void 0 === gp) return;
                                clearTimeout(gp), Dp._suspendTimer = null, Dp.state = "suspending";
                                const Zp = () => {
                                  var pp, op;
                                  (Dp.state = "suspended", Dp._resumeAfterSuspend) && (delete Dp._resumeAfterSuspend, null === (pp = Dp._autoResume) || void 0 === pp || pp.call(Dp), null === (op = Dp._autoSuspend) || void 0 === op || op.call(Dp))
                                };
                                pp.suspend().then(Zp, Zp)
                              },
                              wake: Sp
                            } : null
                          }

                          function vp() {
                            Dp._suspendTimer && (clearTimeout(Dp._suspendTimer), Dp._suspendTimer = null)
                          }

                          function Sp() {
                            const pp = Dp.ctx;
                            if (pp && "running" !== pp.state) {
                              if ("suspending" === Dp.state) return Dp._resumeAfterSuspend = !0, void pp.resume().catch((() => {}));
                              vp(), pp.resume().then(Fp, (() => {}))
                            }
                          }

                          function Rp() {
                            "suspending" !== Dp.state ? Fp() : Dp._resumeAfterSuspend = !0
                          }

                          function Fp() {
                            var pp;
                            Dp.state = "running";
                            for (const op of Dp._howls) op._emit("resume");
                            null === (pp = Dp._autoSuspend) || void 0 === pp || pp.call(Dp)
                          }

                          function Ap() {
                            var pp;
                            (Dp.volume(), Dp.ctx && Dp.autoUnlock) && (null === (pp = Dp._unlockAudio) || void 0 === pp || pp.call(Dp))
                          }
                          dp && (Dp._autoSuspend = () => rp > 0 ? Tp.Howler : dp()), Promise.all([gp.e(241), gp.e(240)]).then((() => gp(12314))).catch((pp => {
                            console.error("Button click sound failed to load", pp)
                          }))
                        }, 7407: (pp, op, gp) => {
                          gp.d(op, {
                            D: () => sp,
                            H: () => Jp,
                            I: () => rp,
                            K: () => Op,
                            L: () => Dp,
                            M: () => Ap,
                            c: () => Fp,
                            e: () => Vp,
                            g: () => kp,
                            k: () => Lp,
                            m: () => Up,
                            q: () => Sp,
                            r: () => dp,
                            v: () => vp,
                            z: () => yp
                          });
                          var Zp = gp(7411);
                          const Tp = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let zp = Tp;

                          function Op(pp) {
                            zp = null !== pp && void 0 !== pp ? pp : Tp
                          }

                          function Dp() {
                            return zp
                          }
                          const ap = new Set,
                            Bp = new Set;
                          let Ip = -1;
                          const lp = new Set,
                            bp = new Set;
                          let jp = 0,
                            qp = 0;
                          const Cp = new Set,
                            ip = new Set;

                          function Up(pp) {
                            return ap.add(pp), () => {
                              ap.delete(pp)
                            }
                          }

                          function rp(pp, op) {
                            for (const Zp of ap) try {
                              Zp(pp)
                            } catch (gp) {
                              op(gp)
                            }
                          }

                          function dp(pp) {
                            return Bp.add(pp), () => {
                              Bp.delete(pp)
                            }
                          }

                          function Vp(pp, op) {
                            const gp = Ip < 0 ? 0 : pp - Ip;
                            Ip = pp;
                            for (const Tp of Bp) try {
                              Tp(gp)
                            } catch (Zp) {
                              op(Zp)
                            }
                          }

                          function vp(pp) {
                            return lp.add(pp), () => {
                              lp.delete(pp)
                            }
                          }

                          function Sp(pp) {
                            return bp.add(pp), () => {
                              bp.delete(pp)
                            }
                          }
                          let Rp = 0;

                          function Fp(pp) {
                            Rp += pp
                          }

                          function Ap() {
                            const pp = Rp;
                            return Rp = 0, pp
                          }

                          function yp(pp) {
                            return Cp.add(pp), () => {
                              Cp.delete(pp)
                            }
                          }

                          function sp(pp) {
                            return ip.add(pp), () => {
                              ip.delete(pp)
                            }
                          }

                          function Jp() {
                            jp = 0, qp = 0, Ip = -1
                          }

                          function Lp(pp, op) {
                            if ("paced" === pp) return qp += op, null;
                            if ("drawn" !== pp && "skipped" !== pp) return null;
                            const gp = op + qp;
                            return qp = 0, gp
                          }

                          function kp(pp, op, gp, Tp) {
                            const zp = (0, Zp.d)(op),
                              Op = pp > 0 ? performance.now() : 0;
                            for (let Zp = 0; Zp < pp; Zp++)
                              for (const pp of Cp) try {
                                pp()
                              } catch (Dp) {
                                Tp(Dp)
                              }
                            if (pp > 0 && Fp(performance.now() - Op), null !== gp) {
                              for (const pp of lp) try {
                                pp(gp)
                              } catch (Dp) {
                                Tp(Dp)
                              }
                              jp += gp
                            }
                            if ("drawn" === op) {
                              const pp = jp;
                              jp = 0;
                              for (const op of bp) try {
                                op(pp)
                              } catch (Dp) {
                                Tp(Dp)
                              }
                            }
                            for (const Zp of ip) try {
                              Zp(pp, zp)
                            } catch (Dp) {
                              Tp(Dp)
                            }
                          }
                        }, 7427: (pp, op, gp) => {
                          gp.d(op, {
                            b: () => ap,
                            e: () => zp,
                            f: () => Dp
                          });
                          var Zp = gp(4213),
                            Tp = gp(7435);

                          function zp(pp) {
                            let {
                              action: op,
                              flags: gp
                            } = pp;
                            return "mid-fire" === op && 0 !== (gp & Zp.c.AltLeftClick)
                          }
                          const Op = new Set;

                          function Dp(pp) {
                            return Op.add(pp), () => {
                              Op.delete(pp)
                            }
                          }

                          function ap(pp) {
                            const op = Tp.c[255 & pp];
                            if (void 0 === op) return;
                            const gp = pp >>> 8 & 255,
                              zp = {
                                action: op,
                                down: 0 !== (gp & Zp.c.Down),
                                flags: gp,
                                press: pp >>> 16
                              };
                            for (const Zp of Op) Zp(zp)
                          }
                        }, 7435: (pp, op, gp) => {
                          gp.d(op, {
                            c: () => Tp,
                            f: () => zp,
                            h: () => Op,
                            i: () => Zp,
                            k: () => Dp
                          });
                          const Zp = {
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
                            Tp = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            zp = {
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
                            Op = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            Dp = [16]
                        }, 7443: (pp, op, gp) => {
                          gp.d(op, {
                            d: () => Dp,
                            g: () => Op,
                            k: () => Bp
                          });
                          var Zp = gp(4213),
                            Tp = gp(4220);
                          const zp = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function Op(pp) {
                            return pp instanceof HTMLElement && (!!(pp.isContentEditable || pp instanceof HTMLTextAreaElement || pp instanceof HTMLSelectElement) || pp instanceof HTMLInputElement && !zp.has(pp.type))
                          }

                          function Dp(pp) {
                            let op = null;
                            const gp = gp => {
                                const Tp = Op(gp);
                                Tp !== op && (op = Tp, pp(Zp.f.UiCapture, Zp.q.Keyboard, 0, 0, Tp ? Zp.q.Keyboard : 0))
                              },
                              Tp = pp => {
                                gp(pp.target)
                              },
                              zp = pp => {
                                gp(pp.relatedTarget)
                              },
                              Dp = () => {
                                gp(document.activeElement)
                              },
                              ap = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", Tp, ap), document.addEventListener("focusout", zp, ap), document.addEventListener("keydown", Dp, ap), gp(document.activeElement), () => {
                              document.removeEventListener("focusin", Tp, ap), document.removeEventListener("focusout", zp, ap), document.removeEventListener("keydown", Dp, ap)
                            }
                          }
                          const ap = new Map;

                          function Bp(pp, op) {
                            var gp;
                            let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            ap.set(Zp, (null !== (gp = ap.get(Zp)) && void 0 !== gp ? gp : 0) & ~pp | op & pp);
                            let zp = 0;
                            for (const Tp of ap.values()) zp |= Tp;
                            return (0, Tp.B)(pp, zp & pp)
                          }
                        }, 7389: (pp, op, gp) => {
                          gp.d(op, {
                            A: () => qp,
                            E: () => jp,
                            F: () => bp,
                            e: () => Zp,
                            h: () => Op,
                            k: () => ip,
                            n: () => Cp,
                            r: () => Dp,
                            u: () => Tp,
                            w: () => zp
                          });
                          const Zp = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function Tp(pp) {
                            try {
                              return decodeURIComponent(pp.slice(1))
                            } catch {
                              return pp.slice(1)
                            }
                          }

                          function zp(pp) {
                            return pp.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const Op = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${Zp.source}`, "g");

                          function Dp(pp, op) {
                            return 2 === pp.length ? op.replace(/^ (.*) $/, "$1") : op
                          }

                          function ap(pp) {
                            return "" === pp.trim()
                          }

                          function Bp(pp) {
                            const op = [];
                            for (const gp of pp.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) op.length > 0 && op[op.length - 1].endsWith("\\") ? op[op.length - 1] += `|${gp}` : op.push(gp);
                            return op.map((pp => pp.trim().replaceAll("\\|", "|")))
                          }
                          const Ip = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function lp(pp) {
                            const op = [],
                              gp = [{
                                indent: -1,
                                items: op
                              }];
                            let Zp = null;
                            for (const Tp of pp) {
                              const pp = Tp.match(Ip);
                              if (!pp) {
                                Zp && (Zp.text += ` ${Tp.trim()}`);
                                continue
                              }
                              const op = pp[1].replace(/\t/g, "  ").length;
                              for (; op <= gp[gp.length - 1].indent;) gp.pop();
                              Zp = {
                                text: pp[3].trim(),
                                children: []
                              }, gp[gp.length - 1].items.push(Zp), gp.push({
                                indent: op,
                                items: Zp.children
                              })
                            }
                            return op
                          }

                          function bp(pp) {
                            const op = pp.replace(/\r\n/g, "\n").split("\n"),
                              gp = [];
                            let Zp = 0;
                            for (; Zp < op.length;) {
                              const pp = op[Zp];
                              if (ap(pp)) {
                                Zp++;
                                continue
                              }
                              const Tp = pp.match(/^\s*```\s*(\w*)\s*$/);
                              if (Tp) {
                                const pp = [];
                                for (Zp++; Zp < op.length && !/^\s*```\s*$/.test(op[Zp]);) pp.push(op[Zp]), Zp++;
                                Zp++, gp.push({
                                  kind: "code",
                                  lang: Tp[1] || "text",
                                  code: pp.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const Op = pp.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (Op) {
                                const pp = Op[2].trim();
                                gp.push({
                                  kind: "heading",
                                  level: Op[1].length,
                                  text: pp,
                                  anchor: zp(pp)
                                }), Zp++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(pp)) {
                                gp.push({
                                  kind: "rule"
                                }), Zp++;
                                continue
                              }
                              if (pp.trim().startsWith("|") && Zp + 1 < op.length && /^\s*\|[\s:|-]+\|\s*$/.test(op[Zp + 1])) {
                                const Tp = Bp(pp),
                                  zp = [];
                                for (Zp += 2; Zp < op.length && op[Zp].trim().startsWith("|");) zp.push(Bp(op[Zp])), Zp++;
                                gp.push({
                                  kind: "table",
                                  header: Tp,
                                  rows: zp
                                });
                                continue
                              }
                              if (pp.startsWith(">")) {
                                const pp = [];
                                for (; Zp < op.length && op[Zp].startsWith(">");) pp.push(op[Zp].replace(/^>\s?/, "")), Zp++;
                                gp.push({
                                  kind: "quote",
                                  blocks: bp(pp.join("\n"))
                                });
                                continue
                              }
                              if (Ip.test(pp)) {
                                const Tp = [],
                                  zp = /^\s*\d+\./.test(pp);
                                for (; Zp < op.length && !ap(op[Zp]) && (Ip.test(op[Zp]) || /^\s+\S/.test(op[Zp]));) Tp.push(op[Zp]), Zp++;
                                gp.push({
                                  kind: "list",
                                  ordered: zp,
                                  items: lp(Tp)
                                });
                                continue
                              }
                              const Dp = [];
                              for (; Zp < op.length && !ap(op[Zp]) && !/^\s*```/.test(op[Zp]) && !/^#{1,6}\s/.test(op[Zp]) && !op[Zp].startsWith(">") && !Ip.test(op[Zp]) && (!op[Zp].trim().startsWith("|") || 0 !== Dp.length);) Dp.push(op[Zp].trim()), Zp++;
                              0 === Dp.length && (Dp.push(op[Zp].trim()), Zp++), gp.push({
                                kind: "paragraph",
                                text: Dp.join(" ")
                              })
                            }
                            return gp
                          }

                          function jp(pp) {
                            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const gp = bp(pp);
                            let Zp = "";
                            const Tp = [],
                              zp = [],
                              Op = new Map;
                            for (const Bp of gp) {
                              if ("heading" === Bp.kind) {
                                var Dp;
                                const pp = (null !== (Dp = Op.get(Bp.anchor)) && void 0 !== Dp ? Dp : 0) + 1;
                                Op.set(Bp.anchor, pp), pp > 1 && (Bp.anchor = `${Bp.anchor}-${pp}`)
                              }
                              if ("heading" === Bp.kind && 1 === Bp.level && !Zp) {
                                Zp = Bp.text;
                                continue
                              }
                              if ("heading" === Bp.kind && Bp.level <= op) {
                                zp.push({
                                  heading: Bp,
                                  blocks: []
                                });
                                continue
                              }
                              const pp = zp.at(-1);
                              pp ? pp.blocks.push(Bp) : Tp.push(Bp)
                            }
                            const ap = pp => {
                              for (;
                                "rule" === (null === (op = pp.at(-1)) || void 0 === op ? void 0 : op.kind);) {
                                var op;
                                pp.pop()
                              }
                            };
                            ap(Tp);
                            for (const Bp of zp) ap(Bp.blocks);
                            return {
                              title: Zp,
                              intro: Tp,
                              sections: zp
                            }
                          }

                          function qp(pp) {
                            return [{
                              heading: null,
                              blocks: pp.intro
                            }, ...pp.sections.map((pp => ({
                              heading: pp.heading,
                              blocks: pp.blocks
                            })))]
                          }

                          function Cp(pp) {
                            return pp.flatMap((pp => "code" === pp.kind ? [pp] : "quote" === pp.kind ? Cp(pp.blocks) : []))
                          }

                          function ip(pp) {
                            switch (pp.kind) {
                              case "heading":
                              case "paragraph":
                                return pp.text;
                              case "code":
                                return pp.code;
                              case "table":
                                return [pp.header, ...pp.rows].map((pp => pp.join(" "))).join(" ");
                              case "list": {
                                const op = pp => pp.map((pp => `${pp.text} ${op(pp.children)}`)).join(" ");
                                return op(pp.items)
                              }
                              case "quote":
                                return pp.blocks.map(ip).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 7449: (pp, op, gp) => {
                          gp.d(op, {
                            c: () => Tp,
                            e: () => ap,
                            h: () => zp,
                            j: () => Op,
                            k: () => Dp,
                            m: () => ip,
                            o: () => Ip,
                            s: () => lp,
                            t: () => Cp,
                            w: () => jp
                          });
                          var Zp = gp(821);
                          const Tp = 24e3,
                            zp = "/docs/llms.txt",
                            Op = `${Zp.b}${zp}`,
                            Dp = "/llms.txt",
                            ap = "/docs/llms-full.txt";

                          function Bp(pp) {
                            return pp || "index"
                          }

                          function Ip(pp) {
                            return `/docs/${Bp(pp)}.md`
                          }

                          function lp(pp, op) {
                            return `/docs/${Bp(pp)}/${op+1}.md`
                          }
                          const bp = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function jp(pp) {
                            const op = bp.exec(pp);
                            return null === op ? null : {
                              name: op[1],
                              part: void 0 === op[2] ? null : Number(op[2])
                            }
                          }
                          const qp = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function Cp(pp) {
                            const op = qp.exec(pp);
                            if (null === op) return null;
                            const [, gp = "", Zp] = op;
                            return void 0 === Zp ? Ip(gp) : lp(gp, Number(Zp) - 1)
                          }

                          function ip(pp) {
                            return `/docsHtml/${Bp(pp)}.html`
                          }
                        }, 7513: (pp, op, gp) => {
                          function Zp(pp) {
                            return {
                              notAfter: pp
                            }
                          }
                          gp.d(op, {
                            d: () => ap,
                            f: () => Bp,
                            g: () => Dp,
                            h: () => Zp,
                            l: () => Tp,
                            o: () => zp,
                            q: () => Op,
                            t: () => Ip,
                            v: () => lp
                          });
                          const Tp = Zp("\\w$."),
                            zp = Zp("\\w.,");

                          function Op(pp) {
                            return op => ap(op, pp)
                          }

                          function Dp(pp) {
                            return op => !pp.test(op.input.slice(0, op.index))
                          }

                          function ap(pp, op) {
                            return pp.index > 0 && new RegExp(`[${op}]`).test(pp.input[pp.index - 1])
                          }

                          function Bp(pp, op, gp) {
                            return function(pp) {
                              return void 0 !== pp && "function" !== typeof pp
                            }(gp) ? function(pp, op, gp) {
                              const Zp = op.flags.replace(/[gy]/g, ""),
                                Tp = new RegExp(`[^${gp}](?:${op.source})`, `${Zp}g`),
                                zp = [],
                                Op = gp => {
                                  const Zp = gp.index + gp[0].length;
                                  return ("" === gp[0] ? bp(pp, op, Zp) : Zp) - 1
                                },
                                Dp = new RegExp(`(?:${op.source})`, `${Zp}y`).exec(pp);
                              if (Dp) {
                                if (zp.push(Dp), !op.global) return zp;
                                Tp.lastIndex = Op(Dp)
                              }
                              for (let ap = Tp.exec(pp); ap; ap = Tp.exec(pp)) {
                                const gp = bp(pp, op, ap.index) - ap.index;
                                if (ap[0] = ap[0].slice(gp), ap.index += gp, zp.push(ap), !op.global) break;
                                Tp.lastIndex = Op(ap)
                              }
                              return zp
                            }(pp, op, gp.notAfter) : function(pp, op, gp) {
                              const Zp = new RegExp(op.source, `${op.flags.replace(/[gy]/g,"")}g`),
                                Tp = [];
                              for (let zp = Zp.exec(pp); zp; zp = Zp.exec(pp))
                                if (!gp || gp(zp)) {
                                  if (Tp.push(zp), !op.global) break;
                                  "" === zp[0] && (Zp.lastIndex = bp(pp, op, Zp.lastIndex))
                                } else Zp.lastIndex = bp(pp, op, zp.index);
                              return Tp
                            }(pp, op, gp)
                          }

                          function Ip(pp, op, gp, Zp) {
                            let Tp = "",
                              zp = 0;
                            for (const Op of Bp(pp, op, gp)) Tp += pp.slice(zp, Op.index) + Zp(Op), zp = Op.index + Op[0].length;
                            return Tp + pp.slice(zp)
                          }

                          function lp(pp, op, gp) {
                            const Zp = [];
                            let Tp = 0;
                            for (const zp of Bp(pp, op, gp)) Zp.push(pp.slice(Tp, zp.index)), Tp = zp.index + zp[0].length;
                            return [...Zp, pp.slice(Tp)]
                          }

                          function bp(pp, op, gp) {
                            var Zp;
                            return gp + (op.unicode && (null !== (Zp = pp.codePointAt(gp)) && void 0 !== Zp ? Zp : 0) > 65535 ? 2 : 1)
                          }
                        }, 7465: (pp, op, gp) => {
                          gp.d(op, {
                            e: () => Zp
                          });
                          const Zp = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }
                      }; Object.freeze(modules);
                      for (const pp in modules) Object.freeze(modules[pp]);