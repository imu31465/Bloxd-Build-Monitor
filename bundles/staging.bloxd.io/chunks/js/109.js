export const id = 109;
export const ids = [109, 127];
export const modules = {
    6899: (rr, Wr, or) => {
        or.r(Wr), or.d(Wr, {
          default: () => WZ
        });
        var mr = or(68),
          xr = or(1247),
          Vr = or.n(xr),
          Zr = or(1813),
          dr = or(1820),
          Rr = or(20),
          gr = or(79),
          Xr = or(6901),
          nr = or(6916),
          Sr = or(6920),
          Er = or(4904),
          Br = or(1425);
        const Nr = "/textures/docs/icons";

        function Ur(rr) {
          let {
            name: Wr,
            isTinted: or,
            className: mr,
            style: xr
          } = rr;
          const Zr = `${Nr}/${Wr}.png`;
          return or ? (0, Br.jsxs)("span", {
            className: Vr()("DocsPixelIcon", "Tinted", mr),
            "aria-hidden": "true",
            style: xr,
            children: [(0, Br.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${Zr}")`,
                WebkitMaskImage: `url("${Zr}")`
              }
            }), (0, Br.jsx)("img", {
              src: Zr,
              alt: ""
            })]
          }) : (0, Br.jsx)("img", {
            className: Vr()("DocsPixelIcon", mr),
            src: Zr,
            alt: "",
            "aria-hidden": "true",
            style: xr
          })
        }
        const zr = 1500;

        function Dr() {
          const [rr, Wr] = (0, mr.useState)(null);
          (0, mr.useEffect)((() => {
            if (null === rr) return;
            const or = setTimeout((() => {
              Wr(null)
            }), zr);
            return () => {
              clearTimeout(or)
            }
          }), [rr]);
          return [rr, rr => {
            (0, Er.f)(rr).then((() => {
              Wr({
                text: rr,
                failed: !1
              })
            }), (or => {
              console.error("Could not copy to the clipboard", or), Wr({
                text: rr,
                failed: !0
              })
            }))
          }]
        }

        function pr(rr) {
          let {
            text: Wr,
            label: or,
            className: mr
          } = rr;
          const [xr, Zr] = Dr(), dr = !1 === (null === xr || void 0 === xr ? void 0 : xr.failed);
          return (0, Br.jsxs)("button", {
            type: "button",
            className: Vr()("DocsCopyButton", mr, {
              Copied: dr
            }),
            title: "Copy to clipboard",
            "aria-label": or ? void 0 : `Copy ${Wr}`,
            onClick: rr => {
              rr.stopPropagation(), Zr(Wr)
            },
            children: [(0, Br.jsx)(Ur, {
              name: dr ? "check" : "copy"
            }), or && (0, Br.jsx)("span", {
              children: dr ? "Copied" : null !== xr && void 0 !== xr && xr.failed ? "Copy failed" : or
            })]
          })
        }
        Xr.c.registerLanguage("javascript", nr.b), Xr.c.registerLanguage("typescript", Sr.c);
        const Kr = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          Lr = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          lr = 24;

        function Qr(rr) {
          let {
            code: Wr,
            lang: or,
            compact: xr = !1
          } = rr;
          const Zr = (0, mr.useMemo)((() => function(rr, Wr) {
              const or = Kr[Wr];
              return or ? Xr.c.highlight(rr, {
                language: or
              }).value : rr.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(Wr, or)), [Wr, or]),
            dr = Wr.split("\n").length,
            Rr = !xr && dr > lr + 6,
            [gr, nr] = (0, mr.useState)(!1),
            Sr = Kr[or];
          return (0, Br.jsxs)("div", {
            className: Vr()("DocsCodeBlock", {
              Compact: xr,
              Collapsed: Rr && !gr
            }),
            children: [!xr && (0, Br.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Br.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: Sr ? Lr[Sr] : "Text"
              }), (0, Br.jsx)(pr, {
                text: Wr,
                label: "Copy"
              })]
            }), (0, Br.jsx)("pre", {
              children: (0, Br.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: Zr
                }
              })
            }), Rr && (0, Br.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": gr,
              onClick: () => {
                nr(!gr)
              },
              children: [(0, Br.jsx)(Ur, {
                name: gr ? "chevron-up" : "chevron-down"
              }), gr ? "Show less" : `Show all ${dr} lines`]
            })]
          })
        }
        var Fr = or(6944);
        var ar = or(6925);
        const Cr = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function Ar(rr) {
          const Wr = new Map;
          let or, mr = [],
            xr = !1;
          const Vr = () => {
            or && Wr.set(or.name, or.lines.join("\n").trimEnd())
          };
          for (const Zr of rr.split("\n")) {
            const rr = Zr.match(Cr);
            xr || Zr.startsWith("/*") ? (xr || (Vr(), or = void 0), mr.push(Zr), xr = !Zr.includes("*/")) : rr ? (Vr(), or = {
              name: rr[1],
              lines: [...mr, Zr]
            }, mr = []) : or && (Zr.startsWith(" ") || Zr.startsWith("\t") || /^[}\])|]/.test(Zr)) ? or.lines.push(Zr) : or && "" !== Zr.trim() && (Vr(), or = void 0)
          }
          return Vr(), Wr
        }

        function fr(rr) {
          return "methods" === rr || "callbacks" === rr || "settings" === rr
        }
        const wr = {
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
              setterSnippet: (rr, Wr) => `api.setClientOption(playerId, "${rr}", ${Wr})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (rr, Wr) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${rr}", ${Wr})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (rr, Wr) => `api.setMobSetting(mobId, "${rr}", ${Wr})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (rr, Wr) => `api.setVehicleSetting(vehicleId, "${rr}", ${Wr})`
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
          Or = {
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

        function kr(rr) {
          return rr.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function hr(rr) {
          let Wr = !1;
          return rr.split("\n").map((rr => (rr.startsWith("```") && (Wr = !Wr), !Wr && /^#{3,} /.test(rr) ? rr.slice(1) : rr))).join("\n")
        }

        function cr(rr) {
          return "readme" === rr ? "getting-started" : kr(rr)
        }
        const br = "## Glossary of Referenced Types";
        const Gr = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...ar.c.flatMap((rr => {
            const Wr = {
              id: rr.id,
              slug: cr(rr.id),
              title: rr.title,
              markdown: rr.content,
              ...wr[rr.id]
            };
            if ("readme" === rr.id) return function(rr) {
              const Wr = rr.markdown.indexOf(br),
                or = rr.markdown.indexOf("\n```", Wr),
                mr = rr.markdown.indexOf("\n```", or + 1);
              if (-1 === Wr || -1 === or || -1 === mr) throw new Error(`Getting started has no "${br}" section with a code block`);
              const xr = rr.markdown.slice(Wr + 31, or).trim(),
                Vr = [...Ar(rr.markdown.slice(rr.markdown.indexOf("\n", or + 1) + 1, mr))].map((rr => {
                  let [Wr, or] = rr;
                  return `## ${Wr}\n\n\`\`\`ts\n${or}\n\`\`\`\n`
                })),
                Zr = rr.markdown.slice(rr.markdown.indexOf("\n", mr + 1) + 1);
              return [{
                ...rr,
                markdown: `${rr.markdown.slice(0,Wr)}${Zr}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${xr}\n\n${Vr.join("\n")}`
              }]
            }(Wr);
            if ("howTo" === rr.id) {
              const {
                parent: rr,
                guides: or
              } = function(rr) {
                const [Wr, ...or] = rr.markdown.split(/^(?=## )/m), mr = [Wr], xr = [];
                for (const Zr of or) {
                  var Vr;
                  const Wr = Zr.indexOf("\n"),
                    or = Zr.slice(3, Wr).trim(),
                    dr = Zr.slice(Wr + 1);
                  if (!dr.includes("```")) {
                    mr.push(Zr);
                    continue
                  }
                  const Rr = null !== (Vr = Or[or]) && void 0 !== Vr ? Vr : {
                    icon: "lightbulb",
                    summary: `How to use ${or.toLowerCase()} in World Code.`
                  };
                  xr.push({
                    id: `${rr.id}${or.split(/[^A-Za-z0-9]+/).map((rr=>rr.charAt(0).toUpperCase()+rr.slice(1))).join("")}`,
                    slug: `${rr.slug}-${kr(or)}`,
                    title: or,
                    layout: "article",
                    sourceAnchor: (0, Fr.t)(or),
                    markdown: `# ${or}\n\n${hr(dr)}`,
                    ...Rr
                  })
                }
                return {
                  parent: {
                    ...rr,
                    markdown: mr.join(""),
                    childPageIds: xr.map((rr => rr.id))
                  },
                  guides: xr
                }
              }(Wr);
              return [rr, ...or]
            }
            return [Wr]
          }))],
          tr = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...Gr.filter((rr => void 0 !== rr.sourceAnchor)).map((rr => rr.id))]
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

        function er(rr) {
          return Gr.find((Wr => Wr.id === rr))
        }
        const Ir = new Map;

        function vr(rr) {
          let Wr = Ir.get(rr.id);
          return Wr || (Wr = (0, Fr.x)(rr.markdown, "changelog" === rr.layout ? 3 : 2), Ir.set(rr.id, Wr)), Wr
        }

        function Mr(rr, Wr) {
          return vr(rr).sections.some((rr => rr.heading.anchor === Wr || rr.blocks.some((rr => "heading" === rr.kind && rr.anchor === Wr))))
        }

        function Jr(rr) {
          const [Wr, ...or] = rr.replace(/^#/, "").split("-"), mr = Gr.find((rr => rr.id === Wr));
          if (!mr) return null;
          const xr = or.length > 0 ? (0, Fr.t)(or.join("-")) : "";
          for (const Zr of null !== (Vr = mr.childPageIds) && void 0 !== Vr ? Vr : []) {
            var Vr;
            const rr = er(Zr);
            if (rr.sourceAnchor === xr) return {
              page: rr,
              anchor: ""
            };
            if (Mr(rr, xr)) return {
              page: rr,
              anchor: xr
            }
          }
          return {
            page: mr,
            anchor: xr
          }
        }
        const qr = {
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

        function Hr(rr, Wr) {
          let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const mr = Wr.slug ? `${rr}/${Wr.slug}` : rr;
          return or ? `${mr}#${or}` : mr
        }
        var ur = or(6953);
        const Tr = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          Yr = new Set(["GameApi", "Console", "_TypeOf"]),
          sr = 4;

        function yr(rr) {
          let Wr = rr.length;
          for (; Wr > 0 && "" === rr[Wr - 1].trim();) Wr--;
          return rr.slice(0, Wr)
        }

        function ir(rr) {
          var Wr;
          const or = yr(rr);
          if (null === (Wr = or.at(-1)) || void 0 === Wr || !Wr.trimEnd().endsWith("*/")) return {
            lines: or,
            doc: ""
          };
          const mr = or.findLastIndex((rr => rr.startsWith("/**")));
          return -1 === mr ? {
            lines: or,
            doc: ""
          } : {
            lines: yr(or.slice(0, mr)),
            doc: or.slice(mr).join("\n")
          }
        }

        function Pr(rr) {
          var Wr;
          const or = rr.split("\n"),
            mr = or.flatMap(((rr, Wr) => Tr.test(rr) ? [Wr] : []));
          let xr = ir(or.slice(0, null !== (Wr = mr[0]) && void 0 !== Wr ? Wr : or.length)).doc;
          return mr.map(((rr, Wr) => {
            var Vr;
            const Zr = ir(or.slice(rr, null !== (Vr = mr[Wr + 1]) && void 0 !== Vr ? Vr : or.length)),
              dr = {
                name: or[rr].match(Tr)[1],
                doc: xr,
                lines: Zr.lines
              };
            return xr = Zr.doc, dr
          }))
        }

        function jr(rr) {
          var Wr;
          const or = rr.match(/^readonly \[([\s\S]*)\]$/);
          return or ? null !== (Wr = or[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== Wr ? Wr : [] : null
        }

        function rW(rr) {
          if (!rr.startsWith("{") || !rr.endsWith("}")) return null;
          const Wr = {
              keys: [],
              values: []
            },
            or = rr => {
              const or = rr.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              or && (Wr.keys.push(or[1].startsWith('"') ? or[1] : `"${or[1]}"`), Wr.values.push(or[2].trim()))
            };
          let mr = 0,
            xr = "";
          for (const Vr of rr.slice(1, -1)) "{[(".includes(Vr) ? mr++ : "}])".includes(Vr) && mr--, ";" === Vr && 0 === mr ? (or(xr), xr = "") : xr += Vr;
          return or(xr), Wr
        }

        function WW(rr) {
          return rr.length > sr ? `\n\t| ${rr.join("\n\t| ")}` : rr.join(" | ")
        }

        function oW(rr, Wr) {
          const or = function(rr, Wr) {
            return rr.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((rr, or) => {
              var mr;
              const xr = null === (mr = Wr.get(or)) || void 0 === mr ? void 0 : mr.object;
              return xr ? WW(xr.values) : rr
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((rr, or) => {
              var mr, xr;
              const Vr = null === (mr = Wr.get(or)) || void 0 === mr || null === (xr = mr.object) || void 0 === xr ? void 0 : xr.values.map(jr);
              return null !== Vr && void 0 !== Vr && Vr.every((rr => null !== rr)) ? WW([...new Set(Vr.flat())]) : rr
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((rr, or) => {
              var mr;
              const xr = null === (mr = Wr.get(or)) || void 0 === mr ? void 0 : mr.members;
              return xr ? WW(xr) : rr
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((rr, or) => {
              var mr;
              const xr = null === (mr = Wr.get(or)) || void 0 === mr ? void 0 : mr.object;
              return xr ? WW(xr.keys) : rr
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((rr, or) => {
              var mr, xr;
              return null !== (mr = null === (xr = Wr.get(or)) || void 0 === xr ? void 0 : xr.text) && void 0 !== mr ? mr : rr
            }))
          }(rr.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), Wr);
          return [rr.doc, or].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function mW(rr) {
          const Wr = Pr(rr),
            or = function(rr) {
              const Wr = new Map,
                or = rr.find((rr => "_TypeOf" === rr.name));
              let mr = null;
              const xr = () => {
                if (mr) {
                  const rr = mr.lines.join("\n");
                  Wr.set(mr.name, {
                    text: rr,
                    members: jr(rr),
                    object: rW(rr)
                  })
                }
              };
              for (const Vr of or.lines.slice(1, -1)) {
                const rr = Vr.match(/^\t([\w$]+): (.+)$/);
                rr ? (xr(), mr = {
                  name: rr[1],
                  lines: [rr[2]]
                }) : mr && mr.lines.push(Vr.replace(/^\t/, ""))
              }
              return xr(), Wr
            }(Wr),
            mr = new Map;
          for (const xr of Wr) Yr.has(xr.name) || mr.has(xr.name) || mr.set(xr.name, oW(xr, or));
          return mr
        }
        let xW, VW, ZW;

        function dW() {
          return VW ??= function(rr) {
            const Wr = Pr(rr).find((rr => "GameApi" === rr.name)),
              or = new Map,
              mr = Wr.lines;
            for (let Vr = 0; Vr < mr.length; Vr++) {
              var xr;
              if (!mr[Vr].trimStart().startsWith("/**")) continue;
              const rr = Vr;
              for (; Vr < mr.length && !mr[Vr].includes("*/");) Vr++;
              const Wr = null === (xr = mr[Vr + 1]) || void 0 === xr ? void 0 : xr.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!Wr) continue;
              let Zr = null;
              const dr = [];
              let Rr = "description",
                gr = !1;
              for (const or of mr.slice(rr, Vr + 1).join("\n").split("\n").map((rr => rr.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const rr = or.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                rr ? (Zr = rr[1].trim(), Rr = "deprecation") : or.startsWith("@") ? (Rr = "otherTag", gr = !0) : "" === or.trim() ? gr || (Rr = "description", dr.push(or)) : "deprecation" !== Rr || /^[A-Z]/.test(or.trim()) ? "otherTag" !== Rr && (Rr = "description", dr.push(or)) : Zr = `${Zr} ${or.trim()}`.trim()
              }
              or.set(Wr[1], {
                deprecation: Zr,
                description: dr.join("\n").trim()
              })
            }
            return or
          }(ur.default), VW
        }

        function RW() {
          if (!ZW) {
            ZW = new Map;
            for (const rr of Gr) {
              const Wr = (0, Fr.v)(vr(rr)).flatMap((rr => rr.blocks));
              for (const rr of (0, Fr.m)(Wr))
                if ("ts" === rr.lang || "typescript" === rr.lang)
                  for (const [Wr, or] of Ar(rr.code)) ZW.set(Wr, or)
            }
            for (const [rr, Wr] of(xW ??= mW(ur.default), xW)) ZW.has(rr) || ZW.set(rr, Wr)
          }
          return ZW
        }
        const gW = {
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
        let XW;

        function nW() {
          if (!XW) {
            XW = new Map;
            for (const rr of Gr)
              if (fr(rr.layout))
                for (const Wr of vr(rr).sections) XW.has(Wr.heading.text) || XW.set(Wr.heading.text, {
                  pageId: rr.id,
                  anchor: Wr.heading.anchor
                })
          }
          return XW
        }

        function SW(rr) {
          const Wr = rr.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return Wr ? nW().get(Wr[1]) : void 0
        }
        var EW = or(1420);
        const BW = (0, mr.createContext)("/docs"),
          NW = (0, mr.createContext)(null),
          UW = (0, mr.createContext)(!1),
          zW = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function DW(rr) {
          const Wr = rr.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return Wr ? Wr[1] : null
        }

        function pW(rr) {
          let {
            colour: Wr
          } = rr;
          return (0, Br.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: Wr
            },
            "aria-hidden": "true"
          })
        }

        function KW(rr) {
          const Wr = [];
          let or = 0;
          for (const mr of rr.matchAll(zW)) Wr.push(rr.slice(or, mr.index), (0, Br.jsx)(pW, {
            colour: mr[0]
          }), mr[0]), or = mr.index + mr[0].length;
          return Wr.push(rr.slice(or)), Wr
        }

        function LW(rr) {
          let {
            href: Wr,
            children: or
          } = rr;
          const xr = (0, mr.useContext)(BW);
          if (Wr.startsWith("#")) {
            const rr = Jr(Wr);
            if (rr) return (0, Br.jsx)(Zr.d, {
              to: Hr(xr, rr.page, rr.anchor),
              children: (0, Br.jsx)(UW.Provider, {
                value: !0,
                children: or
              })
            })
          }
          return (0, Br.jsx)("a", {
            href: Wr,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Br.jsx)(UW.Provider, {
              value: !0,
              children: or
            })
          })
        }

        function lW(rr) {
          let {
            code: Wr
          } = rr;
          const or = (0, mr.useContext)(BW);
          if ((0, mr.useContext)(UW)) return (0, Br.jsx)("code", {
            className: "DocsInlineCode",
            children: Wr
          });
          if (RW().has(Wr)) return (0, Br.jsx)(CW, {
            type: Wr
          });
          const xr = SW(Wr);
          if (xr) return (0, Br.jsx)(Zr.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: Hr(or, er(xr.pageId), xr.anchor),
            children: Wr
          });
          const Vr = DW(Wr);
          return (0, Br.jsxs)("code", {
            className: "DocsInlineCode",
            children: [Vr && (0, Br.jsx)(pW, {
              colour: Vr
            }), Wr]
          })
        }

        function QW(rr) {
          let {
            text: Wr
          } = rr;
          const or = [];
          let xr = 0;
          for (const mr of Wr.matchAll(Fr.h)) {
            mr.index > xr && or.push(...KW(Wr.slice(xr, mr.index)));
            const [, rr, Vr, Zr, dr, Rr] = mr;
            rr ? or.push((0, Br.jsx)(lW, {
              code: (0, Fr.o)(rr, Vr)
            })) : Zr ? or.push((0, Br.jsx)("strong", {
              children: (0, Br.jsx)(QW, {
                text: Zr
              })
            })) : or.push((0, Br.jsx)(LW, {
              href: Rr,
              children: (0, Br.jsx)(QW, {
                text: dr
              })
            })), xr = mr.index + mr[0].length
          }
          return xr < Wr.length && or.push(...KW(Wr.slice(xr))), (0, Br.jsx)(Br.Fragment, {
            children: or.map(((rr, Wr) => (0, Br.jsx)(mr.Fragment, {
              children: rr
            }, Wr)))
          })
        }
        const FW = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          aW = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function CW(rr) {
          let {
            type: Wr
          } = rr;
          const or = RW(),
            xr = [];
          for (const mr of Wr.trim().matchAll(FW)) {
            const [rr, Wr, Vr, Zr, dr] = mr;
            Wr ? xr.push((0, Br.jsx)("span", {
              className: "DocsTypeString",
              children: rr
            })) : Vr && or.has(Vr) ? xr.push((0, Br.jsx)(OW, {
              name: Vr,
              definition: or.get(Vr)
            })) : Vr ? xr.push((0, Br.jsx)("span", {
              className: aW.has(Vr) ? "DocsTypeKeyword" : "DocsTypeName",
              children: rr
            })) : Zr ? xr.push((0, Br.jsx)("span", {
              className: "DocsTypeNumber",
              children: rr
            })) : dr ? xr.push(" ") : xr.push((0, Br.jsx)("span", {
              className: "DocsTypePunctuation",
              children: rr
            }))
          }
          return (0, Br.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: xr.map(((rr, Wr) => (0, Br.jsx)(mr.Fragment, {
              children: rr
            }, Wr)))
          })
        }
        const AW = 480,
          fW = 6;
        let wW = 0;

        function OW(rr) {
          let {
            name: Wr,
            definition: or
          } = rr;
          const xr = (0, mr.useContext)(BW),
            Vr = gW[Wr],
            dr = (0, mr.useRef)(null),
            Rr = (0, mr.useRef)(null),
            Xr = (0, mr.useRef)(null),
            [nr, Sr] = (0, mr.useState)(!1),
            [Er, Nr] = (0, mr.useState)(null),
            zr = (0, mr.useRef)(),
            Dr = (0, mr.useContext)(NW),
            [pr] = (0, mr.useState)((() => "DocsTypePopover-" + wW++)),
            Kr = () => {
              clearTimeout(zr.current), Sr(!0)
            },
            Lr = () => {
              clearTimeout(zr.current), zr.current = setTimeout((() => {
                Sr(!1)
              }), 120)
            };
          return (0, mr.useEffect)((() => {
            if (!nr) return;
            const rr = rr => {
              if ("Escape" === rr.key) {
                var Wr, or;
                if (null !== (Wr = Rr.current) && void 0 !== Wr && Wr.contains(document.activeElement)) null === (or = dr.current) || void 0 === or || or.focus();
                Sr(!1)
              }
            };
            return document.addEventListener("keydown", rr), () => {
              document.removeEventListener("keydown", rr)
            }
          }), [nr]), (0, mr.useEffect)((() => () => {
            clearTimeout(zr.current)
          }), []), (0, mr.useLayoutEffect)((() => {
            if (!nr || !dr.current || !Rr.current) return void Nr(null);
            const rr = dr.current.getBoundingClientRect(),
              Wr = Rr.current.offsetHeight,
              or = Math.min(AW, window.innerWidth - 32),
              mr = Math.min(Math.max(16, rr.left), window.innerWidth - or - 16),
              xr = rr.bottom + fW + Wr < window.innerHeight;
            Nr({
              left: mr,
              top: xr ? rr.bottom + fW : Math.max(16, rr.top - fW - Wr)
            })
          }), [nr]), (0, Br.jsxs)(Br.Fragment, {
            children: [(0, Br.jsx)("button", {
              type: "button",
              ref: dr,
              className: "DocsTypeLink",
              "aria-expanded": nr,
              "aria-describedby": nr ? pr : void 0,
              onMouseEnter: Kr,
              onMouseLeave: Lr,
              onFocus: Kr,
              onBlur: Lr,
              onKeyDown: rr => {
                "Tab" === rr.key && !rr.shiftKey && Xr.current && (rr.preventDefault(), Xr.current.focus())
              },
              onClick: Kr,
              children: Wr
            }), nr && (0, gr.createPortal)((0, Br.jsxs)("span", {
              ref: Rr,
              id: pr,
              className: "DocsTypePopover",
              role: "tooltip",
              style: Er ? {
                left: Er.left,
                top: Er.top,
                maxWidth: AW
              } : {
                visibility: "hidden"
              },
              onMouseEnter: Kr,
              onMouseLeave: Lr,
              onFocus: Kr,
              onBlur: Lr,
              children: [(0, Br.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Br.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: Wr
                }), Vr && (0, Br.jsxs)(Zr.d, {
                  ref: Xr,
                  className: "DocsTypePopoverLink",
                  to: Hr(xr, er(Vr)),
                  onClick: () => {
                    Sr(!1)
                  },
                  onKeyDown: rr => {
                    if ("Tab" === rr.key) {
                      var Wr;
                      if (rr.preventDefault(), rr.shiftKey || !dr.current || ! function(rr, Wr) {
                          const or = [...document.querySelectorAll(EW.e)],
                            mr = or.slice(or.indexOf(rr) + 1).find((rr => rr.getClientRects().length > 0 && !(null !== Wr && void 0 !== Wr && Wr.contains(rr))));
                          return null === mr || void 0 === mr || mr.focus(), void 0 !== mr
                        }(dr.current, Rr.current)) null === (Wr = dr.current) || void 0 === Wr || Wr.focus();
                      rr.shiftKey || Sr(!1)
                    }
                  },
                  children: [er(Vr).title, (0, Br.jsx)(Ur, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Br.jsx)(Qr, {
                lang: "ts",
                code: or,
                compact: !0
              })]
            }), null !== Dr && void 0 !== Dr ? Dr : document.body)]
          })
        }
        var kW = or(860),
          hW = or(6960),
          cW = or(6969),
          bW = or(6977);
        const GW = {
          progressBar: {
            wx: 30,
            Ox: .075,
            kx: 5,
            hx: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            bx: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Ix: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            vx: !0,
            scale: 3,
            rotation: 15,
            Mx: !1
          },
          gravityBar: {
            wx: 30,
            qx: .25,
            Hx: 3,
            ux: .8,
            gravity: 1,
            Tx: 1.5,
            Yx: 8,
            yx: 4,
            hx: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Px: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            rV: 5,
            WV: 1200,
            oV: .15,
            mV: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var tW = or(412),
          eW = or(2304);

        function IW(rr) {
          return rr.startsWith("fa-")
        }
        const vW = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          MW = {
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

        function JW(rr) {
          return "string" === typeof rr ? "text" : "entityName" in rr || "translationKey" in rr ? "other" : (0, tW.kb)(rr) ? "progressBar" : (0, tW.ib)(rr) ? "keyBinding" : "icon" in rr ? "icon" : "str" in rr && "string" === typeof rr.str ? "text" : "other"
        }
        const qW = [{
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
          HW = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...qW],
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
                options: eW.j
              },
              isRequired: !0
            }, ...qW],
            other: []
          };

        function uW(rr) {
          return "string" === typeof rr ? {
            str: rr
          } : rr
        }

        function TW(rr, Wr) {
          let or = uW(rr);
          for (const mr of Wr) or = or && "object" === typeof or ? or[mr] : void 0;
          return or
        }

        function YW(rr, Wr, or) {
          const mr = (rr, xr) => {
            var Vr;
            const Zr = Wr[xr],
              dr = {
                ...rr
              };
            if (xr === Wr.length - 1) return void 0 === or ? delete dr[Zr] : dr[Zr] = or, dr;
            const Rr = mr(null !== (Vr = rr[Zr]) && void 0 !== Vr ? Vr : {}, xr + 1);
            return 0 === Object.keys(Rr).length ? delete dr[Zr] : dr[Zr] = Rr, dr
          };
          return function(rr) {
            const Wr = Object.keys(rr);
            return "string" === typeof rr.str && 1 === Wr.length ? rr.str : rr
          }(mr(uW(rr), 0))
        }

        function sW(rr, Wr) {
          const or = JW(rr),
            mr = HW[or].find((rr => rr.path.join(".") === Wr.join("."))),
            xr = null !== mr && void 0 !== mr && mr.isRequired && "other" !== or ? TW(MW[or], Wr) : void 0;
          return YW(rr, Wr, xr)
        }

        function yW(rr) {
          switch (JW(rr)) {
            case "text":
              return String(TW(rr, ["str"]));
            case "icon":
              return String(TW(rr, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(TW(rr,["progress"])))}%`;
            case "keyBinding":
              return String(TW(rr, ["action"]));
            case "other":
              return JSON.stringify(rr)
          }
        }
        const iW = /^[A-Za-z_$][\w$]*$/;

        function PW(rr) {
          if (Array.isArray(rr)) return `[${rr.map(PW).join(", ")}]`;
          if (rr && "object" === typeof rr) {
            const Wr = Object.entries(rr).map((rr => {
              let [Wr, or] = rr;
              return `${iW.test(Wr)?Wr:JSON.stringify(Wr)}: ${PW(or)}`
            }));
            return 0 === Wr.length ? "{}" : `{ ${Wr.join(", ")} }`
          }
          return JSON.stringify(rr)
        }

        function jW(rr) {
          const Wr = rr.map(PW),
            or = `[${Wr.join(", ")}]`;
          return or.length <= 60 ? or : `[\n${Wr.map((rr=>`    ${rr},`)).join("\n")}\n]`
        }
        const ro = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Wo(rr) {
          let Wr = "";
          for (let xr = 0; xr < rr.length; xr++) {
            const Vr = rr[xr];
            if ("\\" === Vr) {
              var or;
              const mr = null !== (or = rr[xr + 1]) && void 0 !== or ? or : "";
              Wr += "'" === mr ? "'" : Vr + mr, xr++
            } else if ('"' === Vr) Wr += '\\"';
            else {
              var mr;
              Wr += null !== (mr = ro[Vr]) && void 0 !== mr ? mr : Vr
            }
          }
          return `"${Wr}"`
        }

        function oo(rr) {
          if ("string" === typeof rr) return !0;
          if (!rr || "object" !== typeof rr || Array.isArray(rr)) return !1;
          const Wr = rr;
          return "ProgressBar" === Wr.type ? "number" === typeof Wr.progress : "StyledKeyBinding" === Wr.type ? eW.j.includes(Wr.action) : "string" === typeof Wr.icon || "string" === typeof Wr.str || "string" === typeof Wr.entityName || "string" === typeof Wr.translationKey
        }

        function mo(rr) {
          let Wr;
          try {
            Wr = function(rr) {
              let Wr = "",
                or = "",
                mr = 0;
              const xr = () => {
                Wr += or.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), or = ""
              };
              for (; mr < rr.length;) {
                const Vr = rr.slice(mr).search(/["'`]|\/\//);
                if (-1 === Vr) {
                  or += rr.slice(mr);
                  break
                }
                or += rr.slice(mr, mr + Vr);
                const Zr = mr + Vr,
                  dr = rr[Zr];
                if ("/" === dr) {
                  const Wr = rr.indexOf("\n", Zr);
                  mr = -1 === Wr ? rr.length : Wr;
                  continue
                }
                if (xr(), "`" === dr) throw new Error("Use quotes rather than template strings.");
                let Rr = Zr + 1;
                for (; Rr < rr.length && rr[Rr] !== dr;) Rr += "\\" === rr[Rr] ? 2 : 1;
                if (Rr >= rr.length) throw new Error("A string is missing its closing quote.");
                const gr = rr.slice(Zr + 1, Rr);
                Wr += Wo(gr), mr = Rr + 1
              }
              return xr(), JSON.parse(Wr)
            }(rr.trim())
          } catch (mr) {
            return {
              parts: null,
              error: mr instanceof SyntaxError ? "This isn't a valid array yet." : mr.message
            }
          }
          if (!Array.isArray(Wr)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const or = Wr.findIndex((rr => !oo(rr)));
          return -1 !== or ? {
            parts: null,
            error: `Part ${or+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: Wr,
            error: null
          }
        }
        const xo = 1 / kW.c.clientTicksPerSecond,
          Vo = 700,
          Zo = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          Ro = {
            progressBar: GW.progressBar.bx,
            timedClick: GW.timedClick.icon,
            gravityBar: GW.gravityBar.icon,
            precisionBar: GW.precisionBar.icon,
            rhythmClick: GW.rhythmClick.icon
          };

        function go(rr) {
          let {
            type: Wr
          } = rr;
          const [or, xr] = (0, mr.useState)("ready"), [Zr, dr] = (0, mr.useState)(1), [Rr, gr] = (0, mr.useState)(!0), Xr = (0, mr.useRef)(null), nr = (0, mr.useRef)(null), Sr = (0, mr.useRef)(null), Er = (0, mr.useRef)(new Set), Nr = (0, mr.useRef)(!1), zr = Ro[Wr], Dr = (0, mr.useMemo)((() => ({
            getState: () => {
              var rr, Wr;
              return null !== (rr = null === (Wr = Sr.current) || void 0 === Wr ? void 0 : Wr.getState()) && void 0 !== rr ? rr : Zo
            },
            onFrame: rr => (Er.current.add(rr), () => {
              Er.current.delete(rr)
            })
          })), []);
          (0, mr.useEffect)((() => {
            const rr = Xr.current,
              Wr = nr.current;
            if (!rr || !Wr) return;
            const or = new ResizeObserver((() => {
              dr(rr.clientWidth / Math.max(1, Wr.offsetWidth))
            }));
            return or.observe(rr), () => {
              or.disconnect()
            }
          }), []), (0, mr.useEffect)((() => {
            var rr;
            if ("playing" !== or) return;
            let mr = !1;
            const Vr = new bW.e[Wr](GW[Wr], (rr => {
              mr = !0, gr(!1), xr(rr ? "succeeded" : "failed")
            }), (() => {}));
            Sr.current = Vr;
            let Zr = 0,
              dr = performance.now(),
              Rr = requestAnimationFrame((function rr(Wr) {
                for (Zr += Math.min(.25, (Wr - dr) / 1e3), dr = Wr; Zr >= xo && !mr;) Zr -= xo, Vr.handleTick(xo);
                for (const or of Er.current) or();
                mr || (Rr = requestAnimationFrame(rr))
              }));
            return null === (rr = Xr.current) || void 0 === rr || rr.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(Rr), Vr.tearDown(), Sr.current = null, Nr.current = !1
            }
          }), [or, Wr]), (0, mr.useEffect)((() => {
            if (Rr) return;
            const rr = setTimeout((() => {
              gr(!0)
            }), Vo);
            return () => {
              clearTimeout(rr)
            }
          }), [Rr]);
          const pr = rr => {
            var Wr;
            "playing" === or && Nr.current !== rr && (Nr.current = rr, null === (Wr = Sr.current) || void 0 === Wr || Wr.handleMouseInput(rr))
          };
          return (0, Br.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Br.jsxs)("div", {
              ref: Xr,
              className: Vr()("DocsQteStage", {
                Playing: "playing" === or
              }),
              tabIndex: "playing" === or ? 0 : -1,
              role: "playing" === or ? "button" : void 0,
              "aria-label": "playing" === or ? `${Wr} quick time event: click or press Space` : void 0,
              onPointerDown: rr => {
                0 === rr.button && pr(!0)
              },
              onPointerUp: () => {
                pr(!1)
              },
              onPointerLeave: () => {
                pr(!1)
              },
              onPointerCancel: () => {
                pr(!1)
              },
              onKeyDown: rr => {
                "playing" !== or || " " !== rr.key && "Enter" !== rr.key || (rr.preventDefault(), pr(!0))
              },
              onKeyUp: rr => {
                "playing" !== or || " " !== rr.key && "Enter" !== rr.key || pr(!1)
              },
              children: [(0, Br.jsx)("div", {
                ref: nr,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${Zr})`
                },
                children: "playing" === or && (0, Br.jsx)(cW.d.Provider, {
                  value: Dr,
                  children: (0, Br.jsx)(hW.d, {
                    qte: {
                      type: Wr,
                      parameters: GW[Wr]
                    }
                  })
                })
              }), "playing" !== or && (0, Br.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== or && (0, Br.jsxs)("div", {
                  className: Vr()("DocsQteResult", "succeeded" === or ? "Succeeded" : "Failed"),
                  children: [(0, Br.jsx)(Ur, {
                    name: "succeeded" === or ? "check" : "cross",
                    isTinted: !0
                  }), (0, Br.jsx)("span", {
                    children: "succeeded" === or ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Br.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !Rr,
                  onClick: () => {
                    xr("playing")
                  },
                  children: [(0, Br.jsx)(Ur, {
                    name: "ready" === or ? "play" : "replay"
                  }), (0, Br.jsx)("span", {
                    children: "ready" === or ? `Try ${Wr}` : "Play again"
                  })]
                })]
              })]
            }), zr && !IW(zr) && (0, Br.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Br.jsx)("code", {
                children: zr
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function Xo(rr) {
          let {
            level: Wr,
            text: or,
            anchor: mr,
            className: xr
          } = rr;
          const Zr = `h${Math.min(Wr,6)}`;
          return (0, Br.jsxs)(Zr, {
                id: mr,
                className: Vr()("DocsHeading", xr),
                children: [(0, Br.jsx)(QW, {
                      text: or
                    }), (0, Br.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${mr}`,
                        "aria-label": `Link to ${or.replace(/`/g,"")}`,children:"#"})]})}function no(rr){let{items:Wr,ordered:or}=rr;const mr=or?"ol":"ul";return(0,Br.jsx)(mr,{className:"DocsList",children:Wr.map(((rr,Wr)=>(0,Br.jsxs)("li",{children:[(0,Br.jsx)(QW,{text:rr.text}),rr.children.length>0&&(0,Br.jsx)(no,{items:rr.children,ordered:or})]},Wr)))})}function So(rr){const Wr=rr[0],or="paragraph"===(null===Wr||void 0===Wr?void 0:Wr.kind)?Wr.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(or)?"warning":/^\*\*(tip|prefer)/.test(or)?"tip":"note"}function Eo(rr){let{block:Wr}=rr;switch(Wr.kind){case"heading":return(0,Br.jsx)(Xo,{level:Wr.level,text:Wr.text,anchor:Wr.anchor});case"paragraph":return(0,Br.jsx)("p",{children:(0,Br.jsx)(QW,{text:Wr.text})});case"code":{const rr="ts"===Wr.lang?function(rr){const Wr=rr.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return Wr&&Object.hasOwn(GW,Wr[1])?Wr[1]:null}(Wr.code):null;return(0,Br.jsxs)(Br.Fragment,{children:[(0,Br.jsx)(Qr,{code:Wr.code,lang:Wr.lang}),rr&&(0,Br.jsx)(go,{type:rr})]})}case"table":return(0,Br.jsx)("div",{className:"DocsTableScroll",children:(0,Br.jsxs)("table",{className:"DocsTable",children:[(0,Br.jsx)("thead",{children:(0,Br.jsx)("tr",{children:Wr.header.map(((rr,Wr)=>(0,Br.jsx)("th",{children:(0,Br.jsx)(QW,{text:rr})},Wr)))})}),(0,Br.jsx)("tbody",{children:Wr.rows.map(((rr,Wr)=>(0,Br.jsx)("tr",{children:rr.map(((rr,Wr)=>(0,Br.jsx)("td",{children:(0,Br.jsx)(QW,{text:rr})},Wr)))},Wr)))})]})});case"list":return(0,Br.jsx)(no,{items:Wr.items,ordered:Wr.ordered});case"quote":return(0,Br.jsx)("aside",{className:Vr()("DocsCallout",So(Wr.blocks)),children:(0,Br.jsx)(Bo,{blocks:Wr.blocks})});case"rule":return(0,Br.jsx)("hr",{className:"DocsRule"})}}function Bo(rr){let{blocks:Wr}=rr;return(0,Br.jsx)(Br.Fragment,{children:Wr.map(((rr,Wr)=>(0,Br.jsx)(Eo,{block:rr},Wr)))})}var No=or(6933),Uo=or(6937);function zo(rr){return"blocks"===rr||"items"===rr}const Do=new Map;function po(rr){let Wr=Do.get(rr);return Wr||(Wr=function(rr){const Wr={entries:[],legend:[],notes:[],examples:[]};let or=!1;for(const Vr of rr.split(/\r?\n/).slice(1)){if(Vr.startsWith("#")){const rr=Vr.replace(/^# ?/,""),mr=rr.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);mr?Wr.legend.push({code:mr[1],meaning:mr[2],usage:mr[3].trim()}):/^Examples:/.test(rr.trim())?or=!0:or&&rr.trim()?Wr.examples.push(rr.trim()):rr.trim()&&!/^\s/.test(rr)&&Wr.notes.push(rr.trim());continue}const rr=Vr.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var mr,xr;rr&&Wr.entries.push({name:rr[1],variants:null!==(mr=null===(xr=rr[2])||void 0===xr?void 0:xr.split(","))&&void 0!==mr?mr:[]})}return Wr}("blocks"===rr?No:Uo),Do.set(rr,Wr)),Wr}function Ko(rr){let{className:Wr,value:or,placeholder:mr,label:xr,onChange:Vr,count:Zr,children:dr}=rr;return(0,Br.jsxs)("div",{className:Wr,children:[(0,Br.jsx)(Ur,{name:"magnifying-glass"}),(0,Br.jsx)("input",{type:"search",value:or,placeholder:mr,"aria-label":xr,onChange:rr=>{Vr(rr.target.value)}}),dr,Zr&&(0,Br.jsxs)("span",{className:"DocsFilterCount",children:[Zr.visible," of ",Zr.total]})]})}var Lo=or(1644);function Qo(rr){const Wr=rr.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return Wr?Wr[2]:null}function Fo(rr){return"paragraph"===rr.kind&&""===rr.text.trim()}function ao(rr){const Wr={name:rr.heading.text,description:[],params:[],returns:null};let or="description";for(const xr of rr.blocks)if(!Fo(xr))if("heading"===xr.kind&&/^Parameters:?$/.test(xr.text))or="params";else if("heading"===xr.kind&&/^Returns:?$/.test(xr.text))or="returns",Wr.returns={type:"",description:[]};else if("params"!==or||"table"!==xr.kind){if("returns"===or&&"paragraph"===xr.kind&&""===Wr.returns.type){const rr=Qo(xr.text);if(null!==rr){Wr.returns.type=rr.replaceAll("\\|","|");continue}}"returns"===or?Wr.returns.description.push(xr):Wr.description.push(xr)}else for(const[rr,or,Vr]of xr.rows){var mr;Wr.params.push({name:rr,type:null!==(mr=Qo(or))&&void 0!==mr?mr:or,description:null!==Vr&&void 0!==Vr?Vr:""})}return Wr}const Co=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Ao(rr){return rr.filter((rr=>!Fo(rr)))}const fo=/^[\w][\w .'&!:()-]*$/,wo=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Oo(rr){var Wr;if("code"===rr.kind&&"text"===rr.lang){const Wr=rr.code.split("\n").map((rr=>rr.trim())).filter(Boolean);return Wr.length>0&&Wr.every((rr=>fo.test(rr)))?Wr.map((rr=>({name:rr}))):null}return"paragraph"===rr.kind&&wo.test(rr.text.trim())?[...rr.text.matchAll(/`([ ^ `]+)` / g)].flatMap((rr => rr[1].split(/,\s*/).map((rr => ({
                              name: rr.trim()
                            }))))): "table" === rr.kind && null !== (Wr = rr.header[0]) && void 0 !== Wr && Wr.startsWith("Song") ? rr.rows.map((rr => {
                              let [Wr, or] = rr;
                              return {
                                name: Wr.replace(/`/g, ""),
                                caption: or
                              }
                            })) : null
                          }

                          function ko(rr) {
                            const Wr = [];
                            for (const or of rr) {
                              const rr = Oo(or),
                                mr = Wr.at(-1),
                                xr = "table" === or.kind;
                              rr ? "names" === (null === mr || void 0 === mr ? void 0 : mr.kind) && mr.isSongs === xr ? mr.names.push(...rr) : Wr.push({
                                kind: "names",
                                names: rr,
                                isSongs: xr
                              }) : Wr.push({
                                kind: "block",
                                block: or
                              })
                            }
                            return Wr
                          }
                          const ho = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function co(rr, Wr) {
                            return `${ho[rr]}-${(0,Fr.t)(Wr)}`
                          }
                          const bo = new WeakMap;

                          function Go(rr, Wr, or) {
                            let mr = bo.get(Wr);
                            if (!mr) {
                              mr = new Map;
                              const or = new Set;
                              for (const xr of (0, Fr.v)(Wr)) {
                                const Wr = ko(Ao(xr.blocks)).map((Wr => {
                                  if ("block" === Wr.kind) return Wr;
                                  return {
                                    kind: "names",
                                    names: Wr.names.map((Wr => {
                                      var mr, Vr;
                                      const Zr = co(rr, Wr.name);
                                      let dr = Zr;
                                      for (let rr = 2; or.has(dr); rr++) dr = `${Zr}-${rr}`;
                                      return or.add(dr), {
                                        ...Wr,
                                        anchor: dr,
                                        heading: null !== (mr = null === (Vr = xr.heading) || void 0 === Vr ? void 0 : Vr.text) && void 0 !== mr ? mr : ""
                                      }
                                    })),
                                    isSongs: Wr.isSongs
                                  }
                                }));
                                mr.set(xr.blocks, Wr)
                              }
                              bo.set(Wr, mr)
                            }
                            const xr = mr.get(or);
                            if (!xr) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return xr
                          }
                          const to = "/textures/docs/skinPreviews",
                            eo = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Io = or(3662),
                            vo = or(3673);

                          function Mo(rr) {
                            return Object.hasOwn(Io.d, rr) ? Io.d[rr] : null
                          }
                          const Jo = {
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
                            blendMode: vo.e.Standard
                          };

                          function qo(rr, Wr, or) {
                            return Wr + (or - Wr) * rr()
                          }

                          function Ho(rr, Wr, or) {
                            return rr + (Wr - rr) * or
                          }

                          function uo(rr) {
                            return rr.length > 0 && "timeFraction" in rr[0]
                          }

                          function To(rr, Wr) {
                            if (0 === rr.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!uo(rr.colorGradients)) {
                              const or = rr.colorGradients,
                                {
                                  color: mr
                                } = or[Math.floor(Wr() * or.length) % or.length];
                              return [{
                                at: 0,
                                colour: [mr[0] / 255, mr[1] / 255, mr[2] / 255, 1]
                              }]
                            }
                            return [...rr.colorGradients].sort(((rr, Wr) => rr.timeFraction - Wr.timeFraction)).map((rr => {
                              var or, mr, xr;
                              const Vr = rr.minColor,
                                Zr = null !== (or = rr.maxColor) && void 0 !== or ? or : Vr,
                                dr = Wr(),
                                Rr = [Ho(Vr[0], Zr[0], dr) / 255, Ho(Vr[1], Zr[1], dr) / 255, Ho(Vr[2], Zr[2], dr) / 255, Ho(null !== (mr = Vr[3]) && void 0 !== mr ? mr : 1, null !== (xr = Zr[3]) && void 0 !== xr ? xr : 1, dr)];
                              return {
                                at: rr.timeFraction,
                                colour: Rr
                              }
                            }))
                          }

                          function Yo(rr, Wr, or, mr) {
                            const xr = qo(mr, rr.minEmitPower, rr.maxEmitPower),
                              Vr = Wr => qo(mr, Math.min(rr.dir1[Wr], rr.dir2[Wr]), Math.max(rr.dir1[Wr], rr.dir2[Wr])) * xr,
                              Zr = [...rr.velocityGradients].sort(((rr, Wr) => rr.timeFraction - Wr.timeFraction)).map((rr => ({
                                at: rr.timeFraction,
                                factor: qo(mr, rr.factor, rr.factor2)
                              })));
                            return {
                              pos: [qo(mr, Wr[0], or[0]), qo(mr, Wr[1], or[1]), qo(mr, Wr[2], or[2])],
                              dir: [Vr(0), Vr(1), Vr(2)],
                              age: 0,
                              life: qo(mr, rr.minLifeTime, rr.maxLifeTime),
                              size: qo(mr, rr.minSize, rr.maxSize),
                              colours: To(rr, mr),
                              velocityFactors: Zr
                            }
                          }

                          function so(rr, Wr, or, mr) {
                            if (Wr < rr[0].at) return or(Math.min(1, rr.length - 1));
                            for (let xr = 0; xr < rr.length - 1; xr++)
                              if (Wr <= rr[xr + 1].at) {
                                const Vr = rr[xr + 1].at - rr[xr].at;
                                return mr(or(xr), or(xr + 1), Vr > 0 ? (Wr - rr[xr].at) / Vr : 1)
                              } return or(rr.length - 1)
                          }

                          function yo(rr) {
                            return so(rr.colours, rr.age / rr.life, (Wr => rr.colours[Wr].colour), ((rr, Wr, or) => [Ho(rr[0], Wr[0], or), Ho(rr[1], Wr[1], or), Ho(rr[2], Wr[2], or), Ho(rr[3], Wr[3], or)]))
                          }

                          function io(rr, Wr, or) {
                            if (rr.age += or, rr.age >= rr.life) return !1;
                            const mr = function(rr) {
                              return 0 === rr.velocityFactors.length ? 1 : so(rr.velocityFactors, rr.age / rr.life, (Wr => rr.velocityFactors[Wr].factor), Ho)
                            }(rr) * or;
                            for (let Vr = 0; Vr < 3; Vr++) {
                              var xr;
                              rr.pos[Vr] += rr.dir[Vr] * mr, rr.dir[Vr] += (null !== (xr = Wr[Vr]) && void 0 !== xr ? xr : 0) * or
                            }
                            return !0
                          }

                          function Po(rr) {
                            return String(Math.round(1e6 * rr) / 1e6)
                          }

                          function jo(rr) {
                            return `[${rr.map(Po).join(", ")}]`
                          }

                          function rm(rr, Wr) {
                            const or = `${Wr}    `;
                            return `[\n${(uo(rr)?rr.map((rr=>{const Wr=[`${or}    timeFraction: ${Po(rr.timeFraction)},`,`${or}    minColor: ${jo(rr.minColor)},`];return rr.maxColor&&Wr.push(`${or}    maxColor: ${jo(rr.maxColor)},`),`${or}{\n${Wr.join("\n")}\n${or}},`})):rr.map((rr=>`
                            $ {
                              or
                            } {
                              color: $ {
                                jo(rr.color)
                              }
                            }, `))).join("\n")}\n${Wr}]`
                          }
                          const Wm = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            om = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const mm = .6;

                          function xm(rr, Wr) {
                            return `${Wr?"song":"sound"}:${rr}`
                          }
                          let Vm = {
                              track: null,
                              volume: mm
                            },
                            Zm = null,
                            dm = 0,
                            Rm = 0;
                          const gm = new Set;

                          function Xm(rr) {
                            Vm = {
                              ...Vm,
                              ...rr
                            }, gm.forEach((rr => {
                              rr()
                            }))
                          }

                          function nm(rr) {
                            Vm.track && Xm({
                              track: {
                                ...Vm.track,
                                ...rr
                              }
                            })
                          }

                          function Sm(rr) {
                            const [Wr, or] = (0, mr.useState)((() => rr(Vm))), xr = (0, mr.useRef)(rr);
                            return xr.current = rr, (0, mr.useEffect)((() => {
                              const rr = () => {
                                or((() => xr.current(Vm)))
                              };
                              return gm.add(rr), rr(), () => {
                                gm.delete(rr)
                              }
                            }), []), Wr
                          }

                          function Em() {
                            dm++;
                            const rr = Zm;
                            Zm = null, null === rr || void 0 === rr || rr.stop()
                          }

                          function Bm(rr, Wr) {
                            let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Em();
                            const xr = dm,
                              {
                                track: Vr
                              } = Vm,
                              Zr = Vr && Vr.name === rr && Vr.isSong === Wr ? Vr.duration : 0;
                            Rm = mr, Xm({
                              track: {
                                name: rr,
                                isSong: Wr,
                                status: "loading",
                                duration: Zr
                              }
                            }), Promise.all([or.e(284), or.e(297)]).then((() => or(41148))).then((or => {
                              let {
                                playDocsSound: Vr
                              } = or;
                              xr === dm && (Zm = Vr(rr, Wr, Vm.volume, mr, {
                                onPlay: rr => {
                                  xr === dm && nm({
                                    status: "playing",
                                    duration: rr
                                  })
                                },
                                onEnd: rr => {
                                  var Wr, or;
                                  xr === dm && (Zm = null, rr ? Xm({
                                    track: null
                                  }) : (Rm = null !== (Wr = null === (or = Vm.track) || void 0 === or ? void 0 : or.duration) && void 0 !== Wr ? Wr : 0, nm({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((Wr => {
                              console.error(`Could not play docs sound ${rr}`, Wr), xr === dm && Xm({
                                track: null
                              })
                            }))
                          }

                          function Nm() {
                            const {
                              track: rr
                            } = Vm;
                            if (!rr) return;
                            if ("playing" === rr.status && Zm) return Rm = Zm.GK(), Zm.pause(), void nm({
                              status: "paused"
                            });
                            if ("loading" === rr.status) return Em(), void nm({
                              status: "paused"
                            });
                            if (Zm) return void Zm.resume();
                            const Wr = rr.duration > 0 && Rm >= rr.duration - .05;
                            Bm(rr.name, rr.isSong, Wr ? 0 : Rm)
                          }

                          function Um() {
                            var rr;
                            return Zm && "playing" === (null === (rr = Vm.track) || void 0 === rr ? void 0 : rr.status) ? Zm.GK() : Rm
                          }

                          function zm(rr) {
                            var Wr;
                            null === (Wr = Zm) || void 0 === Wr || Wr.setVolume(rr), Xm({
                              volume: rr
                            })
                          }

                          function Dm() {
                            Em(), Rm = 0, Xm({
                              track: null
                            })
                          }
                          const pm = (0, mr.createContext)(null);
                          let Km = null;

                          function Lm() {
                            const [rr, Wr] = (0, mr.useState)(null);
                            return (0, mr.useEffect)((() => {
                              let rr = !1;
                              return Km ??= Promise.all([or.e(97), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(233), or.e(40), or.e(296)]).then((() => or(41098))), Km.then((or => {
                                rr || Wr(or)
                              }), (rr => {
                                console.error("Could not load the docs gallery's textures", rr), Km = null
                              })), () => {
                                rr = !0
                              }
                            }), []), rr
                          }
                          const lm = 24,
                            Qm = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Fm(rr, Wr) {
                            const or = "skins" === rr ? function(rr, Wr) {
                              const or = eo.find((Wr => rr.startsWith(Wr.heading)));
                              return or ? function(rr, Wr) {
                                return `${rr}-${Wr}`
                              }(or.prefix, Wr) : null
                            }(Wr.heading, Wr.name) : null;
                            return null === or ? null : `${to}/${or}.webp`
                          }

                          function am(rr) {
                            let {
                              kind: Wr,
                              entry: or,
                              assets: xr,
                              renderedUrl: Zr
                            } = rr;
                            const {
                              name: dr
                            } = or, [Rr, gr] = (0, mr.useState)(!1);
                            if ("icons" === Wr && IW(dr)) return (0, Br.jsx)(Lo.e, {
                              className: "DocsTileIcon",
                              name: dr
                            });
                            let Xr = null;
                            var nr;
                            if ("icons" === Wr) Xr = null !== (nr = null === xr || void 0 === xr ? void 0 : xr.getIngameIconUrl(dr)) && void 0 !== nr ? nr : null;
                            else if ("particles" === Wr) {
                              var Sr, Er, Nr;
                              Xr = null !== (Sr = null === xr || void 0 === xr ? void 0 : xr.getParticleTextureUrl(null !== (Er = null === (Nr = Mo(dr)) || void 0 === Nr ? void 0 : Nr.texture) && void 0 !== Er ? Er : dr)) && void 0 !== Sr ? Sr : null
                            } else "skins" === Wr && (Xr = null !== Zr && void 0 !== Zr ? Zr : Qm.test(dr) ? `/textures/charSkins/previews/${dr}_preview.png` : null);
                            return !Xr || Rr ? (0, Br.jsx)(Ur, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === Wr ? "person" : "image"
                            }) : (0, Br.jsx)("img", {
                              className: Vr()("DocsTileImage", {
                                Pixelated: "skins" !== Wr
                              }),
                              src: Xr,
                              srcSet: Xr === Zr ? `${Xr} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Xr}`), gr(!0)
                              }
                            })
                          }

                          function Cm(rr) {
                            let {
                              entry: Wr,
                              isSong: or
                            } = rr;
                            const mr = Sm((rr => {
                                let {
                                  track: mr
                                } = rr;
                                return (null === mr || void 0 === mr ? void 0 : mr.name) === Wr.name && mr.isSong === or ? mr.status : null
                              })),
                              xr = null !== mr && "paused" !== mr;
                            return (0, Br.jsxs)("button", {
                              type: "button",
                              id: Wr.anchor,
                              className: Vr()("DocsSoundTile", {
                                Playing: xr
                              }),
                              "data-docs-track": xm(Wr.name, or),
                              "aria-label": xr ? `Pause ${Wr.name}` : `Play ${Wr.name}`,
                              onClick: () => {
                                null !== mr ? Nm() : Bm(Wr.name, or)
                              },
                              children: [(0, Br.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Br.jsx)(Ur, {
                                  name: xr ? "pause" : "play"
                                })
                              }), (0, Br.jsx)("code", {
                                className: "DocsSoundName",
                                children: Wr.name
                              }), Wr.caption && (0, Br.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: Wr.caption
                              })]
                            })
                          }

                          function Am(rr) {
                            let {
                              kind: Wr,
                              names: or,
                              isSongs: xr
                            } = rr;
                            const Zr = Lm(),
                              [dr, Rr] = Dr(),
                              gr = !1 === (null === dr || void 0 === dr ? void 0 : dr.failed) ? dr.text : null,
                              Xr = (0, mr.useContext)(pm),
                              [nr, Sr] = (0, mr.useState)(""),
                              Er = nr.trim().toLowerCase(),
                              Nr = Er ? or.filter((rr => rr.name.toLowerCase().includes(Er))) : or;
                            return (0, Br.jsxs)("div", {
                              className: "DocsGallery",
                              children: [or.length > lm && (0, Br.jsx)(Ko, {
                                className: "DocsGalleryFilter",
                                value: nr,
                                placeholder: `Filter ${or.length} names\u2026`,
                                label: "Filter names",
                                onChange: Sr,
                                count: Er ? {
                                  visible: Nr.length,
                                  total: or.length
                                } : null
                              }), (0, Br.jsx)("div", {
                                className: Vr()("DocsGalleryGrid", `Kind-${Wr}`, {
                                  Songs: xr
                                }),
                                children: Nr.map((rr => {
                                  if ("sounds" === Wr) return (0, Br.jsx)(Cm, {
                                    entry: rr,
                                    isSong: xr
                                  }, rr.anchor);
                                  if (Xr && "particles" === Wr && Mo(rr.name)) return (0, Br.jsxs)("button", {
                                    type: "button",
                                    id: rr.anchor,
                                    className: Vr()("DocsTile Previewable", {
                                      Copied: gr === rr.name
                                    }),
                                    title: `Play "${rr.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Xr(rr.name), Rr(rr.name)
                                    },
                                    children: [(0, Br.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Br.jsx)(am, {
                                        kind: Wr,
                                        entry: rr,
                                        assets: Zr,
                                        renderedUrl: null
                                      }), (0, Br.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Br.jsx)(Ur, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Br.jsx)("span", {
                                      className: "DocsTileName",
                                      children: gr === rr.name ? "Copied!" : rr.name
                                    })]
                                  }, rr.anchor);
                                  const or = Fm(Wr, rr);
                                  return (0, Br.jsxs)("button", {
                                    type: "button",
                                    id: rr.anchor,
                                    className: Vr()("DocsTile", {
                                      Copied: gr === rr.name
                                    }),
                                    title: `Copy "${rr.name}"`,
                                    onClick: () => {
                                      Rr(rr.name)
                                    },
                                    children: [(0, Br.jsx)("span", {
                                      className: Vr()("DocsTilePreview", {
                                        Rendered: null !== or
                                      }),
                                      children: (0, Br.jsx)(am, {
                                        kind: Wr,
                                        entry: rr,
                                        assets: Zr,
                                        renderedUrl: or
                                      })
                                    }), (0, Br.jsx)("span", {
                                      className: "DocsTileName",
                                      children: gr === rr.name ? "Copied!" : rr.name
                                    })]
                                  }, rr.anchor)
                                }))
                              })]
                            })
                          }

                          function fm(rr) {
                            let {
                              kind: Wr,
                              content: or,
                              blocks: mr
                            } = rr;
                            return (0, Br.jsx)(Br.Fragment, {
                              children: Go(Wr, or, mr).map(((rr, or) => "block" === rr.kind ? (0, Br.jsx)(Eo, {
                                block: rr.block
                              }, or) : (0, Br.jsx)(Am, {
                                kind: Wr,
                                names: rr.names,
                                isSongs: rr.isSongs
                              }, or)))
                            })
                          }
                          const wm = [{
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

                          function Om(rr) {
                            let {
                              cards: Wr = wm,
                              label: or = "Start here"
                            } = rr;
                            const xr = (0, mr.useContext)(BW);
                            return (0, Br.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": or,
                              children: Wr.map((rr => {
                                let {
                                  pageId: Wr,
                                  countNoun: or
                                } = rr;
                                const mr = er(Wr);
                                return (0, Br.jsxs)(Zr.d, {
                                  to: Hr(xr, mr),
                                  className: "DocsLandingCard",
                                  children: [(0, Br.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Br.jsx)(Ur, {
                                      name: mr.icon
                                    })
                                  }), (0, Br.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: mr.title
                                  }), (0, Br.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: mr.summary
                                  }), or && (0, Br.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [vr(mr).sections.length, " ", or]
                                  })]
                                }, Wr)
                              }))
                            })
                          }
                          const km = 240;

                          function hm(rr) {
                            let {
                              faces: Wr
                            } = rr;
                            return (0, Br.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Br.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${Wr.top}")`
                                }
                              }), (0, Br.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${Wr.left}")`
                                }
                              }), (0, Br.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${Wr.right}")`
                                }
                              })]
                            })
                          }

                          function cm(rr) {
                            let {
                              src: Wr
                            } = rr;
                            const [or, xr] = (0, mr.useState)(!1);
                            return or ? null : (0, Br.jsx)("img", {
                              src: Wr,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${Wr}`), xr(!0)
                              }
                            })
                          }

                          function bm(rr) {
                            let {
                              kind: Wr
                            } = rr;
                            const or = po(Wr),
                              xr = Lm(),
                              Zr = (0, dr.n)(),
                              [Rr, gr] = (0, mr.useState)(""),
                              [Xr, nr] = (0, mr.useState)(null),
                              [Sr, Er] = (0, mr.useState)(km),
                              [Nr, zr] = (0, mr.useState)(null),
                              Dr = (0, mr.useRef)(null),
                              Kr = Rr.trim().toLowerCase();
                            (0, mr.useEffect)((() => {
                              const rr = (0, Fr.p)(Zr.hash),
                                mr = or.entries.find((or => co(Wr, or.name) === rr));
                              if (mr) Dr.current = mr.name, gr(mr.name), nr(null), zr(mr.name);
                              else if (null !== Dr.current) {
                                const rr = Dr.current;
                                Dr.current = null, gr((Wr => Wr === rr ? "" : Wr)), zr(null)
                              }
                            }), [or, Wr, Zr.hash, Zr.key]), (0, mr.useEffect)((() => {
                              var rr;
                              null !== Nr && (null === (rr = document.getElementById(co(Wr, Nr))) || void 0 === rr || rr.scrollIntoView({
                                block: "center"
                              }))
                            }), [Wr, Nr]);
                            const Lr = or.entries.filter((rr => (!Kr || rr.name.toLowerCase().includes(Kr)) && (!Xr || rr.variants.includes(Xr))));
                            return (0, Br.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [or.notes.length > 0 && (0, Br.jsx)("div", {
                                className: "DocsProse",
                                children: or.notes.map((rr => (0, Br.jsx)("p", {
                                  children: rr
                                }, rr)))
                              }), or.legend.length > 0 && (0, Br.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, Br.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, Br.jsx)("thead", {
                                    children: (0, Br.jsxs)("tr", {
                                      children: [(0, Br.jsx)("th", {
                                        children: "Code"
                                      }), (0, Br.jsx)("th", {
                                        children: "Variant"
                                      }), (0, Br.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, Br.jsx)("tbody", {
                                    children: or.legend.map((rr => (0, Br.jsxs)("tr", {
                                      children: [(0, Br.jsx)("td", {
                                        children: (0, Br.jsx)("button", {
                                          type: "button",
                                          className: Vr()("DocsVariantChip", {
                                            Active: Xr === rr.code
                                          }),
                                          "aria-pressed": Xr === rr.code,
                                          title: `Show only ${Wr} with ${rr.meaning} variants`,
                                          onClick: () => {
                                            nr(Xr === rr.code ? null : rr.code)
                                          },
                                          children: rr.code
                                        })
                                      }), (0, Br.jsx)("td", {
                                        children: rr.meaning
                                      }), (0, Br.jsx)("td", {
                                        children: (0, Br.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: rr.usage
                                        })
                                      })]
                                    }, rr.code)))
                                  })]
                                })
                              }), or.examples.length > 0 && (0, Br.jsx)(Qr, {
                                lang: "text",
                                code: or.examples.join("\n")
                              }), (0, Br.jsx)(Ko, {
                                className: "DocsFilterBar",
                                value: Rr,
                                placeholder: `Search ${or.entries.length} ${Wr}\u2026`,
                                label: `Search ${Wr}`,
                                onChange: rr => {
                                  gr(rr), Er(km)
                                },
                                count: Kr || Xr ? {
                                  visible: Lr.length,
                                  total: or.entries.length
                                } : null,
                                children: Xr && (0, Br.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    nr(null)
                                  },
                                  children: [Xr, " ", (0, Br.jsx)(Ur, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Br.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: Lr.slice(0, Sr).map((rr => {
                                  const or = "blocks" === Wr ? null === xr || void 0 === xr ? void 0 : xr.getBlockFaces(rr.name) : null,
                                    mr = xr && !or ? xr.getItemTextureUrl(rr.name) : null;
                                  return (0, Br.jsxs)("div", {
                                    id: co(Wr, rr.name),
                                    className: Vr()("DocsCatalogueTile", {
                                      Linked: rr.name === Nr
                                    }),
                                    children: [(0, Br.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [or && (0, Br.jsx)(hm, {
                                        faces: or
                                      }), mr && (0, Br.jsx)(cm, {
                                        src: mr
                                      })]
                                    }), (0, Br.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: rr.name
                                    }), rr.variants.length > 0 && (0, Br.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: rr.variants.map((rr => (0, Br.jsx)("span", {
                                        children: rr
                                      }, rr)))
                                    }), (0, Br.jsx)(pr, {
                                      text: rr.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, rr.name)
                                }))
                              }), Lr.length > Sr && (0, Br.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Er(Lr.length)
                                },
                                children: ["Show all ", Lr.length]
                              }), 0 === Lr.length && (0, Br.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", Wr, " match."]
                              })]
                            })
                          }
                          var Gm = or(7026),
                            tm = or(736);
                          const em = .95 * Gm.b;

                          function Im(rr) {
                            return /^\s*```/.test(rr)
                          }

                          function Mm(rr, Wr) {
                            const or = [
                              []
                            ];
                            let mr = !1;
                            for (const xr of rr.split("\n")) !mr && Wr(xr) && or.at(-1).length > 0 && or.push([]), Im(xr) && (mr = !mr), or.at(-1).push(xr);
                            return or.map((rr => rr.join("\n").trim())).filter(Boolean)
                          }

                          function Jm(rr, Wr) {
                            const or = `${"#".repeat(Wr)} `,
                              mr = [];
                            let xr = !1;
                            for (const Vr of rr.split("\n")) Im(Vr) ? xr = !xr : !xr && Vr.startsWith(or) && mr.push(Vr.slice(or.length).trim());
                            return mr
                          }

                          function qm(rr) {
                            return rr.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class Hm {
                            constructor(rr, Wr) {
                              this.origin = Wr, this.pages = void 0, this.partPaths = new Map;
                              const or = rr.map((rr => {
                                const Wr = Wr => this.resolveLinks(rr, Wr).length,
                                  or = function(rr, Wr) {
                                    const or = rr.map((rr => Wr(rr.markdown) + 2)),
                                      mr = or.reduce(((rr, Wr) => rr + Wr), 0),
                                      xr = mr / Math.ceil(mr / em),
                                      Vr = [];
                                    let Zr = 0;
                                    return rr.forEach(((rr, Wr) => {
                                      const mr = or[Wr];
                                      (0 === Vr.length || Zr + mr > em || Zr + mr / 2 > xr) && (Vr.push([]), Zr = 0), Vr.at(-1).push(rr), Zr += mr
                                    })), Vr
                                  }(function(rr, Wr) {
                                    return Mm(rr, (rr => rr.startsWith("## "))).flatMap((rr => {
                                      var or;
                                      const mr = null !== (or = Jm(rr, 2)[0]) && void 0 !== or ? or : "";
                                      if (Wr(rr) <= em) return [{
                                        markdown: rr,
                                        section: mr
                                      }];
                                      let xr = !1,
                                        Vr = "";
                                      return Mm(rr, (rr => {
                                        const Wr = xr && "" !== rr.trim();
                                        return xr = "" === rr.trim(), Wr
                                      })).map((rr => {
                                        var Wr;
                                        const or = Jm(rr, 3),
                                          xr = rr.startsWith("### ") ? or[0] : Vr;
                                        return Vr = null !== (Wr = or.at(-1)) && void 0 !== Wr ? Wr : Vr, {
                                          markdown: rr,
                                          section: mr || xr
                                        }
                                      }))
                                    }))
                                  }(qm(rr), Wr), Wr);
                                return {
                                  page: rr,
                                  groups: or.length > 1 ? or : []
                                }
                              }));
                              for (const {
                                  page: mr,
                                  groups: xr
                                }
                                of or) xr.forEach(((rr, Wr) => {
                                const or = (0, Gm.t)(mr.slug, Wr);
                                for (const xr of rr.flatMap((rr => [...Jm(rr.markdown, 2), ...Jm(rr.markdown, 3)]))) {
                                  const rr = `${mr.id}#${(0,Fr.t)(xr)}`;
                                  this.partPaths.has(rr) || this.partPaths.set(rr, or)
                                }
                              }));
                              this.pages = or.map((rr => {
                                let {
                                  page: Wr,
                                  groups: or
                                } = rr;
                                return {
                                  page: Wr,
                                  path: (0, Gm.q)(Wr.slug),
                                  markdown: `# ${Wr.title}\n\n${this.resolveLinks(Wr,qm(Wr))}\n`,
                                  parts: or.map(((rr, mr) => this.renderPart(Wr, rr, mr, or.length)))
                                }
                              }))
                            }
                            url(rr) {
                              return `${this.origin}${rr}`
                            }
                            getPage(rr) {
                              return this.pages.find((Wr => Wr.page.id === rr))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((rr => (rr.parts.length > 0 ? rr.parts : [{
                                path: rr.path,
                                label: "",
                                markdown: rr.markdown
                              }]).filter((rr => rr.markdown.length > Gm.b))))
                            }
                            markdownUrl(rr, Wr) {
                              const or = Wr && this.partPaths.get(`${rr.id}#${Wr}`) || (0, Gm.q)(rr.slug);
                              return this.url(Wr ? `${or}#${Wr}` : or)
                            }
                            resolveLinks(rr, Wr) {
                              return Wr.replace(/\]\((#[^)]+)\)/g, ((Wr, or) => {
                                var mr;
                                const xr = null !== (mr = Jr(or)) && void 0 !== mr ? mr : this.samePageTarget(rr, or);
                                return xr ? `](${this.markdownUrl(xr.page,xr.anchor)})` : Wr
                              }))
                            }
                            samePageTarget(rr, Wr) {
                              const or = (0, Fr.t)(Wr.slice(1));
                              return Mr(rr, or) ? {
                                page: rr,
                                anchor: or
                              } : null
                            }
                            renderPart(rr, Wr, or, mr) {
                              const xr = function(rr) {
                                  const Wr = rr.map((rr => rr.section)).filter(Boolean);
                                  if (0 === Wr.length) return "";
                                  const or = Wr[0],
                                    mr = Wr.at(-1);
                                  return or === mr ? or : `${or} to ${mr}`
                                }(Wr),
                                Vr = Wr.map((rr => rr.markdown)).join("\n\n"),
                                Zr = xr ? `It covers ${xr}. ` : "",
                                dr = `Part ${or+1} of ${mr} of [${rr.title}](${this.url((0,Gm.q)(rr.slug))}). ${Zr}[llms.txt](${this.url(Gm.h)}) lists every part.`;
                              return {
                                path: (0, Gm.t)(rr.slug, or),
                                label: xr,
                                markdown: `# ${rr.title}, part ${or+1} of ${mr}\n\n${dr}\n\n${this.resolveLinks(rr,Vr)}\n`
                              }
                            }
                            llmsTxt(rr) {
                              const Wr = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${um(Gm.b)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const or of tr) {
                                Wr.push("", `## ${or.title}`, "");
                                for (const rr of or.pageIds) {
                                  const or = this.getPage(rr),
                                    {
                                      page: mr,
                                      parts: xr
                                    } = or,
                                    Vr = `About ${um(or.markdown.length)} tokens${xr.length>0?`, in ${xr.length} parts:`:"."}`;
                                  Wr.push(`- [${mr.title}](${this.url(or.path)}): ${mr.summary} ${Vr}`), xr.forEach(((rr, or) => {
                                    Wr.push(`  - [Part ${or+1}${rr.label?`: ${rr.label}`:""}](${this.url(rr.path)})`)
                                  }))
                                }
                              }
                              return Wr.push("", "## Optional", "", `- [Every page in one file](${this.url(Gm.e)}): About ${um(rr.length)} tokens, for a model with a large context window.`, ""), Wr.join("\n")
                            }
                            llmsFullTxt() {
                              return tr.flatMap((rr => rr.pageIds.map((rr => this.getPage(rr).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const rr = this.llmsFullTxt(),
                                Wr = this.llmsTxt(rr),
                                or = new Map([
                                  [Gm.m, Wr],
                                  [Gm.h, Wr],
                                  [Gm.e, rr]
                                ]);
                              for (const mr of this.pages) {
                                or.set(mr.path, mr.markdown);
                                for (const rr of mr.parts) or.set(rr.path, rr.markdown)
                              }
                              return or
                            }
                          }

                          function um(rr) {
                            return `${Math.max(1,Math.round(rr/4e3))}K`
                          }
                          let Tm = null;

                          function Ym() {
                            return Tm ??= new Hm(Gr, tm.d), Tm
                          }
                          var sm = or(7032);
                          const ym = [sm.g, sm.m];

                          function im(rr) {
                            return Ym().getPage(rr.id).parts.length > 0 ? `Read ${Gm.k}, then the parts of the Bloxd Code API's ${rr.title} page it lists, so I can ask questions about it.` : `Read ${tm.d}${(0,Gm.q)(rr.slug)} so I can ask questions about it. ${sm.j}`
                          }

                          function Pm(rr) {
                            let {
                              page: Wr
                            } = rr;
                            const [or, mr] = Dr();
                            return (0, Br.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Br.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  mr(Ym().getPage(Wr.id).markdown)
                                },
                                children: [(0, Br.jsx)(Ur, {
                                  name: !1 === (null === or || void 0 === or ? void 0 : or.failed) ? "check" : "copy"
                                }), (0, Br.jsx)("span", {
                                  children: or ? or.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), ym.map((rr => (0, Br.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, sm.c)(rr, im(Wr)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Br.jsx)(Ur, {
                                  name: "external-link"
                                }), (0, Br.jsxs)("span", {
                                  children: ["Open in ", rr.name]
                                })]
                              }, rr.name)))]
                            })
                          }
                          var jm = or(7040);

                          function rx(rr) {
                            let {
                              label: Wr,
                              min: or,
                              max: mr,
                              step: xr,
                              low: Vr,
                              high: Zr,
                              onChange: dr
                            } = rr;
                            return (0, Br.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Br.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Br.jsx)("span", {
                                  children: Wr
                                }), (0, Br.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Vr === Zr ? Vr : `${Vr}\u2013${Zr}`
                                })]
                              }), (0, Br.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Br.jsx)("input", {
                                  type: "range",
                                  min: or,
                                  max: mr,
                                  step: xr,
                                  value: Math.min(mr, Vr),
                                  "aria-label": `Minimum ${Wr.toLowerCase()}`,
                                  onChange: rr => {
                                    const Wr = Number(rr.target.value);
                                    dr(Wr, Math.max(Wr, Zr))
                                  }
                                }), (0, Br.jsx)("input", {
                                  type: "range",
                                  min: or,
                                  max: mr,
                                  step: xr,
                                  value: Math.min(mr, Zr),
                                  "aria-label": `Maximum ${Wr.toLowerCase()}`,
                                  onChange: rr => {
                                    const Wr = Number(rr.target.value);
                                    dr(Math.min(Wr, Vr), Wr)
                                  }
                                })]
                              })]
                            })
                          }

                          function Wx(rr) {
                            let {
                              label: Wr,
                              min: or,
                              max: mr,
                              step: xr,
                              value: Vr,
                              onChange: Zr,
                              format: dr = String
                            } = rr;
                            return (0, Br.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Br.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Br.jsx)("span", {
                                  children: Wr
                                }), (0, Br.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: dr(Vr)
                                })]
                              }), (0, Br.jsx)("input", {
                                type: "range",
                                min: or,
                                max: mr,
                                step: xr,
                                value: Math.min(mr, Math.max(or, Vr)),
                                "aria-label": Wr,
                                onChange: rr => {
                                  Zr(Number(rr.target.value))
                                }
                              })]
                            })
                          }

                          function ox(rr) {
                            let {
                              opts: Wr,
                              onChange: or
                            } = rr;
                            const mr = Wr.colorGradients;
                            if (!uo(mr)) return (0, Br.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Br.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Br.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Br.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: mr.map(((rr, Wr) => (0, Br.jsx)("input", {
                                  type: "color",
                                  value: (0, jm.e)(rr.color),
                                  "aria-label": `Colour ${Wr+1}`,
                                  onChange: rr => {
                                    const xr = [...mr];
                                    xr[Wr] = {
                                      color: (0, jm.b)(rr.target.value)
                                    }, or(xr)
                                  }
                                }, Wr)))
                              })]
                            });
                            const xr = (rr, Wr) => {
                              const xr = [...mr];
                              xr[rr] = Wr, or(xr)
                            };
                            return (0, Br.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Br.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Br.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, Br.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), mr.map(((rr, Wr) => {
                                var or;
                                const mr = null !== (or = rr.maxColor) && void 0 !== or ? or : rr.minColor;
                                return (0, Br.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Br.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * rr.timeFraction), "%"]
                                  }), (0, Br.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,jm.e)(rr.minColor)}, ${(0,jm.e)(mr)})`
                                    }
                                  }), (0, Br.jsx)("input", {
                                    type: "color",
                                    value: (0, jm.e)(rr.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*rr.timeFraction)}%`,
                                    onChange: or => {
                                      xr(Wr, {
                                        ...rr,
                                        minColor: [...(0, jm.b)(or.target.value), rr.minColor[3]]
                                      })
                                    }
                                  }), (0, Br.jsx)("input", {
                                    type: "color",
                                    value: (0, jm.e)(mr),
                                    "aria-label": `Maximum colour at ${Math.round(100*rr.timeFraction)}%`,
                                    onChange: or => {
                                      xr(Wr, {
                                        ...rr,
                                        maxColor: [...(0, jm.b)(or.target.value), mr[3]]
                                      })
                                    }
                                  })]
                                }, Wr)
                              }))]
                            })
                          }
                          const mx = [-.5, -.5, -.5],
                            xx = [.5, .5, .5],
                            Vx = [0, 1, 2, 3, 4, 5, 6, 7].map((rr => [1 & rr ? xx[0] : mx[0], 2 & rr ? xx[1] : mx[1], 4 & rr ? xx[2] : mx[2]]));class Zx {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(rr, Wr, or, mr) {
                              const xr = Math.round(31 * Wr),
                                Vr = Math.round(31 * or),
                                Zr = Math.round(31 * mr),
                                dr = `${xr}|${Vr}|${Zr}`;
                              let Rr = this.tints.get(rr);
                              (!Rr || Rr.size > 2e3) && (Rr = new Map, this.tints.set(rr, Rr));
                              let gr = Rr.get(dr);
                              if (gr) return gr;
                              gr = document.createElement("canvas"), gr.width = rr.naturalWidth || 16, gr.height = rr.naturalHeight || 16;
                              const Xr = gr.getContext("2d");
                              return Xr ? (Xr.imageSmoothingEnabled = !1, Xr.drawImage(rr, 0, 0, gr.width, gr.height), Xr.globalCompositeOperation = "multiply", Xr.fillStyle = `rgb(${xr/31*255}, ${Vr/31*255}, ${Zr/31*255})`, Xr.fillRect(0, 0, gr.width, gr.height), Xr.globalCompositeOperation = "destination-in", Xr.drawImage(rr, 0, 0, gr.width, gr.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), Rr.set(dr, gr), gr
                            }
                          }

                          function dx(rr) {
                            let {
                              opts: Wr,
                              textureUrl: or,
                              burst: xr,
                              paused: Vr
                            } = rr;
                            const Zr = (0, mr.useRef)(null),
                              dr = (0, mr.useRef)(Wr);
                            dr.current = Wr;
                            const Rr = (0, mr.useRef)(Vr);
                            Rr.current = Vr;
                            const gr = (0, mr.useRef)(null),
                              Xr = (0, mr.useRef)(null),
                              nr = (0, mr.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(rr) {
                                let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const or = [-.5, -.5, -.5],
                                  mr = [.5, .5, .5];
                                let xr = .5;
                                for (let Vr = 0; Vr < 40; Vr++) {
                                  const Vr = Yo(rr, or, mr, Wr),
                                    Zr = Math.max(Vr.life / 30, .001);
                                  for (; io(Vr, rr.gravity, Zr);) xr = Math.max(xr, Math.hypot(Vr.pos[0], Vr.pos[1], Vr.pos[2]) + Vr.size / 2)
                                }
                                return xr
                              }(Wr)))), [Wr]),
                              Sr = (0, mr.useRef)(nr);
                            return Sr.current = nr, (0, mr.useEffect)((() => {
                              if (gr.current = null, !or) return;
                              const rr = new Image;
                              let Wr = !1;
                              return rr.onload = () => {
                                Wr || (gr.current = rr)
                              }, rr.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${or}`)
                              }, rr.src = or, () => {
                                Wr = !0
                              }
                            }), [or]), (0, mr.useEffect)((() => {
                              var rr;
                              null === (rr = Xr.current) || void 0 === rr || rr.call(Xr)
                            }), [Wr, xr]), (0, mr.useEffect)((() => {
                              const rr = Zr.current,
                                Wr = null === rr || void 0 === rr ? void 0 : rr.getContext("2d");
                              if (!rr || !Wr) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const or = new Zx;
                              let mr = [],
                                xr = 0,
                                Vr = -.7,
                                nr = Sr.current,
                                Er = performance.now(),
                                Br = 0,
                                Nr = !0,
                                Ur = null;
                              const zr = () => {
                                const rr = dr.current,
                                  Wr = Math.min(400, Math.max(0, Math.ceil(rr.manualEmitCount)));
                                mr = [];
                                for (let or = 0; or < Wr; or++) mr.push(Yo(rr, mx, xx, Math.random));
                                xr = 0
                              };
                              Xr.current = zr, zr();
                              const Dr = Zr => {
                                Br = requestAnimationFrame(Dr);
                                const Xr = Math.min(.05, (Zr - Er) / 1e3);
                                if (Er = Zr, !Nr) return;
                                const pr = window.devicePixelRatio || 1,
                                  Kr = Math.round(rr.clientWidth * pr),
                                  Lr = Math.round(rr.clientHeight * pr);
                                if (0 === Kr || 0 === Lr) return;
                                rr.width === Kr && rr.height === Lr || (rr.width = Kr, rr.height = Lr);
                                const lr = dr.current;
                                null === Ur && (Vr += .18 * Xr), nr += (Sr.current - nr) * Math.min(1, 4 * Xr);
                                const Qr = .6 * Xr;
                                mr = mr.filter((rr => io(rr, lr.gravity, Qr))), 0 !== mr.length || Rr.current || (xr += Xr, xr > .6 && zr());
                                const Fr = function(rr, Wr, or, mr) {
                                  const xr = 3.2 * mr,
                                    Vr = .44 * Math.min(rr, Wr) * xr / mr,
                                    Zr = Math.cos(or),
                                    dr = Math.sin(or),
                                    Rr = Math.cos(.42),
                                    gr = Math.sin(.42);
                                  return (or, mr, Xr) => {
                                    const nr = or * dr + Xr * Zr,
                                      Sr = xr - (mr * gr + nr * Rr);
                                    if (Sr < .05) return null;
                                    const Er = Vr / Sr;
                                    return {
                                      x: rr / 2 + (or * Zr - Xr * dr) * Er,
                                      y: Wr / 2 - (mr * Rr - nr * gr) * Er,
                                      scale: Er,
                                      depth: Sr
                                    }
                                  }
                                }(Kr, Lr, Vr, nr);
                                ! function(rr, Wr, or, mr, xr) {
                                  const Vr = rr.createLinearGradient(0, 0, 0, or);
                                  Vr.addColorStop(0, "#23262d"), Vr.addColorStop(1, "#16181c"), rr.globalCompositeOperation = "source-over", rr.globalAlpha = 1, rr.fillStyle = Vr, rr.fillRect(0, 0, Wr, or);
                                  const Zr = (Wr, or) => {
                                      const xr = mr(Wr[0], Wr[1], Wr[2]),
                                        Vr = mr(or[0], or[1], or[2]);
                                      xr && Vr && (rr.beginPath(), rr.moveTo(xr.x, xr.y), rr.lineTo(Vr.x, Vr.y), rr.stroke())
                                    },
                                    dr = Math.ceil(xr) + 1,
                                    Rr = mx[1];
                                  rr.lineWidth = 1, rr.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let gr = -dr; gr <= dr; gr++) Zr([gr + .5, Rr, .5 - dr], [gr + .5, Rr, dr + .5]), Zr([.5 - dr, Rr, gr + .5], [dr + .5, Rr, gr + .5]);
                                  rr.strokeStyle = "rgba(255, 255, 255, 0.28)", rr.setLineDash([4, 4]);
                                  for (const gr of Vx)
                                    for (const rr of Vx) {
                                      const Wr = [0, 1, 2].filter((Wr => gr[Wr] !== rr[Wr]));
                                      1 === Wr.length && gr[Wr[0]] < rr[Wr[0]] && Zr(gr, rr)
                                    }
                                  rr.setLineDash([])
                                }(Wr, Kr, Lr, Fr, nr);
                                const ar = gr.current,
                                  Cr = mr.map((rr => ({
                                    particle: rr,
                                    at: Fr(rr.pos[0], rr.pos[1], rr.pos[2])
                                  }))).filter((rr => null !== rr.at)).sort(((rr, Wr) => Wr.at.depth - rr.at.depth));
                                Wr.imageSmoothingEnabled = !1;
                                for (const rr of function(rr) {
                                    switch (rr) {
                                      case vo.e.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case vo.e.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case vo.e.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case vo.e.MultiplyAdd:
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
                                  }(lr.blendMode)) {
                                  Wr.globalCompositeOperation = rr.operation;
                                  for (const {
                                      particle: mr,
                                      at: xr
                                    }
                                    of Cr) {
                                    const [Vr, Zr, dr, Rr] = yo(mr), gr = Math.max(1, mr.size * xr.scale);
                                    Wr.globalAlpha = rr.usesAlpha ? Math.min(1, Math.max(0, Rr)) : 1, ar ? Wr.drawImage(or.get(ar, Vr, Zr, dr), xr.x - gr / 2, xr.y - gr / 2, gr, gr) : (Wr.fillStyle = `rgb(${255*Vr}, ${255*Zr}, ${255*dr})`, Wr.fillRect(xr.x - gr / 2, xr.y - gr / 2, gr, gr))
                                  }
                                }
                                Wr.globalCompositeOperation = "source-over", Wr.globalAlpha = 1
                              };
                              Br = requestAnimationFrame(Dr);
                              const pr = new IntersectionObserver((rr => {
                                let [Wr] = rr;
                                Nr = Wr.isIntersecting
                              }));
                              pr.observe(rr);
                              const Kr = Wr => {
                                  Ur = Wr.clientX, rr.setPointerCapture(Wr.pointerId)
                                },
                                Lr = rr => {
                                  null !== Ur && (Vr += .01 * (rr.clientX - Ur), Ur = rr.clientX)
                                },
                                lr = () => {
                                  Ur = null
                                };
                              return rr.addEventListener("pointerdown", Kr), rr.addEventListener("pointermove", Lr), rr.addEventListener("pointerup", lr), rr.addEventListener("pointercancel", lr), () => {
                                cancelAnimationFrame(Br), pr.disconnect(), Xr.current = null, rr.removeEventListener("pointerdown", Kr), rr.removeEventListener("pointermove", Lr), rr.removeEventListener("pointerup", lr), rr.removeEventListener("pointercancel", lr)
                              }
                            }), []), (0, Br.jsx)("canvas", {
                              ref: Zr,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${Wr.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const Rx = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            gx = [{
                              mode: vo.e.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: vo.e.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: vo.e.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: vo.e.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: vo.e.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            Xx = (0, mr.forwardRef)((function(rr, Wr) {
                              var or, xr;
                              let {
                                textures: Zr
                              } = rr;
                              const dr = Lm(),
                                Rr = (0, mr.useRef)(null),
                                [gr, Xr] = (0, mr.useState)(Jo),
                                [nr, Sr] = (0, mr.useState)("example"),
                                [Er, Nr] = (0, mr.useState)(0),
                                [zr, Dr] = (0, mr.useState)(!1),
                                Kr = rr => {
                                  const Wr = "example" === rr ? Jo : Mo(rr);
                                  Wr && (Xr(Wr), Sr(rr))
                                };
                              (0, mr.useImperativeHandle)(Wr, (() => ({
                                preview: rr => {
                                  var Wr;
                                  Kr(rr), null === (Wr = Rr.current) || void 0 === Wr || Wr.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const Lr = rr => {
                                  Xr({
                                    ...gr,
                                    ...rr
                                  }), Sr(null)
                                },
                                lr = function(rr, Wr) {
                                  if (null !== Wr) return `${Wm}    presetId: "${Wr}",\n${om}\n})`;
                                  const or = rr.velocityGradients.map((rr => `        {\n            timeFraction: ${Po(rr.timeFraction)},\n            factor: ${Po(rr.factor)},\n            factor2: ${Po(rr.factor2)},\n        },`)),
                                    mr = [`    dir1: ${jo(rr.dir1)},`, `    dir2: ${jo(rr.dir2)},`, om, `    texture: "${rr.texture}",`, `    minLifeTime: ${Po(rr.minLifeTime)},`, `    maxLifeTime: ${Po(rr.maxLifeTime)},`, `    minEmitPower: ${Po(rr.minEmitPower)},`, `    maxEmitPower: ${Po(rr.maxEmitPower)},`, `    minSize: ${Po(rr.minSize)},`, `    maxSize: ${Po(rr.maxSize)},`, `    manualEmitCount: ${Po(rr.manualEmitCount)},`, `    gravity: ${jo(rr.gravity)},`, `    colorGradients: ${rm(rr.colorGradients,"    ")},`, `    velocityGradients: ${or.length>0?`[\n${or.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Po(rr.blendMode)},`];
                                  return void 0 !== rr.hideDist && mr.push(`    hideDist: ${Po(rr.hideDist)},`), `${Wm}${mr.join("\n")}\n})`
                                }(gr, null === nr || "example" === nr ? null : nr),
                                Fr = Zr.includes(gr.texture) ? Zr : [...Zr, gr.texture];
                              return (0, Br.jsxs)("section", {
                                ref: Rr,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, Br.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, Br.jsxs)("div", {
                                    children: [(0, Br.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, Br.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, Br.jsx)(pr, {
                                    text: lr,
                                    label: "Copy code"
                                  })]
                                }), (0, Br.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Br.jsx)("button", {
                                    type: "button",
                                    className: Vr()("DocsVariantChip", {
                                      Active: "example" === nr
                                    }),
                                    onClick: () => {
                                      Kr("example")
                                    },
                                    children: "Example"
                                  }), Rx.filter((rr => null !== Mo(rr))).map((rr => (0, Br.jsx)("button", {
                                    type: "button",
                                    className: Vr()("DocsVariantChip", {
                                      Active: nr === rr
                                    }),
                                    onClick: () => {
                                      Kr(rr)
                                    },
                                    children: rr
                                  }, rr))), (0, Br.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== nr && void 0 !== nr ? nr : "custom",
                                    "aria-label": "Preset",
                                    onChange: rr => {
                                      Kr(rr.target.value)
                                    },
                                    children: [(0, Br.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === nr && (0, Br.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Io.b.map((rr => (0, Br.jsx)("option", {
                                      value: rr,
                                      children: rr
                                    }, rr)))]
                                  })]
                                }), (0, Br.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Br.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Br.jsx)(dx, {
                                      opts: gr,
                                      textureUrl: null !== (or = null === dr || void 0 === dr ? void 0 : dr.getParticleTextureUrl(gr.texture)) && void 0 !== or ? or : null,
                                      burst: Er,
                                      paused: zr
                                    }), (0, Br.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Br.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          Nr(Er + 1)
                                        },
                                        children: [(0, Br.jsx)(Ur, {
                                          name: "replay"
                                        }), (0, Br.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Br.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": zr,
                                        onClick: () => {
                                          Dr(!zr)
                                        },
                                        children: [(0, Br.jsx)(Ur, {
                                          name: zr ? "play" : "pause"
                                        }), (0, Br.jsx)("span", {
                                          children: zr ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, Br.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, Br.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Br.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, Br.jsx)("span", {
                                          children: "Texture"
                                        }), (0, Br.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: gr.texture
                                        })]
                                      }), (0, Br.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: Fr.map((rr => {
                                          var Wr;
                                          const or = null !== (Wr = null === dr || void 0 === dr ? void 0 : dr.getParticleTextureUrl(rr)) && void 0 !== Wr ? Wr : null;
                                          return (0, Br.jsx)("button", {
                                            type: "button",
                                            className: Vr()("DocsParticleTexture", {
                                              Active: gr.texture === rr
                                            }),
                                            title: rr,
                                            "aria-label": rr,
                                            "aria-pressed": gr.texture === rr,
                                            onClick: () => {
                                              Lr({
                                                texture: rr
                                              })
                                            },
                                            children: or ? (0, Br.jsx)("img", {
                                              src: or,
                                              alt: ""
                                            }) : (0, Br.jsx)(Ur, {
                                              name: "image"
                                            })
                                          }, rr)
                                        }))
                                      })]
                                    }), (0, Br.jsx)(Wx, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: gr.manualEmitCount,
                                      onChange: rr => {
                                        Lr({
                                          manualEmitCount: rr
                                        })
                                      }
                                    }), (0, Br.jsx)(rx, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: gr.minLifeTime,
                                      high: gr.maxLifeTime,
                                      onChange: (rr, Wr) => {
                                        Lr({
                                          minLifeTime: rr,
                                          maxLifeTime: Wr
                                        })
                                      }
                                    }), (0, Br.jsx)(rx, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: gr.minEmitPower,
                                      high: gr.maxEmitPower,
                                      onChange: (rr, Wr) => {
                                        Lr({
                                          minEmitPower: rr,
                                          maxEmitPower: Wr
                                        })
                                      }
                                    }), (0, Br.jsx)(rx, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: gr.minSize,
                                      high: gr.maxSize,
                                      onChange: (rr, Wr) => {
                                        Lr({
                                          minSize: rr,
                                          maxSize: Wr
                                        })
                                      }
                                    }), (0, Br.jsx)(Wx, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (xr = gr.gravity[1]) && void 0 !== xr ? xr : 0,
                                      onChange: rr => {
                                        var Wr, or;
                                        Lr({
                                          gravity: [null !== (Wr = gr.gravity[0]) && void 0 !== Wr ? Wr : 0, rr, null !== (or = gr.gravity[2]) && void 0 !== or ? or : 0]
                                        })
                                      }
                                    }), (0, Br.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Br.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, Br.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, Br.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: gr.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: rr => {
                                          Lr({
                                            blendMode: Number(rr.target.value)
                                          })
                                        },
                                        children: gx.map((rr => {
                                          let {
                                            mode: Wr,
                                            label: or
                                          } = rr;
                                          return (0, Br.jsx)("option", {
                                            value: Wr,
                                            children: or
                                          }, Wr)
                                        }))
                                      })]
                                    }), (0, Br.jsx)(ox, {
                                      opts: gr,
                                      onChange: rr => {
                                        Lr({
                                          colorGradients: rr
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Br.jsx)(Qr, {
                                  code: lr,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var nx = or(7047),
                            Sx = or(2286);

                          function Ex(rr, Wr) {
                            return rr ? nx.e.includes(Wr) ? rr.getIngameIconUrl(Wr) : rr.getItemIconUrl(Wr) : null
                          }

                          function Bx(rr) {
                            var Wr, or, mr;
                            let {
                              part: xr,
                              assets: Zr
                            } = rr;
                            const dr = Ex(Zr, xr.icon),
                              Rr = null !== (Wr = null === (or = xr.style) || void 0 === or ? void 0 : or.fontSize) && void 0 !== Wr ? Wr : "1.8em",
                              gr = (0, tW.Rb)(xr.style);
                            return (0, Br.jsxs)("span", {
                              className: Vr()("DocsBloxdTextIcon", {
                                Missing: !dr
                              }),
                              style: {
                                width: Rr,
                                height: Rr,
                                opacity: null === (mr = xr.style) || void 0 === mr ? void 0 : mr.opacity
                              },
                              title: dr ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [dr && gr && (0, Br.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: gr,
                                  maskImage: `url("${dr}")`,
                                  WebkitMaskImage: `url("${dr}")`
                                }
                              }), dr ? (0, Br.jsx)("img", {
                                src: dr,
                                alt: "",
                                className: Vr()({
                                  Tinted: gr
                                })
                              }) : (0, Br.jsx)(Ur, {
                                name: "image"
                              })]
                            })
                          }

                          function Nx(rr) {
                            let {
                              parts: Wr,
                              className: or
                            } = rr;
                            const mr = Lm(),
                              xr = [];
                            let Zr = [];
                            const dr = rr => {
                              Zr.length > 0 && (xr.push((0, Br.jsx)(Sx.d, {
                                text: Zr
                              }, `run-${rr}`)), Zr = [])
                            };
                            return Wr.forEach(((rr, Wr) => {
                              "icon" !== JW(rr) || IW(rr.icon) ? Zr.push(rr) : (dr(Wr), xr.push((0, Br.jsx)(Bx, {
                                part: rr,
                                assets: mr
                              }, `icon-${Wr}`)))
                            })), dr(Wr.length), (0, Br.jsx)("div", {
                              className: Vr()("DocsStyledTextPreview", or),
                              children: xr
                            })
                          }
                          const Ux = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let zx = null;

                          function Dx(rr) {
                            if (zx ??= document.createElement("canvas").getContext("2d"), !zx) return "#000000";
                            zx.fillStyle = "#000000", zx.fillStyle = rr;
                            const Wr = zx.fillStyle;
                            return Wr.startsWith("#") ? Wr : "#000000"
                          }

                          function px(rr) {
                            let {
                              value: Wr,
                              label: or,
                              onChange: mr
                            } = rr;
                            return (0, Br.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Br.jsx)("input", {
                                type: "color",
                                value: Dx(Wr),
                                "aria-label": `${or} picker`,
                                onChange: rr => {
                                  mr(rr.target.value)
                                }
                              }), (0, Br.jsx)("input", {
                                type: "text",
                                value: Wr,
                                placeholder: "#ffb914 or gold",
                                "aria-label": or,
                                spellCheck: !1,
                                onChange: rr => {
                                  mr(rr.target.value)
                                }
                              })]
                            })
                          }

                          function Kx(rr) {
                            let {
                              value: Wr,
                              fontAwesomeIcons: or,
                              onChange: xr
                            } = rr;
                            const Zr = Lm(),
                              [dr, Rr] = (0, mr.useState)(IW(Wr) ? "fontAwesome" : "bloxd"),
                              [gr, Xr] = (0, mr.useState)(""),
                              nr = gr.trim().toLowerCase(),
                              Sr = "bloxd" === dr ? nx.e : or,
                              Er = nr ? Sr.filter((rr => rr.toLowerCase().includes(nr))) : Sr;
                            return (0, Br.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Br.jsx)("input", {
                                type: "text",
                                value: Wr,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: rr => {
                                  xr(rr.target.value)
                                }
                              }), (0, Br.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, Br.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((rr => (0, Br.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": dr === rr,
                                    className: Vr()("DocsVariantChip", {
                                      Active: dr === rr
                                    }),
                                    onClick: () => {
                                      Rr(rr)
                                    },
                                    children: "bloxd" === rr ? `Bloxd icons (${nx.e.length})` : `Font Awesome (${or.length})`
                                  }, rr))), (0, Br.jsx)("input", {
                                    type: "search",
                                    value: gr,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: rr => {
                                      Xr(rr.target.value)
                                    }
                                  })
                                ]
                              }), (0, Br.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [Er.map((rr => {
                                  const or = "bloxd" === dr ? Ex(Zr, rr) : null;
                                  return (0, Br.jsx)("button", {
                                    type: "button",
                                    title: rr,
                                    "aria-label": rr,
                                    "aria-pressed": rr === Wr,
                                    className: Vr()("DocsIconPickerOption", {
                                      Active: rr === Wr
                                    }),
                                    onClick: () => {
                                      xr(rr)
                                    },
                                    children: "fontAwesome" === dr ? (0, Br.jsx)(Lo.e, {
                                      name: rr
                                    }) : or ? (0, Br.jsx)("img", {
                                      src: or,
                                      alt: ""
                                    }) : (0, Br.jsx)(Ur, {
                                      name: "image"
                                    })
                                  }, rr)
                                })), 0 === Er.length && (0, Br.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", gr, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function Lx(rr) {
                            let {
                              property: Wr,
                              value: or,
                              fontAwesomeIcons: mr,
                              onChange: xr
                            } = rr;
                            const {
                              field: Vr,
                              label: Zr
                            } = Wr, dr = rr => "" !== rr || Wr.isRequired ? rr : void 0;
                            switch (Vr.kind) {
                              case "text":
                                return Vr.multiline ? (0, Br.jsx)("textarea", {
                                  value: String(null !== or && void 0 !== or ? or : ""),
                                  rows: 2,
                                  "aria-label": Zr,
                                  onChange: rr => {
                                    xr(rr.target.value)
                                  }
                                }) : (0, Br.jsx)("input", {
                                  type: "text",
                                  value: String(null !== or && void 0 !== or ? or : ""),
                                  "aria-label": Zr,
                                  onChange: rr => {
                                    xr(dr(rr.target.value))
                                  }
                                });
                              case "size":
                                return (0, Br.jsx)("input", {
                                  type: "text",
                                  value: String(null !== or && void 0 !== or ? or : ""),
                                  placeholder: Wr.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": Zr,
                                  spellCheck: !1,
                                  onChange: rr => {
                                    xr(dr(rr.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Br.jsx)(px, {
                                  value: String(null !== or && void 0 !== or ? or : ""),
                                  label: Zr,
                                  onChange: rr => {
                                    xr(dr(rr))
                                  }
                                });
                              case "colours": {
                                const rr = Array.isArray(or) ? or : [],
                                  Wr = rr => {
                                    xr(rr.length > 0 ? rr : void 0)
                                  };
                                return (0, Br.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [rr.map(((or, mr) => (0, Br.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Br.jsx)(px, {
                                      value: or,
                                      label: `${Zr} ${mr+1}`,
                                      onChange: or => {
                                        Wr(rr.map(((rr, Wr) => Wr === mr ? or : rr)))
                                      }
                                    }), (0, Br.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${mr+1}`,
                                      onClick: () => {
                                        Wr(rr.filter(((rr, Wr) => Wr !== mr)))
                                      },
                                      children: (0, Br.jsx)(Ur, {
                                        name: "cross"
                                      })
                                    })]
                                  }, mr))), (0, Br.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var or;
                                      Wr([...rr, null !== (or = rr.at(-1)) && void 0 !== or ? or : "#ffffff"])
                                    },
                                    children: [(0, Br.jsx)(Ur, {
                                      name: "plus"
                                    }), 0 === rr.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var Rr;
                                const rr = "number" === typeof or ? or : Number(null !== (Rr = Wr.defaultText) && void 0 !== Rr ? Rr : 0);
                                return (0, Br.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Br.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: rr,
                                    "aria-label": Zr,
                                    onChange: rr => {
                                      xr(Number(rr.target.value))
                                    }
                                  }), (0, Br.jsx)("output", {
                                    children: rr.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Br.jsxs)("select", {
                                  value: String(null !== or && void 0 !== or ? or : ""),
                                  "aria-label": Zr,
                                  onChange: rr => {
                                    xr(dr(rr.target.value))
                                  },
                                  children: [!Wr.isRequired && (0, Br.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", Wr.defaultText, ")"]
                                  }), Vr.options.map((rr => (0, Br.jsx)("option", {
                                    value: rr,
                                    children: rr
                                  }, rr)))]
                                });
                              case "icon":
                                return (0, Br.jsx)(Kx, {
                                  value: String(null !== or && void 0 !== or ? or : ""),
                                  fontAwesomeIcons: mr,
                                  onChange: xr
                                })
                            }
                          }

                          function lx(rr) {
                            let Wr;
                            try {
                              Wr = JSON.parse(rr)
                            } catch (or) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${or.message}`
                              }
                            }
                            return oo(Wr) ? {
                              part: Wr,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function Qx(rr) {
                            let {
                              parts: Wr,
                              index: or,
                              fontAwesomeIcons: xr,
                              onChange: Vr,
                              XM: Zr,
                              onClose: dr
                            } = rr;
                            const Rr = (0, mr.useContext)(NW),
                              Xr = (0, mr.useRef)(null),
                              nr = Wr[or],
                              Sr = JW(nr),
                              [Er, Nr] = (0, mr.useState)((() => JSON.stringify(nr, null, 2))),
                              zr = (0, mr.useMemo)((() => "other" === Sr ? lx(Er).error : null), [Sr, Er]);
                            (0, mr.useEffect)((() => {
                              var rr;
                              null === (rr = Xr.current) || void 0 === rr || rr.focus()
                            }), []);
                            const Dr = (0, Br.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: rr => {
                                rr.target === rr.currentTarget && dr()
                              },
                              children: (0, Br.jsxs)("div", {
                                ref: Xr,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${or+1}: ${vW[Sr]}`,
                                tabIndex: -1,
                                onKeyDown: rr => {
                                  "Escape" === rr.key ? (rr.stopPropagation(), dr()) : "Tab" === rr.key && Xr.current && function(rr, Wr) {
                                    const or = Array.from(rr.querySelectorAll(EW.e)),
                                      mr = or[0],
                                      xr = or.at(-1);
                                    if (!mr || !xr) return;
                                    const Vr = document.activeElement;
                                    !Wr.shiftKey || Vr !== mr && Vr !== rr ? Wr.shiftKey || Vr !== xr || (Wr.preventDefault(), mr.focus()) : (Wr.preventDefault(), xr.focus())
                                  }(Xr.current, rr)
                                },
                                children: [(0, Br.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Br.jsxs)("div", {
                                    children: [(0, Br.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", or + 1]
                                    }), (0, Br.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: vW[Sr]
                                    })]
                                  }), (0, Br.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: dr,
                                    children: (0, Br.jsx)(Ur, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Br.jsx)(Nx, {
                                  parts: Wr,
                                  className: "DocsTextDialogPreview"
                                }), (0, Br.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === Sr ? (0, Br.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Br.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Br.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: Er,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: rr => {
                                        Nr(rr.target.value);
                                        const Wr = lx(rr.target.value);
                                        null !== Wr.part && Vr(Wr.part)
                                      }
                                    }), zr && (0, Br.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: zr
                                    })]
                                  }) : HW[Sr].map((rr => {
                                    const Wr = TW(nr, rr.path),
                                      or = rr.isRequired ? JSON.stringify(sW(nr, rr.path)) === JSON.stringify(nr) : void 0 === Wr;
                                    return (0, Br.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Br.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Br.jsx)("span", {
                                          children: rr.label
                                        }), (0, Br.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: or,
                                          "aria-label": `Reset ${rr.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Vr(sW(nr, rr.path))
                                          },
                                          children: [(0, Br.jsx)(Ur, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Br.jsx)(Lx, {
                                        property: rr,
                                        value: Wr,
                                        fontAwesomeIcons: xr,
                                        onChange: Wr => {
                                          Vr(YW(nr, rr.path, Wr))
                                        }
                                      }), !rr.isRequired && (0, Br.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", rr.defaultText]
                                      })]
                                    }, rr.path.join("."))
                                  }))
                                }), (0, Br.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, Br.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: Zr,
                                    children: [(0, Br.jsx)(Ur, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Br.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: dr,
                                    children: "Done"
                                  })]
                                }), (0, Br.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: Ux.map((rr => (0, Br.jsx)("option", {
                                    value: rr
                                  }, rr)))
                                })]
                              })
                            });
                            return Rr ? (0, gr.createPortal)(Dr, Rr) : Dr
                          }
                          const Fx = [{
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
                            ax = Object.keys(MW);

                          function Cx(rr) {
                            let {
                              fontAwesomeIcons: Wr
                            } = rr;
                            const [or, xr] = (0, mr.useState)(Fx[0].parts), [Zr, dr] = (0, mr.useState)((() => jW(Fx[0].parts))), [Rr, gr] = (0, mr.useState)(null), [Xr, nr] = (0, mr.useState)(!1), [Sr, Er] = (0, mr.useState)(null), [Nr, zr] = (0, mr.useState)(!1), [Dr, pr] = (0, mr.useState)(null), Kr = (0, mr.useRef)(null), Lr = jW(or);
                            (0, mr.useLayoutEffect)((() => {
                              var rr;
                              if (!Dr) return;
                              const Wr = rr => {
                                  var Wr;
                                  return null === (Wr = Kr.current) || void 0 === Wr ? void 0 : Wr.querySelector(`[data-focus-key="${rr}"]`)
                                },
                                or = Wr(Dr.key);
                              null === (rr = or && !or.disabled ? or : Wr(Dr.fallback)) || void 0 === rr || rr.focus(), pr(null)
                            }), [Dr]);
                            const lr = rr => {
                                xr(rr), dr(jW(rr)), gr(null)
                              },
                              Fr = rr => {
                                lr(or.filter(((Wr, or) => or !== rr))), pr({
                                  key: `edit-${Math.min(rr,or.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              ar = (rr, Wr) => {
                                const mr = [...or],
                                  [xr] = mr.splice(rr, 1);
                                mr.splice(rr + Wr, 0, xr), lr(mr);
                                pr({
                                  key: `${Wr<0?"up":"down"}-${rr+Wr}`,
                                  fallback: `edit-${rr+Wr}`
                                })
                              };
                            return (0, Br.jsxs)("section", {
                              ref: Kr,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, Br.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, Br.jsxs)("div", {
                                  children: [(0, Br.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, Br.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, Br.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Fx.map((rr => (0, Br.jsx)("button", {
                                  type: "button",
                                  className: Vr()("DocsVariantChip", {
                                    Active: Lr === jW(rr.parts)
                                  }),
                                  onClick: () => {
                                    lr(rr.parts)
                                  },
                                  children: rr.label
                                }, rr.label)))
                              }), (0, Br.jsx)(Nx, {
                                parts: or,
                                className: "DocsTextEditorPreview"
                              }), (0, Br.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, Br.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Br.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, Br.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [or.map(((rr, Wr) => {
                                      const mr = JW(rr);
                                      return (0, Br.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Br.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${Wr}`,
                                          "aria-label": `Edit part ${Wr+1}, ${vW[mr]}`,
                                          onClick: () => {
                                            Er(Wr)
                                          },
                                          children: [(0, Br.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: vW[mr]
                                          }), (0, Br.jsx)(Nx, {
                                            parts: [rr],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== mr && (0, Br.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: yW(rr)
                                          })]
                                        }), (0, Br.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Br.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Wr+1} up`,
                                            "data-focus-key": `up-${Wr}`,
                                            disabled: 0 === Wr,
                                            onClick: () => {
                                              ar(Wr, -1)
                                            },
                                            children: (0, Br.jsx)(Ur, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Br.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Wr+1} down`,
                                            "data-focus-key": `down-${Wr}`,
                                            disabled: Wr === or.length - 1,
                                            onClick: () => {
                                              ar(Wr, 1)
                                            },
                                            children: (0, Br.jsx)(Ur, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Br.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${Wr+1}`,
                                            onClick: () => {
                                              Fr(Wr)
                                            },
                                            children: (0, Br.jsx)(Ur, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, Wr)
                                    })), 0 === or.length && (0, Br.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Br.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: rr => {
                                      "Escape" === rr.key && Nr && (rr.stopPropagation(), zr(!1), pr({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Br.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": Nr,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        zr(!Nr)
                                      },
                                      children: [(0, Br.jsx)(Ur, {
                                        name: "plus"
                                      }), "Add a part", (0, Br.jsx)(Ur, {
                                        name: Nr ? "chevron-up" : "chevron-down"
                                      })]
                                    }), Nr && (0, Br.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: ax.map((rr => (0, Br.jsx)("li", {
                                        children: (0, Br.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (rr => {
                                              lr([...or, MW[rr]]), zr(!1), Er(or.length)
                                            })(rr)
                                          },
                                          children: vW[rr]
                                        })
                                      }, rr)))
                                    })]
                                  })]
                                }), (0, Br.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Br.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, Br.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Xr,
                                      onClick: () => {
                                        nr(!Xr)
                                      },
                                      children: [(0, Br.jsx)(Ur, {
                                        name: Xr ? "check" : "pencil"
                                      }), Xr ? "Done" : "Edit"]
                                    })]
                                  }), Xr ? (0, Br.jsxs)(Br.Fragment, {
                                    children: [(0, Br.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: Zr,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: rr => {
                                        dr(rr.target.value);
                                        const Wr = mo(rr.target.value);
                                        gr(Wr.error), Wr.parts && xr(Wr.parts)
                                      }
                                    }), Rr && (0, Br.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: Rr
                                    })]
                                  }) : (0, Br.jsx)(Qr, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${Lr})`
                                  })]
                                })]
                              }), null !== Sr && Sr < or.length && (0, Br.jsx)(Qx, {
                                parts: or,
                                index: Sr,
                                fontAwesomeIcons: Wr,
                                onChange: rr => {
                                  ((rr, Wr) => {
                                    lr(or.map(((or, mr) => mr === rr ? Wr : or)))
                                  })(Sr, rr)
                                },
                                XM: () => {
                                  Fr(Sr), Er(null)
                                },
                                onClose: () => {
                                  Er(null), pr({
                                    key: `edit-${Sr}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Ax = or(7061),
                            fx = or(7050),
                            wx = or(7058),
                            Ox = or(7063);
                          const kx = 40,
                            hx = 800,
                            cx = 150,
                            bx = 8e3,
                            Gx = 2e3;

                          function tx(rr, Wr) {
                            return 12 * Math.log2(Wr / rr)
                          }

                          function ex(rr, Wr) {
                            return Math.round(rr * 2 ** (Wr / 12) * 10) / 10
                          }

                          function Ix(rr) {
                            return `${rr} ms`
                          }

                          function vx(rr) {
                            return `${rr} st`
                          }
                          const Mx = [{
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

                          function Jx(rr) {
                            let {
                              synth: Wr,
                              onChange: or
                            } = rr;
                            const mr = (0, Ax.m)(Wr);
                            return (0, Br.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, Br.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Br.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, Br.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, Br.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, Br.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, Br.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Ax.h.map((rr => (0, Br.jsx)("button", {
                                      type: "button",
                                      className: Vr()("DocsVariantChip", {
                                        Active: Wr.waveform === rr
                                      }),
                                      "aria-pressed": Wr.waveform === rr,
                                      onClick: () => {
                                        or({
                                          waveform: rr
                                        })
                                      },
                                      children: rr
                                    }, rr)))
                                  })]
                                }), (0, Br.jsx)(Wx, {
                                  label: "Pitch",
                                  min: 0,
                                  max: tx(kx, hx),
                                  step: .1,
                                  value: tx(kx, Wr.pitchHz),
                                  format: () => `${Wr.pitchHz} Hz`,
                                  onChange: rr => {
                                    or({
                                      pitchHz: ex(kx, rr)
                                    })
                                  }
                                }), (0, Br.jsx)(Wx, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: Wr.syllableMs,
                                  format: Ix,
                                  onChange: rr => {
                                    or({
                                      syllableMs: rr
                                    })
                                  }
                                }), (0, Br.jsx)(Wx, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: Wr.volume,
                                  onChange: rr => {
                                    or({
                                      volume: rr
                                    })
                                  }
                                })]
                              }), (0, Br.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Br.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Br.jsx)(Wx, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: Wr.durationMs,
                                  format: Ix,
                                  onChange: rr => {
                                    or({
                                      durationMs: rr
                                    })
                                  }
                                }), (0, Br.jsx)(Wx, {
                                  label: "Fade in",
                                  min: 0,
                                  max: mr.durationMs,
                                  step: 1,
                                  value: mr.attackMs,
                                  format: Ix,
                                  onChange: rr => {
                                    or({
                                      attackMs: rr
                                    })
                                  }
                                }), (0, Br.jsx)(Wx, {
                                  label: "Fade out",
                                  min: 0,
                                  max: mr.durationMs - mr.attackMs,
                                  step: 1,
                                  value: mr.releaseMs,
                                  format: Ix,
                                  onChange: rr => {
                                    or({
                                      releaseMs: rr
                                    })
                                  }
                                }), (0, Br.jsx)(Wx, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: Wr.glideSemitones,
                                  format: vx,
                                  onChange: rr => {
                                    or({
                                      glideSemitones: rr
                                    })
                                  }
                                }), (0, Br.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Br.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== Wr.lowpassHz,
                                    onChange: rr => {
                                      or({
                                        lowpassHz: rr.target.checked ? Gx : null
                                      })
                                    }
                                  }), (0, Br.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== Wr.lowpassHz && (0, Br.jsx)(Wx, {
                                  label: "Filter",
                                  min: 0,
                                  max: tx(cx, bx),
                                  step: .1,
                                  value: tx(cx, Wr.lowpassHz),
                                  format: () => `${Wr.lowpassHz} Hz`,
                                  onChange: rr => {
                                    or({
                                      lowpassHz: ex(cx, rr)
                                    })
                                  }
                                })]
                              }), (0, Br.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Br.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Mx.map((rr => {
                                  let {
                                    key: mr,
                                    label: xr,
                                    max: Vr
                                  } = rr;
                                  return (0, Br.jsx)(Wx, {
                                    label: xr,
                                    min: 0,
                                    max: Vr,
                                    step: .1,
                                    value: Wr.intonation[mr],
                                    format: vx,
                                    onChange: rr => {
                                      or({
                                        intonation: {
                                          ...Wr.intonation,
                                          [mr]: rr
                                        }
                                      })
                                    }
                                  }, mr)
                                }))]
                              })]
                            })
                          }
                          const qx = Object.keys(Ax.k),
                            Hx = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function ux(rr) {
                            var Wr;
                            const or = JSON.stringify((0, Ax.m)(rr));
                            return null !== (Wr = qx.find((rr => JSON.stringify((0, Ax.m)(Ax.k[rr])) === or))) && void 0 !== Wr ? Wr : null
                          }

                          function Tx(rr) {
                            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof rr || null === rr) return JSON.stringify(rr);
                            return `{\n${Object.entries(rr).map((rr=>{let[or,mr]=rr;return`${Wr}    ${or}: ${Tx(mr,`${Wr}    `)},`})).join("\n")}\n${Wr}}`
                          }

                          function Yx(rr, Wr, or) {
                            const mr = ux(rr),
                              xr = [`    line: ${JSON.stringify(Wr)},`];
                            return or && xr.push(`    speakerName: ${JSON.stringify(or)},`), xr.push("    voice,"), `const voice = ${mr?JSON.stringify(mr):Tx((0,Ax.m)(rr))}\n\napi.setClientOption(playerId, "dialogue", {\n${xr.join("\n")}\n})`
                          }
                          const sx = 400,
                            yx = 90;
                          let ix = null;

                          function Px(rr, Wr, or) {
                            return ix ??= new AudioContext, ix.resume(), (0, Ox.e)(ix, ix.destination, rr, Wr, or, (() => {}))
                          }

                          function jx() {
                            const [rr, Wr] = (0, mr.useState)(Ax.k.regular), [or, xr] = (0, mr.useState)(Hx[0]), [Zr, dr] = (0, mr.useState)("Innkeeper"), [Rr, gr] = (0, mr.useState)(0), Xr = Sm((rr => rr.volume)), nr = (0, mr.useRef)(null), Sr = (0, mr.useRef)(0), Er = (0, mr.useRef)(0), Nr = () => {
                              var rr;
                              null === (rr = nr.current) || void 0 === rr || rr.call(nr), nr.current = null
                            };
                            (0, mr.useEffect)((() => () => {
                              var rr;
                              null === (rr = nr.current) || void 0 === rr || rr.call(nr), window.clearTimeout(Sr.current)
                            }), []);
                            const zr = (0, mr.useMemo)((() => ({
                                line: or,
                                speakerName: Zr || void 0,
                                voice: rr
                              })), [or, Zr, rr]),
                              Dr = (0, mr.useRef)(zr);
                            Dr.current = zr;
                            const Kr = ux(rr),
                              Lr = rr => {
                                window.clearTimeout(Sr.current), Nr();
                                const {
                                  plan: Wr,
                                  synth: or
                                } = (0, wx.d)(rr);
                                or && (nr.current = Px(or, Wr.blips, Xr)), gr((rr => rr + 1))
                              },
                              lr = Yx(rr, or, Zr);
                            return (0, Br.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, Br.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, Br.jsxs)("div", {
                                  children: [(0, Br.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, Br.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, Br.jsx)(pr, {
                                  text: lr,
                                  label: "Copy code"
                                })]
                              }), (0, Br.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [qx.map((rr => (0, Br.jsx)("button", {
                                  type: "button",
                                  className: Vr()("DocsVariantChip", {
                                    Active: Kr === rr
                                  }),
                                  "aria-pressed": Kr === rr,
                                  onClick: () => {
                                    (rr => {
                                      const or = Ax.k[rr];
                                      Wr(or), Lr({
                                        ...zr,
                                        voice: or
                                      })
                                    })(rr)
                                  },
                                  children: rr
                                }, rr))), !Kr && (0, Br.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Br.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Br.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Br.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Br.jsx)(fx.c, {
                                      display: zr
                                    }, Rr)
                                  }), (0, Br.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: rr => {
                                      rr.preventDefault(), Lr(zr)
                                    },
                                    children: [(0, Br.jsx)("input", {
                                      value: or,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: rr => {
                                        xr(rr.target.value)
                                      }
                                    }), (0, Br.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Br.jsx)(Ur, {
                                        name: "play"
                                      }), (0, Br.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Br.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Hx.map((rr => (0, Br.jsx)("button", {
                                      type: "button",
                                      className: Vr()("DocsVariantChip", {
                                        Active: or === rr
                                      }),
                                      onClick: () => {
                                        var Wr;
                                        xr(Wr = rr), Lr({
                                          ...zr,
                                          line: Wr
                                        })
                                      },
                                      children: rr
                                    }, rr)))
                                  }), (0, Br.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Br.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Br.jsx)("input", {
                                      value: Zr,
                                      placeholder: "No name",
                                      onChange: rr => {
                                        dr(rr.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Br.jsx)(Jx, {
                                  synth: rr,
                                  onChange: or => {
                                    const mr = {
                                      ...rr,
                                      ...or
                                    };
                                    Wr(mr);
                                    const xr = {
                                        ...zr,
                                        voice: mr
                                      },
                                      Vr = performance.now();
                                    if (Vr - Er.current >= yx) {
                                      Er.current = Vr, Nr();
                                      const rr = (0, wx.d)(xr).plan.blips[0];
                                      rr && (nr.current = Px((0, Ax.m)(mr), [{
                                        ...rr,
                                        atMs: 0
                                      }], Xr))
                                    }
                                    window.clearTimeout(Sr.current), Sr.current = window.setTimeout((() => {
                                      Lr(Dr.current)
                                    }), sx)
                                  }
                                })]
                              }), (0, Br.jsx)(Qr, {
                                code: lr,
                                lang: "ts"
                              })]
                            })
                          }
                          var rV = or(7081);
                          const WV = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            oV = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            mV = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${oV}`, "g"), rV.n],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, rV.n]
                            ];

                          function xV(rr) {
                            return `${rr.pageId}#${rr.anchor}`
                          }
                          let VV, ZV, dV;

                          function RV(rr) {
                            const Wr = (0, Fr.l)(rr),
                              or = new Set;
                            for (const [, , mr] of Wr.matchAll(Fr.d)) {
                              const rr = mr.startsWith("#") ? Jr(mr) : null,
                                Wr = rr ? xV({
                                  pageId: rr.page.id,
                                  anchor: rr.anchor
                                }) : null;
                              null !== Wr && (VV || (VV = new Set(Gr.flatMap((rr => fr(rr.layout) ? vr(rr).sections.map((Wr => xV({
                                pageId: rr.id,
                                anchor: Wr.heading.anchor
                              }))) : [])))), VV).has(Wr) && or.add(Wr)
                            }
                            for (const [, , mr] of Wr.matchAll(WV)) {
                              const rr = SW(mr);
                              rr && or.add(xV(rr))
                            }
                            return or
                          }

                          function gV(rr, Wr) {
                            const or = new Set,
                              mr = function(rr) {
                                return rr.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(rr);
                            for (const [, xr] of mr.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) or.add(xr);
                            for (const [xr, Vr] of mV)
                              for (const [, rr] of(0, rV.g)(mr, xr, Vr)) Wr.has(rr) && or.add(rr);
                            return or
                          }

                          function XV(rr, Wr, or, mr) {
                            const xr = rr.get(Wr);
                            xr ? !mr && xr.some((rr => rr.pageId === or.pageId)) || xr.push(or) : rr.set(Wr, [or])
                          }
                          const nV = /^[A-Za-z_$][\w$]*$/;

                          function SV(rr) {
                            return nV.test(rr.name) ? rr.name : "options"
                          }

                          function EV(rr, Wr) {
                            const or = rr.params.map(SV).join(", ");
                            return Wr ? `${rr.name} = (${or}) => {\n\t\n}` : `api.${rr.name}(${or})`
                          }

                          function BV(rr) {
                            let {
                              method: Wr,
                              isCallback: or
                            } = rr;
                            return (0, Br.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Br.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [or ? (0, Br.jsxs)(Br.Fragment, {
                                  children: [(0, Br.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Wr.name
                                  }), (0, Br.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, Br.jsxs)(Br.Fragment, {
                                  children: [(0, Br.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, Br.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Wr.name
                                  }), (0, Br.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), Wr.params.map(((rr, or) => (0, Br.jsxs)(mr.Fragment, {
                                  children: [or > 0 && (0, Br.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Br.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${Wr.name}-${SV(rr)}`,
                                    children: rr.name
                                  })]
                                }, rr.name))), (0, Br.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: or ? ") => " : ")"
                                }), or && !Wr.returns && (0, Br.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), Wr.returns && Wr.returns.type && (0, Br.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!or && (0, Br.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Br.jsx)(CW, {
                                  type: Wr.returns.type
                                })]
                              })]
                            })
                          }

                          function NV(rr) {
                            let {
                              title: Wr,
                              references: or
                            } = rr;
                            const xr = (0, mr.useContext)(BW);
                            return (0, Br.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Br.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: Wr
                              }), or.map((rr => (0, Br.jsx)(Zr.d, {
                                to: Hr(xr, er(rr.pageId), rr.anchor),
                                children: rr.label
                              }, `${rr.pageId}#${rr.anchor}`)))]
                            })
                          }

                          function UV(rr) {
                            var Wr, or;
                            let {
                              pageId: mr,
                              anchor: xr
                            } = rr;
                            const Vr = xV({
                                pageId: mr,
                                anchor: xr
                              }),
                              Zr = null !== (Wr = function() {
                                if (!dV) {
                                  dV = new Map;
                                  const mr = new Set(Gr.filter((rr => "callbacks" === rr.layout)).flatMap((rr => vr(rr).sections.map((rr => rr.heading.text)))));
                                  for (const xr of Gr)
                                    if ("article" === xr.layout || "snippets" === xr.layout)
                                      for (const Vr of (0, Fr.v)(vr(xr)))
                                        for (const {
                                            code: Zr
                                          }
                                          of(0, Fr.m)(Vr.blocks))
                                          for (const dr of gV(Zr, mr)) {
                                            const mr = nW().get(dr);
                                            if (mr) {
                                              var rr, Wr, or;
                                              const Zr = {
                                                pageId: xr.id,
                                                anchor: null !== (rr = null === (Wr = Vr.heading) || void 0 === Wr ? void 0 : Wr.anchor) && void 0 !== rr ? rr : "",
                                                label: null !== (or = xr.navTitle) && void 0 !== or ? or : xr.title
                                              };
                                              XV(dV, xV(mr), Zr, !1)
                                            }
                                          }
                                }
                                return dV
                              }().get(Vr)) && void 0 !== Wr ? Wr : [],
                              dr = null !== (or = function() {
                                if (!ZV) {
                                  ZV = new Map;
                                  const rr = er("changelog");
                                  for (const Wr of vr(rr).sections) {
                                    const or = new Set(Wr.blocks.flatMap((rr => [...RV(rr)])));
                                    for (const mr of or) {
                                      const or = {
                                        pageId: rr.id,
                                        anchor: Wr.heading.anchor,
                                        label: Wr.heading.text
                                      };
                                      XV(ZV, mr, or, !0)
                                    }
                                  }
                                }
                                return ZV
                              }().get(Vr)) && void 0 !== or ? or : [];
                            return 0 === Zr.length && 0 === dr.length ? null : (0, Br.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [Zr.length > 0 && (0, Br.jsx)(NV, {
                                title: "Used in",
                                references: Zr
                              }), dr.length > 0 && (0, Br.jsx)(NV, {
                                title: "Changelog",
                                references: dr
                              })]
                            })
                          }

                          function zV(rr) {
                            let {
                              method: Wr,
                              pageId: or,
                              anchor: mr,
                              isCallback: xr
                            } = rr;
                            const Vr = xr ? void 0 : dW().get(Wr.name),
                              Zr = Wr.description.length > 0 || null === Vr || void 0 === Vr || !Vr.description ? Wr.description : (0, Fr.A)(Vr.description);
                            return (0, Br.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Br.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Br.jsx)(Xo, {
                                  level: 2,
                                  text: Wr.name,
                                  anchor: mr,
                                  className: "DocsCardTitle"
                                }), (0, Br.jsx)(pr, {
                                  text: EV(Wr, xr),
                                  label: xr ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Br.jsx)(BV, {
                                method: Wr,
                                isCallback: xr
                              }), Vr && null !== Vr.deprecation && (0, Br.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Br.jsx)("strong", {
                                  children: "Deprecated"
                                }), Vr.deprecation && (0, Br.jsxs)(Br.Fragment, {
                                  children: [": ", (0, Br.jsx)(QW, {
                                    text: (dr = Vr.deprecation, (0, rV.t)(dr, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, rV.j)("`\\w"), (rr => {
                                      let [Wr] = rr;
                                      return nW().has(Wr) ? `\`${Wr}\`` : Wr
                                    })))
                                  })]
                                })]
                              }), Zr.length > 0 && (0, Br.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Br.jsx)(Bo, {
                                  blocks: Zr
                                })
                              }), Wr.params.length > 0 && (0, Br.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Br.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Br.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: Wr.params.map((rr => (0, Br.jsxs)("div", {
                                    id: `${Wr.name}-${SV(rr)}`,
                                    className: "DocsParam",
                                    children: [(0, Br.jsxs)("dt", {
                                      children: [(0, Br.jsx)("code", {
                                        className: "DocsParamName",
                                        children: rr.name
                                      }), (0, Br.jsx)(CW, {
                                        type: rr.type
                                      })]
                                    }), rr.description && (0, Br.jsx)("dd", {
                                      children: (0, Br.jsx)(QW, {
                                        text: rr.description
                                      })
                                    })]
                                  }, rr.name)))
                                })]
                              }), Wr.returns && (Wr.returns.type || Wr.returns.description.length > 0) && (0, Br.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Br.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Br.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [Wr.returns.type && (0, Br.jsx)(CW, {
                                    type: Wr.returns.type
                                  }), Wr.returns.description.length > 0 && (0, Br.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Br.jsx)(Bo, {
                                      blocks: Wr.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Br.jsx)(UV, {
                                pageId: or,
                                anchor: mr
                              })]
                            });
                            var dr
                          }

                          function DV(rr) {
                            var Wr;
                            return null !== rr.defaultValue && "undefined" !== rr.defaultValue ? rr.defaultValue : null !== (Wr = rr.example) && void 0 !== Wr ? Wr : "value"
                          }

                          function pV(rr) {
                            let {
                              setting: Wr,
                              pageId: or,
                              anchor: mr,
                              setterSnippet: xr
                            } = rr;
                            const Vr = null === Wr.defaultValue ? null : DW(Wr.defaultValue);
                            return (0, Br.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Br.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Br.jsx)(Xo, {
                                  level: 2,
                                  text: Wr.name,
                                  anchor: mr,
                                  className: "DocsCardTitle"
                                }), (0, Br.jsx)(pr, {
                                  text: xr(Wr.name, DV(Wr)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Br.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Br.jsxs)("div", {
                                  children: [(0, Br.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Br.jsx)("dd", {
                                    children: (0, Br.jsx)(CW, {
                                      type: Wr.type
                                    })
                                  })]
                                }), null !== Wr.defaultValue && (0, Br.jsxs)("div", {
                                  children: [(0, Br.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Br.jsx)("dd", {
                                    children: (0, Br.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Vr && (0, Br.jsx)(pW, {
                                        colour: Vr
                                      }), Wr.defaultValue]
                                    })
                                  })]
                                }), null !== Wr.example && (0, Br.jsxs)("div", {
                                  children: [(0, Br.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Br.jsx)("dd", {
                                    children: (0, Br.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: Wr.example
                                    })
                                  })]
                                })]
                              }), Wr.description.length > 0 && (0, Br.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Br.jsx)(Bo, {
                                  blocks: Wr.description
                                })
                              }), (0, Br.jsx)(UV, {
                                pageId: or,
                                anchor: mr
                              })]
                            })
                          }

                          function KV(rr) {
                            let {
                              section: Wr
                            } = rr;
                            return (0, Br.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Br.jsx)(Xo, {
                                level: 2,
                                text: Wr.heading.text,
                                anchor: Wr.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Br.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Br.jsx)(Bo, {
                                  blocks: Wr.blocks
                                })
                              })]
                            })
                          }

                          function LV(rr) {
                            let {
                              section: Wr
                            } = rr;
                            return (0, Br.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Br.jsx)(Xo, {
                                level: Wr.heading.level,
                                text: Wr.heading.text,
                                anchor: Wr.heading.anchor
                              }), (0, Br.jsx)(Bo, {
                                blocks: Wr.blocks
                              })]
                            })
                          }
                          const lV = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function QV(rr) {
                            let {
                              page: Wr,
                              section: or
                            } = rr;
                            if ("methods" === Wr.layout || "callbacks" === Wr.layout) return (0, Br.jsx)(zV, {
                              method: ao(or),
                              pageId: Wr.id,
                              anchor: or.heading.anchor,
                              isCallback: "callbacks" === Wr.layout
                            });
                            if ("settings" === Wr.layout) {
                              const rr = function(rr) {
                                const Wr = {
                                  name: rr.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const mr of rr.blocks) {
                                  var or;
                                  if (Fo(mr)) continue;
                                  const rr = "paragraph" === mr.kind ? mr.text.match(Co) : null;
                                  if (!rr) {
                                    Wr.description.push(mr);
                                    continue
                                  }
                                  const xr = null !== (or = Qo(rr[2])) && void 0 !== or ? or : rr[2];
                                  "Type" === rr[1] ? Wr.type = xr : "Default" === rr[1] ? Wr.defaultValue = xr : "" !== xr && (Wr.example = xr)
                                }
                                return Wr.type ? Wr : null
                              }(or);
                              if (rr) return (0, Br.jsx)(pV, {
                                setting: rr,
                                pageId: Wr.id,
                                anchor: or.heading.anchor,
                                setterSnippet: Wr.setterSnippet
                              })
                            }
                            return "snippets" === Wr.layout ? (0, Br.jsx)(KV, {
                              section: or
                            }) : "changelog" === Wr.layout ? (0, Br.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Br.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Br.jsx)(Xo, {
                                  level: 2,
                                  text: or.heading.text,
                                  anchor: or.heading.anchor
                                })
                              }), (0, Br.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Br.jsx)(Bo, {
                                  blocks: Ao(or.blocks)
                                })
                              })]
                            }) : Wr.gallery ? (0, Br.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Br.jsx)(Xo, {
                                level: or.heading.level,
                                text: or.heading.text,
                                anchor: or.heading.anchor
                              }), (0, Br.jsx)(fm, {
                                kind: Wr.gallery,
                                content: vr(Wr),
                                blocks: or.blocks
                              })]
                            }) : (0, Br.jsx)(LV, {
                              section: or
                            })
                          }

                          function FV(rr) {
                            let {
                              page: Wr,
                              onTocChange: or
                            } = rr;
                            const xr = vr(Wr),
                              [Vr, Zr] = (0, mr.useState)(""),
                              dr = "article" !== Wr.layout,
                              Rr = zo(Wr.gallery) ? Wr.gallery : null,
                              gr = null !== Rr,
                              Xr = Vr.trim().toLowerCase(),
                              nr = (0, mr.useRef)(null),
                              Sr = (0, mr.useCallback)((rr => {
                                var Wr;
                                null === (Wr = nr.current) || void 0 === Wr || Wr.preview(rr)
                              }), []),
                              Er = (0, mr.useMemo)((() => {
                                if (!Wr.hasParticlePlayground) return [];
                                const rr = ko(xr.intro).find((rr => "names" === rr.kind && !rr.names.some((rr => null !== Mo(rr.name)))));
                                return "names" === (null === rr || void 0 === rr ? void 0 : rr.kind) ? rr.names.map((rr => rr.name)) : []
                              }), [Wr, xr]),
                              Nr = (0, mr.useMemo)((() => {
                                if (!Wr.hasTextPlayground) return [];
                                const rr = xr.sections.flatMap((rr => rr.blocks.flatMap((rr => {
                                  var Wr;
                                  return (null !== (Wr = Oo(rr)) && void 0 !== Wr ? Wr : []).flatMap((rr => IW(rr.name) ? [rr.name] : []))
                                }))));
                                return [...new Set(rr)]
                              }), [Wr, xr]),
                              Ur = (0, mr.useMemo)((() => Xr ? xr.sections.filter((rr => function(rr, Wr) {
                                return !!rr.heading.text.toLowerCase().includes(Wr) || rr.blocks.some((rr => (0, Fr.l)(rr).toLowerCase().includes(Wr)))
                              }(rr, Xr))) : xr.sections), [xr, Xr]),
                              zr = (0, mr.useMemo)((() => function(rr, Wr) {
                                return "article" !== rr.layout ? Wr.map((rr => ({
                                  anchor: rr.heading.anchor,
                                  text: rr.heading.text,
                                  level: 2
                                }))) : Wr.flatMap((rr => {
                                  const Wr = rr.blocks.flatMap((rr => "heading" === rr.kind && 3 === rr.level ? [{
                                    anchor: rr.anchor,
                                    text: rr.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: rr.heading.anchor,
                                    text: rr.heading.text,
                                    level: 2
                                  }, ...Wr]
                                }))
                              }(Wr, Ur)), [Wr, Ur]);
                            return (0, mr.useEffect)((() => {
                              or(zr)
                            }), [zr, or]), (0, Br.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Br.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Br.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: xr.title || Wr.title
                                }), (0, Br.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: Wr.summary
                                }), (0, Br.jsx)(Pm, {
                                  page: Wr
                                }), dr && (0, Br.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Br.jsxs)("span", {
                                    children: [(0, Br.jsx)("strong", {
                                      children: xr.sections.length
                                    }), " ", lV[Wr.layout]]
                                  })
                                })]
                              }), "" === Wr.slug && (0, Br.jsx)(Om, {}), Rr && (0, Br.jsx)(bm, {
                                kind: Rr
                              }, Rr), Wr.hasParticlePlayground && (0, Br.jsx)(Xx, {
                                ref: nr,
                                textures: Er
                              }), !gr && xr.intro.length > 0 && (0, Br.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Wr.gallery ? (0, Br.jsx)(pm.Provider, {
                                  value: Wr.hasParticlePlayground ? Sr : null,
                                  children: (0, Br.jsx)(fm, {
                                    kind: Wr.gallery,
                                    content: xr,
                                    blocks: xr.intro
                                  })
                                }) : (0, Br.jsx)(Bo, {
                                  blocks: Ao(xr.intro)
                                })
                              }), Wr.hasTextPlayground && (0, Br.jsx)(Cx, {
                                fontAwesomeIcons: Nr
                              }), Wr.hasVoicePlayground && (0, Br.jsx)(jx, {}), Wr.childPageIds && (0, Br.jsx)(Om, {
                                cards: Wr.childPageIds.map((rr => ({
                                  pageId: rr
                                }))),
                                label: Wr.title
                              }), dr && (0, Br.jsx)(Ko, {
                                className: "DocsFilterBar",
                                value: Vr,
                                placeholder: `Filter ${xr.sections.length} ${lV[Wr.layout]}\u2026`,
                                label: `Filter ${lV[Wr.layout]}`,
                                onChange: Zr,
                                count: Xr ? {
                                  visible: Ur.length,
                                  total: xr.sections.length
                                } : null
                              }), !gr && (0, Br.jsxs)("div", {
                                className: `DocsSections Layout-${Wr.layout}`,
                                children: [Ur.map((rr => (0, Br.jsx)(QV, {
                                  page: Wr,
                                  section: rr
                                }, rr.heading.anchor))), 0 === Ur.length && (0, Br.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", lV[Wr.layout], " match \u201c", Vr, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const aV = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function CV(rr) {
                            let {
                              entry: Wr,
                              isActive: or,
                              onNavigate: mr,
                              label: xr,
                              children: Zr
                            } = rr;
                            return (0, Br.jsx)("a", {
                              href: `#${Wr.anchor}`,
                              "aria-label": xr,
                              className: Vr()(`Level${Wr.level}`, {
                                Active: or
                              }),
                              "aria-current": or ? "location" : void 0,
                              onClick: rr => {
                                rr.preventDefault(), mr(Wr.anchor)
                              },
                              children: Zr
                            })
                          }

                          function AV(rr) {
                            let {
                              toc: Wr,
                              activeAnchor: or,
                              onNavigate: xr
                            } = rr;
                            const Zr = Math.max(0, Wr.findIndex((rr => rr.anchor === or))),
                              dr = (0, mr.useRef)(null),
                              Rr = (0, mr.useRef)(!1);
                            (0, mr.useEffect)((() => {
                              var rr, or;
                              const mr = null === (rr = dr.current) || void 0 === rr ? void 0 : rr.closest(".DocsToc"),
                                xr = null === (or = dr.current) || void 0 === or ? void 0 : or.querySelector(".DocsTimelineNotch.Active");
                              if (!mr || !xr) return;
                              let Vr = 0;
                              if (Zr === Wr.length - 1) Vr = mr.scrollHeight;
                              else if (Zr > 0) {
                                const rr = mr.getBoundingClientRect(),
                                  Wr = xr.getBoundingClientRect();
                                Vr = mr.scrollTop + Wr.top + Wr.height / 2 - (rr.top + mr.clientHeight / 2)
                              }
                              mr.scrollTo({
                                top: Vr,
                                behavior: Rr.current ? "smooth" : "auto"
                              }), Rr.current = !0
                            }), [Zr, Wr.length]);
                            const gr = [];
                            return Wr.forEach(((rr, Wr) => {
                              var or, mr, xr;
                              const Vr = function(rr) {
                                  const Wr = rr.trim().match(aV);
                                  return Wr ? {
                                    day: Wr[1],
                                    month: `${Wr[2]} ${Wr[3]}`
                                  } : null
                                }(rr.text),
                                Zr = null !== (or = null === Vr || void 0 === Vr ? void 0 : Vr.month) && void 0 !== or ? or : null;
                              null !== Zr && (null === (mr = gr.at(-1)) || void 0 === mr ? void 0 : mr.month) === Zr || gr.push({
                                month: Zr,
                                entries: []
                              }), gr.at(-1).entries.push({
                                entry: rr,
                                day: null !== (xr = null === Vr || void 0 === Vr ? void 0 : Vr.day) && void 0 !== xr ? xr : null,
                                index: Wr
                              })
                            })), (0, Br.jsx)("ol", {
                              ref: dr,
                              className: "DocsTimeline",
                              children: gr.map((rr => {
                                let {
                                  month: Wr,
                                  entries: or
                                } = rr;
                                return (0, Br.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [Wr && (0, Br.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: Wr
                                  }), (0, Br.jsx)("ol", {
                                    children: or.map((rr => {
                                      let {
                                        entry: Wr,
                                        day: or,
                                        index: mr
                                      } = rr;
                                      return (0, Br.jsx)("li", {
                                        className: Vr()("DocsTimelineNotch", {
                                          Passed: mr < Zr,
                                          Active: mr === Zr
                                        }),
                                        children: (0, Br.jsx)(CV, {
                                          entry: Wr,
                                          isActive: mr === Zr,
                                          onNavigate: xr,
                                          label: Wr.text,
                                          children: (0, Br.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== or && void 0 !== or ? or : Wr.text
                                          })
                                        })
                                      }, Wr.anchor)
                                    }))
                                  })]
                                }, or[0].entry.anchor)
                              }))
                            })
                          }

                          function fV(rr) {
                            let {
                              isChangelog: Wr,
                              toc: or,
                              activeAnchor: mr,
                              onNavigate: xr
                            } = rr;
                            return 0 === or.length ? null : (0, Br.jsxs)(Br.Fragment, {
                              children: [(0, Br.jsx)("div", {
                                className: "DocsTocTitle",
                                children: Wr ? "Updates" : "On this page"
                              }), Wr ? (0, Br.jsx)(AV, {
                                toc: or,
                                activeAnchor: mr,
                                onNavigate: xr
                              }) : (0, Br.jsx)("ul", {
                                children: or.map((rr => (0, Br.jsx)("li", {
                                  children: (0, Br.jsx)(CV, {
                                    entry: rr,
                                    isActive: rr.anchor === mr,
                                    onNavigate: xr,
                                    children: rr.text.replace(/`/g, "")
                                  })
                                }, rr.anchor)))
                              })]
                            })
                          }
                          const wV = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            OV = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            kV = 20,
                            hV = 10,
                            cV = 40,
                            bV = 120;
                          let GV;

                          function tV(rr) {
                            const Wr = rr.gallery;
                            if (!Wr) return [];
                            if (zo(Wr)) return function(rr) {
                              return po(rr).entries.map((rr => rr.name))
                            }(Wr).map((or => ({
                              page: rr,
                              anchor: co(Wr, or),
                              title: or,
                              kind: OV[Wr],
                              text: "",
                              listedUnder: rr.title
                            })));
                            const or = vr(rr);
                            return (0, Fr.v)(or).flatMap((mr => {
                              const xr = mr.heading ? `${rr.title} \u203a ${mr.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : rr.title;
                              return Go(Wr, or, mr.blocks).flatMap((or => "names" !== or.kind ? [] : or.names.map((mr => {
                                const Vr = or.isSongs ? "Song" : OV[Wr];
                                return {
                                  page: rr,
                                  anchor: mr.anchor,
                                  title: mr.name,
                                  kind: Vr,
                                  text: "",
                                  listedUnder: xr
                                }
                              }))))
                            }))
                          }

                          function eV(rr, Wr, or) {
                            const mr = rr.title.toLowerCase();
                            let xr = 0;
                            if (mr === Wr) xr = 100;
                            else if (mr.startsWith(Wr)) xr = 80;
                            else if (mr.includes(Wr)) xr = 60;
                            else if (or.every((rr => mr.includes(rr)))) xr = 45;
                            else {
                              if (!rr.text.toLowerCase().includes(Wr)) return 0;
                              xr = 20
                            }
                            return xr - Math.min(mr.length / 10, 9) + ("Page" === rr.kind ? 8 : "Method" === rr.kind ? 3 : 0) - (rr.listedUnder ? kV : 0)
                          }

                          function IV(rr, Wr) {
                            const or = rr.toLowerCase().indexOf(Wr),
                              mr = Math.max(0, or - bV / 3);
                            return `${mr>0?"\u2026":""}${rr.slice(mr,mr+bV)}${mr+bV<rr.length?"\u2026":""}`
                          }

                          function vV(rr) {
                            let {
                              text: Wr,
                              query: or
                            } = rr;
                            const mr = or ? Wr.toLowerCase().indexOf(or) : -1;
                            return -1 === mr ? (0, Br.jsx)(Br.Fragment, {
                              children: Wr
                            }) : (0, Br.jsxs)(Br.Fragment, {
                              children: [Wr.slice(0, mr), (0, Br.jsx)("mark", {
                                children: Wr.slice(mr, mr + or.length)
                              }), Wr.slice(mr + or.length)]
                            })
                          }

                          function MV(rr) {
                            let {
                              basePath: Wr,
                              onClose: or
                            } = rr;
                            const xr = (0, dr.o)(),
                              [Zr, Rr] = (0, mr.useState)(""),
                              [gr, Xr] = (0, mr.useState)(0),
                              nr = (0, mr.useRef)(null),
                              Sr = (0, mr.useRef)(null),
                              Er = Zr.trim().toLowerCase(),
                              Nr = (0, mr.useMemo)((() => {
                                const rr = (GV || (GV = Gr.flatMap((rr => {
                                  const Wr = vr(rr);
                                  return [{
                                    page: rr,
                                    anchor: "",
                                    title: rr.title,
                                    kind: "Page",
                                    text: rr.summary
                                  }, ...Wr.sections.flatMap((Wr => {
                                    const or = Wr.blocks.filter((rr => "paragraph" === rr.kind)).map(Fr.l).join(" ").replace(/[`*]/g, ""),
                                      mr = {
                                        page: rr,
                                        anchor: Wr.heading.anchor,
                                        title: Wr.heading.text.replace(/`/g, ""),
                                        kind: wV[rr.layout],
                                        text: or
                                      },
                                      xr = Wr.blocks.flatMap((Wr => "article" === rr.layout && "heading" === Wr.kind && 3 === Wr.level ? [{
                                        page: rr,
                                        anchor: Wr.anchor,
                                        title: Wr.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: mr.title
                                      }] : []));
                                    return [mr, ...xr]
                                  })), ...tV(rr)]
                                }))), GV);
                                if (!Er) return rr.filter((rr => "Page" === rr.kind));
                                const Wr = Er.split(/\s+/);
                                let or = 0;
                                return rr.map((rr => ({
                                  entry: rr,
                                  score: eV(rr, Er, Wr)
                                }))).filter((rr => rr.score > 0)).sort(((rr, Wr) => Wr.score - rr.score)).filter((rr => !rr.entry.listedUnder || (or++, or <= hV))).slice(0, cV).map((rr => rr.entry))
                              }), [Er]);
                            (0, mr.useEffect)((() => {
                              Xr(0)
                            }), [Er]), (0, mr.useEffect)((() => {
                              const rr = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === rr || void 0 === rr || rr.focus()
                              }
                            }), []), (0, mr.useEffect)((() => {
                              var rr, Wr;
                              null === (rr = nr.current) || void 0 === rr || null === (Wr = rr.querySelector(".Active")) || void 0 === Wr || Wr.scrollIntoView({
                                block: "nearest"
                              })
                            }), [gr]);
                            const zr = rr => {
                              xr(Hr(Wr, rr.page, rr.anchor)), or()
                            };
                            return (0, Br.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: rr => {
                                rr.target === rr.currentTarget && or()
                              },
                              children: (0, Br.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: rr => {
                                  rr.target !== Sr.current && rr.preventDefault()
                                },
                                onKeyDown: rr => {
                                  if ("Escape" === rr.key) or();
                                  else if ("Tab" === rr.key) {
                                    var Wr;
                                    rr.preventDefault(), null === (Wr = Sr.current) || void 0 === Wr || Wr.focus()
                                  }
                                },
                                children: [(0, Br.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Br.jsx)(Ur, {
                                    name: "magnifying-glass"
                                  }), (0, Br.jsx)("input", {
                                    ref: Sr,
                                    autoFocus: !0,
                                    value: Zr,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": Nr.length > 0 ? `DocsSearchResult-${gr}` : void 0,
                                    onChange: rr => {
                                      Rr(rr.target.value)
                                    },
                                    onKeyDown: rr => {
                                      if ("ArrowDown" === rr.key || "ArrowUp" === rr.key) {
                                        rr.preventDefault();
                                        const Wr = "ArrowDown" === rr.key ? 1 : -1;
                                        Xr((gr + Wr + Nr.length) % Math.max(Nr.length, 1))
                                      } else "Enter" === rr.key && Nr[gr] && zr(Nr[gr])
                                    }
                                  }), (0, Br.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Br.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: nr,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!Er && (0, Br.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), Nr.map(((rr, Wr) => {
                                    var or;
                                    return (0, Br.jsxs)("li", {
                                      id: `DocsSearchResult-${Wr}`,
                                      role: "option",
                                      "aria-selected": Wr === gr,
                                      className: Vr()("DocsSearchResult", {
                                        Active: Wr === gr
                                      }),
                                      onMouseMove: () => {
                                        Xr(Wr)
                                      },
                                      onClick: () => {
                                        zr(rr)
                                      },
                                      children: [(0, Br.jsx)(Ur, {
                                        name: rr.page.icon
                                      }), (0, Br.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Br.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, Br.jsx)(vV, {
                                            text: rr.title,
                                            query: Er
                                          })
                                        }), rr.text && (0, Br.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Br.jsx)(vV, {
                                            text: IV(rr.text, Er),
                                            query: Er
                                          })
                                        })]
                                      }), (0, Br.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === rr.kind ? "Page" : null !== (or = rr.listedUnder) && void 0 !== or ? or : `${rr.kind} \xb7 ${rr.page.title}`
                                      })]
                                    }, `${rr.page.id}#${rr.anchor}`)
                                  })), Er && 0 === Nr.length && (0, Br.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Zr, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function JV(rr, Wr) {
                            if (Wr < 10) return `${rr.toFixed(1)}s`;
                            const or = Math.floor(rr);
                            return `${Math.floor(or/60)}:${String(or%60).padStart(2,"0")}`
                          }

                          function qV() {
                            const rr = Sm((rr => rr.track)),
                              Wr = Sm((rr => rr.volume)),
                              [or, xr] = (0, mr.useState)(0),
                              Zr = (0, mr.useRef)(mm);
                            if ((0, mr.useEffect)((() => {
                                if (!rr) return;
                                if (xr(Um()), "playing" !== rr.status) return;
                                let Wr = 0;
                                const or = () => {
                                  xr(Um()), Wr = requestAnimationFrame(or)
                                };
                                return Wr = requestAnimationFrame(or), () => {
                                  cancelAnimationFrame(Wr)
                                }
                              }), [rr]), !rr) return null;
                            const dr = "paused" !== rr.status,
                              Rr = Math.min(or, rr.duration);
                            return (0, Br.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Br.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Br.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": dr ? `Pause ${rr.name}` : `Play ${rr.name}`,
                                  onClick: Nm,
                                  children: (0, Br.jsx)(Ur, {
                                    name: dr ? "pause" : "play"
                                  })
                                }), (0, Br.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, Br.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, Br.jsx)("code", {
                                      children: rr.name
                                    }), (0, Br.jsx)("span", {
                                      children: rr.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, Br.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, Br.jsx)("span", {
                                      children: JV(Rr, rr.duration)
                                    }), (0, Br.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: rr.duration || 1,
                                      step: .01,
                                      value: Rr,
                                      disabled: 0 === rr.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${JV(Rr,rr.duration)} of ${JV(rr.duration,rr.duration)}`,
                                      onChange: rr => {
                                        const Wr = Number(rr.target.value);
                                        ! function(rr) {
                                          var Wr;
                                          Rm = rr, null === (Wr = Zm) || void 0 === Wr || Wr.seek(rr)
                                        }(Wr), xr(Wr)
                                      }
                                    }), (0, Br.jsx)("span", {
                                      children: rr.duration > 0 ? JV(rr.duration, rr.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Br.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Br.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === Wr ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === Wr ? zm(Zr.current) : (Zr.current = Wr, zm(0))
                                    },
                                    children: (0, Br.jsx)(Ur, {
                                      name: "volume",
                                      className: Vr()({
                                        Muted: 0 === Wr
                                      })
                                    })
                                  }), (0, Br.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: Wr,
                                    "aria-label": "Volume",
                                    onChange: rr => {
                                      zm(Number(rr.target.value))
                                    }
                                  })]
                                }), (0, Br.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var Wr;
                                    null === (Wr = document.querySelector(`[data-docs-track="${CSS.escape(xm(rr.name,rr.isSong))}"]`)) || void 0 === Wr || Wr.focus(), Dm()
                                  },
                                  children: (0, Br.jsx)(Ur, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var HV = or(37);
                          const uV = "docsTheme",
                            TV = window.matchMedia("(prefers-color-scheme: light)");

                          function YV(rr) {
                            let {
                              theme: Wr,
                              onChange: or
                            } = rr;
                            const mr = "dark" === Wr ? "light" : "dark";
                            return (0, Br.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${mr} theme`,
                              title: `Switch to ${mr} theme`,
                              onClick: () => {
                                or(mr)
                              },
                              children: (0, Br.jsx)(Ur, {
                                name: "dark" === Wr ? "moon" : "sun"
                              })
                            })
                          }
                          const sV = "https://github.com/Bloxdy/code-api",
                            yV = "https://discord.gg/playbloxd",
                            iV = 180,
                            PV = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function jV(rr) {
                            let {
                              basePath: Wr,
                              activePageId: or,
                              onNavigate: mr
                            } = rr;
                            return (0, Br.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: tr.map((rr => (0, Br.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Br.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: rr.title
                                }), rr.pageIds.map((rr => {
                                  var xr;
                                  const dr = er(rr);
                                  return (0, Br.jsxs)(Zr.d, {
                                    to: Hr(Wr, dr),
                                    className: Vr()("DocsNavLink", {
                                      Active: dr.id === or
                                    }),
                                    "aria-current": dr.id === or ? "page" : void 0,
                                    onClick: mr,
                                    children: [(0, Br.jsx)(Ur, {
                                      name: dr.icon
                                    }), (0, Br.jsx)("span", {
                                      children: null !== (xr = dr.navTitle) && void 0 !== xr ? xr : dr.title
                                    })]
                                  }, dr.id)
                                }))]
                              }, rr.title)))
                            })
                          }

                          function rZ(rr) {
                            let {
                              basePath: Wr,
                              pageId: or
                            } = rr;
                            const mr = tr.flatMap((rr => rr.pageIds)),
                              xr = mr.indexOf(or),
                              Vr = xr > 0 ? er(mr[xr - 1]) : null,
                              dr = xr < mr.length - 1 ? er(mr[xr + 1]) : null;
                            return (0, Br.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [Vr ? (0, Br.jsxs)(Zr.d, {
                                className: "DocsPagerLink Previous",
                                to: Hr(Wr, Vr),
                                children: [(0, Br.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Br.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Vr.title
                                })]
                              }) : (0, Br.jsx)("span", {}), dr && (0, Br.jsxs)(Zr.d, {
                                className: "DocsPagerLink Next",
                                to: Hr(Wr, dr),
                                children: [(0, Br.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Br.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: dr.title
                                })]
                              })]
                            })
                          }

                          function WZ(rr) {
                            let {
                              basePath: Wr,
                              embedded: or = !1
                            } = rr;
                            const {
                              pageSlug: xr = ""
                            } = (0, dr.q)(), gr = (0, dr.n)(), Xr = (0, dr.o)(), nr = (Sr = xr, Gr.find((rr => rr.slug === Sr)));
                            var Sr;
                            const [Er, Nr] = function() {
                              const [rr, Wr] = (0, mr.useState)((() => {
                                const rr = HV.g.getItem(uV);
                                return "dark" === rr || "light" === rr ? rr : null
                              })), [or, xr] = (0, mr.useState)(TV.matches ? "light" : "dark");
                              return (0, mr.useEffect)((() => {
                                const rr = () => {
                                  xr(TV.matches ? "light" : "dark")
                                };
                                return TV.addEventListener("change", rr), () => {
                                  TV.removeEventListener("change", rr)
                                }
                              }), []), [null !== rr && void 0 !== rr ? rr : or, rr => {
                                HV.g.setItem(uV, rr), Wr(rr)
                              }]
                            }(), [zr, Dr] = (0, mr.useState)(null), [pr, Kr] = (0, mr.useState)(!1), [Lr, lr] = (0, mr.useState)(!1), [Qr, ar] = (0, mr.useState)([]), Cr = function(rr, Wr) {
                              const [or, xr] = (0, mr.useState)("");
                              return (0, mr.useEffect)((() => {
                                if (!Wr) return;
                                let or = 0;
                                const mr = () => {
                                    var mr, Vr;
                                    or = 0;
                                    const Zr = Wr.getBoundingClientRect().top + iV;
                                    let dr = null !== (mr = null === (Vr = rr[0]) || void 0 === Vr ? void 0 : Vr.anchor) && void 0 !== mr ? mr : "";
                                    for (const Wr of rr) {
                                      const rr = document.getElementById(Wr.anchor);
                                      rr && rr.getBoundingClientRect().top <= Zr && (dr = Wr.anchor)
                                    }
                                    Wr.scrollTop + Wr.clientHeight >= Wr.scrollHeight - 2 && Wr.scrollTop > 0 && rr.length > 0 && (dr = rr[rr.length - 1].anchor), xr(dr)
                                  },
                                  Vr = () => {
                                    or || (or = requestAnimationFrame(mr))
                                  };
                                return mr(), Wr.addEventListener("scroll", Vr, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(or), Wr.removeEventListener("scroll", Vr)
                                }
                              }), [rr, Wr]), or
                            }(Qr, zr), Ar = "" === xr && gr.hash ? function(rr) {
                              const Wr = (0, Fr.p)(rr);
                              if (Mr(er("welcome"), Wr)) return null;
                              const or = Object.hasOwn(qr, Wr) ? qr[Wr] : null;
                              if (or) return {
                                page: er(or.pageId),
                                anchor: or.anchor
                              };
                              const mr = er("readme");
                              return Mr(mr, Wr) ? {
                                page: mr,
                                anchor: Wr
                              } : Jr(`#${Wr}`)
                            }(gr.hash) : null;
                            (0, mr.useEffect)((() => (Rr.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              Rr.d.set({
                                musicOnFromPage: !0
                              }), Dm()
                            })), []), (0, mr.useEffect)((() => {
                              const rr = rr => {
                                const Wr = rr.target;
                                if (Wr.closest(".DocsTextDialog")) return;
                                const or = Wr.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(Wr.tagName);
                                "k" === rr.key && (rr.metaKey || rr.ctrlKey) || "/" === rr.key && !or ? (rr.preventDefault(), lr(!0)) : "Escape" === rr.key && Kr(!1)
                              };
                              return window.addEventListener("keydown", rr), () => {
                                window.removeEventListener("keydown", rr)
                              }
                            }), []);
                            const fr = (0, mr.useRef)(null);
                            (0, mr.useLayoutEffect)((() => {
                              var rr, Wr;
                              if (!zr) return;
                              const or = fr.current === gr.pathname;
                              fr.current = gr.pathname;
                              const mr = (0, Fr.p)(gr.hash),
                                xr = mr ? document.getElementById(mr) : null;
                              if (null === (rr = zr.querySelector(".DocsTargeted")) || void 0 === rr || rr.classList.remove("DocsTargeted"), null === xr || void 0 === xr || null === (Wr = xr.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === Wr || Wr.classList.add("DocsTargeted"), xr) {
                                var Vr;
                                const rr = xr.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Vr = xr.closest(".DocsChangelogEntry")) && void 0 !== Vr ? Vr : xr).scrollIntoView({
                                  block: rr ? "center" : "start",
                                  behavior: or ? "smooth" : "auto"
                                })
                              } else or || zr.scrollTo({
                                top: 0
                              })
                            }), [zr, gr.pathname, gr.hash, gr.key]);
                            const wr = (0, mr.useCallback)((() => {
                                Kr(!1)
                              }), []),
                              Or = (0, mr.useCallback)((rr => {
                                Xr({
                                  hash: rr
                                })
                              }), [Xr]);
                            if (Ar) return (0, Br.jsx)(dr.b, {
                              replace: !0,
                              to: Hr(Wr, Ar.page, Ar.anchor)
                            });
                            if (!nr) return (0, Br.jsx)(dr.b, {
                              replace: !0,
                              to: Wr
                            });
                            const kr = or ? "div" : "main";
                            return (0, Br.jsx)(BW.Provider, {
                              value: Wr,
                              children: (0, Br.jsx)(NW.Provider, {
                                value: zr,
                                children: (0, Br.jsxs)("div", {
                                  ref: Dr,
                                  className: Vr()("DocsSite", {
                                    Embedded: or,
                                    NavOpen: pr
                                  }),
                                  "data-theme": Er,
                                  children: [(0, Br.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Br.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": pr ? "Close menu" : "Open menu",
                                      "aria-expanded": pr,
                                      onClick: () => {
                                        Kr(!pr)
                                      },
                                      children: (0, Br.jsx)(Ur, {
                                        name: pr ? "cross" : "menu"
                                      })
                                    }), (0, Br.jsxs)(Zr.d, {
                                      to: Wr,
                                      className: "DocsBrand",
                                      children: [(0, Br.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, Br.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, Br.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, Br.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        lr(!0)
                                      },
                                      children: [(0, Br.jsx)(Ur, {
                                        name: "magnifying-glass"
                                      }), (0, Br.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Br.jsxs)("kbd", {
                                        children: [PV ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Br.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Br.jsxs)("a", {
                                        href: yV,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Br.jsx)(Ur, {
                                          name: "discord"
                                        }), (0, Br.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, Br.jsxs)("a", {
                                        href: sV,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Br.jsx)(Ur, {
                                          name: "external-link"
                                        }), (0, Br.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !or && (0, Br.jsxs)(Zr.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Br.jsx)(Ur, {
                                          name: "play"
                                        }), (0, Br.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Br.jsx)(YV, {
                                        theme: Er,
                                        onChange: Nr
                                      })]
                                    })]
                                  }), (0, Br.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Br.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Br.jsx)(jV, {
                                        basePath: Wr,
                                        activePageId: nr.id,
                                        onNavigate: wr
                                      })
                                    }), (0, Br.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: wr
                                    }), (0, Br.jsxs)(kr, {
                                      className: "DocsMain",
                                      children: [(0, Br.jsx)(FV, {
                                        page: nr,
                                        onTocChange: ar
                                      }, nr.id), (0, Br.jsx)(rZ, {
                                        basePath: Wr,
                                        pageId: nr.id
                                      })]
                                    }), (0, Br.jsx)("aside", {
                                      className: Vr()("DocsToc", {
                                        Timeline: "changelog" === nr.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Br.jsx)(fV, {
                                        isChangelog: "changelog" === nr.layout,
                                        toc: Qr,
                                        activeAnchor: Cr,
                                        onNavigate: Or
                                      })
                                    })]
                                  }), (0, Br.jsx)(qV, {}), Lr && (0, Br.jsx)(MV, {
                                    basePath: Wr,
                                    onClose: () => {
                                      lr(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7063: (rr, Wr, or) => {
                          or.d(Wr, {
                            e: () => Xr,
                            h: () => nr
                          });
                          var mr = or(7071),
                            xr = or(20);
                          const Vr = .25,
                            Zr = .85,
                            dr = .02,
                            Rr = .01;

                          function gr(rr, Wr, or, mr, xr, Vr, dr) {
                            const {
                              waveform: Rr,
                              pitchHz: gr,
                              attackMs: Xr,
                              releaseMs: nr,
                              lowpassHz: Sr
                            } = or, Er = xr + mr.durationMs / 1e3, Br = gr * 2 ** (mr.semitones / 12), Nr = rr.createOscillator();
                            Nr.type = Rr, Nr.frequency.setValueAtTime(Br, xr), Nr.frequency.exponentialRampToValueAtTime(Br * 2 ** (mr.glideSemitones / 12), Er);
                            const Ur = xr + Math.min(Xr, mr.durationMs) / 1e3,
                              zr = rr.createGain();
                            zr.gain.setValueAtTime(0, xr), zr.gain.linearRampToValueAtTime(Vr, Ur), zr.gain.linearRampToValueAtTime(Vr * Zr, Math.max(Ur, Er - nr / 1e3)), zr.gain.linearRampToValueAtTime(0, Er);
                            const Dr = [Nr];
                            if (null !== Sr) {
                              const Wr = rr.createBiquadFilter();
                              Wr.type = "lowpass", Wr.frequency.value = Sr, Dr.push(Wr)
                            }
                            Dr.push(zr, Wr);
                            for (let Zr = 1; Zr < Dr.length; Zr++) Dr[Zr - 1].connect(Dr[Zr]);
                            return Nr.onended = () => {
                              for (const rr of Dr.slice(0, -1)) rr.disconnect();
                              dr()
                            }, Nr.start(xr), Nr.stop(Er), Nr
                          }

                          function Xr(rr, Wr, or, mr, xr, Zr) {
                            if (0 === mr.length) return Zr(), () => {};
                            const Xr = Vr * or.volume * xr,
                              nr = rr.createGain();
                            nr.connect(Wr);
                            const Sr = rr.currentTime + dr,
                              Er = new Set;
                            for (const Vr of mr) {
                              const Wr = gr(rr, nr, or, Vr, Sr + Vr.atMs / 1e3, Xr * Vr.level, (() => {
                                Er.delete(Wr), 0 === Er.size && (nr.disconnect(), Zr())
                              }));
                              Er.add(Wr)
                            }
                            return () => {
                              const Wr = rr.currentTime;
                              nr.gain.setTargetAtTime(0, Wr, Rr);
                              for (const rr of Er) try {
                                rr.stop(Wr + 5 * Rr)
                              } catch {}
                            }
                          }

                          function nr(rr, Wr) {
                            var or;
                            const Vr = mr.Howler.ctx,
                              Zr = mr.Howler.masterGain;
                            if (!Vr || !Zr || !xr.d.get("soundOnFromAd")) return () => {};
                            const dr = mr.Howler;
                            return null === (or = dr._autoResume) || void 0 === or || or.call(dr), Xr(Vr, Zr, rr, Wr, xr.d.get("soundVolume"), (() => {
                              var rr;
                              null === (rr = dr._autoSuspend) || void 0 === rr || rr.call(dr)
                            }))
                          }
                        }, 7032: (rr, Wr, or) => {
                          or.d(Wr, {
                            c: () => dr,
                            g: () => xr,
                            i: () => Rr,
                            j: () => Zr,
                            m: () => Vr
                          });
                          var mr = or(7026);
                          const xr = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Vr = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            Zr = `${mr.k} lists every page of the Bloxd Code API docs.`;

                          function dr(rr, Wr) {
                            return `${rr.url}${encodeURIComponent(Wr.toWellFormed())}`
                          }

                          function Rr(rr) {
                            const Wr = dr(xr, rr);
                            return Wr.length <= 3e4 ? {
                              url: Wr,
                              sendsPrompt: !0
                            } : {
                              url: new URL(xr.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7071: (rr, Wr, or) => {
                          or.r(Wr), or.d(Wr, {
                            Howl: () => xr.Howl,
                            Howler: () => xr.Howler,
                            howlerOutput: () => Rr,
                            howlerResumed: () => Qr,
                            musicOutput: () => Kr,
                            readyAudioContext: () => ar,
                            resumeHowler: () => lr,
                            whenAudioOutput: () => Ur
                          });
                          var mr, xr = or(7074),
                            Vr = or(5761),
                            Zr = or(6432);
                          const dr = xr.Howler,
                            Rr = dr;

                          function gr() {
                            var rr, Wr;
                            if (dr.ctx || !dr.usingWebAudio || "undefined" === typeof AudioContext || !(0, Zr.l)()) return;
                            const or = navigator.audioSession;
                            let mr;
                            "auto" === (null === or || void 0 === or ? void 0 : or.type) && (or.type = "ambient");
                            try {
                              mr = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const xr = mr.createGain();
                            xr.gain.setValueAtTime(dr._muted ? 0 : null !== (rr = dr._volume) && void 0 !== rr ? rr : 1, mr.currentTime), xr.connect(mr.destination), dr.ctx = mr, dr.masterGain = xr, null === (Wr = dr._setup) || void 0 === Wr || Wr.call(dr)
                          }
                          dr._mobileUnloaded = !0;
                          const Xr = dr.volume.bind(xr.Howler);
                          dr.volume = function() {
                            return gr(), Xr(...arguments)
                          };
                          const nr = dr.mute.bind(xr.Howler);
                          dr.mute = rr => (gr(), nr(rr));
                          const Sr = xr.Howl.prototype,
                            Er = Sr.init;
                          Sr.init = function(rr) {
                            return gr(), Er.call(this, rr)
                          };
                          let Br = [];
                          const Nr = dr._setup;

                          function Ur(rr) {
                            dr.ctx && dr.masterGain ? rr() : Br.push(rr)
                          }

                          function zr() {
                            for (; dr._html5AudioPool.length < dr.html5PoolSize;) {
                              const rr = new Audio;
                              rr._unlocked = !0, dr._releaseHtml5Audio(rr)
                            }
                            for (const Wr of dr._howls)
                              if (!Wr._webAudio)
                                for (const or of Wr._getSoundIds()) {
                                  var rr;
                                  const mr = null === (rr = Wr._soundById(or)) || void 0 === rr ? void 0 : rr._node;
                                  mr && !mr._unlocked && (mr._unlocked = !0, mr.load())
                                }
                          }
                          dr._setup = function() {
                            if (null === Nr || void 0 === Nr || Nr.call(this), dr.ctx && dr.masterGain && Br.length > 0) {
                              const Wr = Br;
                              Br = [];
                              for (const or of Wr) try {
                                or()
                              } catch (rr) {
                                console.error("Audio output waiter failed", rr)
                              }
                            }
                          }, (0, Zr.l)() && (dr._unlockAudio = () => {
                            const rr = dr.ctx;
                            if (dr._audioUnlocked || !rr) return;
                            dr.autoUnlock = !1;
                            const Wr = rr.createBuffer(1, 1, 22050);
                            dr._scratchBuffer = Wr;
                            const or = new AbortController;
                            let mr = "afterPaint";
                            const xr = () => {
                                var mr;
                                if (dr._audioUnlocked) return;
                                null === (mr = dr._autoResume) || void 0 === mr || mr.call(dr);
                                const xr = rr.createBufferSource();
                                xr.buffer = Wr, xr.connect(rr.destination), xr.start(0), rr.resume().catch((() => {})), xr.onended = () => {
                                  xr.disconnect(0), dr._audioUnlocked = !0, or.abort();
                                  for (const rr of dr._howls) rr._emit("unlock")
                                }
                              },
                              Rr = () => {
                                zr(), xr()
                              },
                              gr = Wr => {
                                if (zr(), "inTap" === mr) {
                                  if ("running" === rr.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), xr()
                                } else "afterPaint" === mr && (mr = "queued", (0, Vr.b)(Wr.timeStamp, (() => {
                                  mr = "inTap", xr()
                                })))
                              };
                            for (const Vr of ["touchstart", "touchend"]) document.addEventListener(Vr, Rr, {
                              capture: !0,
                              signal: or.signal
                            });
                            for (const Vr of Zr.d) document.addEventListener(Vr, gr, {
                              capture: !0,
                              signal: or.signal
                            })
                          });
                          let Dr = 0;
                          const pr = null === (mr = dr._autoSuspend) || void 0 === mr ? void 0 : mr.bind(xr.Howler);

                          function Kr() {
                            ar();
                            const {
                              ctx: rr,
                              masterGain: Wr
                            } = dr;
                            return rr && Wr ? {
                              ctx: rr,
                              destination: Wr,
                              holdAwake: rr => {
                                var Wr, or;
                                (Dr += rr ? 1 : -1, rr) ? null === (Wr = dr._autoResume) || void 0 === Wr || Wr.call(dr): null === (or = dr._autoSuspend) || void 0 === or || or.call(dr)
                              },
                              sleep: () => {
                                var Wr;
                                if (Dr > 0 || "suspending" === dr.state || "running" !== rr.state) return;
                                Lr(), null === (Wr = dr._autoSuspend) || void 0 === Wr || Wr.call(dr);
                                const or = dr._suspendTimer;
                                if (null === or || void 0 === or) return;
                                clearTimeout(or), dr._suspendTimer = null, dr.state = "suspending";
                                const mr = () => {
                                  var rr, Wr;
                                  (dr.state = "suspended", dr._resumeAfterSuspend) && (delete dr._resumeAfterSuspend, null === (rr = dr._autoResume) || void 0 === rr || rr.call(dr), null === (Wr = dr._autoSuspend) || void 0 === Wr || Wr.call(dr))
                                };
                                rr.suspend().then(mr, mr)
                              },
                              wake: lr
                            } : null
                          }

                          function Lr() {
                            dr._suspendTimer && (clearTimeout(dr._suspendTimer), dr._suspendTimer = null)
                          }

                          function lr() {
                            const rr = dr.ctx;
                            if (rr && "running" !== rr.state) {
                              if ("suspending" === dr.state) return dr._resumeAfterSuspend = !0, void rr.resume().catch((() => {}));
                              Lr(), rr.resume().then(Fr, (() => {}))
                            }
                          }

                          function Qr() {
                            "suspending" !== dr.state ? Fr() : dr._resumeAfterSuspend = !0
                          }

                          function Fr() {
                            var rr;
                            dr.state = "running";
                            for (const Wr of dr._howls) Wr._emit("resume");
                            null === (rr = dr._autoSuspend) || void 0 === rr || rr.call(dr)
                          }

                          function ar() {
                            var rr;
                            (dr.volume(), dr.ctx && dr.autoUnlock) && (null === (rr = dr._unlockAudio) || void 0 === rr || rr.call(dr))
                          }
                          pr && (dr._autoSuspend = () => Dr > 0 ? xr.Howler : pr())
                        }, 6985: (rr, Wr, or) => {
                          or.d(Wr, {
                            D: () => Lr,
                            E: () => Cr,
                            G: () => Ar,
                            H: () => fr,
                            J: () => Dr,
                            K: () => Zr,
                            N: () => dr,
                            Q: () => ar,
                            e: () => Fr,
                            i: () => Kr,
                            l: () => Or,
                            n: () => wr,
                            r: () => zr,
                            v: () => lr,
                            z: () => pr
                          });
                          var mr = or(6992);
                          const xr = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let Vr = xr;

                          function Zr(rr) {
                            Vr = null !== rr && void 0 !== rr ? rr : xr
                          }

                          function dr() {
                            return Vr
                          }
                          const Rr = new Set,
                            gr = new Set;
                          let Xr = -1;
                          const nr = new Set,
                            Sr = new Set;
                          let Er = 0,
                            Br = 0;
                          const Nr = new Set,
                            Ur = new Set;

                          function zr(rr) {
                            return Rr.add(rr), () => {
                              Rr.delete(rr)
                            }
                          }

                          function Dr(rr, Wr) {
                            for (const mr of Rr) try {
                              mr(rr)
                            } catch (or) {
                              Wr(or)
                            }
                          }

                          function pr(rr) {
                            return gr.add(rr), () => {
                              gr.delete(rr)
                            }
                          }

                          function Kr(rr, Wr) {
                            const or = Xr < 0 ? 0 : rr - Xr;
                            Xr = rr;
                            for (const xr of gr) try {
                              xr(or)
                            } catch (mr) {
                              Wr(mr)
                            }
                          }

                          function Lr(rr) {
                            return nr.add(rr), () => {
                              nr.delete(rr)
                            }
                          }

                          function lr(rr) {
                            return Sr.add(rr), () => {
                              Sr.delete(rr)
                            }
                          }
                          let Qr = 0;

                          function Fr(rr) {
                            Qr += rr
                          }

                          function ar() {
                            const rr = Qr;
                            return Qr = 0, rr
                          }

                          function Cr(rr) {
                            return Nr.add(rr), () => {
                              Nr.delete(rr)
                            }
                          }

                          function Ar(rr) {
                            return Ur.add(rr), () => {
                              Ur.delete(rr)
                            }
                          }

                          function fr() {
                            Er = 0, Br = 0, Xr = -1
                          }

                          function wr(rr, Wr) {
                            if ("paced" === rr) return Br += Wr, null;
                            if ("drawn" !== rr && "skipped" !== rr) return null;
                            const or = Wr + Br;
                            return Br = 0, or
                          }

                          function Or(rr, Wr, or, xr) {
                            const Vr = (0, mr.i)(Wr),
                              Zr = rr > 0 ? performance.now() : 0;
                            for (let mr = 0; mr < rr; mr++)
                              for (const rr of Nr) try {
                                rr()
                              } catch (dr) {
                                xr(dr)
                              }
                            if (rr > 0 && Fr(performance.now() - Zr), null !== or) {
                              for (const rr of nr) try {
                                rr(or)
                              } catch (dr) {
                                xr(dr)
                              }
                              Er += or
                            }
                            if ("drawn" === Wr) {
                              const rr = Er;
                              Er = 0;
                              for (const Wr of Sr) try {
                                Wr(rr)
                              } catch (dr) {
                                xr(dr)
                              }
                            }
                            for (const mr of Ur) try {
                              mr(rr, Vr)
                            } catch (dr) {
                              xr(dr)
                            }
                          }
                        }, 7008: (rr, Wr, or) => {
                          or.d(Wr, {
                            d: () => Rr,
                            f: () => Vr,
                            j: () => dr
                          });
                          var mr = or(3903),
                            xr = or(7016);

                          function Vr(rr) {
                            let {
                              action: Wr,
                              flags: or
                            } = rr;
                            return "mid-fire" === Wr && 0 !== (or & mr.b.AltLeftClick)
                          }
                          const Zr = new Set;

                          function dr(rr) {
                            return Zr.add(rr), () => {
                              Zr.delete(rr)
                            }
                          }

                          function Rr(rr) {
                            const Wr = xr.d[255 & rr];
                            if (void 0 === Wr) return;
                            const or = rr >>> 8 & 255,
                              Vr = {
                                action: Wr,
                                down: 0 !== (or & mr.b.Down),
                                flags: or,
                                press: rr >>> 16
                              };
                            for (const mr of Zr) mr(Vr)
                          }
                        }, 7016: (rr, Wr, or) => {
                          or.d(Wr, {
                            d: () => xr,
                            e: () => Vr,
                            g: () => Zr,
                            k: () => mr,
                            o: () => dr
                          });
                          const mr = {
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
                            xr = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            Vr = {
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
                            Zr = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            dr = [16]
                        }, 7020: (rr, Wr, or) => {
                          or.d(Wr, {
                            d: () => dr,
                            g: () => Zr,
                            h: () => gr
                          });
                          var mr = or(3903),
                            xr = or(3911);
                          const Vr = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function Zr(rr) {
                            return rr instanceof HTMLElement && (!!(rr.isContentEditable || rr instanceof HTMLTextAreaElement || rr instanceof HTMLSelectElement) || rr instanceof HTMLInputElement && !Vr.has(rr.type))
                          }

                          function dr(rr) {
                            let Wr = null;
                            const or = or => {
                                const xr = Zr(or);
                                xr !== Wr && (Wr = xr, rr(mr.h.UiCapture, mr.y.Keyboard, 0, 0, xr ? mr.y.Keyboard : 0))
                              },
                              xr = rr => {
                                or(rr.target)
                              },
                              Vr = rr => {
                                or(rr.relatedTarget)
                              },
                              dr = () => {
                                or(document.activeElement)
                              },
                              Rr = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", xr, Rr), document.addEventListener("focusout", Vr, Rr), document.addEventListener("keydown", dr, Rr), or(document.activeElement), () => {
                              document.removeEventListener("focusin", xr, Rr), document.removeEventListener("focusout", Vr, Rr), document.removeEventListener("keydown", dr, Rr)
                            }
                          }
                          const Rr = new Map;

                          function gr(rr, Wr) {
                            var or;
                            let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            Rr.set(mr, (null !== (or = Rr.get(mr)) && void 0 !== or ? or : 0) & ~rr | Wr & rr);
                            let Vr = 0;
                            for (const xr of Rr.values()) Vr |= xr;
                            return (0, xr.B)(rr, Vr & rr)
                          }
                        }, 6944: (rr, Wr, or) => {
                          or.d(Wr, {
                            A: () => Sr,
                            d: () => mr,
                            h: () => Zr,
                            l: () => Ur,
                            m: () => Nr,
                            o: () => dr,
                            p: () => xr,
                            t: () => Vr,
                            v: () => Br,
                            x: () => Er
                          });
                          const mr = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function xr(rr) {
                            try {
                              return decodeURIComponent(rr.slice(1))
                            } catch {
                              return rr.slice(1)
                            }
                          }

                          function Vr(rr) {
                            return rr.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const Zr = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${mr.source}`, "g");

                          function dr(rr, Wr) {
                            return 2 === rr.length ? Wr.replace(/^ (.*) $/, "$1") : Wr
                          }

                          function Rr(rr) {
                            return "" === rr.trim()
                          }

                          function gr(rr) {
                            const Wr = [];
                            for (const or of rr.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Wr.length > 0 && Wr[Wr.length - 1].endsWith("\\") ? Wr[Wr.length - 1] += `|${or}` : Wr.push(or);
                            return Wr.map((rr => rr.trim().replaceAll("\\|", "|")))
                          }
                          const Xr = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function nr(rr) {
                            const Wr = [],
                              or = [{
                                indent: -1,
                                items: Wr
                              }];
                            let mr = null;
                            for (const xr of rr) {
                              const rr = xr.match(Xr);
                              if (!rr) {
                                mr && (mr.text += ` ${xr.trim()}`);
                                continue
                              }
                              const Wr = rr[1].replace(/\t/g, "  ").length;
                              for (; Wr <= or[or.length - 1].indent;) or.pop();
                              mr = {
                                text: rr[3].trim(),
                                children: []
                              }, or[or.length - 1].items.push(mr), or.push({
                                indent: Wr,
                                items: mr.children
                              })
                            }
                            return Wr
                          }

                          function Sr(rr) {
                            const Wr = rr.replace(/\r\n/g, "\n").split("\n"),
                              or = [];
                            let mr = 0;
                            for (; mr < Wr.length;) {
                              const rr = Wr[mr];
                              if (Rr(rr)) {
                                mr++;
                                continue
                              }
                              const xr = rr.match(/^\s*```\s*(\w*)\s*$/);
                              if (xr) {
                                const rr = [];
                                for (mr++; mr < Wr.length && !/^\s*```\s*$/.test(Wr[mr]);) rr.push(Wr[mr]), mr++;
                                mr++, or.push({
                                  kind: "code",
                                  lang: xr[1] || "text",
                                  code: rr.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const Zr = rr.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (Zr) {
                                const rr = Zr[2].trim();
                                or.push({
                                  kind: "heading",
                                  level: Zr[1].length,
                                  text: rr,
                                  anchor: Vr(rr)
                                }), mr++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(rr)) {
                                or.push({
                                  kind: "rule"
                                }), mr++;
                                continue
                              }
                              if (rr.trim().startsWith("|") && mr + 1 < Wr.length && /^\s*\|[\s:|-]+\|\s*$/.test(Wr[mr + 1])) {
                                const xr = gr(rr),
                                  Vr = [];
                                for (mr += 2; mr < Wr.length && Wr[mr].trim().startsWith("|");) Vr.push(gr(Wr[mr])), mr++;
                                or.push({
                                  kind: "table",
                                  header: xr,
                                  rows: Vr
                                });
                                continue
                              }
                              if (rr.startsWith(">")) {
                                const rr = [];
                                for (; mr < Wr.length && Wr[mr].startsWith(">");) rr.push(Wr[mr].replace(/^>\s?/, "")), mr++;
                                or.push({
                                  kind: "quote",
                                  blocks: Sr(rr.join("\n"))
                                });
                                continue
                              }
                              if (Xr.test(rr)) {
                                const xr = [],
                                  Vr = /^\s*\d+\./.test(rr);
                                for (; mr < Wr.length && !Rr(Wr[mr]) && (Xr.test(Wr[mr]) || /^\s+\S/.test(Wr[mr]));) xr.push(Wr[mr]), mr++;
                                or.push({
                                  kind: "list",
                                  ordered: Vr,
                                  items: nr(xr)
                                });
                                continue
                              }
                              const dr = [];
                              for (; mr < Wr.length && !Rr(Wr[mr]) && !/^\s*```/.test(Wr[mr]) && !/^#{1,6}\s/.test(Wr[mr]) && !Wr[mr].startsWith(">") && !Xr.test(Wr[mr]) && (!Wr[mr].trim().startsWith("|") || 0 !== dr.length);) dr.push(Wr[mr].trim()), mr++;
                              0 === dr.length && (dr.push(Wr[mr].trim()), mr++), or.push({
                                kind: "paragraph",
                                text: dr.join(" ")
                              })
                            }
                            return or
                          }

                          function Er(rr) {
                            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const or = Sr(rr);
                            let mr = "";
                            const xr = [],
                              Vr = [],
                              Zr = new Map;
                            for (const gr of or) {
                              if ("heading" === gr.kind) {
                                var dr;
                                const rr = (null !== (dr = Zr.get(gr.anchor)) && void 0 !== dr ? dr : 0) + 1;
                                Zr.set(gr.anchor, rr), rr > 1 && (gr.anchor = `${gr.anchor}-${rr}`)
                              }
                              if ("heading" === gr.kind && 1 === gr.level && !mr) {
                                mr = gr.text;
                                continue
                              }
                              if ("heading" === gr.kind && gr.level <= Wr) {
                                Vr.push({
                                  heading: gr,
                                  blocks: []
                                });
                                continue
                              }
                              const rr = Vr.at(-1);
                              rr ? rr.blocks.push(gr) : xr.push(gr)
                            }
                            const Rr = rr => {
                              for (;
                                "rule" === (null === (Wr = rr.at(-1)) || void 0 === Wr ? void 0 : Wr.kind);) {
                                var Wr;
                                rr.pop()
                              }
                            };
                            Rr(xr);
                            for (const gr of Vr) Rr(gr.blocks);
                            return {
                              title: mr,
                              intro: xr,
                              sections: Vr
                            }
                          }

                          function Br(rr) {
                            return [{
                              heading: null,
                              blocks: rr.intro
                            }, ...rr.sections.map((rr => ({
                              heading: rr.heading,
                              blocks: rr.blocks
                            })))]
                          }

                          function Nr(rr) {
                            return rr.flatMap((rr => "code" === rr.kind ? [rr] : "quote" === rr.kind ? Nr(rr.blocks) : []))
                          }

                          function Ur(rr) {
                            switch (rr.kind) {
                              case "heading":
                              case "paragraph":
                                return rr.text;
                              case "code":
                                return rr.code;
                              case "table":
                                return [rr.header, ...rr.rows].map((rr => rr.join(" "))).join(" ");
                              case "list": {
                                const Wr = rr => rr.map((rr => `${rr.text} ${Wr(rr.children)}`)).join(" ");
                                return Wr(rr.items)
                              }
                              case "quote":
                                return rr.blocks.map(Ur).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 7026: (rr, Wr, or) => {
                          or.d(Wr, {
                            b: () => xr,
                            e: () => Rr,
                            h: () => Vr,
                            k: () => Zr,
                            m: () => dr,
                            p: () => Ur,
                            q: () => Xr,
                            t: () => nr,
                            v: () => Nr,
                            w: () => Er
                          });
                          var mr = or(736);
                          const xr = 24e3,
                            Vr = "/docs/llms.txt",
                            Zr = `${mr.d}${Vr}`,
                            dr = "/llms.txt",
                            Rr = "/docs/llms-full.txt";

                          function gr(rr) {
                            return rr || "index"
                          }

                          function Xr(rr) {
                            return `/docs/${gr(rr)}.md`
                          }

                          function nr(rr, Wr) {
                            return `/docs/${gr(rr)}/${Wr+1}.md`
                          }
                          const Sr = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function Er(rr) {
                            const Wr = Sr.exec(rr);
                            return null === Wr ? null : {
                              name: Wr[1],
                              part: void 0 === Wr[2] ? null : Number(Wr[2])
                            }
                          }
                          const Br = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function Nr(rr) {
                            const Wr = Br.exec(rr);
                            if (null === Wr) return null;
                            const [, or = "", mr] = Wr;
                            return void 0 === mr ? Xr(or) : nr(or, Number(mr) - 1)
                          }

                          function Ur(rr) {
                            return `/docsHtml/${gr(rr)}.html`
                          }
                        }, 7081: (rr, Wr, or) => {
                          function mr(rr) {
                            return {
                              notAfter: rr
                            }
                          }
                          or.d(Wr, {
                            e: () => Rr,
                            g: () => gr,
                            h: () => dr,
                            j: () => mr,
                            n: () => xr,
                            p: () => Vr,
                            r: () => Zr,
                            t: () => Xr,
                            u: () => nr
                          });
                          const xr = mr("\\w$."),
                            Vr = mr("\\w.,");

                          function Zr(rr) {
                            return Wr => Rr(Wr, rr)
                          }

                          function dr(rr) {
                            return Wr => !rr.test(Wr.input.slice(0, Wr.index))
                          }

                          function Rr(rr, Wr) {
                            return rr.index > 0 && new RegExp(`[${Wr}]`).test(rr.input[rr.index - 1])
                          }

                          function gr(rr, Wr, or) {
                            return function(rr) {
                              return void 0 !== rr && "function" !== typeof rr
                            }(or) ? function(rr, Wr, or) {
                              const mr = Wr.flags.replace(/[gy]/g, ""),
                                xr = new RegExp(`[^${or}](?:${Wr.source})`, `${mr}g`),
                                Vr = [],
                                Zr = or => {
                                  const mr = or.index + or[0].length;
                                  return ("" === or[0] ? Sr(rr, Wr, mr) : mr) - 1
                                },
                                dr = new RegExp(`(?:${Wr.source})`, `${mr}y`).exec(rr);
                              if (dr) {
                                if (Vr.push(dr), !Wr.global) return Vr;
                                xr.lastIndex = Zr(dr)
                              }
                              for (let Rr = xr.exec(rr); Rr; Rr = xr.exec(rr)) {
                                const or = Sr(rr, Wr, Rr.index) - Rr.index;
                                if (Rr[0] = Rr[0].slice(or), Rr.index += or, Vr.push(Rr), !Wr.global) break;
                                xr.lastIndex = Zr(Rr)
                              }
                              return Vr
                            }(rr, Wr, or.notAfter) : function(rr, Wr, or) {
                              const mr = new RegExp(Wr.source, `${Wr.flags.replace(/[gy]/g,"")}g`),
                                xr = [];
                              for (let Vr = mr.exec(rr); Vr; Vr = mr.exec(rr))
                                if (!or || or(Vr)) {
                                  if (xr.push(Vr), !Wr.global) break;
                                  "" === Vr[0] && (mr.lastIndex = Sr(rr, Wr, mr.lastIndex))
                                } else mr.lastIndex = Sr(rr, Wr, Vr.index);
                              return xr
                            }(rr, Wr, or)
                          }

                          function Xr(rr, Wr, or, mr) {
                            let xr = "",
                              Vr = 0;
                            for (const Zr of gr(rr, Wr, or)) xr += rr.slice(Vr, Zr.index) + mr(Zr), Vr = Zr.index + Zr[0].length;
                            return xr + rr.slice(Vr)
                          }

                          function nr(rr, Wr, or) {
                            const mr = [];
                            let xr = 0;
                            for (const Vr of gr(rr, Wr, or)) mr.push(rr.slice(xr, Vr.index)), xr = Vr.index + Vr[0].length;
                            return [...mr, rr.slice(xr)]
                          }

                          function Sr(rr, Wr, or) {
                            var mr;
                            return or + (Wr.unicode && (null !== (mr = rr.codePointAt(or)) && void 0 !== mr ? mr : 0) > 65535 ? 2 : 1)
                          }
                        }, 7047: (rr, Wr, or) => {
                          or.d(Wr, {
                            e: () => mr
                          });
                          const mr = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }
                      }; Object.freeze(modules);
                      for (const rr in modules) Object.freeze(modules[rr]);