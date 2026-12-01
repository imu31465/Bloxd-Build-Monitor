export const id = 100;
export const ids = [100, 116];
export const modules = {
    6105: (rr, Lr, tr) => {
      tr.d(Lr, {
        d: () => er,
        f: () => Zr
      });
      var pr = tr(1218),
        sr = tr.n(pr),
        Kr = tr(72),
        Cr = tr(1317),
        br = tr(6111),
        kr = tr(2207),
        Sr = tr(3644),
        Rr = tr(6116),
        Nr = tr(1423);
      const yr = new WeakMap;
      let qr = 0;

      function Br(rr) {
        let Lr = yr.get(rr);
        return void 0 === Lr && (Lr = qr++, yr.set(rr, Lr)), Lr
      }

      function ar(rr) {
        let {
          piece: Lr
        } = rr;
        return "space" === Lr.kind ? (0, Nr.jsx)(Nr.Fragment, {
          children: Lr.text
        }) : (0, Nr.jsx)("span", {
          className: "DialogueWord",
          style: {
            "--word-delay": `${Lr.delayMs}ms`
          },
          children: (0, Nr.jsx)(br.d, {
            text: "icon" === Lr.kind ? `[[${Lr.icon}]]` : Lr.text
          })
        })
      }

      function er(rr) {
        let {
          display: Lr
        } = rr;
        const {
          selectedLanguage: tr
        } = (0, Cr.z)(), pr = (0, Kr.useMemo)((() => (0, Rr.c)((0, Rr.g)(Lr).plan.pieces)), [Lr, tr.code]);
        return (0, Nr.jsxs)("div", {
          className: sr()("Dialogue", {
            DialogueAnimateIn: !1 !== Lr.animateIn
          }),
          children: [Lr.speakerName && (0, Nr.jsx)(kr.c, {
            text: Lr.speakerName,
            className: "DialogueSpeaker"
          }), (0, Nr.jsx)("p", {
            className: "DialogueLine",
            children: pr.map(((rr, Lr) => 1 === rr.length && "space" === rr[0].kind ? rr[0].text : (0, Nr.jsx)("span", {
              className: "DialogueGlue",
              children: rr.map(((rr, Lr) => (0, Nr.jsx)(ar, {
                piece: rr
              }, Lr)))
            }, Lr)))
          })]
        })
      }
      const Zr = (0, Kr.memo)((function() {
        const rr = (0, Sr.g)("dialogue");
        return (0, Nr.jsx)("div", {
          className: "DialogueAnchor",
          "data-camera-keeper": "",
          role: "status",
          "aria-live": "polite",
          "aria-atomic": "true",
          children: rr && (0, Nr.jsx)(er, {
            display: rr
          }, Br(rr))
        })
      }))
    },
    5992: (rr, Lr, tr) => {
        tr.r(Lr), tr.d(Lr, {
          default: () => pC
        });
        var pr = tr(72),
          sr = tr(1218),
          Kr = tr.n(sr),
          Cr = tr(1739),
          br = tr(1746),
          kr = tr(26),
          Sr = tr(88),
          Rr = tr(5995),
          Nr = tr(6006),
          yr = tr(6010),
          qr = tr(5427),
          Br = tr(1423);
        const ar = "/textures/docs/icons";

        function er(rr) {
          let {
            name: Lr,
            isTinted: tr,
            className: pr,
            style: sr
          } = rr;
          const Cr = `${ar}/${Lr}.png`;
          return tr ? (0, Br.jsxs)("span", {
            className: Kr()("DocsPixelIcon", "Tinted", pr),
            "aria-hidden": "true",
            style: sr,
            children: [(0, Br.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${Cr}")`,
                WebkitMaskImage: `url("${Cr}")`
              }
            }), (0, Br.jsx)("img", {
              src: Cr,
              alt: ""
            })]
          }) : (0, Br.jsx)("img", {
            className: Kr()("DocsPixelIcon", pr),
            src: Cr,
            alt: "",
            "aria-hidden": "true",
            style: sr
          })
        }
        const Zr = 1500;

        function vr() {
          const [rr, Lr] = (0, pr.useState)(null);
          (0, pr.useEffect)((() => {
            if (null === rr) return;
            const tr = setTimeout((() => {
              Lr(null)
            }), Zr);
            return () => {
              clearTimeout(tr)
            }
          }), [rr]);
          return [rr, rr => {
            (0, qr.c)(rr).then((() => {
              Lr({
                text: rr,
                failed: !1
              })
            }), (tr => {
              console.error("Could not copy to the clipboard", tr), Lr({
                text: rr,
                failed: !0
              })
            }))
          }]
        }

        function wr(rr) {
          let {
            text: Lr,
            label: tr,
            className: pr
          } = rr;
          const [sr, Cr] = vr(), br = !1 === (null === sr || void 0 === sr ? void 0 : sr.failed);
          return (0, Br.jsxs)("button", {
            type: "button",
            className: Kr()("DocsCopyButton", pr, {
              Copied: br
            }),
            title: "Copy to clipboard",
            "aria-label": tr ? void 0 : `Copy ${Lr}`,
            onClick: rr => {
              rr.stopPropagation(), Cr(Lr)
            },
            children: [(0, Br.jsx)(er, {
              name: br ? "check" : "copy"
            }), tr && (0, Br.jsx)("span", {
              children: br ? "Copied" : null !== sr && void 0 !== sr && sr.failed ? "Copy failed" : tr
            })]
          })
        }
        Rr.e.registerLanguage("javascript", Nr.c), Rr.e.registerLanguage("typescript", yr.c);
        const xr = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          jr = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          gr = 24;

        function cr(rr) {
          let {
            code: Lr,
            lang: tr,
            compact: sr = !1
          } = rr;
          const Cr = (0, pr.useMemo)((() => function(rr, Lr) {
              const tr = xr[Lr];
              return tr ? Rr.e.highlight(rr, {
                language: tr
              }).value : rr.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(Lr, tr)), [Lr, tr]),
            br = Lr.split("\n").length,
            kr = !sr && br > gr + 6,
            [Sr, Nr] = (0, pr.useState)(!1),
            yr = xr[tr];
          return (0, Br.jsxs)("div", {
            className: Kr()("DocsCodeBlock", {
              Compact: sr,
              Collapsed: kr && !Sr
            }),
            children: [!sr && (0, Br.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Br.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: yr ? jr[yr] : "Text"
              }), (0, Br.jsx)(wr, {
                text: Lr,
                label: "Copy"
              })]
            }), (0, Br.jsx)("pre", {
              children: (0, Br.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: Cr
                }
              })
            }), kr && (0, Br.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": Sr,
              onClick: () => {
                Nr(!Sr)
              },
              children: [(0, Br.jsx)(er, {
                name: Sr ? "chevron-up" : "chevron-down"
              }), Sr ? "Show less" : `Show all ${br} lines`]
            })]
          })
        }
        var lr = tr(6036);
        var fr = tr(6017);
        const ur = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function Hr(rr) {
          const Lr = new Map;
          let tr, pr = [],
            sr = !1;
          const Kr = () => {
            tr && Lr.set(tr.name, tr.lines.join("\n").trimEnd())
          };
          for (const Cr of rr.split("\n")) {
            const rr = Cr.match(ur);
            sr || Cr.startsWith("/*") ? (sr || (Kr(), tr = void 0), pr.push(Cr), sr = !Cr.includes("*/")) : rr ? (Kr(), tr = {
              name: rr[1],
              lines: [...pr, Cr]
            }, pr = []) : tr && (Cr.startsWith(" ") || Cr.startsWith("\t") || /^[}\])|]/.test(Cr)) ? tr.lines.push(Cr) : tr && "" !== Cr.trim() && (Kr(), tr = void 0)
          }
          return Kr(), Lr
        }

        function Er(rr) {
          return "methods" === rr || "callbacks" === rr || "settings" === rr
        }
        const Yr = {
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
              setterSnippet: (rr, Lr) => `api.setClientOption(playerId, "${rr}", ${Lr})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (rr, Lr) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${rr}", ${Lr})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (rr, Lr) => `api.setMobSetting(mobId, "${rr}", ${Lr})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (rr, Lr) => `api.setVehicleSetting(vehicleId, "${rr}", ${Lr})`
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
          Fr = {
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

        function ir(rr) {
          return rr.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function nr(rr) {
          let Lr = !1;
          return rr.split("\n").map((rr => (rr.startsWith("```") && (Lr = !Lr), !Lr && /^#{3,} /.test(rr) ? rr.slice(1) : rr))).join("\n")
        }

        function Dr(rr) {
          return "readme" === rr ? "getting-started" : ir(rr)
        }
        const Tr = "## Glossary of Referenced Types";
        const Jr = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...fr.d.flatMap((rr => {
            const Lr = {
              id: rr.id,
              slug: Dr(rr.id),
              title: rr.title,
              markdown: rr.content,
              ...Yr[rr.id]
            };
            if ("readme" === rr.id) return function(rr) {
              const Lr = rr.markdown.indexOf(Tr),
                tr = rr.markdown.indexOf("\n```", Lr),
                pr = rr.markdown.indexOf("\n```", tr + 1);
              if (-1 === Lr || -1 === tr || -1 === pr) throw new Error(`Getting started has no "${Tr}" section with a code block`);
              const sr = rr.markdown.slice(Lr + 31, tr).trim(),
                Kr = [...Hr(rr.markdown.slice(rr.markdown.indexOf("\n", tr + 1) + 1, pr))].map((rr => {
                  let [Lr, tr] = rr;
                  return `## ${Lr}\n\n\`\`\`ts\n${tr}\n\`\`\`\n`
                })),
                Cr = rr.markdown.slice(rr.markdown.indexOf("\n", pr + 1) + 1);
              return [{
                ...rr,
                markdown: `${rr.markdown.slice(0,Lr)}${Cr}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${sr}\n\n${Kr.join("\n")}`
              }]
            }(Lr);
            if ("howTo" === rr.id) {
              const {
                parent: rr,
                guides: tr
              } = function(rr) {
                const [Lr, ...tr] = rr.markdown.split(/^(?=## )/m), pr = [Lr], sr = [];
                for (const Cr of tr) {
                  var Kr;
                  const Lr = Cr.indexOf("\n"),
                    tr = Cr.slice(3, Lr).trim(),
                    br = Cr.slice(Lr + 1);
                  if (!br.includes("```")) {
                    pr.push(Cr);
                    continue
                  }
                  const kr = null !== (Kr = Fr[tr]) && void 0 !== Kr ? Kr : {
                    icon: "lightbulb",
                    summary: `How to use ${tr.toLowerCase()} in World Code.`
                  };
                  sr.push({
                    id: `${rr.id}${tr.split(/[^A-Za-z0-9]+/).map((rr=>rr.charAt(0).toUpperCase()+rr.slice(1))).join("")}`,
                    slug: `${rr.slug}-${ir(tr)}`,
                    title: tr,
                    layout: "article",
                    sourceAnchor: (0, lr.v)(tr),
                    markdown: `# ${tr}\n\n${nr(br)}`,
                    ...kr
                  })
                }
                return {
                  parent: {
                    ...rr,
                    markdown: pr.join(""),
                    childPageIds: sr.map((rr => rr.id))
                  },
                  guides: sr
                }
              }(Lr);
              return [rr, ...tr]
            }
            return [Lr]
          }))],
          Wr = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...Jr.filter((rr => void 0 !== rr.sourceAnchor)).map((rr => rr.id))]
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

        function Pr(rr) {
          return Jr.find((Lr => Lr.id === rr))
        }
        const or = new Map;

        function Or(rr) {
          let Lr = or.get(rr.id);
          return Lr || (Lr = (0, lr.y)(rr.markdown, "changelog" === rr.layout ? 3 : 2), or.set(rr.id, Lr)), Lr
        }

        function Ar(rr, Lr) {
          return Or(rr).sections.some((rr => rr.heading.anchor === Lr || rr.blocks.some((rr => "heading" === rr.kind && rr.anchor === Lr))))
        }

        function dr(rr) {
          const [Lr, ...tr] = rr.replace(/^#/, "").split("-"), pr = Jr.find((rr => rr.id === Lr));
          if (!pr) return null;
          const sr = tr.length > 0 ? (0, lr.v)(tr.join("-")) : "";
          for (const Cr of null !== (Kr = pr.childPageIds) && void 0 !== Kr ? Kr : []) {
            var Kr;
            const rr = Pr(Cr);
            if (rr.sourceAnchor === sr) return {
              page: rr,
              anchor: ""
            };
            if (Ar(rr, sr)) return {
              page: rr,
              anchor: sr
            }
          }
          return {
            page: pr,
            anchor: sr
          }
        }
        const Ir = {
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

        function Xr(rr, Lr) {
          let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const pr = Lr.slug ? `${rr}/${Lr.slug}` : rr;
          return tr ? `${pr}#${tr}` : pr
        }
        var Mr = tr(6042);
        const hr = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          mr = new Set(["GameApi", "Console", "_TypeOf"]),
          Gr = 4;

        function Qr(rr) {
          let Lr = rr.length;
          for (; Lr > 0 && "" === rr[Lr - 1].trim();) Lr--;
          return rr.slice(0, Lr)
        }

        function Vr(rr) {
          var Lr;
          const tr = Qr(rr);
          if (null === (Lr = tr.at(-1)) || void 0 === Lr || !Lr.trimEnd().endsWith("*/")) return {
            lines: tr,
            doc: ""
          };
          const pr = tr.findLastIndex((rr => rr.startsWith("/**")));
          return -1 === pr ? {
            lines: tr,
            doc: ""
          } : {
            lines: Qr(tr.slice(0, pr)),
            doc: tr.slice(pr).join("\n")
          }
        }

        function zr(rr) {
          var Lr;
          const tr = rr.split("\n"),
            pr = tr.flatMap(((rr, Lr) => hr.test(rr) ? [Lr] : []));
          let sr = Vr(tr.slice(0, null !== (Lr = pr[0]) && void 0 !== Lr ? Lr : tr.length)).doc;
          return pr.map(((rr, Lr) => {
            var Kr;
            const Cr = Vr(tr.slice(rr, null !== (Kr = pr[Lr + 1]) && void 0 !== Kr ? Kr : tr.length)),
              br = {
                name: tr[rr].match(hr)[1],
                doc: sr,
                lines: Cr.lines
              };
            return sr = Cr.doc, br
          }))
        }

        function Ur(rr) {
          var Lr;
          const tr = rr.match(/^readonly \[([\s\S]*)\]$/);
          return tr ? null !== (Lr = tr[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== Lr ? Lr : [] : null
        }

        function rL(rr) {
          if (!rr.startsWith("{") || !rr.endsWith("}")) return null;
          const Lr = {
              keys: [],
              values: []
            },
            tr = rr => {
              const tr = rr.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              tr && (Lr.keys.push(tr[1].startsWith('"') ? tr[1] : `"${tr[1]}"`), Lr.values.push(tr[2].trim()))
            };
          let pr = 0,
            sr = "";
          for (const Kr of rr.slice(1, -1)) "{[(".includes(Kr) ? pr++ : "}])".includes(Kr) && pr--, ";" === Kr && 0 === pr ? (tr(sr), sr = "") : sr += Kr;
          return tr(sr), Lr
        }

        function LL(rr) {
          return rr.length > Gr ? `\n\t| ${rr.join("\n\t| ")}` : rr.join(" | ")
        }

        function tL(rr, Lr) {
          const tr = function(rr, Lr) {
            return rr.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((rr, tr) => {
              var pr;
              const sr = null === (pr = Lr.get(tr)) || void 0 === pr ? void 0 : pr.object;
              return sr ? LL(sr.values) : rr
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((rr, tr) => {
              var pr, sr;
              const Kr = null === (pr = Lr.get(tr)) || void 0 === pr || null === (sr = pr.object) || void 0 === sr ? void 0 : sr.values.map(Ur);
              return null !== Kr && void 0 !== Kr && Kr.every((rr => null !== rr)) ? LL([...new Set(Kr.flat())]) : rr
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((rr, tr) => {
              var pr;
              const sr = null === (pr = Lr.get(tr)) || void 0 === pr ? void 0 : pr.members;
              return sr ? LL(sr) : rr
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((rr, tr) => {
              var pr;
              const sr = null === (pr = Lr.get(tr)) || void 0 === pr ? void 0 : pr.object;
              return sr ? LL(sr.keys) : rr
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((rr, tr) => {
              var pr, sr;
              return null !== (pr = null === (sr = Lr.get(tr)) || void 0 === sr ? void 0 : sr.text) && void 0 !== pr ? pr : rr
            }))
          }(rr.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), Lr);
          return [rr.doc, tr].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function pL(rr) {
          const Lr = zr(rr),
            tr = function(rr) {
              const Lr = new Map,
                tr = rr.find((rr => "_TypeOf" === rr.name));
              let pr = null;
              const sr = () => {
                if (pr) {
                  const rr = pr.lines.join("\n");
                  Lr.set(pr.name, {
                    text: rr,
                    members: Ur(rr),
                    object: rL(rr)
                  })
                }
              };
              for (const Kr of tr.lines.slice(1, -1)) {
                const rr = Kr.match(/^\t([\w$]+): (.+)$/);
                rr ? (sr(), pr = {
                  name: rr[1],
                  lines: [rr[2]]
                }) : pr && pr.lines.push(Kr.replace(/^\t/, ""))
              }
              return sr(), Lr
            }(Lr),
            pr = new Map;
          for (const sr of Lr) mr.has(sr.name) || pr.has(sr.name) || pr.set(sr.name, tL(sr, tr));
          return pr
        }
        let sL, KL, CL;

        function bL() {
          return KL ??= function(rr) {
            const Lr = zr(rr).find((rr => "GameApi" === rr.name)),
              tr = new Map,
              pr = Lr.lines;
            for (let Kr = 0; Kr < pr.length; Kr++) {
              var sr;
              if (!pr[Kr].trimStart().startsWith("/**")) continue;
              const rr = Kr;
              for (; Kr < pr.length && !pr[Kr].includes("*/");) Kr++;
              const Lr = null === (sr = pr[Kr + 1]) || void 0 === sr ? void 0 : sr.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!Lr) continue;
              let Cr = null;
              const br = [];
              let kr = "description",
                Sr = !1;
              for (const tr of pr.slice(rr, Kr + 1).join("\n").split("\n").map((rr => rr.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const rr = tr.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                rr ? (Cr = rr[1].trim(), kr = "deprecation") : tr.startsWith("@") ? (kr = "otherTag", Sr = !0) : "" === tr.trim() ? Sr || (kr = "description", br.push(tr)) : "deprecation" !== kr || /^[A-Z]/.test(tr.trim()) ? "otherTag" !== kr && (kr = "description", br.push(tr)) : Cr = `${Cr} ${tr.trim()}`.trim()
              }
              tr.set(Lr[1], {
                deprecation: Cr,
                description: br.join("\n").trim()
              })
            }
            return tr
          }(Mr.default), KL
        }

        function kL() {
          if (!CL) {
            CL = new Map;
            for (const rr of Jr) {
              const Lr = (0, lr.w)(Or(rr)).flatMap((rr => rr.blocks));
              for (const rr of (0, lr.m)(Lr))
                if ("ts" === rr.lang || "typescript" === rr.lang)
                  for (const [Lr, tr] of Hr(rr.code)) CL.set(Lr, tr)
            }
            for (const [rr, Lr] of(sL ??= pL(Mr.default), sL)) CL.has(rr) || CL.set(rr, Lr)
          }
          return CL
        }
        const SL = {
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
        let RL;

        function NL() {
          if (!RL) {
            RL = new Map;
            for (const rr of Jr)
              if (Er(rr.layout))
                for (const Lr of Or(rr).sections) RL.has(Lr.heading.text) || RL.set(Lr.heading.text, {
                  pageId: rr.id,
                  anchor: Lr.heading.anchor
                })
          }
          return RL
        }

        function yL(rr) {
          const Lr = rr.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return Lr ? NL().get(Lr[1]) : void 0
        }
        var qL = tr(1420);
        const BL = (0, pr.createContext)("/docs"),
          aL = (0, pr.createContext)(null),
          eL = (0, pr.createContext)(!1),
          ZL = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function vL(rr) {
          const Lr = rr.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return Lr ? Lr[1] : null
        }

        function wL(rr) {
          let {
            colour: Lr
          } = rr;
          return (0, Br.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: Lr
            },
            "aria-hidden": "true"
          })
        }

        function xL(rr) {
          const Lr = [];
          let tr = 0;
          for (const pr of rr.matchAll(ZL)) Lr.push(rr.slice(tr, pr.index), (0, Br.jsx)(wL, {
            colour: pr[0]
          }), pr[0]), tr = pr.index + pr[0].length;
          return Lr.push(rr.slice(tr)), Lr
        }

        function jL(rr) {
          let {
            href: Lr,
            children: tr
          } = rr;
          const sr = (0, pr.useContext)(BL);
          if (Lr.startsWith("#")) {
            const rr = dr(Lr);
            if (rr) return (0, Br.jsx)(Cr.c, {
              to: Xr(sr, rr.page, rr.anchor),
              children: (0, Br.jsx)(eL.Provider, {
                value: !0,
                children: tr
              })
            })
          }
          return (0, Br.jsx)("a", {
            href: Lr,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Br.jsx)(eL.Provider, {
              value: !0,
              children: tr
            })
          })
        }

        function gL(rr) {
          let {
            code: Lr
          } = rr;
          const tr = (0, pr.useContext)(BL);
          if ((0, pr.useContext)(eL)) return (0, Br.jsx)("code", {
            className: "DocsInlineCode",
            children: Lr
          });
          if (kL().has(Lr)) return (0, Br.jsx)(uL, {
            type: Lr
          });
          const sr = yL(Lr);
          if (sr) return (0, Br.jsx)(Cr.c, {
            className: "DocsInlineCode DocsSymbolLink",
            to: Xr(tr, Pr(sr.pageId), sr.anchor),
            children: Lr
          });
          const Kr = vL(Lr);
          return (0, Br.jsxs)("code", {
            className: "DocsInlineCode",
            children: [Kr && (0, Br.jsx)(wL, {
              colour: Kr
            }), Lr]
          })
        }

        function cL(rr) {
          let {
            text: Lr
          } = rr;
          const tr = [];
          let sr = 0;
          for (const pr of Lr.matchAll(lr.f)) {
            pr.index > sr && tr.push(...xL(Lr.slice(sr, pr.index)));
            const [, rr, Kr, Cr, br, kr] = pr;
            rr ? tr.push((0, Br.jsx)(gL, {
              code: (0, lr.q)(rr, Kr)
            })) : Cr ? tr.push((0, Br.jsx)("strong", {
              children: (0, Br.jsx)(cL, {
                text: Cr
              })
            })) : tr.push((0, Br.jsx)(jL, {
              href: kr,
              children: (0, Br.jsx)(cL, {
                text: br
              })
            })), sr = pr.index + pr[0].length
          }
          return sr < Lr.length && tr.push(...xL(Lr.slice(sr))), (0, Br.jsx)(Br.Fragment, {
            children: tr.map(((rr, Lr) => (0, Br.jsx)(pr.Fragment, {
              children: rr
            }, Lr)))
          })
        }
        const lL = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          fL = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function uL(rr) {
          let {
            type: Lr
          } = rr;
          const tr = kL(),
            sr = [];
          for (const pr of Lr.trim().matchAll(lL)) {
            const [rr, Lr, Kr, Cr, br] = pr;
            Lr ? sr.push((0, Br.jsx)("span", {
              className: "DocsTypeString",
              children: rr
            })) : Kr && tr.has(Kr) ? sr.push((0, Br.jsx)(FL, {
              name: Kr,
              definition: tr.get(Kr)
            })) : Kr ? sr.push((0, Br.jsx)("span", {
              className: fL.has(Kr) ? "DocsTypeKeyword" : "DocsTypeName",
              children: rr
            })) : Cr ? sr.push((0, Br.jsx)("span", {
              className: "DocsTypeNumber",
              children: rr
            })) : br ? sr.push(" ") : sr.push((0, Br.jsx)("span", {
              className: "DocsTypePunctuation",
              children: rr
            }))
          }
          return (0, Br.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: sr.map(((rr, Lr) => (0, Br.jsx)(pr.Fragment, {
              children: rr
            }, Lr)))
          })
        }
        const HL = 480,
          EL = 6;
        let YL = 0;

        function FL(rr) {
          let {
            name: Lr,
            definition: tr
          } = rr;
          const sr = (0, pr.useContext)(BL),
            Kr = SL[Lr],
            br = (0, pr.useRef)(null),
            kr = (0, pr.useRef)(null),
            Rr = (0, pr.useRef)(null),
            [Nr, yr] = (0, pr.useState)(!1),
            [qr, ar] = (0, pr.useState)(null),
            Zr = (0, pr.useRef)(),
            vr = (0, pr.useContext)(aL),
            [wr] = (0, pr.useState)((() => "DocsTypePopover-" + YL++)),
            xr = () => {
              clearTimeout(Zr.current), yr(!0)
            },
            jr = () => {
              clearTimeout(Zr.current), Zr.current = setTimeout((() => {
                yr(!1)
              }), 120)
            };
          return (0, pr.useEffect)((() => {
            if (!Nr) return;
            const rr = rr => {
              if ("Escape" === rr.key) {
                var Lr, tr;
                if (null !== (Lr = kr.current) && void 0 !== Lr && Lr.contains(document.activeElement)) null === (tr = br.current) || void 0 === tr || tr.focus();
                yr(!1)
              }
            };
            return document.addEventListener("keydown", rr), () => {
              document.removeEventListener("keydown", rr)
            }
          }), [Nr]), (0, pr.useEffect)((() => () => {
            clearTimeout(Zr.current)
          }), []), (0, pr.useLayoutEffect)((() => {
            if (!Nr || !br.current || !kr.current) return void ar(null);
            const rr = br.current.getBoundingClientRect(),
              Lr = kr.current.offsetHeight,
              tr = Math.min(HL, window.innerWidth - 32),
              pr = Math.min(Math.max(16, rr.left), window.innerWidth - tr - 16),
              sr = rr.bottom + EL + Lr < window.innerHeight;
            ar({
              left: pr,
              top: sr ? rr.bottom + EL : Math.max(16, rr.top - EL - Lr)
            })
          }), [Nr]), (0, Br.jsxs)(Br.Fragment, {
            children: [(0, Br.jsx)("button", {
              type: "button",
              ref: br,
              className: "DocsTypeLink",
              "aria-expanded": Nr,
              "aria-describedby": Nr ? wr : void 0,
              onMouseEnter: xr,
              onMouseLeave: jr,
              onFocus: xr,
              onBlur: jr,
              onKeyDown: rr => {
                "Tab" === rr.key && !rr.shiftKey && Rr.current && (rr.preventDefault(), Rr.current.focus())
              },
              onClick: xr,
              children: Lr
            }), Nr && (0, Sr.createPortal)((0, Br.jsxs)("span", {
              ref: kr,
              id: wr,
              className: "DocsTypePopover",
              role: "tooltip",
              style: qr ? {
                left: qr.left,
                top: qr.top,
                maxWidth: HL
              } : {
                visibility: "hidden"
              },
              onMouseEnter: xr,
              onMouseLeave: jr,
              onFocus: xr,
              onBlur: jr,
              children: [(0, Br.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Br.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: Lr
                }), Kr && (0, Br.jsxs)(Cr.c, {
                  ref: Rr,
                  className: "DocsTypePopoverLink",
                  to: Xr(sr, Pr(Kr)),
                  onClick: () => {
                    yr(!1)
                  },
                  onKeyDown: rr => {
                    if ("Tab" === rr.key) {
                      var Lr;
                      if (rr.preventDefault(), rr.shiftKey || !br.current || ! function(rr, Lr) {
                          const tr = [...document.querySelectorAll(qL.c)],
                            pr = tr.slice(tr.indexOf(rr) + 1).find((rr => rr.getClientRects().length > 0 && !(null !== Lr && void 0 !== Lr && Lr.contains(rr))));
                          return null === pr || void 0 === pr || pr.focus(), void 0 !== pr
                        }(br.current, kr.current)) null === (Lr = br.current) || void 0 === Lr || Lr.focus();
                      rr.shiftKey || yr(!1)
                    }
                  },
                  children: [Pr(Kr).title, (0, Br.jsx)(er, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Br.jsx)(cr, {
                lang: "ts",
                code: tr,
                compact: !0
              })]
            }), null !== vr && void 0 !== vr ? vr : document.body)]
          })
        }
        var iL = tr(192),
          nL = tr(6045),
          DL = tr(6055),
          TL = tr(6062);
        const JL = {
          progressBar: {
            lp: 30,
            fp: .075,
            Hp: 5,
            Ep: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            Yp: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            np: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            Dp: !0,
            scale: 3,
            rotation: 15,
            Tp: !1
          },
          gravityBar: {
            lp: 30,
            Wp: .25,
            Pp: 3,
            Op: .8,
            gravity: 1,
            Ap: 1.5,
            dp: 8,
            Ip: 4,
            Ep: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Mp: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            mp: 5,
            Gp: 1200,
            Qp: .15,
            Vp: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var WL = tr(375),
          PL = tr(2318);

        function oL(rr) {
          return rr.startsWith("fa-")
        }
        const OL = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          AL = {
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

        function dL(rr) {
          return "string" === typeof rr ? "text" : "entityName" in rr || "translationKey" in rr ? "other" : (0, WL.ub)(rr) ? "progressBar" : (0, WL.tb)(rr) ? "keyBinding" : "icon" in rr ? "icon" : "str" in rr && "string" === typeof rr.str ? "text" : "other"
        }
        const IL = [{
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
          XL = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...IL],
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
                options: PL.m
              },
              isRequired: !0
            }, ...IL],
            other: []
          };

        function ML(rr) {
          return "string" === typeof rr ? {
            str: rr
          } : rr
        }

        function hL(rr, Lr) {
          let tr = ML(rr);
          for (const pr of Lr) tr = tr && "object" === typeof tr ? tr[pr] : void 0;
          return tr
        }

        function mL(rr, Lr, tr) {
          const pr = (rr, sr) => {
            var Kr;
            const Cr = Lr[sr],
              br = {
                ...rr
              };
            if (sr === Lr.length - 1) return void 0 === tr ? delete br[Cr] : br[Cr] = tr, br;
            const kr = pr(null !== (Kr = rr[Cr]) && void 0 !== Kr ? Kr : {}, sr + 1);
            return 0 === Object.keys(kr).length ? delete br[Cr] : br[Cr] = kr, br
          };
          return function(rr) {
            const Lr = Object.keys(rr);
            return "string" === typeof rr.str && 1 === Lr.length ? rr.str : rr
          }(pr(ML(rr), 0))
        }

        function GL(rr, Lr) {
          const tr = dL(rr),
            pr = XL[tr].find((rr => rr.path.join(".") === Lr.join("."))),
            sr = null !== pr && void 0 !== pr && pr.isRequired && "other" !== tr ? hL(AL[tr], Lr) : void 0;
          return mL(rr, Lr, sr)
        }

        function QL(rr) {
          switch (dL(rr)) {
            case "text":
              return String(hL(rr, ["str"]));
            case "icon":
              return String(hL(rr, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(hL(rr,["progress"])))}%`;
            case "keyBinding":
              return String(hL(rr, ["action"]));
            case "other":
              return JSON.stringify(rr)
          }
        }
        const VL = /^[A-Za-z_$][\w$]*$/;

        function zL(rr) {
          if (Array.isArray(rr)) return `[${rr.map(zL).join(", ")}]`;
          if (rr && "object" === typeof rr) {
            const Lr = Object.entries(rr).map((rr => {
              let [Lr, tr] = rr;
              return `${VL.test(Lr)?Lr:JSON.stringify(Lr)}: ${zL(tr)}`
            }));
            return 0 === Lr.length ? "{}" : `{ ${Lr.join(", ")} }`
          }
          return JSON.stringify(rr)
        }

        function UL(rr) {
          const Lr = rr.map(zL),
            tr = `[${Lr.join(", ")}]`;
          return tr.length <= 60 ? tr : `[\n${Lr.map((rr=>`    ${rr},`)).join("\n")}\n]`
        }
        const rt = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Lt(rr) {
          let Lr = "";
          for (let sr = 0; sr < rr.length; sr++) {
            const Kr = rr[sr];
            if ("\\" === Kr) {
              var tr;
              const pr = null !== (tr = rr[sr + 1]) && void 0 !== tr ? tr : "";
              Lr += "'" === pr ? "'" : Kr + pr, sr++
            } else if ('"' === Kr) Lr += '\\"';
            else {
              var pr;
              Lr += null !== (pr = rt[Kr]) && void 0 !== pr ? pr : Kr
            }
          }
          return `"${Lr}"`
        }

        function tt(rr) {
          if ("string" === typeof rr) return !0;
          if (!rr || "object" !== typeof rr || Array.isArray(rr)) return !1;
          const Lr = rr;
          return "ProgressBar" === Lr.type ? "number" === typeof Lr.progress : "StyledKeyBinding" === Lr.type ? PL.m.includes(Lr.action) : "string" === typeof Lr.icon || "string" === typeof Lr.str || "string" === typeof Lr.entityName || "string" === typeof Lr.translationKey
        }

        function pt(rr) {
          let Lr;
          try {
            Lr = function(rr) {
              let Lr = "",
                tr = "",
                pr = 0;
              const sr = () => {
                Lr += tr.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), tr = ""
              };
              for (; pr < rr.length;) {
                const Kr = rr.slice(pr).search(/["'`]|\/\//);
                if (-1 === Kr) {
                  tr += rr.slice(pr);
                  break
                }
                tr += rr.slice(pr, pr + Kr);
                const Cr = pr + Kr,
                  br = rr[Cr];
                if ("/" === br) {
                  const Lr = rr.indexOf("\n", Cr);
                  pr = -1 === Lr ? rr.length : Lr;
                  continue
                }
                if (sr(), "`" === br) throw new Error("Use quotes rather than template strings.");
                let kr = Cr + 1;
                for (; kr < rr.length && rr[kr] !== br;) kr += "\\" === rr[kr] ? 2 : 1;
                if (kr >= rr.length) throw new Error("A string is missing its closing quote.");
                const Sr = rr.slice(Cr + 1, kr);
                Lr += Lt(Sr), pr = kr + 1
              }
              return sr(), JSON.parse(Lr)
            }(rr.trim())
          } catch (pr) {
            return {
              parts: null,
              error: pr instanceof SyntaxError ? "This isn't a valid array yet." : pr.message
            }
          }
          if (!Array.isArray(Lr)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const tr = Lr.findIndex((rr => !tt(rr)));
          return -1 !== tr ? {
            parts: null,
            error: `Part ${tr+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: Lr,
            error: null
          }
        }
        const st = 1 / iL.i.clientTicksPerSecond,
          Kt = 700,
          Ct = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          bt = {
            progressBar: JL.progressBar.Yp,
            timedClick: JL.timedClick.icon,
            gravityBar: JL.gravityBar.icon,
            precisionBar: JL.precisionBar.icon,
            rhythmClick: JL.rhythmClick.icon
          };

        function kt(rr) {
          let {
            type: Lr
          } = rr;
          const [tr, sr] = (0, pr.useState)("ready"), [Cr, br] = (0, pr.useState)(1), [kr, Sr] = (0, pr.useState)(!0), Rr = (0, pr.useRef)(null), Nr = (0, pr.useRef)(null), yr = (0, pr.useRef)(null), qr = (0, pr.useRef)(new Set), ar = (0, pr.useRef)(!1), Zr = bt[Lr], vr = (0, pr.useMemo)((() => ({
            getState: () => {
              var rr, Lr;
              return null !== (rr = null === (Lr = yr.current) || void 0 === Lr ? void 0 : Lr.getState()) && void 0 !== rr ? rr : Ct
            },
            onFrame: rr => (qr.current.add(rr), () => {
              qr.current.delete(rr)
            })
          })), []);
          (0, pr.useEffect)((() => {
            const rr = Rr.current,
              Lr = Nr.current;
            if (!rr || !Lr) return;
            const tr = new ResizeObserver((() => {
              br(rr.clientWidth / Math.max(1, Lr.offsetWidth))
            }));
            return tr.observe(rr), () => {
              tr.disconnect()
            }
          }), []), (0, pr.useEffect)((() => {
            var rr;
            if ("playing" !== tr) return;
            let pr = !1;
            const Kr = new TL.c[Lr](JL[Lr], (rr => {
              pr = !0, Sr(!1), sr(rr ? "succeeded" : "failed")
            }), (() => {}));
            yr.current = Kr;
            let Cr = 0,
              br = performance.now(),
              kr = requestAnimationFrame((function rr(Lr) {
                for (Cr += Math.min(.25, (Lr - br) / 1e3), br = Lr; Cr >= st && !pr;) Cr -= st, Kr.handleTick(st);
                for (const tr of qr.current) tr();
                pr || (kr = requestAnimationFrame(rr))
              }));
            return null === (rr = Rr.current) || void 0 === rr || rr.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(kr), Kr.tearDown(), yr.current = null, ar.current = !1
            }
          }), [tr, Lr]), (0, pr.useEffect)((() => {
            if (kr) return;
            const rr = setTimeout((() => {
              Sr(!0)
            }), Kt);
            return () => {
              clearTimeout(rr)
            }
          }), [kr]);
          const wr = rr => {
            var Lr;
            "playing" === tr && ar.current !== rr && (ar.current = rr, null === (Lr = yr.current) || void 0 === Lr || Lr.handleMouseInput(rr))
          };
          return (0, Br.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Br.jsxs)("div", {
              ref: Rr,
              className: Kr()("DocsQteStage", {
                Playing: "playing" === tr
              }),
              tabIndex: "playing" === tr ? 0 : -1,
              role: "playing" === tr ? "button" : void 0,
              "aria-label": "playing" === tr ? `${Lr} quick time event: click or press Space` : void 0,
              onPointerDown: rr => {
                0 === rr.button && wr(!0)
              },
              onPointerUp: () => {
                wr(!1)
              },
              onPointerLeave: () => {
                wr(!1)
              },
              onPointerCancel: () => {
                wr(!1)
              },
              onKeyDown: rr => {
                "playing" !== tr || " " !== rr.key && "Enter" !== rr.key || (rr.preventDefault(), wr(!0))
              },
              onKeyUp: rr => {
                "playing" !== tr || " " !== rr.key && "Enter" !== rr.key || wr(!1)
              },
              children: [(0, Br.jsx)("div", {
                ref: Nr,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${Cr})`
                },
                children: "playing" === tr && (0, Br.jsx)(DL.c.Provider, {
                  value: vr,
                  children: (0, Br.jsx)(nL.c, {
                    qte: {
                      type: Lr,
                      parameters: JL[Lr]
                    }
                  })
                })
              }), "playing" !== tr && (0, Br.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== tr && (0, Br.jsxs)("div", {
                  className: Kr()("DocsQteResult", "succeeded" === tr ? "Succeeded" : "Failed"),
                  children: [(0, Br.jsx)(er, {
                    name: "succeeded" === tr ? "check" : "cross",
                    isTinted: !0
                  }), (0, Br.jsx)("span", {
                    children: "succeeded" === tr ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Br.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !kr,
                  onClick: () => {
                    sr("playing")
                  },
                  children: [(0, Br.jsx)(er, {
                    name: "ready" === tr ? "play" : "replay"
                  }), (0, Br.jsx)("span", {
                    children: "ready" === tr ? `Try ${Lr}` : "Play again"
                  })]
                })]
              })]
            }), Zr && !oL(Zr) && (0, Br.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Br.jsx)("code", {
                children: Zr
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function St(rr) {
          let {
            level: Lr,
            text: tr,
            anchor: pr,
            className: sr
          } = rr;
          const Cr = `h${Math.min(Lr,6)}`;
          return (0, Br.jsxs)(Cr, {
                id: pr,
                className: Kr()("DocsHeading", sr),
                children: [(0, Br.jsx)(cL, {
                      text: tr
                    }), (0, Br.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${pr}`,
                        "aria-label": `Link to ${tr.replace(/`/g,"")}`,children:"#"})]})}function Rt(rr){let{items:Lr,ordered:tr}=rr;const pr=tr?"ol":"ul";return(0,Br.jsx)(pr,{className:"DocsList",children:Lr.map(((rr,Lr)=>(0,Br.jsxs)("li",{children:[(0,Br.jsx)(cL,{text:rr.text}),rr.children.length>0&&(0,Br.jsx)(Rt,{items:rr.children,ordered:tr})]},Lr)))})}function Nt(rr){const Lr=rr[0],tr="paragraph"===(null===Lr||void 0===Lr?void 0:Lr.kind)?Lr.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(tr)?"warning":/^\*\*(tip|prefer)/.test(tr)?"tip":"note"}function yt(rr){let{block:Lr}=rr;switch(Lr.kind){case"heading":return(0,Br.jsx)(St,{level:Lr.level,text:Lr.text,anchor:Lr.anchor});case"paragraph":return(0,Br.jsx)("p",{children:(0,Br.jsx)(cL,{text:Lr.text})});case"code":{const rr="ts"===Lr.lang?function(rr){const Lr=rr.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return Lr&&Object.hasOwn(JL,Lr[1])?Lr[1]:null}(Lr.code):null;return(0,Br.jsxs)(Br.Fragment,{children:[(0,Br.jsx)(cr,{code:Lr.code,lang:Lr.lang}),rr&&(0,Br.jsx)(kt,{type:rr})]})}case"table":return(0,Br.jsx)("div",{className:"DocsTableScroll",children:(0,Br.jsxs)("table",{className:"DocsTable",children:[(0,Br.jsx)("thead",{children:(0,Br.jsx)("tr",{children:Lr.header.map(((rr,Lr)=>(0,Br.jsx)("th",{children:(0,Br.jsx)(cL,{text:rr})},Lr)))})}),(0,Br.jsx)("tbody",{children:Lr.rows.map(((rr,Lr)=>(0,Br.jsx)("tr",{children:rr.map(((rr,Lr)=>(0,Br.jsx)("td",{children:(0,Br.jsx)(cL,{text:rr})},Lr)))},Lr)))})]})});case"list":return(0,Br.jsx)(Rt,{items:Lr.items,ordered:Lr.ordered});case"quote":return(0,Br.jsx)("aside",{className:Kr()("DocsCallout",Nt(Lr.blocks)),children:(0,Br.jsx)(qt,{blocks:Lr.blocks})});case"rule":return(0,Br.jsx)("hr",{className:"DocsRule"})}}function qt(rr){let{blocks:Lr}=rr;return(0,Br.jsx)(Br.Fragment,{children:Lr.map(((rr,Lr)=>(0,Br.jsx)(yt,{block:rr},Lr)))})}var Bt=tr(6022),et=tr(6029);function Zt(rr){return"blocks"===rr||"items"===rr}const vt=new Map;function wt(rr){let Lr=vt.get(rr);return Lr||(Lr=function(rr){const Lr={entries:[],legend:[],notes:[],examples:[]};let tr=!1;for(const Kr of rr.split(/\r?\n/).slice(1)){if(Kr.startsWith("#")){const rr=Kr.replace(/^# ?/,""),pr=rr.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);pr?Lr.legend.push({code:pr[1],meaning:pr[2],usage:pr[3].trim()}):/^Examples:/.test(rr.trim())?tr=!0:tr&&rr.trim()?Lr.examples.push(rr.trim()):rr.trim()&&!/^\s/.test(rr)&&Lr.notes.push(rr.trim());continue}const rr=Kr.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var pr,sr;rr&&Lr.entries.push({name:rr[1],variants:null!==(pr=null===(sr=rr[2])||void 0===sr?void 0:sr.split(","))&&void 0!==pr?pr:[]})}return Lr}("blocks"===rr?Bt:et),vt.set(rr,Lr)),Lr}function xt(rr){let{className:Lr,value:tr,placeholder:pr,label:sr,onChange:Kr,count:Cr,children:br}=rr;return(0,Br.jsxs)("div",{className:Lr,children:[(0,Br.jsx)(er,{name:"magnifying-glass"}),(0,Br.jsx)("input",{type:"search",value:tr,placeholder:pr,"aria-label":sr,onChange:rr=>{Kr(rr.target.value)}}),br,Cr&&(0,Br.jsxs)("span",{className:"DocsFilterCount",children:[Cr.visible," of ",Cr.total]})]})}var jt=tr(1554);function gt(rr){const Lr=rr.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return Lr?Lr[2]:null}function ct(rr){return"paragraph"===rr.kind&&""===rr.text.trim()}function lt(rr){const Lr={name:rr.heading.text,description:[],params:[],returns:null};let tr="description";for(const sr of rr.blocks)if(!ct(sr))if("heading"===sr.kind&&/^Parameters:?$/.test(sr.text))tr="params";else if("heading"===sr.kind&&/^Returns:?$/.test(sr.text))tr="returns",Lr.returns={type:"",description:[]};else if("params"!==tr||"table"!==sr.kind){if("returns"===tr&&"paragraph"===sr.kind&&""===Lr.returns.type){const rr=gt(sr.text);if(null!==rr){Lr.returns.type=rr.replaceAll("\\|","|");continue}}"returns"===tr?Lr.returns.description.push(sr):Lr.description.push(sr)}else for(const[rr,tr,Kr]of sr.rows){var pr;Lr.params.push({name:rr,type:null!==(pr=gt(tr))&&void 0!==pr?pr:tr,description:null!==Kr&&void 0!==Kr?Kr:""})}return Lr}const ft=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function ut(rr){return rr.filter((rr=>!ct(rr)))}const Ht=/^[\w][\w .'&!:()-]*$/,Et=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Yt(rr){var Lr;if("code"===rr.kind&&"text"===rr.lang){const Lr=rr.code.split("\n").map((rr=>rr.trim())).filter(Boolean);return Lr.length>0&&Lr.every((rr=>Ht.test(rr)))?Lr.map((rr=>({name:rr}))):null}return"paragraph"===rr.kind&&Et.test(rr.text.trim())?[...rr.text.matchAll(/`([ ^ `]+)` / g)].flatMap((rr => rr[1].split(/,\s*/).map((rr => ({
                              name: rr.trim()
                            }))))): "table" === rr.kind && null !== (Lr = rr.header[0]) && void 0 !== Lr && Lr.startsWith("Song") ? rr.rows.map((rr => {
                              let [Lr, tr] = rr;
                              return {
                                name: Lr.replace(/`/g, ""),
                                caption: tr
                              }
                            })) : null
                          }

                          function Ft(rr) {
                            const Lr = [];
                            for (const tr of rr) {
                              const rr = Yt(tr),
                                pr = Lr.at(-1),
                                sr = "table" === tr.kind;
                              rr ? "names" === (null === pr || void 0 === pr ? void 0 : pr.kind) && pr.isSongs === sr ? pr.names.push(...rr) : Lr.push({
                                kind: "names",
                                names: rr,
                                isSongs: sr
                              }) : Lr.push({
                                kind: "block",
                                block: tr
                              })
                            }
                            return Lr
                          }
                          const it = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function nt(rr, Lr) {
                            return `${it[rr]}-${(0,lr.v)(Lr)}`
                          }
                          const Dt = new WeakMap;

                          function Tt(rr, Lr, tr) {
                            let pr = Dt.get(Lr);
                            if (!pr) {
                              pr = new Map;
                              const tr = new Set;
                              for (const sr of (0, lr.w)(Lr)) {
                                const Lr = Ft(ut(sr.blocks)).map((Lr => {
                                  if ("block" === Lr.kind) return Lr;
                                  return {
                                    kind: "names",
                                    names: Lr.names.map((Lr => {
                                      var pr, Kr;
                                      const Cr = nt(rr, Lr.name);
                                      let br = Cr;
                                      for (let rr = 2; tr.has(br); rr++) br = `${Cr}-${rr}`;
                                      return tr.add(br), {
                                        ...Lr,
                                        anchor: br,
                                        heading: null !== (pr = null === (Kr = sr.heading) || void 0 === Kr ? void 0 : Kr.text) && void 0 !== pr ? pr : ""
                                      }
                                    })),
                                    isSongs: Lr.isSongs
                                  }
                                }));
                                pr.set(sr.blocks, Lr)
                              }
                              Dt.set(Lr, pr)
                            }
                            const sr = pr.get(tr);
                            if (!sr) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return sr
                          }
                          const Jt = "/textures/docs/skinPreviews",
                            Wt = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Pt = tr(3175),
                            ot = tr(3190);

                          function Ot(rr) {
                            return Object.hasOwn(Pt.e, rr) ? Pt.e[rr] : null
                          }
                          const At = {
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
                            blendMode: ot.f.Standard
                          };

                          function dt(rr, Lr, tr) {
                            return Lr + (tr - Lr) * rr()
                          }

                          function It(rr, Lr, tr) {
                            return rr + (Lr - rr) * tr
                          }

                          function Xt(rr) {
                            return rr.length > 0 && "timeFraction" in rr[0]
                          }

                          function Mt(rr, Lr) {
                            if (0 === rr.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Xt(rr.colorGradients)) {
                              const tr = rr.colorGradients,
                                {
                                  color: pr
                                } = tr[Math.floor(Lr() * tr.length) % tr.length];
                              return [{
                                at: 0,
                                colour: [pr[0] / 255, pr[1] / 255, pr[2] / 255, 1]
                              }]
                            }
                            return [...rr.colorGradients].sort(((rr, Lr) => rr.timeFraction - Lr.timeFraction)).map((rr => {
                              var tr, pr, sr;
                              const Kr = rr.minColor,
                                Cr = null !== (tr = rr.maxColor) && void 0 !== tr ? tr : Kr,
                                br = Lr(),
                                kr = [It(Kr[0], Cr[0], br) / 255, It(Kr[1], Cr[1], br) / 255, It(Kr[2], Cr[2], br) / 255, It(null !== (pr = Kr[3]) && void 0 !== pr ? pr : 1, null !== (sr = Cr[3]) && void 0 !== sr ? sr : 1, br)];
                              return {
                                at: rr.timeFraction,
                                colour: kr
                              }
                            }))
                          }

                          function ht(rr, Lr, tr, pr) {
                            const sr = dt(pr, rr.minEmitPower, rr.maxEmitPower),
                              Kr = Lr => dt(pr, Math.min(rr.dir1[Lr], rr.dir2[Lr]), Math.max(rr.dir1[Lr], rr.dir2[Lr])) * sr,
                              Cr = [...rr.velocityGradients].sort(((rr, Lr) => rr.timeFraction - Lr.timeFraction)).map((rr => ({
                                at: rr.timeFraction,
                                factor: dt(pr, rr.factor, rr.factor2)
                              })));
                            return {
                              pos: [dt(pr, Lr[0], tr[0]), dt(pr, Lr[1], tr[1]), dt(pr, Lr[2], tr[2])],
                              dir: [Kr(0), Kr(1), Kr(2)],
                              age: 0,
                              life: dt(pr, rr.minLifeTime, rr.maxLifeTime),
                              size: dt(pr, rr.minSize, rr.maxSize),
                              colours: Mt(rr, pr),
                              velocityFactors: Cr
                            }
                          }

                          function mt(rr, Lr, tr, pr) {
                            if (Lr < rr[0].at) return tr(Math.min(1, rr.length - 1));
                            for (let sr = 0; sr < rr.length - 1; sr++)
                              if (Lr <= rr[sr + 1].at) {
                                const Kr = rr[sr + 1].at - rr[sr].at;
                                return pr(tr(sr), tr(sr + 1), Kr > 0 ? (Lr - rr[sr].at) / Kr : 1)
                              } return tr(rr.length - 1)
                          }

                          function Gt(rr) {
                            return mt(rr.colours, rr.age / rr.life, (Lr => rr.colours[Lr].colour), ((rr, Lr, tr) => [It(rr[0], Lr[0], tr), It(rr[1], Lr[1], tr), It(rr[2], Lr[2], tr), It(rr[3], Lr[3], tr)]))
                          }

                          function Qt(rr, Lr, tr) {
                            if (rr.age += tr, rr.age >= rr.life) return !1;
                            const pr = function(rr) {
                              return 0 === rr.velocityFactors.length ? 1 : mt(rr.velocityFactors, rr.age / rr.life, (Lr => rr.velocityFactors[Lr].factor), It)
                            }(rr) * tr;
                            for (let Kr = 0; Kr < 3; Kr++) {
                              var sr;
                              rr.pos[Kr] += rr.dir[Kr] * pr, rr.dir[Kr] += (null !== (sr = Lr[Kr]) && void 0 !== sr ? sr : 0) * tr
                            }
                            return !0
                          }

                          function Vt(rr) {
                            return String(Math.round(1e6 * rr) / 1e6)
                          }

                          function zt(rr) {
                            return `[${rr.map(Vt).join(", ")}]`
                          }

                          function Ut(rr, Lr) {
                            const tr = `${Lr}    `;
                            return `[\n${(Xt(rr)?rr.map((rr=>{const Lr=[`${tr}    timeFraction: ${Vt(rr.timeFraction)},`,`${tr}    minColor: ${zt(rr.minColor)},`];return rr.maxColor&&Lr.push(`${tr}    maxColor: ${zt(rr.maxColor)},`),`${tr}{\n${Lr.join("\n")}\n${tr}},`})):rr.map((rr=>`
                            $ {
                              tr
                            } {
                              color: $ {
                                zt(rr.color)
                              }
                            }, `))).join("\n")}\n${Lr}]`
                          }
                          const rp = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Lp = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const tp = .6;

                          function pp(rr, Lr) {
                            return `${Lr?"song":"sound"}:${rr}`
                          }
                          let sp = {
                              track: null,
                              volume: tp
                            },
                            Kp = null,
                            Cp = 0,
                            bp = 0;
                          const kp = new Set;

                          function Sp(rr) {
                            sp = {
                              ...sp,
                              ...rr
                            }, kp.forEach((rr => {
                              rr()
                            }))
                          }

                          function Rp(rr) {
                            sp.track && Sp({
                              track: {
                                ...sp.track,
                                ...rr
                              }
                            })
                          }

                          function Np(rr) {
                            const [Lr, tr] = (0, pr.useState)((() => rr(sp))), sr = (0, pr.useRef)(rr);
                            return sr.current = rr, (0, pr.useEffect)((() => {
                              const rr = () => {
                                tr((() => sr.current(sp)))
                              };
                              return kp.add(rr), rr(), () => {
                                kp.delete(rr)
                              }
                            }), []), Lr
                          }

                          function yp() {
                            Cp++;
                            const rr = Kp;
                            Kp = null, null === rr || void 0 === rr || rr.stop()
                          }

                          function qp(rr, Lr) {
                            let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            yp();
                            const sr = Cp,
                              {
                                track: Kr
                              } = sp,
                              Cr = Kr && Kr.name === rr && Kr.isSong === Lr ? Kr.duration : 0;
                            bp = pr, Sp({
                              track: {
                                name: rr,
                                isSong: Lr,
                                status: "loading",
                                duration: Cr
                              }
                            }), Promise.all([tr.e(268), tr.e(298)]).then((() => tr(42578))).then((tr => {
                              let {
                                playDocsSound: Kr
                              } = tr;
                              sr === Cp && (Kp = Kr(rr, Lr, sp.volume, pr, {
                                onPlay: rr => {
                                  sr === Cp && Rp({
                                    status: "playing",
                                    duration: rr
                                  })
                                },
                                onEnd: rr => {
                                  var Lr, tr;
                                  sr === Cp && (Kp = null, rr ? Sp({
                                    track: null
                                  }) : (bp = null !== (Lr = null === (tr = sp.track) || void 0 === tr ? void 0 : tr.duration) && void 0 !== Lr ? Lr : 0, Rp({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((Lr => {
                              console.error(`Could not play docs sound ${rr}`, Lr), sr === Cp && Sp({
                                track: null
                              })
                            }))
                          }

                          function Bp() {
                            const {
                              track: rr
                            } = sp;
                            if (!rr) return;
                            if ("playing" === rr.status && Kp) return bp = Kp.ZH(), Kp.pause(), void Rp({
                              status: "paused"
                            });
                            if ("loading" === rr.status) return yp(), void Rp({
                              status: "paused"
                            });
                            if (Kp) return void Kp.resume();
                            const Lr = rr.duration > 0 && bp >= rr.duration - .05;
                            qp(rr.name, rr.isSong, Lr ? 0 : bp)
                          }

                          function ap() {
                            var rr;
                            return Kp && "playing" === (null === (rr = sp.track) || void 0 === rr ? void 0 : rr.status) ? Kp.ZH() : bp
                          }

                          function ep(rr) {
                            var Lr;
                            null === (Lr = Kp) || void 0 === Lr || Lr.setVolume(rr), Sp({
                              volume: rr
                            })
                          }

                          function Zp() {
                            yp(), bp = 0, Sp({
                              track: null
                            })
                          }
                          const vp = (0, pr.createContext)(null);
                          let wp = null;

                          function xp() {
                            const [rr, Lr] = (0, pr.useState)(null);
                            return (0, pr.useEffect)((() => {
                              let rr = !1;
                              return wp ??= Promise.all([tr.e(89), tr.e(93), tr.e(90), tr.e(91), tr.e(92), tr.e(219), tr.e(38), tr.e(273)]).then((() => tr(42576))), wp.then((tr => {
                                rr || Lr(tr)
                              }), (rr => {
                                console.error("Could not load the docs gallery's textures", rr), wp = null
                              })), () => {
                                rr = !0
                              }
                            }), []), rr
                          }
                          const jp = 24,
                            gp = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function cp(rr, Lr) {
                            const tr = "skins" === rr ? function(rr, Lr) {
                              const tr = Wt.find((Lr => rr.startsWith(Lr.heading)));
                              return tr ? function(rr, Lr) {
                                return `${rr}-${Lr}`
                              }(tr.prefix, Lr) : null
                            }(Lr.heading, Lr.name) : null;
                            return null === tr ? null : `${Jt}/${tr}.webp`
                          }

                          function lp(rr) {
                            let {
                              kind: Lr,
                              entry: tr,
                              assets: sr,
                              renderedUrl: Cr
                            } = rr;
                            const {
                              name: br
                            } = tr, [kr, Sr] = (0, pr.useState)(!1);
                            if ("icons" === Lr && oL(br)) return (0, Br.jsx)(jt.d, {
                              className: "DocsTileIcon",
                              name: br
                            });
                            let Rr = null;
                            var Nr;
                            if ("icons" === Lr) Rr = null !== (Nr = null === sr || void 0 === sr ? void 0 : sr.getIngameIconUrl(br)) && void 0 !== Nr ? Nr : null;
                            else if ("particles" === Lr) {
                              var yr, qr, ar;
                              Rr = null !== (yr = null === sr || void 0 === sr ? void 0 : sr.getParticleTextureUrl(null !== (qr = null === (ar = Ot(br)) || void 0 === ar ? void 0 : ar.texture) && void 0 !== qr ? qr : br)) && void 0 !== yr ? yr : null
                            } else "skins" === Lr && (Rr = null !== Cr && void 0 !== Cr ? Cr : gp.test(br) ? `/textures/charSkins/previews/${br}_preview.png` : null);
                            return !Rr || kr ? (0, Br.jsx)(er, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === Lr ? "person" : "image"
                            }) : (0, Br.jsx)("img", {
                              className: Kr()("DocsTileImage", {
                                Pixelated: "skins" !== Lr
                              }),
                              src: Rr,
                              srcSet: Rr === Cr ? `${Rr} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Rr}`), Sr(!0)
                              }
                            })
                          }

                          function fp(rr) {
                            let {
                              entry: Lr,
                              isSong: tr
                            } = rr;
                            const pr = Np((rr => {
                                let {
                                  track: pr
                                } = rr;
                                return (null === pr || void 0 === pr ? void 0 : pr.name) === Lr.name && pr.isSong === tr ? pr.status : null
                              })),
                              sr = null !== pr && "paused" !== pr;
                            return (0, Br.jsxs)("button", {
                              type: "button",
                              id: Lr.anchor,
                              className: Kr()("DocsSoundTile", {
                                Playing: sr
                              }),
                              "data-docs-track": pp(Lr.name, tr),
                              "aria-label": sr ? `Pause ${Lr.name}` : `Play ${Lr.name}`,
                              onClick: () => {
                                null !== pr ? Bp() : qp(Lr.name, tr)
                              },
                              children: [(0, Br.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Br.jsx)(er, {
                                  name: sr ? "pause" : "play"
                                })
                              }), (0, Br.jsx)("code", {
                                className: "DocsSoundName",
                                children: Lr.name
                              }), Lr.caption && (0, Br.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: Lr.caption
                              })]
                            })
                          }

                          function Hp(rr) {
                            let {
                              kind: Lr,
                              names: tr,
                              isSongs: sr
                            } = rr;
                            const Cr = xp(),
                              [br, kr] = vr(),
                              Sr = !1 === (null === br || void 0 === br ? void 0 : br.failed) ? br.text : null,
                              Rr = (0, pr.useContext)(vp),
                              [Nr, yr] = (0, pr.useState)(""),
                              qr = Nr.trim().toLowerCase(),
                              ar = qr ? tr.filter((rr => rr.name.toLowerCase().includes(qr))) : tr;
                            return (0, Br.jsxs)("div", {
                              className: "DocsGallery",
                              children: [tr.length > jp && (0, Br.jsx)(xt, {
                                className: "DocsGalleryFilter",
                                value: Nr,
                                placeholder: `Filter ${tr.length} names\u2026`,
                                label: "Filter names",
                                onChange: yr,
                                count: qr ? {
                                  visible: ar.length,
                                  total: tr.length
                                } : null
                              }), (0, Br.jsx)("div", {
                                className: Kr()("DocsGalleryGrid", `Kind-${Lr}`, {
                                  Songs: sr
                                }),
                                children: ar.map((rr => {
                                  if ("sounds" === Lr) return (0, Br.jsx)(fp, {
                                    entry: rr,
                                    isSong: sr
                                  }, rr.anchor);
                                  if (Rr && "particles" === Lr && Ot(rr.name)) return (0, Br.jsxs)("button", {
                                    type: "button",
                                    id: rr.anchor,
                                    className: Kr()("DocsTile Previewable", {
                                      Copied: Sr === rr.name
                                    }),
                                    title: `Play "${rr.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Rr(rr.name), kr(rr.name)
                                    },
                                    children: [(0, Br.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Br.jsx)(lp, {
                                        kind: Lr,
                                        entry: rr,
                                        assets: Cr,
                                        renderedUrl: null
                                      }), (0, Br.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Br.jsx)(er, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Br.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Sr === rr.name ? "Copied!" : rr.name
                                    })]
                                  }, rr.anchor);
                                  const tr = cp(Lr, rr);
                                  return (0, Br.jsxs)("button", {
                                    type: "button",
                                    id: rr.anchor,
                                    className: Kr()("DocsTile", {
                                      Copied: Sr === rr.name
                                    }),
                                    title: `Copy "${rr.name}"`,
                                    onClick: () => {
                                      kr(rr.name)
                                    },
                                    children: [(0, Br.jsx)("span", {
                                      className: Kr()("DocsTilePreview", {
                                        Rendered: null !== tr
                                      }),
                                      children: (0, Br.jsx)(lp, {
                                        kind: Lr,
                                        entry: rr,
                                        assets: Cr,
                                        renderedUrl: tr
                                      })
                                    }), (0, Br.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Sr === rr.name ? "Copied!" : rr.name
                                    })]
                                  }, rr.anchor)
                                }))
                              })]
                            })
                          }

                          function Ep(rr) {
                            let {
                              kind: Lr,
                              content: tr,
                              blocks: pr
                            } = rr;
                            return (0, Br.jsx)(Br.Fragment, {
                              children: Tt(Lr, tr, pr).map(((rr, tr) => "block" === rr.kind ? (0, Br.jsx)(yt, {
                                block: rr.block
                              }, tr) : (0, Br.jsx)(Hp, {
                                kind: Lr,
                                names: rr.names,
                                isSongs: rr.isSongs
                              }, tr)))
                            })
                          }
                          const Yp = [{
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

                          function Fp(rr) {
                            let {
                              cards: Lr = Yp,
                              label: tr = "Start here"
                            } = rr;
                            const sr = (0, pr.useContext)(BL);
                            return (0, Br.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": tr,
                              children: Lr.map((rr => {
                                let {
                                  pageId: Lr,
                                  countNoun: tr
                                } = rr;
                                const pr = Pr(Lr);
                                return (0, Br.jsxs)(Cr.c, {
                                  to: Xr(sr, pr),
                                  className: "DocsLandingCard",
                                  children: [(0, Br.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Br.jsx)(er, {
                                      name: pr.icon
                                    })
                                  }), (0, Br.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: pr.title
                                  }), (0, Br.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: pr.summary
                                  }), tr && (0, Br.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Or(pr).sections.length, " ", tr]
                                  })]
                                }, Lr)
                              }))
                            })
                          }
                          const ip = 240;

                          function np(rr) {
                            let {
                              faces: Lr
                            } = rr;
                            return (0, Br.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Br.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${Lr.top}")`
                                }
                              }), (0, Br.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${Lr.left}")`
                                }
                              }), (0, Br.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${Lr.right}")`
                                }
                              })]
                            })
                          }

                          function Dp(rr) {
                            let {
                              src: Lr
                            } = rr;
                            const [tr, sr] = (0, pr.useState)(!1);
                            return tr ? null : (0, Br.jsx)("img", {
                              src: Lr,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${Lr}`), sr(!0)
                              }
                            })
                          }

                          function Tp(rr) {
                            let {
                              kind: Lr
                            } = rr;
                            const tr = wt(Lr),
                              sr = xp(),
                              Cr = (0, br.p)(),
                              [kr, Sr] = (0, pr.useState)(""),
                              [Rr, Nr] = (0, pr.useState)(null),
                              [yr, qr] = (0, pr.useState)(ip),
                              [ar, Zr] = (0, pr.useState)(null),
                              vr = (0, pr.useRef)(null),
                              xr = kr.trim().toLowerCase();
                            (0, pr.useEffect)((() => {
                              const rr = (0, lr.u)(Cr.hash),
                                pr = tr.entries.find((tr => nt(Lr, tr.name) === rr));
                              if (pr) vr.current = pr.name, Sr(pr.name), Nr(null), Zr(pr.name);
                              else if (null !== vr.current) {
                                const rr = vr.current;
                                vr.current = null, Sr((Lr => Lr === rr ? "" : Lr)), Zr(null)
                              }
                            }), [tr, Lr, Cr.hash, Cr.key]), (0, pr.useEffect)((() => {
                              var rr;
                              null !== ar && (null === (rr = document.getElementById(nt(Lr, ar))) || void 0 === rr || rr.scrollIntoView({
                                block: "center"
                              }))
                            }), [Lr, ar]);
                            const jr = tr.entries.filter((rr => (!xr || rr.name.toLowerCase().includes(xr)) && (!Rr || rr.variants.includes(Rr))));
                            return (0, Br.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [tr.notes.length > 0 && (0, Br.jsx)("div", {
                                className: "DocsProse",
                                children: tr.notes.map((rr => (0, Br.jsx)("p", {
                                  children: rr
                                }, rr)))
                              }), tr.legend.length > 0 && (0, Br.jsx)("div", {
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
                                    children: tr.legend.map((rr => (0, Br.jsxs)("tr", {
                                      children: [(0, Br.jsx)("td", {
                                        children: (0, Br.jsx)("button", {
                                          type: "button",
                                          className: Kr()("DocsVariantChip", {
                                            Active: Rr === rr.code
                                          }),
                                          "aria-pressed": Rr === rr.code,
                                          title: `Show only ${Lr} with ${rr.meaning} variants`,
                                          onClick: () => {
                                            Nr(Rr === rr.code ? null : rr.code)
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
                              }), tr.examples.length > 0 && (0, Br.jsx)(cr, {
                                lang: "text",
                                code: tr.examples.join("\n")
                              }), (0, Br.jsx)(xt, {
                                className: "DocsFilterBar",
                                value: kr,
                                placeholder: `Search ${tr.entries.length} ${Lr}\u2026`,
                                label: `Search ${Lr}`,
                                onChange: rr => {
                                  Sr(rr), qr(ip)
                                },
                                count: xr || Rr ? {
                                  visible: jr.length,
                                  total: tr.entries.length
                                } : null,
                                children: Rr && (0, Br.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    Nr(null)
                                  },
                                  children: [Rr, " ", (0, Br.jsx)(er, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Br.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: jr.slice(0, yr).map((rr => {
                                  const tr = "blocks" === Lr ? null === sr || void 0 === sr ? void 0 : sr.getBlockFaces(rr.name) : null,
                                    pr = sr && !tr ? sr.getItemTextureUrl(rr.name) : null;
                                  return (0, Br.jsxs)("div", {
                                    id: nt(Lr, rr.name),
                                    className: Kr()("DocsCatalogueTile", {
                                      Linked: rr.name === ar
                                    }),
                                    children: [(0, Br.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [tr && (0, Br.jsx)(np, {
                                        faces: tr
                                      }), pr && (0, Br.jsx)(Dp, {
                                        src: pr
                                      })]
                                    }), (0, Br.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: rr.name
                                    }), rr.variants.length > 0 && (0, Br.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: rr.variants.map((rr => (0, Br.jsx)("span", {
                                        children: rr
                                      }, rr)))
                                    }), (0, Br.jsx)(wr, {
                                      text: rr.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, rr.name)
                                }))
                              }), jr.length > yr && (0, Br.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  qr(jr.length)
                                },
                                children: ["Show all ", jr.length]
                              }), 0 === jr.length && (0, Br.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", Lr, " match."]
                              })]
                            })
                          }
                          var Jp = tr(6098),
                            Wp = tr(1807);
                          const Pp = .95 * Jp.e;

                          function op(rr) {
                            return /^\s*```/.test(rr)
                          }

                          function Op(rr, Lr) {
                            const tr = [
                              []
                            ];
                            let pr = !1;
                            for (const sr of rr.split("\n")) !pr && Lr(sr) && tr.at(-1).length > 0 && tr.push([]), op(sr) && (pr = !pr), tr.at(-1).push(sr);
                            return tr.map((rr => rr.join("\n").trim())).filter(Boolean)
                          }

                          function Ap(rr, Lr) {
                            const tr = `${"#".repeat(Lr)} `,
                              pr = [];
                            let sr = !1;
                            for (const Kr of rr.split("\n")) op(Kr) ? sr = !sr : !sr && Kr.startsWith(tr) && pr.push(Kr.slice(tr.length).trim());
                            return pr
                          }

                          function dp(rr) {
                            return rr.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class Ip {
                            constructor(rr, Lr) {
                              this.origin = Lr, this.pages = void 0, this.partPaths = new Map;
                              const tr = rr.map((rr => {
                                const Lr = Lr => this.resolveLinks(rr, Lr).length,
                                  tr = function(rr, Lr) {
                                    const tr = rr.map((rr => Lr(rr.markdown) + 2)),
                                      pr = tr.reduce(((rr, Lr) => rr + Lr), 0),
                                      sr = pr / Math.ceil(pr / Pp),
                                      Kr = [];
                                    let Cr = 0;
                                    return rr.forEach(((rr, Lr) => {
                                      const pr = tr[Lr];
                                      (0 === Kr.length || Cr + pr > Pp || Cr + pr / 2 > sr) && (Kr.push([]), Cr = 0), Kr.at(-1).push(rr), Cr += pr
                                    })), Kr
                                  }(function(rr, Lr) {
                                    return Op(rr, (rr => rr.startsWith("## "))).flatMap((rr => {
                                      var tr;
                                      const pr = null !== (tr = Ap(rr, 2)[0]) && void 0 !== tr ? tr : "";
                                      if (Lr(rr) <= Pp) return [{
                                        markdown: rr,
                                        section: pr
                                      }];
                                      let sr = !1,
                                        Kr = "";
                                      return Op(rr, (rr => {
                                        const Lr = sr && "" !== rr.trim();
                                        return sr = "" === rr.trim(), Lr
                                      })).map((rr => {
                                        var Lr;
                                        const tr = Ap(rr, 3),
                                          sr = rr.startsWith("### ") ? tr[0] : Kr;
                                        return Kr = null !== (Lr = tr.at(-1)) && void 0 !== Lr ? Lr : Kr, {
                                          markdown: rr,
                                          section: pr || sr
                                        }
                                      }))
                                    }))
                                  }(dp(rr), Lr), Lr);
                                return {
                                  page: rr,
                                  groups: tr.length > 1 ? tr : []
                                }
                              }));
                              for (const {
                                  page: pr,
                                  groups: sr
                                }
                                of tr) sr.forEach(((rr, Lr) => {
                                const tr = (0, Jp.t)(pr.slug, Lr);
                                for (const sr of rr.flatMap((rr => [...Ap(rr.markdown, 2), ...Ap(rr.markdown, 3)]))) {
                                  const rr = `${pr.id}#${(0,lr.v)(sr)}`;
                                  this.partPaths.has(rr) || this.partPaths.set(rr, tr)
                                }
                              }));
                              this.pages = tr.map((rr => {
                                let {
                                  page: Lr,
                                  groups: tr
                                } = rr;
                                return {
                                  page: Lr,
                                  path: (0, Jp.p)(Lr.slug),
                                  markdown: `# ${Lr.title}\n\n${this.resolveLinks(Lr,dp(Lr))}\n`,
                                  parts: tr.map(((rr, pr) => this.renderPart(Lr, rr, pr, tr.length)))
                                }
                              }))
                            }
                            url(rr) {
                              return `${this.origin}${rr}`
                            }
                            getPage(rr) {
                              return this.pages.find((Lr => Lr.page.id === rr))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((rr => (rr.parts.length > 0 ? rr.parts : [{
                                path: rr.path,
                                label: "",
                                markdown: rr.markdown
                              }]).filter((rr => rr.markdown.length > Jp.e))))
                            }
                            markdownUrl(rr, Lr) {
                              const tr = Lr && this.partPaths.get(`${rr.id}#${Lr}`) || (0, Jp.p)(rr.slug);
                              return this.url(Lr ? `${tr}#${Lr}` : tr)
                            }
                            resolveLinks(rr, Lr) {
                              return Lr.replace(/\]\((#[^)]+)\)/g, ((Lr, tr) => {
                                var pr;
                                const sr = null !== (pr = dr(tr)) && void 0 !== pr ? pr : this.samePageTarget(rr, tr);
                                return sr ? `](${this.markdownUrl(sr.page,sr.anchor)})` : Lr
                              }))
                            }
                            samePageTarget(rr, Lr) {
                              const tr = (0, lr.v)(Lr.slice(1));
                              return Ar(rr, tr) ? {
                                page: rr,
                                anchor: tr
                              } : null
                            }
                            renderPart(rr, Lr, tr, pr) {
                              const sr = function(rr) {
                                  const Lr = rr.map((rr => rr.section)).filter(Boolean);
                                  if (0 === Lr.length) return "";
                                  const tr = Lr[0],
                                    pr = Lr.at(-1);
                                  return tr === pr ? tr : `${tr} to ${pr}`
                                }(Lr),
                                Kr = Lr.map((rr => rr.markdown)).join("\n\n"),
                                Cr = sr ? `It covers ${sr}. ` : "",
                                br = `Part ${tr+1} of ${pr} of [${rr.title}](${this.url((0,Jp.p)(rr.slug))}). ${Cr}[llms.txt](${this.url(Jp.l)}) lists every part.`;
                              return {
                                path: (0, Jp.t)(rr.slug, tr),
                                label: sr,
                                markdown: `# ${rr.title}, part ${tr+1} of ${pr}\n\n${br}\n\n${this.resolveLinks(rr,Kr)}\n`
                              }
                            }
                            llmsTxt(rr) {
                              const Lr = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Xp(Jp.e)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const tr of Wr) {
                                Lr.push("", `## ${tr.title}`, "");
                                for (const rr of tr.pageIds) {
                                  const tr = this.getPage(rr),
                                    {
                                      page: pr,
                                      parts: sr
                                    } = tr,
                                    Kr = `About ${Xp(tr.markdown.length)} tokens${sr.length>0?`, in ${sr.length} parts:`:"."}`;
                                  Lr.push(`- [${pr.title}](${this.url(tr.path)}): ${pr.summary} ${Kr}`), sr.forEach(((rr, tr) => {
                                    Lr.push(`  - [Part ${tr+1}${rr.label?`: ${rr.label}`:""}](${this.url(rr.path)})`)
                                  }))
                                }
                              }
                              return Lr.push("", "## Optional", "", `- [Every page in one file](${this.url(Jp.i)}): About ${Xp(rr.length)} tokens, for a model with a large context window.`, ""), Lr.join("\n")
                            }
                            llmsFullTxt() {
                              return Wr.flatMap((rr => rr.pageIds.map((rr => this.getPage(rr).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const rr = this.llmsFullTxt(),
                                Lr = this.llmsTxt(rr),
                                tr = new Map([
                                  [Jp.n, Lr],
                                  [Jp.l, Lr],
                                  [Jp.i, rr]
                                ]);
                              for (const pr of this.pages) {
                                tr.set(pr.path, pr.markdown);
                                for (const rr of pr.parts) tr.set(rr.path, rr.markdown)
                              }
                              return tr
                            }
                          }

                          function Xp(rr) {
                            return `${Math.max(1,Math.round(rr/4e3))}K`
                          }
                          let Mp = null;

                          function hp() {
                            return Mp ??= new Ip(Jr, Wp.b), Mp
                          }
                          var mp = tr(6100);
                          const Gp = [mp.f, mp.m];

                          function Qp(rr) {
                            return hp().getPage(rr.id).parts.length > 0 ? `Read ${Jp.m}, then the parts of the Bloxd Code API's ${rr.title} page it lists, so I can ask questions about it.` : `Read ${Wp.b}${(0,Jp.p)(rr.slug)} so I can ask questions about it. ${mp.l}`
                          }

                          function Vp(rr) {
                            let {
                              page: Lr
                            } = rr;
                            const [tr, pr] = vr();
                            return (0, Br.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Br.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  pr(hp().getPage(Lr.id).markdown)
                                },
                                children: [(0, Br.jsx)(er, {
                                  name: !1 === (null === tr || void 0 === tr ? void 0 : tr.failed) ? "check" : "copy"
                                }), (0, Br.jsx)("span", {
                                  children: tr ? tr.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), Gp.map((rr => (0, Br.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, mp.c)(rr, Qp(Lr)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Br.jsx)(er, {
                                  name: "external-link"
                                }), (0, Br.jsxs)("span", {
                                  children: ["Open in ", rr.name]
                                })]
                              }, rr.name)))]
                            })
                          }

                          function zp(rr) {
                            return `#${[0,1,2].map((Lr=>Math.round(Math.min(255,Math.max(0,rr[Lr]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function Up(rr) {
                            return [parseInt(rr.slice(1, 3), 16), parseInt(rr.slice(3, 5), 16), parseInt(rr.slice(5, 7), 16)]
                          }

                          function rs(rr) {
                            let {
                              label: Lr,
                              min: tr,
                              max: pr,
                              step: sr,
                              low: Kr,
                              high: Cr,
                              onChange: br
                            } = rr;
                            return (0, Br.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Br.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Br.jsx)("span", {
                                  children: Lr
                                }), (0, Br.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Kr === Cr ? Kr : `${Kr}\u2013${Cr}`
                                })]
                              }), (0, Br.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Br.jsx)("input", {
                                  type: "range",
                                  min: tr,
                                  max: pr,
                                  step: sr,
                                  value: Math.min(pr, Kr),
                                  "aria-label": `Minimum ${Lr.toLowerCase()}`,
                                  onChange: rr => {
                                    const Lr = Number(rr.target.value);
                                    br(Lr, Math.max(Lr, Cr))
                                  }
                                }), (0, Br.jsx)("input", {
                                  type: "range",
                                  min: tr,
                                  max: pr,
                                  step: sr,
                                  value: Math.min(pr, Cr),
                                  "aria-label": `Maximum ${Lr.toLowerCase()}`,
                                  onChange: rr => {
                                    const Lr = Number(rr.target.value);
                                    br(Math.min(Lr, Kr), Lr)
                                  }
                                })]
                              })]
                            })
                          }

                          function Ls(rr) {
                            let {
                              label: Lr,
                              min: tr,
                              max: pr,
                              step: sr,
                              value: Kr,
                              onChange: Cr,
                              format: br = String
                            } = rr;
                            return (0, Br.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Br.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Br.jsx)("span", {
                                  children: Lr
                                }), (0, Br.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: br(Kr)
                                })]
                              }), (0, Br.jsx)("input", {
                                type: "range",
                                min: tr,
                                max: pr,
                                step: sr,
                                value: Math.min(pr, Math.max(tr, Kr)),
                                "aria-label": Lr,
                                onChange: rr => {
                                  Cr(Number(rr.target.value))
                                }
                              })]
                            })
                          }

                          function ts(rr) {
                            let {
                              opts: Lr,
                              onChange: tr
                            } = rr;
                            const pr = Lr.colorGradients;
                            if (!Xt(pr)) return (0, Br.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Br.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Br.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Br.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: pr.map(((rr, Lr) => (0, Br.jsx)("input", {
                                  type: "color",
                                  value: zp(rr.color),
                                  "aria-label": `Colour ${Lr+1}`,
                                  onChange: rr => {
                                    const sr = [...pr];
                                    sr[Lr] = {
                                      color: Up(rr.target.value)
                                    }, tr(sr)
                                  }
                                }, Lr)))
                              })]
                            });
                            const sr = (rr, Lr) => {
                              const sr = [...pr];
                              sr[rr] = Lr, tr(sr)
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
                              }), pr.map(((rr, Lr) => {
                                var tr;
                                const pr = null !== (tr = rr.maxColor) && void 0 !== tr ? tr : rr.minColor;
                                return (0, Br.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Br.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * rr.timeFraction), "%"]
                                  }), (0, Br.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${zp(rr.minColor)}, ${zp(pr)})`
                                    }
                                  }), (0, Br.jsx)("input", {
                                    type: "color",
                                    value: zp(rr.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*rr.timeFraction)}%`,
                                    onChange: tr => {
                                      sr(Lr, {
                                        ...rr,
                                        minColor: [...Up(tr.target.value), rr.minColor[3]]
                                      })
                                    }
                                  }), (0, Br.jsx)("input", {
                                    type: "color",
                                    value: zp(pr),
                                    "aria-label": `Maximum colour at ${Math.round(100*rr.timeFraction)}%`,
                                    onChange: tr => {
                                      sr(Lr, {
                                        ...rr,
                                        maxColor: [...Up(tr.target.value), pr[3]]
                                      })
                                    }
                                  })]
                                }, Lr)
                              }))]
                            })
                          }
                          const ps = [-.5, -.5, -.5],
                            ss = [.5, .5, .5],
                            Ks = [0, 1, 2, 3, 4, 5, 6, 7].map((rr => [1 & rr ? ss[0] : ps[0], 2 & rr ? ss[1] : ps[1], 4 & rr ? ss[2] : ps[2]]));class Cs {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(rr, Lr, tr, pr) {
                              const sr = Math.round(31 * Lr),
                                Kr = Math.round(31 * tr),
                                Cr = Math.round(31 * pr),
                                br = `${sr}|${Kr}|${Cr}`;
                              let kr = this.tints.get(rr);
                              (!kr || kr.size > 2e3) && (kr = new Map, this.tints.set(rr, kr));
                              let Sr = kr.get(br);
                              if (Sr) return Sr;
                              Sr = document.createElement("canvas"), Sr.width = rr.naturalWidth || 16, Sr.height = rr.naturalHeight || 16;
                              const Rr = Sr.getContext("2d");
                              return Rr ? (Rr.imageSmoothingEnabled = !1, Rr.drawImage(rr, 0, 0, Sr.width, Sr.height), Rr.globalCompositeOperation = "multiply", Rr.fillStyle = `rgb(${sr/31*255}, ${Kr/31*255}, ${Cr/31*255})`, Rr.fillRect(0, 0, Sr.width, Sr.height), Rr.globalCompositeOperation = "destination-in", Rr.drawImage(rr, 0, 0, Sr.width, Sr.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), kr.set(br, Sr), Sr
                            }
                          }

                          function bs(rr) {
                            let {
                              opts: Lr,
                              textureUrl: tr,
                              burst: sr,
                              paused: Kr
                            } = rr;
                            const Cr = (0, pr.useRef)(null),
                              br = (0, pr.useRef)(Lr);
                            br.current = Lr;
                            const kr = (0, pr.useRef)(Kr);
                            kr.current = Kr;
                            const Sr = (0, pr.useRef)(null),
                              Rr = (0, pr.useRef)(null),
                              Nr = (0, pr.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(rr) {
                                let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const tr = [-.5, -.5, -.5],
                                  pr = [.5, .5, .5];
                                let sr = .5;
                                for (let Kr = 0; Kr < 40; Kr++) {
                                  const Kr = ht(rr, tr, pr, Lr),
                                    Cr = Math.max(Kr.life / 30, .001);
                                  for (; Qt(Kr, rr.gravity, Cr);) sr = Math.max(sr, Math.hypot(Kr.pos[0], Kr.pos[1], Kr.pos[2]) + Kr.size / 2)
                                }
                                return sr
                              }(Lr)))), [Lr]),
                              yr = (0, pr.useRef)(Nr);
                            return yr.current = Nr, (0, pr.useEffect)((() => {
                              if (Sr.current = null, !tr) return;
                              const rr = new Image;
                              let Lr = !1;
                              return rr.onload = () => {
                                Lr || (Sr.current = rr)
                              }, rr.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${tr}`)
                              }, rr.src = tr, () => {
                                Lr = !0
                              }
                            }), [tr]), (0, pr.useEffect)((() => {
                              var rr;
                              null === (rr = Rr.current) || void 0 === rr || rr.call(Rr)
                            }), [Lr, sr]), (0, pr.useEffect)((() => {
                              const rr = Cr.current,
                                Lr = null === rr || void 0 === rr ? void 0 : rr.getContext("2d");
                              if (!rr || !Lr) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const tr = new Cs;
                              let pr = [],
                                sr = 0,
                                Kr = -.7,
                                Nr = yr.current,
                                qr = performance.now(),
                                Br = 0,
                                ar = !0,
                                er = null;
                              const Zr = () => {
                                const rr = br.current,
                                  Lr = Math.min(400, Math.max(0, Math.ceil(rr.manualEmitCount)));
                                pr = [];
                                for (let tr = 0; tr < Lr; tr++) pr.push(ht(rr, ps, ss, Math.random));
                                sr = 0
                              };
                              Rr.current = Zr, Zr();
                              const vr = Cr => {
                                Br = requestAnimationFrame(vr);
                                const Rr = Math.min(.05, (Cr - qr) / 1e3);
                                if (qr = Cr, !ar) return;
                                const wr = window.devicePixelRatio || 1,
                                  xr = Math.round(rr.clientWidth * wr),
                                  jr = Math.round(rr.clientHeight * wr);
                                if (0 === xr || 0 === jr) return;
                                rr.width === xr && rr.height === jr || (rr.width = xr, rr.height = jr);
                                const gr = br.current;
                                null === er && (Kr += .18 * Rr), Nr += (yr.current - Nr) * Math.min(1, 4 * Rr);
                                const cr = .6 * Rr;
                                pr = pr.filter((rr => Qt(rr, gr.gravity, cr))), 0 !== pr.length || kr.current || (sr += Rr, sr > .6 && Zr());
                                const lr = function(rr, Lr, tr, pr) {
                                  const sr = 3.2 * pr,
                                    Kr = .44 * Math.min(rr, Lr) * sr / pr,
                                    Cr = Math.cos(tr),
                                    br = Math.sin(tr),
                                    kr = Math.cos(.42),
                                    Sr = Math.sin(.42);
                                  return (tr, pr, Rr) => {
                                    const Nr = tr * br + Rr * Cr,
                                      yr = sr - (pr * Sr + Nr * kr);
                                    if (yr < .05) return null;
                                    const qr = Kr / yr;
                                    return {
                                      x: rr / 2 + (tr * Cr - Rr * br) * qr,
                                      y: Lr / 2 - (pr * kr - Nr * Sr) * qr,
                                      scale: qr,
                                      depth: yr
                                    }
                                  }
                                }(xr, jr, Kr, Nr);
                                ! function(rr, Lr, tr, pr, sr) {
                                  const Kr = rr.createLinearGradient(0, 0, 0, tr);
                                  Kr.addColorStop(0, "#23262d"), Kr.addColorStop(1, "#16181c"), rr.globalCompositeOperation = "source-over", rr.globalAlpha = 1, rr.fillStyle = Kr, rr.fillRect(0, 0, Lr, tr);
                                  const Cr = (Lr, tr) => {
                                      const sr = pr(Lr[0], Lr[1], Lr[2]),
                                        Kr = pr(tr[0], tr[1], tr[2]);
                                      sr && Kr && (rr.beginPath(), rr.moveTo(sr.x, sr.y), rr.lineTo(Kr.x, Kr.y), rr.stroke())
                                    },
                                    br = Math.ceil(sr) + 1,
                                    kr = ps[1];
                                  rr.lineWidth = 1, rr.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let Sr = -br; Sr <= br; Sr++) Cr([Sr + .5, kr, .5 - br], [Sr + .5, kr, br + .5]), Cr([.5 - br, kr, Sr + .5], [br + .5, kr, Sr + .5]);
                                  rr.strokeStyle = "rgba(255, 255, 255, 0.28)", rr.setLineDash([4, 4]);
                                  for (const Sr of Ks)
                                    for (const rr of Ks) {
                                      const Lr = [0, 1, 2].filter((Lr => Sr[Lr] !== rr[Lr]));
                                      1 === Lr.length && Sr[Lr[0]] < rr[Lr[0]] && Cr(Sr, rr)
                                    }
                                  rr.setLineDash([])
                                }(Lr, xr, jr, lr, Nr);
                                const fr = Sr.current,
                                  ur = pr.map((rr => ({
                                    particle: rr,
                                    at: lr(rr.pos[0], rr.pos[1], rr.pos[2])
                                  }))).filter((rr => null !== rr.at)).sort(((rr, Lr) => Lr.at.depth - rr.at.depth));
                                Lr.imageSmoothingEnabled = !1;
                                for (const rr of function(rr) {
                                    switch (rr) {
                                      case ot.f.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case ot.f.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case ot.f.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case ot.f.MultiplyAdd:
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
                                  }(gr.blendMode)) {
                                  Lr.globalCompositeOperation = rr.operation;
                                  for (const {
                                      particle: pr,
                                      at: sr
                                    }
                                    of ur) {
                                    const [Kr, Cr, br, kr] = Gt(pr), Sr = Math.max(1, pr.size * sr.scale);
                                    Lr.globalAlpha = rr.usesAlpha ? Math.min(1, Math.max(0, kr)) : 1, fr ? Lr.drawImage(tr.get(fr, Kr, Cr, br), sr.x - Sr / 2, sr.y - Sr / 2, Sr, Sr) : (Lr.fillStyle = `rgb(${255*Kr}, ${255*Cr}, ${255*br})`, Lr.fillRect(sr.x - Sr / 2, sr.y - Sr / 2, Sr, Sr))
                                  }
                                }
                                Lr.globalCompositeOperation = "source-over", Lr.globalAlpha = 1
                              };
                              Br = requestAnimationFrame(vr);
                              const wr = new IntersectionObserver((rr => {
                                let [Lr] = rr;
                                ar = Lr.isIntersecting
                              }));
                              wr.observe(rr);
                              const xr = Lr => {
                                  er = Lr.clientX, rr.setPointerCapture(Lr.pointerId)
                                },
                                jr = rr => {
                                  null !== er && (Kr += .01 * (rr.clientX - er), er = rr.clientX)
                                },
                                gr = () => {
                                  er = null
                                };
                              return rr.addEventListener("pointerdown", xr), rr.addEventListener("pointermove", jr), rr.addEventListener("pointerup", gr), rr.addEventListener("pointercancel", gr), () => {
                                cancelAnimationFrame(Br), wr.disconnect(), Rr.current = null, rr.removeEventListener("pointerdown", xr), rr.removeEventListener("pointermove", jr), rr.removeEventListener("pointerup", gr), rr.removeEventListener("pointercancel", gr)
                              }
                            }), []), (0, Br.jsx)("canvas", {
                              ref: Cr,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${Lr.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const ks = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            Ss = [{
                              mode: ot.f.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: ot.f.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: ot.f.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: ot.f.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: ot.f.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            Rs = (0, pr.forwardRef)((function(rr, Lr) {
                              var tr, sr;
                              let {
                                textures: Cr
                              } = rr;
                              const br = xp(),
                                kr = (0, pr.useRef)(null),
                                [Sr, Rr] = (0, pr.useState)(At),
                                [Nr, yr] = (0, pr.useState)("example"),
                                [qr, ar] = (0, pr.useState)(0),
                                [Zr, vr] = (0, pr.useState)(!1),
                                xr = rr => {
                                  const Lr = "example" === rr ? At : Ot(rr);
                                  Lr && (Rr(Lr), yr(rr))
                                };
                              (0, pr.useImperativeHandle)(Lr, (() => ({
                                preview: rr => {
                                  var Lr;
                                  xr(rr), null === (Lr = kr.current) || void 0 === Lr || Lr.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const jr = rr => {
                                  Rr({
                                    ...Sr,
                                    ...rr
                                  }), yr(null)
                                },
                                gr = function(rr, Lr) {
                                  if (null !== Lr) return `${rp}    presetId: "${Lr}",\n${Lp}\n})`;
                                  const tr = rr.velocityGradients.map((rr => `        {\n            timeFraction: ${Vt(rr.timeFraction)},\n            factor: ${Vt(rr.factor)},\n            factor2: ${Vt(rr.factor2)},\n        },`)),
                                    pr = [`    dir1: ${zt(rr.dir1)},`, `    dir2: ${zt(rr.dir2)},`, Lp, `    texture: "${rr.texture}",`, `    minLifeTime: ${Vt(rr.minLifeTime)},`, `    maxLifeTime: ${Vt(rr.maxLifeTime)},`, `    minEmitPower: ${Vt(rr.minEmitPower)},`, `    maxEmitPower: ${Vt(rr.maxEmitPower)},`, `    minSize: ${Vt(rr.minSize)},`, `    maxSize: ${Vt(rr.maxSize)},`, `    manualEmitCount: ${Vt(rr.manualEmitCount)},`, `    gravity: ${zt(rr.gravity)},`, `    colorGradients: ${Ut(rr.colorGradients,"    ")},`, `    velocityGradients: ${tr.length>0?`[\n${tr.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Vt(rr.blendMode)},`];
                                  return void 0 !== rr.hideDist && pr.push(`    hideDist: ${Vt(rr.hideDist)},`), `${rp}${pr.join("\n")}\n})`
                                }(Sr, null === Nr || "example" === Nr ? null : Nr),
                                lr = Cr.includes(Sr.texture) ? Cr : [...Cr, Sr.texture];
                              return (0, Br.jsxs)("section", {
                                ref: kr,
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
                                  }), (0, Br.jsx)(wr, {
                                    text: gr,
                                    label: "Copy code"
                                  })]
                                }), (0, Br.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Br.jsx)("button", {
                                    type: "button",
                                    className: Kr()("DocsVariantChip", {
                                      Active: "example" === Nr
                                    }),
                                    onClick: () => {
                                      xr("example")
                                    },
                                    children: "Example"
                                  }), ks.filter((rr => null !== Ot(rr))).map((rr => (0, Br.jsx)("button", {
                                    type: "button",
                                    className: Kr()("DocsVariantChip", {
                                      Active: Nr === rr
                                    }),
                                    onClick: () => {
                                      xr(rr)
                                    },
                                    children: rr
                                  }, rr))), (0, Br.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== Nr && void 0 !== Nr ? Nr : "custom",
                                    "aria-label": "Preset",
                                    onChange: rr => {
                                      xr(rr.target.value)
                                    },
                                    children: [(0, Br.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === Nr && (0, Br.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Pt.d.map((rr => (0, Br.jsx)("option", {
                                      value: rr,
                                      children: rr
                                    }, rr)))]
                                  })]
                                }), (0, Br.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Br.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Br.jsx)(bs, {
                                      opts: Sr,
                                      textureUrl: null !== (tr = null === br || void 0 === br ? void 0 : br.getParticleTextureUrl(Sr.texture)) && void 0 !== tr ? tr : null,
                                      burst: qr,
                                      paused: Zr
                                    }), (0, Br.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Br.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          ar(qr + 1)
                                        },
                                        children: [(0, Br.jsx)(er, {
                                          name: "replay"
                                        }), (0, Br.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Br.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": Zr,
                                        onClick: () => {
                                          vr(!Zr)
                                        },
                                        children: [(0, Br.jsx)(er, {
                                          name: Zr ? "play" : "pause"
                                        }), (0, Br.jsx)("span", {
                                          children: Zr ? "Loop" : "Stop looping"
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
                                          children: Sr.texture
                                        })]
                                      }), (0, Br.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: lr.map((rr => {
                                          var Lr;
                                          const tr = null !== (Lr = null === br || void 0 === br ? void 0 : br.getParticleTextureUrl(rr)) && void 0 !== Lr ? Lr : null;
                                          return (0, Br.jsx)("button", {
                                            type: "button",
                                            className: Kr()("DocsParticleTexture", {
                                              Active: Sr.texture === rr
                                            }),
                                            title: rr,
                                            "aria-label": rr,
                                            "aria-pressed": Sr.texture === rr,
                                            onClick: () => {
                                              jr({
                                                texture: rr
                                              })
                                            },
                                            children: tr ? (0, Br.jsx)("img", {
                                              src: tr,
                                              alt: ""
                                            }) : (0, Br.jsx)(er, {
                                              name: "image"
                                            })
                                          }, rr)
                                        }))
                                      })]
                                    }), (0, Br.jsx)(Ls, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: Sr.manualEmitCount,
                                      onChange: rr => {
                                        jr({
                                          manualEmitCount: rr
                                        })
                                      }
                                    }), (0, Br.jsx)(rs, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: Sr.minLifeTime,
                                      high: Sr.maxLifeTime,
                                      onChange: (rr, Lr) => {
                                        jr({
                                          minLifeTime: rr,
                                          maxLifeTime: Lr
                                        })
                                      }
                                    }), (0, Br.jsx)(rs, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: Sr.minEmitPower,
                                      high: Sr.maxEmitPower,
                                      onChange: (rr, Lr) => {
                                        jr({
                                          minEmitPower: rr,
                                          maxEmitPower: Lr
                                        })
                                      }
                                    }), (0, Br.jsx)(rs, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: Sr.minSize,
                                      high: Sr.maxSize,
                                      onChange: (rr, Lr) => {
                                        jr({
                                          minSize: rr,
                                          maxSize: Lr
                                        })
                                      }
                                    }), (0, Br.jsx)(Ls, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (sr = Sr.gravity[1]) && void 0 !== sr ? sr : 0,
                                      onChange: rr => {
                                        var Lr, tr;
                                        jr({
                                          gravity: [null !== (Lr = Sr.gravity[0]) && void 0 !== Lr ? Lr : 0, rr, null !== (tr = Sr.gravity[2]) && void 0 !== tr ? tr : 0]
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
                                        value: Sr.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: rr => {
                                          jr({
                                            blendMode: Number(rr.target.value)
                                          })
                                        },
                                        children: Ss.map((rr => {
                                          let {
                                            mode: Lr,
                                            label: tr
                                          } = rr;
                                          return (0, Br.jsx)("option", {
                                            value: Lr,
                                            children: tr
                                          }, Lr)
                                        }))
                                      })]
                                    }), (0, Br.jsx)(ts, {
                                      opts: Sr,
                                      onChange: rr => {
                                        jr({
                                          colorGradients: rr
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Br.jsx)(cr, {
                                  code: gr,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var Ns = tr(5598),
                            ys = tr(2207);

                          function qs(rr, Lr) {
                            return rr ? Ns.e.includes(Lr) ? rr.getIngameIconUrl(Lr) : rr.getItemIconUrl(Lr) : null
                          }

                          function Bs(rr) {
                            var Lr, tr, pr;
                            let {
                              part: sr,
                              assets: Cr
                            } = rr;
                            const br = qs(Cr, sr.icon),
                              kr = null !== (Lr = null === (tr = sr.style) || void 0 === tr ? void 0 : tr.fontSize) && void 0 !== Lr ? Lr : "1.8em",
                              Sr = (0, WL.Tb)(sr.style);
                            return (0, Br.jsxs)("span", {
                              className: Kr()("DocsBloxdTextIcon", {
                                Missing: !br
                              }),
                              style: {
                                width: kr,
                                height: kr,
                                opacity: null === (pr = sr.style) || void 0 === pr ? void 0 : pr.opacity
                              },
                              title: br ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [br && Sr && (0, Br.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: Sr,
                                  maskImage: `url("${br}")`,
                                  WebkitMaskImage: `url("${br}")`
                                }
                              }), br ? (0, Br.jsx)("img", {
                                src: br,
                                alt: "",
                                className: Kr()({
                                  Tinted: Sr
                                })
                              }) : (0, Br.jsx)(er, {
                                name: "image"
                              })]
                            })
                          }

                          function as(rr) {
                            let {
                              parts: Lr,
                              className: tr
                            } = rr;
                            const pr = xp(),
                              sr = [];
                            let Cr = [];
                            const br = rr => {
                              Cr.length > 0 && (sr.push((0, Br.jsx)(ys.c, {
                                text: Cr
                              }, `run-${rr}`)), Cr = [])
                            };
                            return Lr.forEach(((rr, Lr) => {
                              "icon" !== dL(rr) || oL(rr.icon) ? Cr.push(rr) : (br(Lr), sr.push((0, Br.jsx)(Bs, {
                                part: rr,
                                assets: pr
                              }, `icon-${Lr}`)))
                            })), br(Lr.length), (0, Br.jsx)("div", {
                              className: Kr()("DocsStyledTextPreview", tr),
                              children: sr
                            })
                          }
                          const es = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let Zs = null;

                          function vs(rr) {
                            if (Zs ??= document.createElement("canvas").getContext("2d"), !Zs) return "#000000";
                            Zs.fillStyle = "#000000", Zs.fillStyle = rr;
                            const Lr = Zs.fillStyle;
                            return Lr.startsWith("#") ? Lr : "#000000"
                          }

                          function ws(rr) {
                            let {
                              value: Lr,
                              label: tr,
                              onChange: pr
                            } = rr;
                            return (0, Br.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Br.jsx)("input", {
                                type: "color",
                                value: vs(Lr),
                                "aria-label": `${tr} picker`,
                                onChange: rr => {
                                  pr(rr.target.value)
                                }
                              }), (0, Br.jsx)("input", {
                                type: "text",
                                value: Lr,
                                placeholder: "#ffb914 or gold",
                                "aria-label": tr,
                                spellCheck: !1,
                                onChange: rr => {
                                  pr(rr.target.value)
                                }
                              })]
                            })
                          }

                          function xs(rr) {
                            let {
                              value: Lr,
                              fontAwesomeIcons: tr,
                              onChange: sr
                            } = rr;
                            const Cr = xp(),
                              [br, kr] = (0, pr.useState)(oL(Lr) ? "fontAwesome" : "bloxd"),
                              [Sr, Rr] = (0, pr.useState)(""),
                              Nr = Sr.trim().toLowerCase(),
                              yr = "bloxd" === br ? Ns.e : tr,
                              qr = Nr ? yr.filter((rr => rr.toLowerCase().includes(Nr))) : yr;
                            return (0, Br.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Br.jsx)("input", {
                                type: "text",
                                value: Lr,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: rr => {
                                  sr(rr.target.value)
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
                                    "aria-selected": br === rr,
                                    className: Kr()("DocsVariantChip", {
                                      Active: br === rr
                                    }),
                                    onClick: () => {
                                      kr(rr)
                                    },
                                    children: "bloxd" === rr ? `Bloxd icons (${Ns.e.length})` : `Font Awesome (${tr.length})`
                                  }, rr))), (0, Br.jsx)("input", {
                                    type: "search",
                                    value: Sr,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: rr => {
                                      Rr(rr.target.value)
                                    }
                                  })
                                ]
                              }), (0, Br.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [qr.map((rr => {
                                  const tr = "bloxd" === br ? qs(Cr, rr) : null;
                                  return (0, Br.jsx)("button", {
                                    type: "button",
                                    title: rr,
                                    "aria-label": rr,
                                    "aria-pressed": rr === Lr,
                                    className: Kr()("DocsIconPickerOption", {
                                      Active: rr === Lr
                                    }),
                                    onClick: () => {
                                      sr(rr)
                                    },
                                    children: "fontAwesome" === br ? (0, Br.jsx)(jt.d, {
                                      name: rr
                                    }) : tr ? (0, Br.jsx)("img", {
                                      src: tr,
                                      alt: ""
                                    }) : (0, Br.jsx)(er, {
                                      name: "image"
                                    })
                                  }, rr)
                                })), 0 === qr.length && (0, Br.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", Sr, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function gs(rr) {
                            let {
                              property: Lr,
                              value: tr,
                              fontAwesomeIcons: pr,
                              onChange: sr
                            } = rr;
                            const {
                              field: Kr,
                              label: Cr
                            } = Lr, br = rr => "" !== rr || Lr.isRequired ? rr : void 0;
                            switch (Kr.kind) {
                              case "text":
                                return Kr.multiline ? (0, Br.jsx)("textarea", {
                                  value: String(null !== tr && void 0 !== tr ? tr : ""),
                                  rows: 2,
                                  "aria-label": Cr,
                                  onChange: rr => {
                                    sr(rr.target.value)
                                  }
                                }) : (0, Br.jsx)("input", {
                                  type: "text",
                                  value: String(null !== tr && void 0 !== tr ? tr : ""),
                                  "aria-label": Cr,
                                  onChange: rr => {
                                    sr(br(rr.target.value))
                                  }
                                });
                              case "size":
                                return (0, Br.jsx)("input", {
                                  type: "text",
                                  value: String(null !== tr && void 0 !== tr ? tr : ""),
                                  placeholder: Lr.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": Cr,
                                  spellCheck: !1,
                                  onChange: rr => {
                                    sr(br(rr.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Br.jsx)(ws, {
                                  value: String(null !== tr && void 0 !== tr ? tr : ""),
                                  label: Cr,
                                  onChange: rr => {
                                    sr(br(rr))
                                  }
                                });
                              case "colours": {
                                const rr = Array.isArray(tr) ? tr : [],
                                  Lr = rr => {
                                    sr(rr.length > 0 ? rr : void 0)
                                  };
                                return (0, Br.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [rr.map(((tr, pr) => (0, Br.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Br.jsx)(ws, {
                                      value: tr,
                                      label: `${Cr} ${pr+1}`,
                                      onChange: tr => {
                                        Lr(rr.map(((rr, Lr) => Lr === pr ? tr : rr)))
                                      }
                                    }), (0, Br.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${pr+1}`,
                                      onClick: () => {
                                        Lr(rr.filter(((rr, Lr) => Lr !== pr)))
                                      },
                                      children: (0, Br.jsx)(er, {
                                        name: "cross"
                                      })
                                    })]
                                  }, pr))), (0, Br.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var tr;
                                      Lr([...rr, null !== (tr = rr.at(-1)) && void 0 !== tr ? tr : "#ffffff"])
                                    },
                                    children: [(0, Br.jsx)(er, {
                                      name: "plus"
                                    }), 0 === rr.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var kr;
                                const rr = "number" === typeof tr ? tr : Number(null !== (kr = Lr.defaultText) && void 0 !== kr ? kr : 0);
                                return (0, Br.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Br.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: rr,
                                    "aria-label": Cr,
                                    onChange: rr => {
                                      sr(Number(rr.target.value))
                                    }
                                  }), (0, Br.jsx)("output", {
                                    children: rr.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Br.jsxs)("select", {
                                  value: String(null !== tr && void 0 !== tr ? tr : ""),
                                  "aria-label": Cr,
                                  onChange: rr => {
                                    sr(br(rr.target.value))
                                  },
                                  children: [!Lr.isRequired && (0, Br.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", Lr.defaultText, ")"]
                                  }), Kr.options.map((rr => (0, Br.jsx)("option", {
                                    value: rr,
                                    children: rr
                                  }, rr)))]
                                });
                              case "icon":
                                return (0, Br.jsx)(xs, {
                                  value: String(null !== tr && void 0 !== tr ? tr : ""),
                                  fontAwesomeIcons: pr,
                                  onChange: sr
                                })
                            }
                          }

                          function cs(rr) {
                            let Lr;
                            try {
                              Lr = JSON.parse(rr)
                            } catch (tr) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${tr.message}`
                              }
                            }
                            return tt(Lr) ? {
                              part: Lr,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function ls(rr) {
                            let {
                              parts: Lr,
                              index: tr,
                              fontAwesomeIcons: sr,
                              onChange: Kr,
                              FW: Cr,
                              onClose: br
                            } = rr;
                            const kr = (0, pr.useContext)(aL),
                              Rr = (0, pr.useRef)(null),
                              Nr = Lr[tr],
                              yr = dL(Nr),
                              [qr, ar] = (0, pr.useState)((() => JSON.stringify(Nr, null, 2))),
                              Zr = (0, pr.useMemo)((() => "other" === yr ? cs(qr).error : null), [yr, qr]);
                            (0, pr.useEffect)((() => {
                              var rr;
                              null === (rr = Rr.current) || void 0 === rr || rr.focus()
                            }), []);
                            const vr = (0, Br.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: rr => {
                                rr.target === rr.currentTarget && br()
                              },
                              children: (0, Br.jsxs)("div", {
                                ref: Rr,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${tr+1}: ${OL[yr]}`,
                                tabIndex: -1,
                                onKeyDown: rr => {
                                  "Escape" === rr.key ? (rr.stopPropagation(), br()) : "Tab" === rr.key && Rr.current && function(rr, Lr) {
                                    const tr = Array.from(rr.querySelectorAll(qL.c)),
                                      pr = tr[0],
                                      sr = tr.at(-1);
                                    if (!pr || !sr) return;
                                    const Kr = document.activeElement;
                                    !Lr.shiftKey || Kr !== pr && Kr !== rr ? Lr.shiftKey || Kr !== sr || (Lr.preventDefault(), pr.focus()) : (Lr.preventDefault(), sr.focus())
                                  }(Rr.current, rr)
                                },
                                children: [(0, Br.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Br.jsxs)("div", {
                                    children: [(0, Br.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", tr + 1]
                                    }), (0, Br.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: OL[yr]
                                    })]
                                  }), (0, Br.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: br,
                                    children: (0, Br.jsx)(er, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Br.jsx)(as, {
                                  parts: Lr,
                                  className: "DocsTextDialogPreview"
                                }), (0, Br.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === yr ? (0, Br.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Br.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Br.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: qr,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: rr => {
                                        ar(rr.target.value);
                                        const Lr = cs(rr.target.value);
                                        null !== Lr.part && Kr(Lr.part)
                                      }
                                    }), Zr && (0, Br.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: Zr
                                    })]
                                  }) : XL[yr].map((rr => {
                                    const Lr = hL(Nr, rr.path),
                                      tr = rr.isRequired ? JSON.stringify(GL(Nr, rr.path)) === JSON.stringify(Nr) : void 0 === Lr;
                                    return (0, Br.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Br.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Br.jsx)("span", {
                                          children: rr.label
                                        }), (0, Br.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: tr,
                                          "aria-label": `Reset ${rr.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Kr(GL(Nr, rr.path))
                                          },
                                          children: [(0, Br.jsx)(er, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Br.jsx)(gs, {
                                        property: rr,
                                        value: Lr,
                                        fontAwesomeIcons: sr,
                                        onChange: Lr => {
                                          Kr(mL(Nr, rr.path, Lr))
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
                                    onClick: Cr,
                                    children: [(0, Br.jsx)(er, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Br.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: br,
                                    children: "Done"
                                  })]
                                }), (0, Br.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: es.map((rr => (0, Br.jsx)("option", {
                                    value: rr
                                  }, rr)))
                                })]
                              })
                            });
                            return kr ? (0, Sr.createPortal)(vr, kr) : vr
                          }
                          const fs = [{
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
                            us = Object.keys(AL);

                          function Hs(rr) {
                            let {
                              fontAwesomeIcons: Lr
                            } = rr;
                            const [tr, sr] = (0, pr.useState)(fs[0].parts), [Cr, br] = (0, pr.useState)((() => UL(fs[0].parts))), [kr, Sr] = (0, pr.useState)(null), [Rr, Nr] = (0, pr.useState)(!1), [yr, qr] = (0, pr.useState)(null), [ar, Zr] = (0, pr.useState)(!1), [vr, wr] = (0, pr.useState)(null), xr = (0, pr.useRef)(null), jr = UL(tr);
                            (0, pr.useLayoutEffect)((() => {
                              var rr;
                              if (!vr) return;
                              const Lr = rr => {
                                  var Lr;
                                  return null === (Lr = xr.current) || void 0 === Lr ? void 0 : Lr.querySelector(`[data-focus-key="${rr}"]`)
                                },
                                tr = Lr(vr.key);
                              null === (rr = tr && !tr.disabled ? tr : Lr(vr.fallback)) || void 0 === rr || rr.focus(), wr(null)
                            }), [vr]);
                            const gr = rr => {
                                sr(rr), br(UL(rr)), Sr(null)
                              },
                              lr = rr => {
                                gr(tr.filter(((Lr, tr) => tr !== rr))), wr({
                                  key: `edit-${Math.min(rr,tr.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              fr = (rr, Lr) => {
                                const pr = [...tr],
                                  [sr] = pr.splice(rr, 1);
                                pr.splice(rr + Lr, 0, sr), gr(pr);
                                wr({
                                  key: `${Lr<0?"up":"down"}-${rr+Lr}`,
                                  fallback: `edit-${rr+Lr}`
                                })
                              };
                            return (0, Br.jsxs)("section", {
                              ref: xr,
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
                                children: fs.map((rr => (0, Br.jsx)("button", {
                                  type: "button",
                                  className: Kr()("DocsVariantChip", {
                                    Active: jr === UL(rr.parts)
                                  }),
                                  onClick: () => {
                                    gr(rr.parts)
                                  },
                                  children: rr.label
                                }, rr.label)))
                              }), (0, Br.jsx)(as, {
                                parts: tr,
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
                                    children: [tr.map(((rr, Lr) => {
                                      const pr = dL(rr);
                                      return (0, Br.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Br.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${Lr}`,
                                          "aria-label": `Edit part ${Lr+1}, ${OL[pr]}`,
                                          onClick: () => {
                                            qr(Lr)
                                          },
                                          children: [(0, Br.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: OL[pr]
                                          }), (0, Br.jsx)(as, {
                                            parts: [rr],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== pr && (0, Br.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: QL(rr)
                                          })]
                                        }), (0, Br.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Br.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Lr+1} up`,
                                            "data-focus-key": `up-${Lr}`,
                                            disabled: 0 === Lr,
                                            onClick: () => {
                                              fr(Lr, -1)
                                            },
                                            children: (0, Br.jsx)(er, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Br.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Lr+1} down`,
                                            "data-focus-key": `down-${Lr}`,
                                            disabled: Lr === tr.length - 1,
                                            onClick: () => {
                                              fr(Lr, 1)
                                            },
                                            children: (0, Br.jsx)(er, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Br.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${Lr+1}`,
                                            onClick: () => {
                                              lr(Lr)
                                            },
                                            children: (0, Br.jsx)(er, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, Lr)
                                    })), 0 === tr.length && (0, Br.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Br.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: rr => {
                                      "Escape" === rr.key && ar && (rr.stopPropagation(), Zr(!1), wr({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Br.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": ar,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        Zr(!ar)
                                      },
                                      children: [(0, Br.jsx)(er, {
                                        name: "plus"
                                      }), "Add a part", (0, Br.jsx)(er, {
                                        name: ar ? "chevron-up" : "chevron-down"
                                      })]
                                    }), ar && (0, Br.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: us.map((rr => (0, Br.jsx)("li", {
                                        children: (0, Br.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (rr => {
                                              gr([...tr, AL[rr]]), Zr(!1), qr(tr.length)
                                            })(rr)
                                          },
                                          children: OL[rr]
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
                                      "aria-pressed": Rr,
                                      onClick: () => {
                                        Nr(!Rr)
                                      },
                                      children: [(0, Br.jsx)(er, {
                                        name: Rr ? "check" : "pencil"
                                      }), Rr ? "Done" : "Edit"]
                                    })]
                                  }), Rr ? (0, Br.jsxs)(Br.Fragment, {
                                    children: [(0, Br.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: Cr,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: rr => {
                                        br(rr.target.value);
                                        const Lr = pt(rr.target.value);
                                        Sr(Lr.error), Lr.parts && sr(Lr.parts)
                                      }
                                    }), kr && (0, Br.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: kr
                                    })]
                                  }) : (0, Br.jsx)(cr, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${jr})`
                                  })]
                                })]
                              }), null !== yr && yr < tr.length && (0, Br.jsx)(ls, {
                                parts: tr,
                                index: yr,
                                fontAwesomeIcons: Lr,
                                onChange: rr => {
                                  ((rr, Lr) => {
                                    gr(tr.map(((tr, pr) => pr === rr ? Lr : tr)))
                                  })(yr, rr)
                                },
                                FW: () => {
                                  lr(yr), qr(null)
                                },
                                onClose: () => {
                                  qr(null), wr({
                                    key: `edit-${yr}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Es = tr(6122),
                            Ys = tr(6105),
                            Fs = tr(6116),
                            is = tr(6131);
                          const ns = 40,
                            Ds = 800,
                            Ts = 150,
                            Ws = 8e3,
                            Ps = 2e3;

                          function os(rr, Lr) {
                            return 12 * Math.log2(Lr / rr)
                          }

                          function Os(rr, Lr) {
                            return Math.round(rr * 2 ** (Lr / 12) * 10) / 10
                          }

                          function As(rr) {
                            return `${rr} ms`
                          }

                          function ds(rr) {
                            return `${rr} st`
                          }
                          const Is = [{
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

                          function Xs(rr) {
                            let {
                              synth: Lr,
                              onChange: tr
                            } = rr;
                            const pr = (0, Es.k)(Lr);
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
                                    children: Es.f.map((rr => (0, Br.jsx)("button", {
                                      type: "button",
                                      className: Kr()("DocsVariantChip", {
                                        Active: Lr.waveform === rr
                                      }),
                                      "aria-pressed": Lr.waveform === rr,
                                      onClick: () => {
                                        tr({
                                          waveform: rr
                                        })
                                      },
                                      children: rr
                                    }, rr)))
                                  })]
                                }), (0, Br.jsx)(Ls, {
                                  label: "Pitch",
                                  min: 0,
                                  max: os(ns, Ds),
                                  step: .1,
                                  value: os(ns, Lr.pitchHz),
                                  format: () => `${Lr.pitchHz} Hz`,
                                  onChange: rr => {
                                    tr({
                                      pitchHz: Os(ns, rr)
                                    })
                                  }
                                }), (0, Br.jsx)(Ls, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: Lr.syllableMs,
                                  format: As,
                                  onChange: rr => {
                                    tr({
                                      syllableMs: rr
                                    })
                                  }
                                }), (0, Br.jsx)(Ls, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: Lr.volume,
                                  onChange: rr => {
                                    tr({
                                      volume: rr
                                    })
                                  }
                                })]
                              }), (0, Br.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Br.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Br.jsx)(Ls, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: Lr.durationMs,
                                  format: As,
                                  onChange: rr => {
                                    tr({
                                      durationMs: rr
                                    })
                                  }
                                }), (0, Br.jsx)(Ls, {
                                  label: "Fade in",
                                  min: 0,
                                  max: pr.durationMs,
                                  step: 1,
                                  value: pr.attackMs,
                                  format: As,
                                  onChange: rr => {
                                    tr({
                                      attackMs: rr
                                    })
                                  }
                                }), (0, Br.jsx)(Ls, {
                                  label: "Fade out",
                                  min: 0,
                                  max: pr.durationMs - pr.attackMs,
                                  step: 1,
                                  value: pr.releaseMs,
                                  format: As,
                                  onChange: rr => {
                                    tr({
                                      releaseMs: rr
                                    })
                                  }
                                }), (0, Br.jsx)(Ls, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: Lr.glideSemitones,
                                  format: ds,
                                  onChange: rr => {
                                    tr({
                                      glideSemitones: rr
                                    })
                                  }
                                }), (0, Br.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Br.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== Lr.lowpassHz,
                                    onChange: rr => {
                                      tr({
                                        lowpassHz: rr.target.checked ? Ps : null
                                      })
                                    }
                                  }), (0, Br.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== Lr.lowpassHz && (0, Br.jsx)(Ls, {
                                  label: "Filter",
                                  min: 0,
                                  max: os(Ts, Ws),
                                  step: .1,
                                  value: os(Ts, Lr.lowpassHz),
                                  format: () => `${Lr.lowpassHz} Hz`,
                                  onChange: rr => {
                                    tr({
                                      lowpassHz: Os(Ts, rr)
                                    })
                                  }
                                })]
                              }), (0, Br.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Br.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Is.map((rr => {
                                  let {
                                    key: pr,
                                    label: sr,
                                    max: Kr
                                  } = rr;
                                  return (0, Br.jsx)(Ls, {
                                    label: sr,
                                    min: 0,
                                    max: Kr,
                                    step: .1,
                                    value: Lr.intonation[pr],
                                    format: ds,
                                    onChange: rr => {
                                      tr({
                                        intonation: {
                                          ...Lr.intonation,
                                          [pr]: rr
                                        }
                                      })
                                    }
                                  }, pr)
                                }))]
                              })]
                            })
                          }
                          const Ms = Object.keys(Es.j),
                            hs = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function ms(rr) {
                            var Lr;
                            const tr = JSON.stringify((0, Es.k)(rr));
                            return null !== (Lr = Ms.find((rr => JSON.stringify((0, Es.k)(Es.j[rr])) === tr))) && void 0 !== Lr ? Lr : null
                          }

                          function Gs(rr) {
                            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof rr || null === rr) return JSON.stringify(rr);
                            return `{\n${Object.entries(rr).map((rr=>{let[tr,pr]=rr;return`${Lr}    ${tr}: ${Gs(pr,`${Lr}    `)},`})).join("\n")}\n${Lr}}`
                          }

                          function Qs(rr, Lr, tr) {
                            const pr = ms(rr),
                              sr = [`    line: ${JSON.stringify(Lr)},`];
                            return tr && sr.push(`    speakerName: ${JSON.stringify(tr)},`), sr.push("    voice,"), `const voice = ${pr?JSON.stringify(pr):Gs((0,Es.k)(rr))}\n\napi.setClientOption(playerId, "dialogue", {\n${sr.join("\n")}\n})`
                          }
                          const Vs = 400,
                            zs = 90;
                          let Us = null;

                          function rK(rr, Lr, tr) {
                            return Us ??= new AudioContext, Us.resume(), (0, is.e)(Us, Us.destination, rr, Lr, tr, (() => {}))
                          }

                          function LK() {
                            const [rr, Lr] = (0, pr.useState)(Es.j.regular), [tr, sr] = (0, pr.useState)(hs[0]), [Cr, br] = (0, pr.useState)("Innkeeper"), [kr, Sr] = (0, pr.useState)(0), Rr = Np((rr => rr.volume)), Nr = (0, pr.useRef)(null), yr = (0, pr.useRef)(0), qr = (0, pr.useRef)(0), ar = () => {
                              var rr;
                              null === (rr = Nr.current) || void 0 === rr || rr.call(Nr), Nr.current = null
                            };
                            (0, pr.useEffect)((() => () => {
                              var rr;
                              null === (rr = Nr.current) || void 0 === rr || rr.call(Nr), window.clearTimeout(yr.current)
                            }), []);
                            const Zr = (0, pr.useMemo)((() => ({
                                line: tr,
                                speakerName: Cr || void 0,
                                voice: rr
                              })), [tr, Cr, rr]),
                              vr = (0, pr.useRef)(Zr);
                            vr.current = Zr;
                            const xr = ms(rr),
                              jr = rr => {
                                window.clearTimeout(yr.current), ar();
                                const {
                                  plan: Lr,
                                  synth: tr
                                } = (0, Fs.g)(rr);
                                tr && (Nr.current = rK(tr, Lr.blips, Rr)), Sr((rr => rr + 1))
                              },
                              gr = Qs(rr, tr, Cr);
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
                                }), (0, Br.jsx)(wr, {
                                  text: gr,
                                  label: "Copy code"
                                })]
                              }), (0, Br.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Ms.map((rr => (0, Br.jsx)("button", {
                                  type: "button",
                                  className: Kr()("DocsVariantChip", {
                                    Active: xr === rr
                                  }),
                                  "aria-pressed": xr === rr,
                                  onClick: () => {
                                    (rr => {
                                      const tr = Es.j[rr];
                                      Lr(tr), jr({
                                        ...Zr,
                                        voice: tr
                                      })
                                    })(rr)
                                  },
                                  children: rr
                                }, rr))), !xr && (0, Br.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Br.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Br.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Br.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Br.jsx)(Ys.d, {
                                      display: Zr
                                    }, kr)
                                  }), (0, Br.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: rr => {
                                      rr.preventDefault(), jr(Zr)
                                    },
                                    children: [(0, Br.jsx)("input", {
                                      value: tr,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: rr => {
                                        sr(rr.target.value)
                                      }
                                    }), (0, Br.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Br.jsx)(er, {
                                        name: "play"
                                      }), (0, Br.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Br.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: hs.map((rr => (0, Br.jsx)("button", {
                                      type: "button",
                                      className: Kr()("DocsVariantChip", {
                                        Active: tr === rr
                                      }),
                                      onClick: () => {
                                        var Lr;
                                        sr(Lr = rr), jr({
                                          ...Zr,
                                          line: Lr
                                        })
                                      },
                                      children: rr
                                    }, rr)))
                                  }), (0, Br.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Br.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Br.jsx)("input", {
                                      value: Cr,
                                      placeholder: "No name",
                                      onChange: rr => {
                                        br(rr.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Br.jsx)(Xs, {
                                  synth: rr,
                                  onChange: tr => {
                                    const pr = {
                                      ...rr,
                                      ...tr
                                    };
                                    Lr(pr);
                                    const sr = {
                                        ...Zr,
                                        voice: pr
                                      },
                                      Kr = performance.now();
                                    if (Kr - qr.current >= zs) {
                                      qr.current = Kr, ar();
                                      const rr = (0, Fs.g)(sr).plan.blips[0];
                                      rr && (Nr.current = rK((0, Es.k)(pr), [{
                                        ...rr,
                                        atMs: 0
                                      }], Rr))
                                    }
                                    window.clearTimeout(yr.current), yr.current = window.setTimeout((() => {
                                      jr(vr.current)
                                    }), Vs)
                                  }
                                })]
                              }), (0, Br.jsx)(cr, {
                                code: gr,
                                lang: "ts"
                              })]
                            })
                          }
                          var tK = tr(6148);
                          const pK = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            sK = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            KK = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${sK}`, "g"), tK.o],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, tK.o]
                            ];

                          function CK(rr) {
                            return `${rr.pageId}#${rr.anchor}`
                          }
                          let bK, kK, SK;

                          function RK(rr) {
                            const Lr = (0, lr.j)(rr),
                              tr = new Set;
                            for (const [, , pr] of Lr.matchAll(lr.c)) {
                              const rr = pr.startsWith("#") ? dr(pr) : null,
                                Lr = rr ? CK({
                                  pageId: rr.page.id,
                                  anchor: rr.anchor
                                }) : null;
                              null !== Lr && (bK || (bK = new Set(Jr.flatMap((rr => Er(rr.layout) ? Or(rr).sections.map((Lr => CK({
                                pageId: rr.id,
                                anchor: Lr.heading.anchor
                              }))) : [])))), bK).has(Lr) && tr.add(Lr)
                            }
                            for (const [, , pr] of Lr.matchAll(pK)) {
                              const rr = yL(pr);
                              rr && tr.add(CK(rr))
                            }
                            return tr
                          }

                          function NK(rr, Lr) {
                            const tr = new Set,
                              pr = function(rr) {
                                return rr.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(rr);
                            for (const [, sr] of pr.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) tr.add(sr);
                            for (const [sr, Kr] of KK)
                              for (const [, rr] of(0, tK.e)(pr, sr, Kr)) Lr.has(rr) && tr.add(rr);
                            return tr
                          }

                          function yK(rr, Lr, tr, pr) {
                            const sr = rr.get(Lr);
                            sr ? !pr && sr.some((rr => rr.pageId === tr.pageId)) || sr.push(tr) : rr.set(Lr, [tr])
                          }
                          const qK = /^[A-Za-z_$][\w$]*$/;

                          function BK(rr) {
                            return qK.test(rr.name) ? rr.name : "options"
                          }

                          function aK(rr, Lr) {
                            const tr = rr.params.map(BK).join(", ");
                            return Lr ? `${rr.name} = (${tr}) => {\n\t\n}` : `api.${rr.name}(${tr})`
                          }

                          function eK(rr) {
                            let {
                              method: Lr,
                              isCallback: tr
                            } = rr;
                            return (0, Br.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Br.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [tr ? (0, Br.jsxs)(Br.Fragment, {
                                  children: [(0, Br.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Lr.name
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
                                    children: Lr.name
                                  }), (0, Br.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), Lr.params.map(((rr, tr) => (0, Br.jsxs)(pr.Fragment, {
                                  children: [tr > 0 && (0, Br.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Br.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${Lr.name}-${BK(rr)}`,
                                    children: rr.name
                                  })]
                                }, rr.name))), (0, Br.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: tr ? ") => " : ")"
                                }), tr && !Lr.returns && (0, Br.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), Lr.returns && Lr.returns.type && (0, Br.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!tr && (0, Br.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Br.jsx)(uL, {
                                  type: Lr.returns.type
                                })]
                              })]
                            })
                          }

                          function ZK(rr) {
                            let {
                              title: Lr,
                              references: tr
                            } = rr;
                            const sr = (0, pr.useContext)(BL);
                            return (0, Br.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Br.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: Lr
                              }), tr.map((rr => (0, Br.jsx)(Cr.c, {
                                to: Xr(sr, Pr(rr.pageId), rr.anchor),
                                children: rr.label
                              }, `${rr.pageId}#${rr.anchor}`)))]
                            })
                          }

                          function vK(rr) {
                            var Lr, tr;
                            let {
                              pageId: pr,
                              anchor: sr
                            } = rr;
                            const Kr = CK({
                                pageId: pr,
                                anchor: sr
                              }),
                              Cr = null !== (Lr = function() {
                                if (!SK) {
                                  SK = new Map;
                                  const pr = new Set(Jr.filter((rr => "callbacks" === rr.layout)).flatMap((rr => Or(rr).sections.map((rr => rr.heading.text)))));
                                  for (const sr of Jr)
                                    if ("article" === sr.layout || "snippets" === sr.layout)
                                      for (const Kr of (0, lr.w)(Or(sr)))
                                        for (const {
                                            code: Cr
                                          }
                                          of(0, lr.m)(Kr.blocks))
                                          for (const br of NK(Cr, pr)) {
                                            const pr = NL().get(br);
                                            if (pr) {
                                              var rr, Lr, tr;
                                              const Cr = {
                                                pageId: sr.id,
                                                anchor: null !== (rr = null === (Lr = Kr.heading) || void 0 === Lr ? void 0 : Lr.anchor) && void 0 !== rr ? rr : "",
                                                label: null !== (tr = sr.navTitle) && void 0 !== tr ? tr : sr.title
                                              };
                                              yK(SK, CK(pr), Cr, !1)
                                            }
                                          }
                                }
                                return SK
                              }().get(Kr)) && void 0 !== Lr ? Lr : [],
                              br = null !== (tr = function() {
                                if (!kK) {
                                  kK = new Map;
                                  const rr = Pr("changelog");
                                  for (const Lr of Or(rr).sections) {
                                    const tr = new Set(Lr.blocks.flatMap((rr => [...RK(rr)])));
                                    for (const pr of tr) {
                                      const tr = {
                                        pageId: rr.id,
                                        anchor: Lr.heading.anchor,
                                        label: Lr.heading.text
                                      };
                                      yK(kK, pr, tr, !0)
                                    }
                                  }
                                }
                                return kK
                              }().get(Kr)) && void 0 !== tr ? tr : [];
                            return 0 === Cr.length && 0 === br.length ? null : (0, Br.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [Cr.length > 0 && (0, Br.jsx)(ZK, {
                                title: "Used in",
                                references: Cr
                              }), br.length > 0 && (0, Br.jsx)(ZK, {
                                title: "Changelog",
                                references: br
                              })]
                            })
                          }

                          function wK(rr) {
                            let {
                              method: Lr,
                              pageId: tr,
                              anchor: pr,
                              isCallback: sr
                            } = rr;
                            const Kr = sr ? void 0 : bL().get(Lr.name),
                              Cr = Lr.description.length > 0 || null === Kr || void 0 === Kr || !Kr.description ? Lr.description : (0, lr.C)(Kr.description);
                            return (0, Br.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Br.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Br.jsx)(St, {
                                  level: 2,
                                  text: Lr.name,
                                  anchor: pr,
                                  className: "DocsCardTitle"
                                }), (0, Br.jsx)(wr, {
                                  text: aK(Lr, sr),
                                  label: sr ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Br.jsx)(eK, {
                                method: Lr,
                                isCallback: sr
                              }), Kr && null !== Kr.deprecation && (0, Br.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Br.jsx)("strong", {
                                  children: "Deprecated"
                                }), Kr.deprecation && (0, Br.jsxs)(Br.Fragment, {
                                  children: [": ", (0, Br.jsx)(cL, {
                                    text: (br = Kr.deprecation, (0, tK.x)(br, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, tK.l)("`\\w"), (rr => {
                                      let [Lr] = rr;
                                      return NL().has(Lr) ? `\`${Lr}\`` : Lr
                                    })))
                                  })]
                                })]
                              }), Cr.length > 0 && (0, Br.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Br.jsx)(qt, {
                                  blocks: Cr
                                })
                              }), Lr.params.length > 0 && (0, Br.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Br.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Br.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: Lr.params.map((rr => (0, Br.jsxs)("div", {
                                    id: `${Lr.name}-${BK(rr)}`,
                                    className: "DocsParam",
                                    children: [(0, Br.jsxs)("dt", {
                                      children: [(0, Br.jsx)("code", {
                                        className: "DocsParamName",
                                        children: rr.name
                                      }), (0, Br.jsx)(uL, {
                                        type: rr.type
                                      })]
                                    }), rr.description && (0, Br.jsx)("dd", {
                                      children: (0, Br.jsx)(cL, {
                                        text: rr.description
                                      })
                                    })]
                                  }, rr.name)))
                                })]
                              }), Lr.returns && (Lr.returns.type || Lr.returns.description.length > 0) && (0, Br.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Br.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Br.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [Lr.returns.type && (0, Br.jsx)(uL, {
                                    type: Lr.returns.type
                                  }), Lr.returns.description.length > 0 && (0, Br.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Br.jsx)(qt, {
                                      blocks: Lr.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Br.jsx)(vK, {
                                pageId: tr,
                                anchor: pr
                              })]
                            });
                            var br
                          }

                          function xK(rr) {
                            var Lr;
                            return null !== rr.defaultValue && "undefined" !== rr.defaultValue ? rr.defaultValue : null !== (Lr = rr.example) && void 0 !== Lr ? Lr : "value"
                          }

                          function jK(rr) {
                            let {
                              setting: Lr,
                              pageId: tr,
                              anchor: pr,
                              setterSnippet: sr
                            } = rr;
                            const Kr = null === Lr.defaultValue ? null : vL(Lr.defaultValue);
                            return (0, Br.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Br.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Br.jsx)(St, {
                                  level: 2,
                                  text: Lr.name,
                                  anchor: pr,
                                  className: "DocsCardTitle"
                                }), (0, Br.jsx)(wr, {
                                  text: sr(Lr.name, xK(Lr)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Br.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Br.jsxs)("div", {
                                  children: [(0, Br.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Br.jsx)("dd", {
                                    children: (0, Br.jsx)(uL, {
                                      type: Lr.type
                                    })
                                  })]
                                }), null !== Lr.defaultValue && (0, Br.jsxs)("div", {
                                  children: [(0, Br.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Br.jsx)("dd", {
                                    children: (0, Br.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Kr && (0, Br.jsx)(wL, {
                                        colour: Kr
                                      }), Lr.defaultValue]
                                    })
                                  })]
                                }), null !== Lr.example && (0, Br.jsxs)("div", {
                                  children: [(0, Br.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Br.jsx)("dd", {
                                    children: (0, Br.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: Lr.example
                                    })
                                  })]
                                })]
                              }), Lr.description.length > 0 && (0, Br.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Br.jsx)(qt, {
                                  blocks: Lr.description
                                })
                              }), (0, Br.jsx)(vK, {
                                pageId: tr,
                                anchor: pr
                              })]
                            })
                          }

                          function gK(rr) {
                            let {
                              section: Lr
                            } = rr;
                            return (0, Br.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Br.jsx)(St, {
                                level: 2,
                                text: Lr.heading.text,
                                anchor: Lr.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Br.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Br.jsx)(qt, {
                                  blocks: Lr.blocks
                                })
                              })]
                            })
                          }

                          function cK(rr) {
                            let {
                              section: Lr
                            } = rr;
                            return (0, Br.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Br.jsx)(St, {
                                level: Lr.heading.level,
                                text: Lr.heading.text,
                                anchor: Lr.heading.anchor
                              }), (0, Br.jsx)(qt, {
                                blocks: Lr.blocks
                              })]
                            })
                          }
                          const lK = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function fK(rr) {
                            let {
                              page: Lr,
                              section: tr
                            } = rr;
                            if ("methods" === Lr.layout || "callbacks" === Lr.layout) return (0, Br.jsx)(wK, {
                              method: lt(tr),
                              pageId: Lr.id,
                              anchor: tr.heading.anchor,
                              isCallback: "callbacks" === Lr.layout
                            });
                            if ("settings" === Lr.layout) {
                              const rr = function(rr) {
                                const Lr = {
                                  name: rr.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const pr of rr.blocks) {
                                  var tr;
                                  if (ct(pr)) continue;
                                  const rr = "paragraph" === pr.kind ? pr.text.match(ft) : null;
                                  if (!rr) {
                                    Lr.description.push(pr);
                                    continue
                                  }
                                  const sr = null !== (tr = gt(rr[2])) && void 0 !== tr ? tr : rr[2];
                                  "Type" === rr[1] ? Lr.type = sr : "Default" === rr[1] ? Lr.defaultValue = sr : "" !== sr && (Lr.example = sr)
                                }
                                return Lr.type ? Lr : null
                              }(tr);
                              if (rr) return (0, Br.jsx)(jK, {
                                setting: rr,
                                pageId: Lr.id,
                                anchor: tr.heading.anchor,
                                setterSnippet: Lr.setterSnippet
                              })
                            }
                            return "snippets" === Lr.layout ? (0, Br.jsx)(gK, {
                              section: tr
                            }) : "changelog" === Lr.layout ? (0, Br.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Br.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Br.jsx)(St, {
                                  level: 2,
                                  text: tr.heading.text,
                                  anchor: tr.heading.anchor
                                })
                              }), (0, Br.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Br.jsx)(qt, {
                                  blocks: ut(tr.blocks)
                                })
                              })]
                            }) : Lr.gallery ? (0, Br.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Br.jsx)(St, {
                                level: tr.heading.level,
                                text: tr.heading.text,
                                anchor: tr.heading.anchor
                              }), (0, Br.jsx)(Ep, {
                                kind: Lr.gallery,
                                content: Or(Lr),
                                blocks: tr.blocks
                              })]
                            }) : (0, Br.jsx)(cK, {
                              section: tr
                            })
                          }

                          function uK(rr) {
                            let {
                              page: Lr,
                              onTocChange: tr
                            } = rr;
                            const sr = Or(Lr),
                              [Kr, Cr] = (0, pr.useState)(""),
                              br = "article" !== Lr.layout,
                              kr = Zt(Lr.gallery) ? Lr.gallery : null,
                              Sr = null !== kr,
                              Rr = Kr.trim().toLowerCase(),
                              Nr = (0, pr.useRef)(null),
                              yr = (0, pr.useCallback)((rr => {
                                var Lr;
                                null === (Lr = Nr.current) || void 0 === Lr || Lr.preview(rr)
                              }), []),
                              qr = (0, pr.useMemo)((() => {
                                if (!Lr.hasParticlePlayground) return [];
                                const rr = Ft(sr.intro).find((rr => "names" === rr.kind && !rr.names.some((rr => null !== Ot(rr.name)))));
                                return "names" === (null === rr || void 0 === rr ? void 0 : rr.kind) ? rr.names.map((rr => rr.name)) : []
                              }), [Lr, sr]),
                              ar = (0, pr.useMemo)((() => {
                                if (!Lr.hasTextPlayground) return [];
                                const rr = sr.sections.flatMap((rr => rr.blocks.flatMap((rr => {
                                  var Lr;
                                  return (null !== (Lr = Yt(rr)) && void 0 !== Lr ? Lr : []).flatMap((rr => oL(rr.name) ? [rr.name] : []))
                                }))));
                                return [...new Set(rr)]
                              }), [Lr, sr]),
                              er = (0, pr.useMemo)((() => Rr ? sr.sections.filter((rr => function(rr, Lr) {
                                return !!rr.heading.text.toLowerCase().includes(Lr) || rr.blocks.some((rr => (0, lr.j)(rr).toLowerCase().includes(Lr)))
                              }(rr, Rr))) : sr.sections), [sr, Rr]),
                              Zr = (0, pr.useMemo)((() => function(rr, Lr) {
                                return "article" !== rr.layout ? Lr.map((rr => ({
                                  anchor: rr.heading.anchor,
                                  text: rr.heading.text,
                                  level: 2
                                }))) : Lr.flatMap((rr => {
                                  const Lr = rr.blocks.flatMap((rr => "heading" === rr.kind && 3 === rr.level ? [{
                                    anchor: rr.anchor,
                                    text: rr.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: rr.heading.anchor,
                                    text: rr.heading.text,
                                    level: 2
                                  }, ...Lr]
                                }))
                              }(Lr, er)), [Lr, er]);
                            return (0, pr.useEffect)((() => {
                              tr(Zr)
                            }), [Zr, tr]), (0, Br.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Br.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Br.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: sr.title || Lr.title
                                }), (0, Br.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: Lr.summary
                                }), (0, Br.jsx)(Vp, {
                                  page: Lr
                                }), br && (0, Br.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Br.jsxs)("span", {
                                    children: [(0, Br.jsx)("strong", {
                                      children: sr.sections.length
                                    }), " ", lK[Lr.layout]]
                                  })
                                })]
                              }), "" === Lr.slug && (0, Br.jsx)(Fp, {}), kr && (0, Br.jsx)(Tp, {
                                kind: kr
                              }, kr), Lr.hasParticlePlayground && (0, Br.jsx)(Rs, {
                                ref: Nr,
                                textures: qr
                              }), !Sr && sr.intro.length > 0 && (0, Br.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Lr.gallery ? (0, Br.jsx)(vp.Provider, {
                                  value: Lr.hasParticlePlayground ? yr : null,
                                  children: (0, Br.jsx)(Ep, {
                                    kind: Lr.gallery,
                                    content: sr,
                                    blocks: sr.intro
                                  })
                                }) : (0, Br.jsx)(qt, {
                                  blocks: ut(sr.intro)
                                })
                              }), Lr.hasTextPlayground && (0, Br.jsx)(Hs, {
                                fontAwesomeIcons: ar
                              }), Lr.hasVoicePlayground && (0, Br.jsx)(LK, {}), Lr.childPageIds && (0, Br.jsx)(Fp, {
                                cards: Lr.childPageIds.map((rr => ({
                                  pageId: rr
                                }))),
                                label: Lr.title
                              }), br && (0, Br.jsx)(xt, {
                                className: "DocsFilterBar",
                                value: Kr,
                                placeholder: `Filter ${sr.sections.length} ${lK[Lr.layout]}\u2026`,
                                label: `Filter ${lK[Lr.layout]}`,
                                onChange: Cr,
                                count: Rr ? {
                                  visible: er.length,
                                  total: sr.sections.length
                                } : null
                              }), !Sr && (0, Br.jsxs)("div", {
                                className: `DocsSections Layout-${Lr.layout}`,
                                children: [er.map((rr => (0, Br.jsx)(fK, {
                                  page: Lr,
                                  section: rr
                                }, rr.heading.anchor))), 0 === er.length && (0, Br.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", lK[Lr.layout], " match \u201c", Kr, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const HK = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function EK(rr) {
                            let {
                              entry: Lr,
                              isActive: tr,
                              onNavigate: pr,
                              label: sr,
                              children: Cr
                            } = rr;
                            return (0, Br.jsx)("a", {
                              href: `#${Lr.anchor}`,
                              "aria-label": sr,
                              className: Kr()(`Level${Lr.level}`, {
                                Active: tr
                              }),
                              "aria-current": tr ? "location" : void 0,
                              onClick: rr => {
                                rr.preventDefault(), pr(Lr.anchor)
                              },
                              children: Cr
                            })
                          }

                          function YK(rr) {
                            let {
                              toc: Lr,
                              activeAnchor: tr,
                              onNavigate: sr
                            } = rr;
                            const Cr = Math.max(0, Lr.findIndex((rr => rr.anchor === tr))),
                              br = (0, pr.useRef)(null),
                              kr = (0, pr.useRef)(!1);
                            (0, pr.useEffect)((() => {
                              var rr, tr;
                              const pr = null === (rr = br.current) || void 0 === rr ? void 0 : rr.closest(".DocsToc"),
                                sr = null === (tr = br.current) || void 0 === tr ? void 0 : tr.querySelector(".DocsTimelineNotch.Active");
                              if (!pr || !sr) return;
                              let Kr = 0;
                              if (Cr === Lr.length - 1) Kr = pr.scrollHeight;
                              else if (Cr > 0) {
                                const rr = pr.getBoundingClientRect(),
                                  Lr = sr.getBoundingClientRect();
                                Kr = pr.scrollTop + Lr.top + Lr.height / 2 - (rr.top + pr.clientHeight / 2)
                              }
                              pr.scrollTo({
                                top: Kr,
                                behavior: kr.current ? "smooth" : "auto"
                              }), kr.current = !0
                            }), [Cr, Lr.length]);
                            const Sr = [];
                            return Lr.forEach(((rr, Lr) => {
                              var tr, pr, sr;
                              const Kr = function(rr) {
                                  const Lr = rr.trim().match(HK);
                                  return Lr ? {
                                    day: Lr[1],
                                    month: `${Lr[2]} ${Lr[3]}`
                                  } : null
                                }(rr.text),
                                Cr = null !== (tr = null === Kr || void 0 === Kr ? void 0 : Kr.month) && void 0 !== tr ? tr : null;
                              null !== Cr && (null === (pr = Sr.at(-1)) || void 0 === pr ? void 0 : pr.month) === Cr || Sr.push({
                                month: Cr,
                                entries: []
                              }), Sr.at(-1).entries.push({
                                entry: rr,
                                day: null !== (sr = null === Kr || void 0 === Kr ? void 0 : Kr.day) && void 0 !== sr ? sr : null,
                                index: Lr
                              })
                            })), (0, Br.jsx)("ol", {
                              ref: br,
                              className: "DocsTimeline",
                              children: Sr.map((rr => {
                                let {
                                  month: Lr,
                                  entries: tr
                                } = rr;
                                return (0, Br.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [Lr && (0, Br.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: Lr
                                  }), (0, Br.jsx)("ol", {
                                    children: tr.map((rr => {
                                      let {
                                        entry: Lr,
                                        day: tr,
                                        index: pr
                                      } = rr;
                                      return (0, Br.jsx)("li", {
                                        className: Kr()("DocsTimelineNotch", {
                                          Passed: pr < Cr,
                                          Active: pr === Cr
                                        }),
                                        children: (0, Br.jsx)(EK, {
                                          entry: Lr,
                                          isActive: pr === Cr,
                                          onNavigate: sr,
                                          label: Lr.text,
                                          children: (0, Br.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== tr && void 0 !== tr ? tr : Lr.text
                                          })
                                        })
                                      }, Lr.anchor)
                                    }))
                                  })]
                                }, tr[0].entry.anchor)
                              }))
                            })
                          }

                          function FK(rr) {
                            let {
                              isChangelog: Lr,
                              toc: tr,
                              activeAnchor: pr,
                              onNavigate: sr
                            } = rr;
                            return 0 === tr.length ? null : (0, Br.jsxs)(Br.Fragment, {
                              children: [(0, Br.jsx)("div", {
                                className: "DocsTocTitle",
                                children: Lr ? "Updates" : "On this page"
                              }), Lr ? (0, Br.jsx)(YK, {
                                toc: tr,
                                activeAnchor: pr,
                                onNavigate: sr
                              }) : (0, Br.jsx)("ul", {
                                children: tr.map((rr => (0, Br.jsx)("li", {
                                  children: (0, Br.jsx)(EK, {
                                    entry: rr,
                                    isActive: rr.anchor === pr,
                                    onNavigate: sr,
                                    children: rr.text.replace(/`/g, "")
                                  })
                                }, rr.anchor)))
                              })]
                            })
                          }
                          const iK = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            nK = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            DK = 20,
                            TK = 10,
                            JK = 40,
                            WK = 120;
                          let PK;

                          function oK(rr) {
                            const Lr = rr.gallery;
                            if (!Lr) return [];
                            if (Zt(Lr)) return function(rr) {
                              return wt(rr).entries.map((rr => rr.name))
                            }(Lr).map((tr => ({
                              page: rr,
                              anchor: nt(Lr, tr),
                              title: tr,
                              kind: nK[Lr],
                              text: "",
                              listedUnder: rr.title
                            })));
                            const tr = Or(rr);
                            return (0, lr.w)(tr).flatMap((pr => {
                              const sr = pr.heading ? `${rr.title} \u203a ${pr.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : rr.title;
                              return Tt(Lr, tr, pr.blocks).flatMap((tr => "names" !== tr.kind ? [] : tr.names.map((pr => {
                                const Kr = tr.isSongs ? "Song" : nK[Lr];
                                return {
                                  page: rr,
                                  anchor: pr.anchor,
                                  title: pr.name,
                                  kind: Kr,
                                  text: "",
                                  listedUnder: sr
                                }
                              }))))
                            }))
                          }

                          function OK(rr, Lr, tr) {
                            const pr = rr.title.toLowerCase();
                            let sr = 0;
                            if (pr === Lr) sr = 100;
                            else if (pr.startsWith(Lr)) sr = 80;
                            else if (pr.includes(Lr)) sr = 60;
                            else if (tr.every((rr => pr.includes(rr)))) sr = 45;
                            else {
                              if (!rr.text.toLowerCase().includes(Lr)) return 0;
                              sr = 20
                            }
                            return sr - Math.min(pr.length / 10, 9) + ("Page" === rr.kind ? 8 : "Method" === rr.kind ? 3 : 0) - (rr.listedUnder ? DK : 0)
                          }

                          function AK(rr, Lr) {
                            const tr = rr.toLowerCase().indexOf(Lr),
                              pr = Math.max(0, tr - WK / 3);
                            return `${pr>0?"\u2026":""}${rr.slice(pr,pr+WK)}${pr+WK<rr.length?"\u2026":""}`
                          }

                          function dK(rr) {
                            let {
                              text: Lr,
                              query: tr
                            } = rr;
                            const pr = tr ? Lr.toLowerCase().indexOf(tr) : -1;
                            return -1 === pr ? (0, Br.jsx)(Br.Fragment, {
                              children: Lr
                            }) : (0, Br.jsxs)(Br.Fragment, {
                              children: [Lr.slice(0, pr), (0, Br.jsx)("mark", {
                                children: Lr.slice(pr, pr + tr.length)
                              }), Lr.slice(pr + tr.length)]
                            })
                          }

                          function IK(rr) {
                            let {
                              basePath: Lr,
                              onClose: tr
                            } = rr;
                            const sr = (0, br.s)(),
                              [Cr, kr] = (0, pr.useState)(""),
                              [Sr, Rr] = (0, pr.useState)(0),
                              Nr = (0, pr.useRef)(null),
                              yr = (0, pr.useRef)(null),
                              qr = Cr.trim().toLowerCase(),
                              ar = (0, pr.useMemo)((() => {
                                const rr = (PK || (PK = Jr.flatMap((rr => {
                                  const Lr = Or(rr);
                                  return [{
                                    page: rr,
                                    anchor: "",
                                    title: rr.title,
                                    kind: "Page",
                                    text: rr.summary
                                  }, ...Lr.sections.flatMap((Lr => {
                                    const tr = Lr.blocks.filter((rr => "paragraph" === rr.kind)).map(lr.j).join(" ").replace(/[`*]/g, ""),
                                      pr = {
                                        page: rr,
                                        anchor: Lr.heading.anchor,
                                        title: Lr.heading.text.replace(/`/g, ""),
                                        kind: iK[rr.layout],
                                        text: tr
                                      },
                                      sr = Lr.blocks.flatMap((Lr => "article" === rr.layout && "heading" === Lr.kind && 3 === Lr.level ? [{
                                        page: rr,
                                        anchor: Lr.anchor,
                                        title: Lr.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: pr.title
                                      }] : []));
                                    return [pr, ...sr]
                                  })), ...oK(rr)]
                                }))), PK);
                                if (!qr) return rr.filter((rr => "Page" === rr.kind));
                                const Lr = qr.split(/\s+/);
                                let tr = 0;
                                return rr.map((rr => ({
                                  entry: rr,
                                  score: OK(rr, qr, Lr)
                                }))).filter((rr => rr.score > 0)).sort(((rr, Lr) => Lr.score - rr.score)).filter((rr => !rr.entry.listedUnder || (tr++, tr <= TK))).slice(0, JK).map((rr => rr.entry))
                              }), [qr]);
                            (0, pr.useEffect)((() => {
                              Rr(0)
                            }), [qr]), (0, pr.useEffect)((() => {
                              const rr = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === rr || void 0 === rr || rr.focus()
                              }
                            }), []), (0, pr.useEffect)((() => {
                              var rr, Lr;
                              null === (rr = Nr.current) || void 0 === rr || null === (Lr = rr.querySelector(".Active")) || void 0 === Lr || Lr.scrollIntoView({
                                block: "nearest"
                              })
                            }), [Sr]);
                            const Zr = rr => {
                              sr(Xr(Lr, rr.page, rr.anchor)), tr()
                            };
                            return (0, Br.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: rr => {
                                rr.target === rr.currentTarget && tr()
                              },
                              children: (0, Br.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: rr => {
                                  rr.target !== yr.current && rr.preventDefault()
                                },
                                onKeyDown: rr => {
                                  if ("Escape" === rr.key) tr();
                                  else if ("Tab" === rr.key) {
                                    var Lr;
                                    rr.preventDefault(), null === (Lr = yr.current) || void 0 === Lr || Lr.focus()
                                  }
                                },
                                children: [(0, Br.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Br.jsx)(er, {
                                    name: "magnifying-glass"
                                  }), (0, Br.jsx)("input", {
                                    ref: yr,
                                    autoFocus: !0,
                                    value: Cr,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": ar.length > 0 ? `DocsSearchResult-${Sr}` : void 0,
                                    onChange: rr => {
                                      kr(rr.target.value)
                                    },
                                    onKeyDown: rr => {
                                      if ("ArrowDown" === rr.key || "ArrowUp" === rr.key) {
                                        rr.preventDefault();
                                        const Lr = "ArrowDown" === rr.key ? 1 : -1;
                                        Rr((Sr + Lr + ar.length) % Math.max(ar.length, 1))
                                      } else "Enter" === rr.key && ar[Sr] && Zr(ar[Sr])
                                    }
                                  }), (0, Br.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Br.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: Nr,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!qr && (0, Br.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), ar.map(((rr, Lr) => {
                                    var tr;
                                    return (0, Br.jsxs)("li", {
                                      id: `DocsSearchResult-${Lr}`,
                                      role: "option",
                                      "aria-selected": Lr === Sr,
                                      className: Kr()("DocsSearchResult", {
                                        Active: Lr === Sr
                                      }),
                                      onMouseMove: () => {
                                        Rr(Lr)
                                      },
                                      onClick: () => {
                                        Zr(rr)
                                      },
                                      children: [(0, Br.jsx)(er, {
                                        name: rr.page.icon
                                      }), (0, Br.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Br.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, Br.jsx)(dK, {
                                            text: rr.title,
                                            query: qr
                                          })
                                        }), rr.text && (0, Br.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Br.jsx)(dK, {
                                            text: AK(rr.text, qr),
                                            query: qr
                                          })
                                        })]
                                      }), (0, Br.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === rr.kind ? "Page" : null !== (tr = rr.listedUnder) && void 0 !== tr ? tr : `${rr.kind} \xb7 ${rr.page.title}`
                                      })]
                                    }, `${rr.page.id}#${rr.anchor}`)
                                  })), qr && 0 === ar.length && (0, Br.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Cr, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function XK(rr, Lr) {
                            if (Lr < 10) return `${rr.toFixed(1)}s`;
                            const tr = Math.floor(rr);
                            return `${Math.floor(tr/60)}:${String(tr%60).padStart(2,"0")}`
                          }

                          function MK() {
                            const rr = Np((rr => rr.track)),
                              Lr = Np((rr => rr.volume)),
                              [tr, sr] = (0, pr.useState)(0),
                              Cr = (0, pr.useRef)(tp);
                            if ((0, pr.useEffect)((() => {
                                if (!rr) return;
                                if (sr(ap()), "playing" !== rr.status) return;
                                let Lr = 0;
                                const tr = () => {
                                  sr(ap()), Lr = requestAnimationFrame(tr)
                                };
                                return Lr = requestAnimationFrame(tr), () => {
                                  cancelAnimationFrame(Lr)
                                }
                              }), [rr]), !rr) return null;
                            const br = "paused" !== rr.status,
                              kr = Math.min(tr, rr.duration);
                            return (0, Br.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Br.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Br.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": br ? `Pause ${rr.name}` : `Play ${rr.name}`,
                                  onClick: Bp,
                                  children: (0, Br.jsx)(er, {
                                    name: br ? "pause" : "play"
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
                                      children: XK(kr, rr.duration)
                                    }), (0, Br.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: rr.duration || 1,
                                      step: .01,
                                      value: kr,
                                      disabled: 0 === rr.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${XK(kr,rr.duration)} of ${XK(rr.duration,rr.duration)}`,
                                      onChange: rr => {
                                        const Lr = Number(rr.target.value);
                                        ! function(rr) {
                                          var Lr;
                                          bp = rr, null === (Lr = Kp) || void 0 === Lr || Lr.seek(rr)
                                        }(Lr), sr(Lr)
                                      }
                                    }), (0, Br.jsx)("span", {
                                      children: rr.duration > 0 ? XK(rr.duration, rr.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Br.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Br.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === Lr ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === Lr ? ep(Cr.current) : (Cr.current = Lr, ep(0))
                                    },
                                    children: (0, Br.jsx)(er, {
                                      name: "volume",
                                      className: Kr()({
                                        Muted: 0 === Lr
                                      })
                                    })
                                  }), (0, Br.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: Lr,
                                    "aria-label": "Volume",
                                    onChange: rr => {
                                      ep(Number(rr.target.value))
                                    }
                                  })]
                                }), (0, Br.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var Lr;
                                    null === (Lr = document.querySelector(`[data-docs-track="${CSS.escape(pp(rr.name,rr.isSong))}"]`)) || void 0 === Lr || Lr.focus(), Zp()
                                  },
                                  children: (0, Br.jsx)(er, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var hK = tr(50);
                          const mK = "docsTheme",
                            GK = window.matchMedia("(prefers-color-scheme: light)");

                          function QK(rr) {
                            let {
                              theme: Lr,
                              onChange: tr
                            } = rr;
                            const pr = "dark" === Lr ? "light" : "dark";
                            return (0, Br.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${pr} theme`,
                              title: `Switch to ${pr} theme`,
                              onClick: () => {
                                tr(pr)
                              },
                              children: (0, Br.jsx)(er, {
                                name: "dark" === Lr ? "moon" : "sun"
                              })
                            })
                          }
                          const VK = "https://github.com/Bloxdy/code-api",
                            zK = "https://discord.gg/playbloxd",
                            UK = 180,
                            rC = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function LC(rr) {
                            let {
                              basePath: Lr,
                              activePageId: tr,
                              onNavigate: pr
                            } = rr;
                            return (0, Br.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: Wr.map((rr => (0, Br.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Br.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: rr.title
                                }), rr.pageIds.map((rr => {
                                  var sr;
                                  const br = Pr(rr);
                                  return (0, Br.jsxs)(Cr.c, {
                                    to: Xr(Lr, br),
                                    className: Kr()("DocsNavLink", {
                                      Active: br.id === tr
                                    }),
                                    "aria-current": br.id === tr ? "page" : void 0,
                                    onClick: pr,
                                    children: [(0, Br.jsx)(er, {
                                      name: br.icon
                                    }), (0, Br.jsx)("span", {
                                      children: null !== (sr = br.navTitle) && void 0 !== sr ? sr : br.title
                                    })]
                                  }, br.id)
                                }))]
                              }, rr.title)))
                            })
                          }

                          function tC(rr) {
                            let {
                              basePath: Lr,
                              pageId: tr
                            } = rr;
                            const pr = Wr.flatMap((rr => rr.pageIds)),
                              sr = pr.indexOf(tr),
                              Kr = sr > 0 ? Pr(pr[sr - 1]) : null,
                              br = sr < pr.length - 1 ? Pr(pr[sr + 1]) : null;
                            return (0, Br.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [Kr ? (0, Br.jsxs)(Cr.c, {
                                className: "DocsPagerLink Previous",
                                to: Xr(Lr, Kr),
                                children: [(0, Br.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Br.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Kr.title
                                })]
                              }) : (0, Br.jsx)("span", {}), br && (0, Br.jsxs)(Cr.c, {
                                className: "DocsPagerLink Next",
                                to: Xr(Lr, br),
                                children: [(0, Br.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Br.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: br.title
                                })]
                              })]
                            })
                          }

                          function pC(rr) {
                            let {
                              basePath: Lr,
                              embedded: tr = !1
                            } = rr;
                            const {
                              pageSlug: sr = ""
                            } = (0, br.x)(), Sr = (0, br.p)(), Rr = (0, br.s)(), Nr = (yr = sr, Jr.find((rr => rr.slug === yr)));
                            var yr;
                            const [qr, ar] = function() {
                              const [rr, Lr] = (0, pr.useState)((() => {
                                const rr = hK.h.getItem(mK);
                                return "dark" === rr || "light" === rr ? rr : null
                              })), [tr, sr] = (0, pr.useState)(GK.matches ? "light" : "dark");
                              return (0, pr.useEffect)((() => {
                                const rr = () => {
                                  sr(GK.matches ? "light" : "dark")
                                };
                                return GK.addEventListener("change", rr), () => {
                                  GK.removeEventListener("change", rr)
                                }
                              }), []), [null !== rr && void 0 !== rr ? rr : tr, rr => {
                                hK.h.setItem(mK, rr), Lr(rr)
                              }]
                            }(), [Zr, vr] = (0, pr.useState)(null), [wr, xr] = (0, pr.useState)(!1), [jr, gr] = (0, pr.useState)(!1), [cr, fr] = (0, pr.useState)([]), ur = function(rr, Lr) {
                              const [tr, sr] = (0, pr.useState)("");
                              return (0, pr.useEffect)((() => {
                                if (!Lr) return;
                                let tr = 0;
                                const pr = () => {
                                    var pr, Kr;
                                    tr = 0;
                                    const Cr = Lr.getBoundingClientRect().top + UK;
                                    let br = null !== (pr = null === (Kr = rr[0]) || void 0 === Kr ? void 0 : Kr.anchor) && void 0 !== pr ? pr : "";
                                    for (const Lr of rr) {
                                      const rr = document.getElementById(Lr.anchor);
                                      rr && rr.getBoundingClientRect().top <= Cr && (br = Lr.anchor)
                                    }
                                    Lr.scrollTop + Lr.clientHeight >= Lr.scrollHeight - 2 && Lr.scrollTop > 0 && rr.length > 0 && (br = rr[rr.length - 1].anchor), sr(br)
                                  },
                                  Kr = () => {
                                    tr || (tr = requestAnimationFrame(pr))
                                  };
                                return pr(), Lr.addEventListener("scroll", Kr, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(tr), Lr.removeEventListener("scroll", Kr)
                                }
                              }), [rr, Lr]), tr
                            }(cr, Zr), Hr = "" === sr && Sr.hash ? function(rr) {
                              const Lr = (0, lr.u)(rr);
                              if (Ar(Pr("welcome"), Lr)) return null;
                              const tr = Object.hasOwn(Ir, Lr) ? Ir[Lr] : null;
                              if (tr) return {
                                page: Pr(tr.pageId),
                                anchor: tr.anchor
                              };
                              const pr = Pr("readme");
                              return Ar(pr, Lr) ? {
                                page: pr,
                                anchor: Lr
                              } : dr(`#${Lr}`)
                            }(Sr.hash) : null;
                            (0, pr.useEffect)((() => (kr.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              kr.d.set({
                                musicOnFromPage: !0
                              }), Zp()
                            })), []), (0, pr.useEffect)((() => {
                              const rr = rr => {
                                const Lr = rr.target;
                                if (Lr.closest(".DocsTextDialog")) return;
                                const tr = Lr.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(Lr.tagName);
                                "k" === rr.key && (rr.metaKey || rr.ctrlKey) || "/" === rr.key && !tr ? (rr.preventDefault(), gr(!0)) : "Escape" === rr.key && xr(!1)
                              };
                              return window.addEventListener("keydown", rr), () => {
                                window.removeEventListener("keydown", rr)
                              }
                            }), []);
                            const Er = (0, pr.useRef)(null);
                            (0, pr.useLayoutEffect)((() => {
                              var rr, Lr;
                              if (!Zr) return;
                              const tr = Er.current === Sr.pathname;
                              Er.current = Sr.pathname;
                              const pr = (0, lr.u)(Sr.hash),
                                sr = pr ? document.getElementById(pr) : null;
                              if (null === (rr = Zr.querySelector(".DocsTargeted")) || void 0 === rr || rr.classList.remove("DocsTargeted"), null === sr || void 0 === sr || null === (Lr = sr.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === Lr || Lr.classList.add("DocsTargeted"), sr) {
                                var Kr;
                                const rr = sr.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Kr = sr.closest(".DocsChangelogEntry")) && void 0 !== Kr ? Kr : sr).scrollIntoView({
                                  block: rr ? "center" : "start",
                                  behavior: tr ? "smooth" : "auto"
                                })
                              } else tr || Zr.scrollTo({
                                top: 0
                              })
                            }), [Zr, Sr.pathname, Sr.hash, Sr.key]);
                            const Yr = (0, pr.useCallback)((() => {
                                xr(!1)
                              }), []),
                              Fr = (0, pr.useCallback)((rr => {
                                Rr({
                                  hash: rr
                                })
                              }), [Rr]);
                            if (Hr) return (0, Br.jsx)(br.c, {
                              replace: !0,
                              to: Xr(Lr, Hr.page, Hr.anchor)
                            });
                            if (!Nr) return (0, Br.jsx)(br.c, {
                              replace: !0,
                              to: Lr
                            });
                            const ir = tr ? "div" : "main";
                            return (0, Br.jsx)(BL.Provider, {
                              value: Lr,
                              children: (0, Br.jsx)(aL.Provider, {
                                value: Zr,
                                children: (0, Br.jsxs)("div", {
                                  ref: vr,
                                  className: Kr()("DocsSite", {
                                    Embedded: tr,
                                    NavOpen: wr
                                  }),
                                  "data-theme": qr,
                                  children: [(0, Br.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Br.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": wr ? "Close menu" : "Open menu",
                                      "aria-expanded": wr,
                                      onClick: () => {
                                        xr(!wr)
                                      },
                                      children: (0, Br.jsx)(er, {
                                        name: wr ? "cross" : "menu"
                                      })
                                    }), (0, Br.jsxs)(Cr.c, {
                                      to: Lr,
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
                                        gr(!0)
                                      },
                                      children: [(0, Br.jsx)(er, {
                                        name: "magnifying-glass"
                                      }), (0, Br.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Br.jsxs)("kbd", {
                                        children: [rC ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Br.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Br.jsxs)("a", {
                                        href: zK,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Br.jsx)(er, {
                                          name: "discord"
                                        }), (0, Br.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, Br.jsxs)("a", {
                                        href: VK,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Br.jsx)(er, {
                                          name: "external-link"
                                        }), (0, Br.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !tr && (0, Br.jsxs)(Cr.c, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Br.jsx)(er, {
                                          name: "play"
                                        }), (0, Br.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Br.jsx)(QK, {
                                        theme: qr,
                                        onChange: ar
                                      })]
                                    })]
                                  }), (0, Br.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Br.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Br.jsx)(LC, {
                                        basePath: Lr,
                                        activePageId: Nr.id,
                                        onNavigate: Yr
                                      })
                                    }), (0, Br.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: Yr
                                    }), (0, Br.jsxs)(ir, {
                                      className: "DocsMain",
                                      children: [(0, Br.jsx)(uK, {
                                        page: Nr,
                                        onTocChange: fr
                                      }, Nr.id), (0, Br.jsx)(tC, {
                                        basePath: Lr,
                                        pageId: Nr.id
                                      })]
                                    }), (0, Br.jsx)("aside", {
                                      className: Kr()("DocsToc", {
                                        Timeline: "changelog" === Nr.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Br.jsx)(FK, {
                                        isChangelog: "changelog" === Nr.layout,
                                        toc: cr,
                                        activeAnchor: ur,
                                        onNavigate: Fr
                                      })
                                    })]
                                  }), (0, Br.jsx)(MK, {}), jr && (0, Br.jsx)(IK, {
                                    basePath: Lr,
                                    onClose: () => {
                                      gr(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 6111: (rr, Lr, tr) => {
                          tr.d(Lr, {
                            d: () => br
                          });
                          var pr = tr(72),
                            sr = tr(375),
                            Kr = tr(2227),
                            Cr = tr(1423);

                          function br(rr) {
                            let {
                              text: Lr
                            } = rr;
                            const tr = [];
                            let br = "";
                            return (0, sr._b)(Lr).forEach(((rr, Lr) => {
                              if ("string" === typeof rr || !(0, Kr.d)(rr.icon)) return void(br += "string" === typeof rr ? rr : rr.icon);
                              const sr = Math.max(0, br.trimEnd().search(/\S{1,12}$/));
                              tr.push((0, Cr.jsxs)(pr.Fragment, {
                                children: [br.slice(0, sr), (0, Cr.jsxs)("span", {
                                  className: "InlineIconTextGlue",
                                  children: [br.slice(sr), (0, Cr.jsx)("span", {
                                    className: "InlineIconTextIcon",
                                    role: "img",
                                    "aria-label": rr.icon,
                                    children: (0, Cr.jsx)(Kr.b, {
                                      itemName: rr.icon,
                                      amount: 0
                                    })
                                  })]
                                })]
                              }, Lr)), br = ""
                            })), tr.push(br), (0, Cr.jsx)(Cr.Fragment, {
                              children: tr
                            })
                          }
                        }, 6045: (rr, Lr, tr) => {
                          tr.d(Lr, {
                            d: () => wr,
                            c: () => vr
                          });
                          var pr = tr(72),
                            sr = tr(1669),
                            Kr = tr(6049),
                            Cr = tr(2207),
                            br = tr(6055),
                            kr = tr(1423);
                          const Sr = (0, pr.memo)((function(rr) {
                            let {
                              initialParameters: Lr
                            } = rr;
                            const tr = (0, pr.useRef)(null),
                              sr = (0, pr.useRef)(null),
                              Kr = (0, pr.useRef)(0),
                              Sr = (0, pr.useRef)(null),
                              Rr = Lr.description,
                              Nr = Lr.Yp,
                              {
                                scale: yr,
                                rotation: qr
                              } = null !== Lr && void 0 !== Lr ? Lr : {},
                              Br = (0, br.g)();
                            return (0, pr.useEffect)((() => {
                              const rr = Br.onFrame((() => {
                                const rr = Br.getState();
                                if (!rr.isActive || !tr.current || !sr.current) return;
                                const Lr = rr.state;
                                if (tr.current.value = Lr.progress, Lr.clickCount > Kr.current) {
                                  Kr.current = Lr.clickCount;
                                  const rr = sr.current;
                                  rr.classList.add("pulse"), Sr.current = setTimeout((() => {
                                    rr.classList.remove("pulse")
                                  }), 100)
                                }
                              }));
                              return () => {
                                clearTimeout(Sr.current), rr()
                              }
                            }), [Br]), (0, kr.jsx)(kr.Fragment, {
                              children: (0, kr.jsxs)("div", {
                                className: "QTEProgressBarWrapper",
                                style: {
                                  ...null !== yr && {
                                    "--scale": yr
                                  },
                                  ...null !== qr && {
                                    "--rotation": `${qr}deg`
                                  }
                                },
                                children: [(0, kr.jsx)("progress", {
                                  id: "catch",
                                  max: 100,
                                  className: "QTEProgressBar",
                                  ref: tr
                                }), (0, kr.jsx)("span", {
                                  className: "QTEProgressBarInteractionIndicator",
                                  ref: sr,
                                  children: (0, kr.jsx)(Cr.c, {
                                    text: [{
                                      icon: Nr
                                    }]
                                  })
                                }), (0, kr.jsx)("div", {
                                  className: "QTEProgressBarDescription",
                                  children: (0, kr.jsx)(Cr.c, {
                                    text: Rr
                                  })
                                })]
                              })
                            })
                          }));
                          var Rr = tr(1218),
                            Nr = tr.n(Rr);
                          const yr = 2 * Math.PI * 90,
                            qr = (0, pr.memo)((function(rr) {
                              let {
                                initialParameters: Lr
                              } = rr;
                              const tr = (0, pr.useRef)(null),
                                sr = (0, pr.useRef)(null),
                                Kr = (0, pr.useRef)(null),
                                Sr = Lr.label,
                                Rr = Lr.icon,
                                qr = Lr.Dp,
                                {
                                  scale: Br,
                                  rotation: ar,
                                  Tp: er
                                } = null !== Lr && void 0 !== Lr ? Lr : {},
                                Zr = (0, br.g)();
                              return (0, pr.useEffect)((() => {
                                const rr = Zr.onFrame((() => {
                                  var rr, Lr;
                                  const pr = Zr.getState();
                                  if (!pr.isActive || !sr.current) return;
                                  const Cr = pr.state,
                                    br = null !== (rr = Cr.timeRemaining) && void 0 !== rr ? rr : 0,
                                    kr = null !== (Lr = Cr.np) && void 0 !== Lr ? Lr : 1,
                                    Sr = yr * (1 - br / kr);
                                  sr.current.style.strokeDashoffset = `${Sr}`, tr.current && (tr.current.style.opacity = br > 0 ? "1" : "0"), Kr.current && qr && (Kr.current.textContent = `${(br/1e3).toFixed(1)}s`)
                                }));
                                return () => {
                                  rr()
                                }
                              }), [Zr, qr]), (0, kr.jsxs)("div", {
                                className: "QTETimedClick",
                                ref: tr,
                                style: {
                                  ...null !== Br && {
                                    "--scale": Br
                                  },
                                  ...null !== ar && {
                                    "--rotation": `${ar}deg`
                                  }
                                },
                                children: [(0, kr.jsxs)("div", {
                                  className: "QTETimedClickCircleContainer",
                                  children: [(0, kr.jsxs)("svg", {
                                    className: "QTETimedClickCircularProgress",
                                    viewBox: "0 0 200 200",
                                    children: [(0, kr.jsx)("circle", {
                                      className: "QTETimedClickProgressTrack",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12"
                                    }), (0, kr.jsx)("circle", {
                                      className: "QTETimedClickProgressArc",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      fill: "none",
                                      strokeWidth: "12",
                                      strokeLinecap: "square",
                                      strokeDasharray: yr,
                                      ref: sr
                                    })]
                                  }), (0, kr.jsx)("div", {
                                    className: "QTETimedClickCenterContent",
                                    children: (0, kr.jsx)(Cr.c, {
                                      text: [{
                                        icon: Rr
                                      }],
                                      className: Nr()("QTETimedClickInnerText", {
                                        QTETimedClickBreathe: er
                                      })
                                    })
                                  })]
                                }), (0, kr.jsxs)("div", {
                                  className: "QTETimedClickRightTextContainer",
                                  children: [(0, kr.jsx)(Cr.c, {
                                    text: Sr,
                                    className: "QTETimedClickLabelText"
                                  }), qr && (0, kr.jsx)("span", {
                                    className: "QTETimedClickTimeText",
                                    ref: Kr
                                  })]
                                })]
                              })
                            })),
                            Br = (0, pr.memo)((function(rr) {
                              let {
                                initialParameters: Lr
                              } = rr;
                              const tr = (0, pr.useRef)(null),
                                sr = (0, pr.useRef)(null),
                                Kr = (0, pr.useRef)(null),
                                Sr = (0, pr.useRef)(!1),
                                Rr = Lr.description,
                                Nr = null === Lr || void 0 === Lr ? void 0 : Lr.icon,
                                yr = (0, br.g)();
                              return (0, pr.useEffect)((() => {
                                const rr = yr.onFrame((() => {
                                  const rr = yr.getState();
                                  if (!rr.isActive) return;
                                  const Lr = rr.state;
                                  if (tr.current) {
                                    const rr = 100 * (Lr.catchZonePosition - Lr.Wp / 2);
                                    tr.current.style.left = `${rr}%`, tr.current.style.width = 100 * Lr.Wp + "%", Lr.isCatching !== Sr.current && (Sr.current = Lr.isCatching, Lr.isCatching ? tr.current.classList.add("catching") : tr.current.classList.remove("catching"))
                                  }
                                  sr.current && (sr.current.style.left = 100 * Lr.moverPosition + "%"), Kr.current && (Kr.current.value = Lr.progress)
                                }));
                                return () => {
                                  rr()
                                }
                              }), [yr]), (0, kr.jsxs)("div", {
                                className: "QTEGravityBar",
                                children: [(0, kr.jsx)("div", {
                                  className: "QTEGravityBarDescription",
                                  children: (0, kr.jsx)(Cr.c, {
                                    text: Rr
                                  })
                                }), (0, kr.jsx)("progress", {
                                  max: 100,
                                  className: "QTEGravityBarProgress",
                                  ref: Kr
                                }), (0, kr.jsxs)("div", {
                                  className: "QTEGravityBarTrack",
                                  children: [(0, kr.jsx)("div", {
                                    className: "QTEGravityBarCatchZone",
                                    ref: tr
                                  }), (0, kr.jsx)("div", {
                                    className: "QTEGravityBarMover",
                                    ref: sr,
                                    children: (0, kr.jsx)("span", {
                                      children: Nr && (0, kr.jsx)(Cr.c, {
                                        text: [{
                                          icon: Nr,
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
                          var ar = tr(674);
                          const er = (0, pr.memo)((function(rr) {
                              let {
                                initialParameters: Lr
                              } = rr;
                              const tr = (0, pr.useRef)(null),
                                sr = Lr.label,
                                Kr = Lr.Mp,
                                {
                                  icon: Sr,
                                  scale: Rr,
                                  rotation: Nr
                                } = null !== Lr && void 0 !== Lr ? Lr : {},
                                yr = 100 * (.5 - Kr / 2),
                                qr = 100 * Kr,
                                Br = (0, br.g)();
                              return (0, pr.useEffect)((() => {
                                const rr = Br.onFrame((() => {
                                  const rr = Br.getState();
                                  if (!rr.isActive || !tr.current) return;
                                  const Lr = rr.state;
                                  tr.current.style.left = 100 * Lr.markerPosition + "%"
                                }));
                                return () => {
                                  rr()
                                }
                              }), [Br]), (0, kr.jsxs)("div", {
                                className: "QTEPrecisionBarWrapper",
                                style: {
                                  ...!(0, ar.R)(Rr) && {
                                    "--scale": Rr
                                  },
                                  ...!(0, ar.R)(Nr) && {
                                    "--rotation": `${Nr}deg`
                                  }
                                },
                                children: [Sr && (0, kr.jsx)(Cr.c, {
                                  text: [{
                                    icon: Sr
                                  }],
                                  className: "QTEPrecisionBarIcon"
                                }), (0, kr.jsxs)("div", {
                                  className: "QTEPrecisionBarTrack",
                                  children: [(0, kr.jsx)("div", {
                                    className: "QTEPrecisionBarSuccessZone",
                                    style: {
                                      left: `${yr}%`,
                                      width: `${qr}%`
                                    }
                                  }), (0, kr.jsx)("div", {
                                    className: "QTEPrecisionBarMarker",
                                    ref: tr
                                  })]
                                }), (0, kr.jsx)("div", {
                                  className: "QTEPrecisionBarLabel",
                                  children: (0, kr.jsx)(Cr.c, {
                                    text: sr
                                  })
                                })]
                              })
                            })),
                            Zr = (0, pr.memo)((function(rr) {
                              let {
                                initialParameters: Lr
                              } = rr;
                              const tr = (0, pr.useRef)(null),
                                [sr, Kr] = (0, pr.useState)((() => new Array(Lr.mp).fill("pending"))),
                                [Sr, Rr] = (0, pr.useState)((() => {
                                  const rr = Lr.Vp;
                                  return (0, ar.R)(rr) || rr <= 0 ? [] : new Array(rr).fill("pending")
                                })),
                                Nr = Lr.label,
                                {
                                  icon: yr
                                } = Lr,
                                qr = (0, pr.useRef)(0),
                                Br = (0, pr.useRef)(0),
                                er = (0, pr.useRef)([]),
                                Zr = (0, br.g)();
                              return (0, pr.useEffect)((() => {
                                const rr = Zr.onFrame((() => {
                                  const rr = Zr.getState();
                                  if (!rr.isActive || !tr.current) return;
                                  const Lr = rr.state,
                                    pr = 30 + 60 * Lr.outerCircleProgress;
                                  if (tr.current.setAttribute("r", String(pr)), !0 === Lr.lastClickResult && Lr.successes > qr.current) {
                                    tr.current.classList.remove("QTERhythmClickOuterCircle--miss"), tr.current.classList.add("QTERhythmClickOuterCircle--hit");
                                    const rr = setTimeout((() => {
                                      var rr;
                                      null === (rr = tr.current) || void 0 === rr || rr.classList.remove("QTERhythmClickOuterCircle--hit")
                                    }), 200);
                                    er.current.push(rr)
                                  } else if (!1 === Lr.lastClickResult && Lr.misses > Br.current) {
                                    tr.current.classList.remove("QTERhythmClickOuterCircle--hit"), tr.current.classList.add("QTERhythmClickOuterCircle--miss");
                                    const rr = setTimeout((() => {
                                      var rr;
                                      null === (rr = tr.current) || void 0 === rr || rr.classList.remove("QTERhythmClickOuterCircle--miss")
                                    }), 200);
                                    er.current.push(rr)
                                  }
                                  Lr.successes === qr.current && Lr.misses === Br.current || (qr.current = Lr.successes, Br.current = Lr.misses, Kr((rr => {
                                    const tr = [...rr];
                                    for (let pr = 0; pr < Lr.mp; pr++) tr[pr] = pr < Lr.successes ? "success" : "pending";
                                    return tr
                                  })), Rr((rr => {
                                    if (0 === rr.length) return rr;
                                    const tr = [...rr];
                                    for (let pr = 0; pr < tr.length; pr++) tr[pr] = pr < Lr.misses ? "miss" : "pending";
                                    return tr
                                  })))
                                }));
                                return () => {
                                  rr();
                                  for (const rr of er.current) clearTimeout(rr);
                                  er.current = []
                                }
                              }), [Zr]), (0, kr.jsxs)("div", {
                                className: "QTERhythmClickWrapper",
                                children: [(0, kr.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: sr.map(((rr, Lr) => (0, kr.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("success" === rr ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
                                  }, Lr)))
                                }), (0, kr.jsxs)("div", {
                                  className: "QTERhythmClickCircleContainer",
                                  children: [(0, kr.jsxs)("svg", {
                                    className: "QTERhythmClickSvg",
                                    viewBox: "0 0 200 200",
                                    children: [(0, kr.jsx)("circle", {
                                      className: "QTERhythmClickInnerCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 30
                                    }), (0, kr.jsx)("circle", {
                                      className: "QTERhythmClickOuterCircle",
                                      cx: "100",
                                      cy: "100",
                                      r: 90,
                                      ref: tr
                                    })]
                                  }), yr && (0, kr.jsx)("div", {
                                    className: "QTERhythmClickCenterContent",
                                    children: (0, kr.jsx)(Cr.c, {
                                      text: [{
                                        icon: yr
                                      }],
                                      className: "QTERhythmClickIcon"
                                    })
                                  })]
                                }), Sr.length > 0 && (0, kr.jsx)("div", {
                                  className: "QTERhythmClickProgress",
                                  children: Sr.map(((rr, Lr) => (0, kr.jsx)("div", {
                                    className: "QTERhythmClickDot" + ("miss" === rr ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
                                  }, Lr)))
                                }), (0, kr.jsx)("div", {
                                  className: "QTERhythmClickLabel",
                                  children: (0, kr.jsx)(Cr.c, {
                                    text: Nr
                                  })
                                })]
                              })
                            }));

                          function vr(rr) {
                            let {
                              qte: Lr
                            } = rr;
                            switch (Lr.type) {
                              case "progressBar":
                                return (0, kr.jsx)(Sr, {
                                  initialParameters: Lr.parameters
                                });
                              case "timedClick":
                                return (0, kr.jsx)(qr, {
                                  initialParameters: Lr.parameters
                                });
                              case "gravityBar":
                                return (0, kr.jsx)(Br, {
                                  initialParameters: Lr.parameters
                                });
                              case "precisionBar":
                                return (0, kr.jsx)(er, {
                                  initialParameters: Lr.parameters
                                });
                              case "rhythmClick":
                                return (0, kr.jsx)(Zr, {
                                  initialParameters: Lr.parameters
                                });
                              default:
                                return console.warn("Unknown QTE type"), null
                            }
                          }
                          const wr = (0, pr.memo)((function() {
                            const [rr, Lr] = (0, pr.useState)({
                              type: null,
                              parameters: null,
                              state: null,
                              isActive: !1
                            });
                            return (0, sr.d)("qteStateUpdated", (rr => {
                              Lr(rr)
                            })), (0, Kr.b)(rr.isActive && null !== rr.type), rr.isActive && rr.type ? (0, kr.jsx)("div", {
                              className: "QTE",
                              "data-camera-keeper": "",
                              children: (0, kr.jsx)(vr, {
                                qte: rr
                              })
                            }) : null
                          }))
                        }, 6055: (rr, Lr, tr) => {
                          tr.d(Lr, {
                            c: () => br,
                            g: () => kr
                          });
                          var pr = tr(72),
                            sr = tr(1437),
                            Kr = tr(6062);
                          const Cr = {
                              getState: () => Kr.b.getCurrentState(),
                              onFrame: sr.J
                            },
                            br = (0, pr.createContext)(Cr);

                          function kr() {
                            return (0, pr.useContext)(br)
                          }
                        }, 6049: (rr, Lr, tr) => {
                          tr.d(Lr, {
                            b: () => br
                          });
                          var pr = tr(72);
                          const sr = {
                              open: 0,
                              interrupting: 0
                            },
                            Kr = new Set;

                          function Cr() {
                            for (const rr of Kr) rr()
                          }

                          function br(rr) {
                            let {
                              interrupts: Lr = !1
                            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                            (0, pr.useLayoutEffect)((() => {
                              if (!rr) return;
                              const tr = Lr ? "interrupting" : "open";
                              return sr[tr]++, Cr(), () => {
                                sr[tr]--, Cr()
                              }
                            }), [rr, Lr])
                          }
                        }, 6116: (rr, Lr, tr) => {
                          tr.d(Lr, {
                            c: () => Dr,
                            g: () => nr
                          });
                          var pr = tr(6122),
                            sr = tr(375);
                          const Kr = 120,
                            Cr = 260,
                            br = 1.15,
                            kr = 1.2,
                            Sr = 2,
                            Rr = 1.08,
                            Nr = .8,
                            yr = .95,
                            qr = 8,
                            Br = "[\"')\\]\u300d\u300f\uff09]*",
                            ar = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Br}$`),
                            er = new RegExp(`[?\uff1f]${Br}$`),
                            Zr = new RegExp(`[!\uff01]${Br}$`),
                            vr = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
                            wr = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
                            xr = new RegExp(`[${wr}]`),
                            jr = new RegExp(`[${wr}]|[^${wr}]+`, "g"),
                            gr = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

                          function cr(rr) {
                            let Lr = 2166136261;
                            for (let tr = 0; tr < rr.length; tr++) Lr ^= rr.charCodeAt(tr), Lr = Math.imul(Lr, 16777619);
                            return (Lr >>> 0) / 4294967295 * 2 - 1
                          }

                          function lr(rr) {
                            var Lr;
                            if (xr.test(rr)) return 1;
                            const tr = rr.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
                              pr = tr.replace(/[^0-9]/g, "");
                            if (pr.length > 0 && !/\p{L}/u.test(tr)) return Math.min(pr.length, 4);
                            const sr = null !== (Lr = tr.match(gr)) && void 0 !== Lr ? Lr : [];
                            if (0 === sr.length) {
                              var Kr, Cr;
                              const rr = null !== (Kr = null === (Cr = tr.match(/\p{L}/gu)) || void 0 === Cr ? void 0 : Cr.length) && void 0 !== Kr ? Kr : 0;
                              return 0 === rr ? 0 : Math.min(Math.max(1, Math.round(rr / 2.5)), qr)
                            }
                            const br = tr.replace(/[^\p{L}]/gu, ""),
                              kr = sr.length > 1 && "e" === sr.at(-1) && br.endsWith("e") && !br.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(rr.replace(/[^\p{L}]/gu, ""));
                            return Math.min(sr.length - (kr ? 1 : 0), qr)
                          }

                          function fr(rr) {
                            return rr.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
                          }

                          function ur(rr) {
                            const Lr = rr.replace(/[^\p{L}]/gu, "");
                            return Lr.length >= 2 && Lr === Lr.toUpperCase() && Lr !== Lr.toLowerCase()
                          }

                          function Hr(rr, Lr) {
                            var tr;
                            const qr = Lr && (0, pr.k)(Lr),
                              Br = null !== (tr = null === qr || void 0 === qr ? void 0 : qr.syllableMs) && void 0 !== tr ? tr : pr.b,
                              wr = function(rr) {
                                const Lr = [];
                                for (const pr of (0, sr._b)(rr))
                                  if ("string" === typeof pr)
                                    for (const rr of pr.split(/(\s+)/)) {
                                      if ("" === rr) continue;
                                      if (/^\s+$/.test(rr)) {
                                        Lr.push({
                                          kind: "space",
                                          text: rr
                                        });
                                        continue
                                      }
                                      if (!xr.test(rr)) {
                                        Lr.push({
                                          kind: "word",
                                          text: rr,
                                          delayMs: 0
                                        });
                                        continue
                                      }
                                      let pr = !0;
                                      for (const sr of null !== (tr = rr.match(jr)) && void 0 !== tr ? tr : []) {
                                        var tr;
                                        const rr = Lr.at(-1);
                                        pr || "word" !== (null === rr || void 0 === rr ? void 0 : rr.kind) || xr.test(sr) || /[\p{L}\p{N}]/u.test(sr) ? (pr || Lr.push({
                                          kind: "space",
                                          text: "\u200b"
                                        }), Lr.push({
                                          kind: "word",
                                          text: sr,
                                          delayMs: 0
                                        }), pr = !1) : rr.text += sr
                                      }
                                    } else Lr.push({
                                      kind: "icon",
                                      text: pr.icon,
                                      delayMs: 0
                                    });
                                return Lr
                              }(rr),
                              gr = [];
                            let Hr = [];
                            for (const pr of wr) "space" !== pr.kind && (Hr.push(pr), ar.test(pr.text) && (gr.push(Hr), Hr = []));
                            gr.push(Hr);
                            const Er = [];
                            let Yr = 0;
                            for (const pr of gr) {
                              var Fr, ir;
                              const rr = null !== (Fr = null === (ir = pr.at(-1)) || void 0 === ir ? void 0 : ir.text) && void 0 !== Fr ? Fr : "",
                                Lr = er.test(rr),
                                tr = Zr.test(rr),
                                sr = pr.map((rr => "word" === rr.kind ? lr(rr.text) : 1)),
                                wr = sr.findLastIndex((rr => rr > 0));
                              for (const [er, Zr] of pr.entries()) {
                                const rr = "word" === Zr.kind,
                                  pr = sr[er];
                                Zr.delayMs = Yr;
                                for (let sr = 0; qr && sr < pr; sr++) {
                                  const {
                                    intonation: Kr
                                  } = qr;
                                  let Cr = wr > 0 ? -Kr.declineSemitones * (er / wr) : 0;
                                  Cr += cr(`${fr(Zr.text)}|${sr}`) * Kr.variationSemitones;
                                  const ar = Math.min(1, Kr.variationSemitones);
                                  let vr = qr.glideSemitones,
                                    xr = 1;
                                  tr && (Cr += Kr.exclaimLiftSemitones, xr *= br), Lr && er === wr && (Cr += Kr.questionRiseSemitones * (pr > 1 ? .5 + .5 * sr / (pr - 1) : 1), sr === pr - 1 && (vr = Math.abs(vr) + Kr.questionRiseSemitones / 2)), rr && ur(Zr.text) && (Cr += Sr * ar, xr *= kr), pr > 1 && 0 === sr && (Cr += Nr * ar, xr *= Rr), Er.push({
                                    atMs: Yr + sr * Br,
                                    semitones: Cr,
                                    glideSemitones: vr,
                                    durationMs: sr < pr - 1 ? Math.min(qr.durationMs, Br * yr) : qr.durationMs,
                                    level: xr
                                  })
                                }
                                Yr += pr * Br + (ar.test(Zr.text) ? Cr : vr.test(Zr.text) ? Kr : 0)
                              }
                            }
                            return {
                              pieces: wr.map((rr => "space" === rr.kind ? rr : "icon" === rr.kind ? {
                                kind: "icon",
                                icon: rr.text,
                                delayMs: rr.delayMs
                              } : {
                                kind: "word",
                                text: rr.text,
                                delayMs: rr.delayMs
                              })),
                              blips: Er
                            }
                          }
                          var Er = tr(1317),
                            Yr = tr(1389),
                            Fr = tr(2246);

                          function ir(rr) {
                            if ("string" === typeof rr) return rr;
                            const Lr = Yr.d.get().getCurrentLanguageCode();
                            return (0, Er.q)(Lr, rr.translationKey, (0, Er.n)(rr.params, Fr.e.shown))
                          }

                          function nr(rr) {
                            const Lr = void 0 === rr.voice ? null : (0, pr.o)(rr.voice),
                              tr = Lr && (0, pr.k)(Lr);
                            return {
                              plan: Hr(ir(rr.line), tr),
                              synth: tr
                            }
                          }

                          function Dr(rr) {
                            const Lr = [];
                            let tr = [];
                            for (const [sr, Kr] of rr.entries()) {
                              var pr;
                              "space" === Kr.kind && (" " !== Kr.text || "icon" !== (null === (pr = rr[sr + 1]) || void 0 === pr ? void 0 : pr.kind)) ? (tr.length > 0 && Lr.push(tr), Lr.push([Kr]), tr = []) : tr.push(Kr)
                            }
                            return tr.length > 0 && Lr.push(tr), Lr
                          }
                        }, 6131: (rr, Lr, tr) => {
                          tr.d(Lr, {
                            e: () => Rr,
                            i: () => Nr
                          });
                          var pr = tr(6136),
                            sr = tr(26);
                          const Kr = .25,
                            Cr = .85,
                            br = .02,
                            kr = .01;

                          function Sr(rr, Lr, tr, pr, sr, Kr, br) {
                            const {
                              waveform: kr,
                              pitchHz: Sr,
                              attackMs: Rr,
                              releaseMs: Nr,
                              lowpassHz: yr
                            } = tr, qr = sr + pr.durationMs / 1e3, Br = Sr * 2 ** (pr.semitones / 12), ar = rr.createOscillator();
                            ar.type = kr, ar.frequency.setValueAtTime(Br, sr), ar.frequency.exponentialRampToValueAtTime(Br * 2 ** (pr.glideSemitones / 12), qr);
                            const er = sr + Math.min(Rr, pr.durationMs) / 1e3,
                              Zr = rr.createGain();
                            Zr.gain.setValueAtTime(0, sr), Zr.gain.linearRampToValueAtTime(Kr, er), Zr.gain.linearRampToValueAtTime(Kr * Cr, Math.max(er, qr - Nr / 1e3)), Zr.gain.linearRampToValueAtTime(0, qr);
                            const vr = [ar];
                            if (null !== yr) {
                              const Lr = rr.createBiquadFilter();
                              Lr.type = "lowpass", Lr.frequency.value = yr, vr.push(Lr)
                            }
                            vr.push(Zr, Lr);
                            for (let Cr = 1; Cr < vr.length; Cr++) vr[Cr - 1].connect(vr[Cr]);
                            return ar.onended = () => {
                              for (const rr of vr.slice(0, -1)) rr.disconnect();
                              br()
                            }, ar.start(sr), ar.stop(qr), ar
                          }

                          function Rr(rr, Lr, tr, pr, sr, Cr) {
                            if (0 === pr.length) return Cr(), () => {};
                            const Rr = Kr * tr.volume * sr,
                              Nr = rr.createGain();
                            Nr.connect(Lr);
                            const yr = rr.currentTime + br,
                              qr = new Set;
                            for (const Kr of pr) {
                              const Lr = Sr(rr, Nr, tr, Kr, yr + Kr.atMs / 1e3, Rr * Kr.level, (() => {
                                qr.delete(Lr), 0 === qr.size && (Nr.disconnect(), Cr())
                              }));
                              qr.add(Lr)
                            }
                            return () => {
                              const Lr = rr.currentTime;
                              Nr.gain.setTargetAtTime(0, Lr, kr);
                              for (const rr of qr) try {
                                rr.stop(Lr + 5 * kr)
                              } catch {}
                            }
                          }

                          function Nr(rr, Lr) {
                            var tr;
                            const Kr = pr.Howler.ctx,
                              Cr = pr.Howler.masterGain;
                            if (!Kr || !Cr || !sr.d.get("soundOnFromAd")) return () => {};
                            const br = pr.Howler;
                            return null === (tr = br._autoResume) || void 0 === tr || tr.call(br), Rr(Kr, Cr, rr, Lr, sr.d.get("soundVolume"), (() => {
                              var rr;
                              null === (rr = br._autoSuspend) || void 0 === rr || rr.call(br)
                            }))
                          }
                        }, 6100: (rr, Lr, tr) => {
                          tr.d(Lr, {
                            c: () => br,
                            f: () => sr,
                            i: () => kr,
                            l: () => Cr,
                            m: () => Kr
                          });
                          var pr = tr(6098);
                          const sr = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Kr = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            Cr = `${pr.m} lists every page of the Bloxd Code API docs.`;

                          function br(rr, Lr) {
                            return `${rr.url}${encodeURIComponent(Lr.toWellFormed())}`
                          }

                          function kr(rr) {
                            const Lr = br(sr, rr);
                            return Lr.length <= 3e4 ? {
                              url: Lr,
                              sendsPrompt: !0
                            } : {
                              url: new URL(sr.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 6136: (rr, Lr, tr) => {
                          tr.r(Lr), tr.d(Lr, {
                            Howl: () => sr.Howl,
                            Howler: () => sr.Howler,
                            musicOutput: () => wr,
                            readyAudioContext: () => xr,
                            whenAudioOutput: () => ar
                          });
                          var pr, sr = tr(6143),
                            Kr = tr(5004),
                            Cr = tr(5838);
                          const br = sr.Howler;

                          function kr() {
                            var rr, Lr;
                            if (br.ctx || !br.usingWebAudio || "undefined" === typeof AudioContext || !(0, Cr.g)()) return;
                            const tr = navigator.audioSession;
                            let pr;
                            "auto" === (null === tr || void 0 === tr ? void 0 : tr.type) && (tr.type = "ambient");
                            try {
                              pr = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const sr = pr.createGain();
                            sr.gain.setValueAtTime(br._muted ? 0 : null !== (rr = br._volume) && void 0 !== rr ? rr : 1, pr.currentTime), sr.connect(pr.destination), br.ctx = pr, br.masterGain = sr, null === (Lr = br._setup) || void 0 === Lr || Lr.call(br)
                          }
                          br._mobileUnloaded = !0;
                          const Sr = br.volume.bind(sr.Howler);
                          br.volume = function() {
                            return kr(), Sr(...arguments)
                          };
                          const Rr = br.mute.bind(sr.Howler);
                          br.mute = rr => (kr(), Rr(rr));
                          const Nr = sr.Howl.prototype,
                            yr = Nr.init;
                          Nr.init = function(rr) {
                            return kr(), yr.call(this, rr)
                          };
                          let qr = [];
                          const Br = br._setup;

                          function ar(rr) {
                            br.ctx && br.masterGain ? rr() : qr.push(rr)
                          }

                          function er() {
                            for (; br._html5AudioPool.length < br.html5PoolSize;) {
                              const rr = new Audio;
                              rr._unlocked = !0, br._releaseHtml5Audio(rr)
                            }
                            for (const Lr of br._howls)
                              if (!Lr._webAudio)
                                for (const tr of Lr._getSoundIds()) {
                                  var rr;
                                  const pr = null === (rr = Lr._soundById(tr)) || void 0 === rr ? void 0 : rr._node;
                                  pr && !pr._unlocked && (pr._unlocked = !0, pr.load())
                                }
                          }
                          br._setup = function() {
                            if (null === Br || void 0 === Br || Br.call(this), br.ctx && br.masterGain && qr.length > 0) {
                              const Lr = qr;
                              qr = [];
                              for (const tr of Lr) try {
                                tr()
                              } catch (rr) {
                                console.error("Audio output waiter failed", rr)
                              }
                            }
                          }, (0, Cr.g)() && (br._unlockAudio = () => {
                            const rr = br.ctx;
                            if (br._audioUnlocked || !rr) return;
                            br.autoUnlock = !1;
                            const Lr = rr.createBuffer(1, 1, 22050);
                            br._scratchBuffer = Lr;
                            const tr = new AbortController;
                            let pr = "afterPaint";
                            const sr = () => {
                                var pr;
                                if (br._audioUnlocked) return;
                                null === (pr = br._autoResume) || void 0 === pr || pr.call(br);
                                const sr = rr.createBufferSource();
                                sr.buffer = Lr, sr.connect(rr.destination), sr.start(0), rr.resume().catch((() => {})), sr.onended = () => {
                                  sr.disconnect(0), br._audioUnlocked = !0, tr.abort();
                                  for (const rr of br._howls) rr._emit("unlock")
                                }
                              },
                              kr = () => {
                                er(), sr()
                              },
                              Sr = Lr => {
                                if (er(), "inTap" === pr) {
                                  if ("running" === rr.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sr()
                                } else "afterPaint" === pr && (pr = "queued", (0, Kr.b)(Lr.timeStamp, (() => {
                                  pr = "inTap", sr()
                                })))
                              };
                            for (const Kr of ["touchstart", "touchend"]) document.addEventListener(Kr, kr, {
                              capture: !0,
                              signal: tr.signal
                            });
                            for (const Kr of Cr.b) document.addEventListener(Kr, Sr, {
                              capture: !0,
                              signal: tr.signal
                            })
                          });
                          let Zr = 0;
                          const vr = null === (pr = br._autoSuspend) || void 0 === pr ? void 0 : pr.bind(sr.Howler);

                          function wr() {
                            xr();
                            const {
                              ctx: rr,
                              masterGain: Lr
                            } = br;
                            return rr && Lr ? {
                              ctx: rr,
                              destination: Lr,
                              holdAwake: rr => {
                                var Lr, tr;
                                (Zr += rr ? 1 : -1, rr) ? null === (Lr = br._autoResume) || void 0 === Lr || Lr.call(br): null === (tr = br._autoSuspend) || void 0 === tr || tr.call(br)
                              },
                              wake: () => {
                                var Lr;
                                "running" !== rr.state && (null === (Lr = br._autoResume) || void 0 === Lr || Lr.call(br), rr.resume().catch((() => {})))
                              }
                            } : null
                          }

                          function xr() {
                            var rr;
                            (br.volume(), br.ctx && br.autoUnlock) && (null === (rr = br._unlockAudio) || void 0 === rr || rr.call(br))
                          }
                          vr && (br._autoSuspend = () => Zr > 0 ? sr.Howler : vr())
                        }, 6036: (rr, Lr, tr) => {
                          tr.d(Lr, {
                            C: () => yr,
                            c: () => pr,
                            f: () => Cr,
                            j: () => er,
                            m: () => ar,
                            q: () => br,
                            u: () => sr,
                            v: () => Kr,
                            w: () => Br,
                            y: () => qr
                          });
                          const pr = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function sr(rr) {
                            try {
                              return decodeURIComponent(rr.slice(1))
                            } catch {
                              return rr.slice(1)
                            }
                          }

                          function Kr(rr) {
                            return rr.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const Cr = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${pr.source}`, "g");

                          function br(rr, Lr) {
                            return 2 === rr.length ? Lr.replace(/^ (.*) $/, "$1") : Lr
                          }

                          function kr(rr) {
                            return "" === rr.trim()
                          }

                          function Sr(rr) {
                            const Lr = [];
                            for (const tr of rr.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Lr.length > 0 && Lr[Lr.length - 1].endsWith("\\") ? Lr[Lr.length - 1] += `|${tr}` : Lr.push(tr);
                            return Lr.map((rr => rr.trim().replaceAll("\\|", "|")))
                          }
                          const Rr = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function Nr(rr) {
                            const Lr = [],
                              tr = [{
                                indent: -1,
                                items: Lr
                              }];
                            let pr = null;
                            for (const sr of rr) {
                              const rr = sr.match(Rr);
                              if (!rr) {
                                pr && (pr.text += ` ${sr.trim()}`);
                                continue
                              }
                              const Lr = rr[1].replace(/\t/g, "  ").length;
                              for (; Lr <= tr[tr.length - 1].indent;) tr.pop();
                              pr = {
                                text: rr[3].trim(),
                                children: []
                              }, tr[tr.length - 1].items.push(pr), tr.push({
                                indent: Lr,
                                items: pr.children
                              })
                            }
                            return Lr
                          }

                          function yr(rr) {
                            const Lr = rr.replace(/\r\n/g, "\n").split("\n"),
                              tr = [];
                            let pr = 0;
                            for (; pr < Lr.length;) {
                              const rr = Lr[pr];
                              if (kr(rr)) {
                                pr++;
                                continue
                              }
                              const sr = rr.match(/^\s*```\s*(\w*)\s*$/);
                              if (sr) {
                                const rr = [];
                                for (pr++; pr < Lr.length && !/^\s*```\s*$/.test(Lr[pr]);) rr.push(Lr[pr]), pr++;
                                pr++, tr.push({
                                  kind: "code",
                                  lang: sr[1] || "text",
                                  code: rr.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const Cr = rr.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (Cr) {
                                const rr = Cr[2].trim();
                                tr.push({
                                  kind: "heading",
                                  level: Cr[1].length,
                                  text: rr,
                                  anchor: Kr(rr)
                                }), pr++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(rr)) {
                                tr.push({
                                  kind: "rule"
                                }), pr++;
                                continue
                              }
                              if (rr.trim().startsWith("|") && pr + 1 < Lr.length && /^\s*\|[\s:|-]+\|\s*$/.test(Lr[pr + 1])) {
                                const sr = Sr(rr),
                                  Kr = [];
                                for (pr += 2; pr < Lr.length && Lr[pr].trim().startsWith("|");) Kr.push(Sr(Lr[pr])), pr++;
                                tr.push({
                                  kind: "table",
                                  header: sr,
                                  rows: Kr
                                });
                                continue
                              }
                              if (rr.startsWith(">")) {
                                const rr = [];
                                for (; pr < Lr.length && Lr[pr].startsWith(">");) rr.push(Lr[pr].replace(/^>\s?/, "")), pr++;
                                tr.push({
                                  kind: "quote",
                                  blocks: yr(rr.join("\n"))
                                });
                                continue
                              }
                              if (Rr.test(rr)) {
                                const sr = [],
                                  Kr = /^\s*\d+\./.test(rr);
                                for (; pr < Lr.length && !kr(Lr[pr]) && (Rr.test(Lr[pr]) || /^\s+\S/.test(Lr[pr]));) sr.push(Lr[pr]), pr++;
                                tr.push({
                                  kind: "list",
                                  ordered: Kr,
                                  items: Nr(sr)
                                });
                                continue
                              }
                              const br = [];
                              for (; pr < Lr.length && !kr(Lr[pr]) && !/^\s*```/.test(Lr[pr]) && !/^#{1,6}\s/.test(Lr[pr]) && !Lr[pr].startsWith(">") && !Rr.test(Lr[pr]) && (!Lr[pr].trim().startsWith("|") || 0 !== br.length);) br.push(Lr[pr].trim()), pr++;
                              0 === br.length && (br.push(Lr[pr].trim()), pr++), tr.push({
                                kind: "paragraph",
                                text: br.join(" ")
                              })
                            }
                            return tr
                          }

                          function qr(rr) {
                            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const tr = yr(rr);
                            let pr = "";
                            const sr = [],
                              Kr = [],
                              Cr = new Map;
                            for (const Sr of tr) {
                              if ("heading" === Sr.kind) {
                                var br;
                                const rr = (null !== (br = Cr.get(Sr.anchor)) && void 0 !== br ? br : 0) + 1;
                                Cr.set(Sr.anchor, rr), rr > 1 && (Sr.anchor = `${Sr.anchor}-${rr}`)
                              }
                              if ("heading" === Sr.kind && 1 === Sr.level && !pr) {
                                pr = Sr.text;
                                continue
                              }
                              if ("heading" === Sr.kind && Sr.level <= Lr) {
                                Kr.push({
                                  heading: Sr,
                                  blocks: []
                                });
                                continue
                              }
                              const rr = Kr.at(-1);
                              rr ? rr.blocks.push(Sr) : sr.push(Sr)
                            }
                            const kr = rr => {
                              for (;
                                "rule" === (null === (Lr = rr.at(-1)) || void 0 === Lr ? void 0 : Lr.kind);) {
                                var Lr;
                                rr.pop()
                              }
                            };
                            kr(sr);
                            for (const Sr of Kr) kr(Sr.blocks);
                            return {
                              title: pr,
                              intro: sr,
                              sections: Kr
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

                          function ar(rr) {
                            return rr.flatMap((rr => "code" === rr.kind ? [rr] : "quote" === rr.kind ? ar(rr.blocks) : []))
                          }

                          function er(rr) {
                            switch (rr.kind) {
                              case "heading":
                              case "paragraph":
                                return rr.text;
                              case "code":
                                return rr.code;
                              case "table":
                                return [rr.header, ...rr.rows].map((rr => rr.join(" "))).join(" ");
                              case "list": {
                                const Lr = rr => rr.map((rr => `${rr.text} ${Lr(rr.children)}`)).join(" ");
                                return Lr(rr.items)
                              }
                              case "quote":
                                return rr.blocks.map(er).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 6098: (rr, Lr, tr) => {
                          tr.d(Lr, {
                            e: () => sr,
                            i: () => kr,
                            l: () => Kr,
                            m: () => Cr,
                            n: () => br,
                            o: () => er,
                            p: () => Rr,
                            t: () => Nr,
                            w: () => ar,
                            y: () => qr
                          });
                          var pr = tr(1807);
                          const sr = 24e3,
                            Kr = "/docs/llms.txt",
                            Cr = `${pr.b}${Kr}`,
                            br = "/llms.txt",
                            kr = "/docs/llms-full.txt";

                          function Sr(rr) {
                            return rr || "index"
                          }

                          function Rr(rr) {
                            return `/docs/${Sr(rr)}.md`
                          }

                          function Nr(rr, Lr) {
                            return `/docs/${Sr(rr)}/${Lr+1}.md`
                          }
                          const yr = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function qr(rr) {
                            const Lr = yr.exec(rr);
                            return null === Lr ? null : {
                              name: Lr[1],
                              part: void 0 === Lr[2] ? null : Number(Lr[2])
                            }
                          }
                          const Br = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function ar(rr) {
                            const Lr = Br.exec(rr);
                            if (null === Lr) return null;
                            const [, tr = "", pr] = Lr;
                            return void 0 === pr ? Rr(tr) : Nr(tr, Number(pr) - 1)
                          }

                          function er(rr) {
                            return `/docsHtml/${Sr(rr)}.html`
                          }
                        }, 6148: (rr, Lr, tr) => {
                          function pr(rr) {
                            return {
                              notAfter: rr
                            }
                          }
                          tr.d(Lr, {
                            d: () => kr,
                            e: () => Sr,
                            h: () => br,
                            l: () => pr,
                            o: () => sr,
                            q: () => Kr,
                            u: () => Cr,
                            x: () => Rr,
                            z: () => Nr
                          });
                          const sr = pr("\\w$."),
                            Kr = pr("\\w.,");

                          function Cr(rr) {
                            return Lr => kr(Lr, rr)
                          }

                          function br(rr) {
                            return Lr => !rr.test(Lr.input.slice(0, Lr.index))
                          }

                          function kr(rr, Lr) {
                            return rr.index > 0 && new RegExp(`[${Lr}]`).test(rr.input[rr.index - 1])
                          }

                          function Sr(rr, Lr, tr) {
                            return function(rr) {
                              return void 0 !== rr && "function" !== typeof rr
                            }(tr) ? function(rr, Lr, tr) {
                              const pr = Lr.flags.replace(/[gy]/g, ""),
                                sr = new RegExp(`[^${tr}](?:${Lr.source})`, `${pr}g`),
                                Kr = [],
                                Cr = tr => {
                                  const pr = tr.index + tr[0].length;
                                  return ("" === tr[0] ? yr(rr, Lr, pr) : pr) - 1
                                },
                                br = new RegExp(`(?:${Lr.source})`, `${pr}y`).exec(rr);
                              if (br) {
                                if (Kr.push(br), !Lr.global) return Kr;
                                sr.lastIndex = Cr(br)
                              }
                              for (let kr = sr.exec(rr); kr; kr = sr.exec(rr)) {
                                const tr = yr(rr, Lr, kr.index) - kr.index;
                                if (kr[0] = kr[0].slice(tr), kr.index += tr, Kr.push(kr), !Lr.global) break;
                                sr.lastIndex = Cr(kr)
                              }
                              return Kr
                            }(rr, Lr, tr.notAfter) : function(rr, Lr, tr) {
                              const pr = new RegExp(Lr.source, `${Lr.flags.replace(/[gy]/g,"")}g`),
                                sr = [];
                              for (let Kr = pr.exec(rr); Kr; Kr = pr.exec(rr))
                                if (!tr || tr(Kr)) {
                                  if (sr.push(Kr), !Lr.global) break;
                                  "" === Kr[0] && (pr.lastIndex = yr(rr, Lr, pr.lastIndex))
                                } else pr.lastIndex = yr(rr, Lr, Kr.index);
                              return sr
                            }(rr, Lr, tr)
                          }

                          function Rr(rr, Lr, tr, pr) {
                            let sr = "",
                              Kr = 0;
                            for (const Cr of Sr(rr, Lr, tr)) sr += rr.slice(Kr, Cr.index) + pr(Cr), Kr = Cr.index + Cr[0].length;
                            return sr + rr.slice(Kr)
                          }

                          function Nr(rr, Lr, tr) {
                            const pr = [];
                            let sr = 0;
                            for (const Kr of Sr(rr, Lr, tr)) pr.push(rr.slice(sr, Kr.index)), sr = Kr.index + Kr[0].length;
                            return [...pr, rr.slice(sr)]
                          }

                          function yr(rr, Lr, tr) {
                            var pr;
                            return tr + (Lr.unicode && (null !== (pr = rr.codePointAt(tr)) && void 0 !== pr ? pr : 0) > 65535 ? 2 : 1)
                          }
                        }, 6122: (rr, Lr, tr) => {
                          tr.d(Lr, {
                            b: () => sr,
                            f: () => pr,
                            j: () => Kr,
                            k: () => kr,
                            o: () => Cr
                          });
                          const pr = ["sine", "triangle", "square", "sawtooth"],
                            sr = 55,
                            Kr = {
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

                          function Cr(rr) {
                            return "string" !== typeof rr ? rr : Object.hasOwn(Kr, rr) ? Kr[rr] : null
                          }

                          function br(rr, Lr, tr) {
                            return Math.min(tr, Math.max(Lr, rr))
                          }

                          function kr(rr) {
                            const Lr = br(rr.durationMs, 10, 500),
                              tr = br(rr.attackMs, 0, Lr),
                              {
                                intonation: sr
                              } = rr;
                            return {
                              waveform: pr.includes(rr.waveform) ? rr.waveform : "sine",
                              pitchHz: br(rr.pitchHz, 20, 4e3),
                              glideSemitones: br(rr.glideSemitones, -24, 24),
                              durationMs: Lr,
                              attackMs: tr,
                              releaseMs: br(rr.releaseMs, 0, Lr - tr),
                              lowpassHz: null === rr.lowpassHz ? null : br(rr.lowpassHz, 20, 2e4),
                              volume: br(rr.volume, 0, 2),
                              intonation: {
                                variationSemitones: br(sr.variationSemitones, 0, 6),
                                declineSemitones: br(sr.declineSemitones, 0, 12),
                                questionRiseSemitones: br(sr.questionRiseSemitones, 0, 12),
                                exclaimLiftSemitones: br(sr.exclaimLiftSemitones, 0, 12)
                              },
                              syllableMs: br(rr.syllableMs, 25, 200)
                            }
                          }
                        }
                      }; Object.freeze(modules);
                      for (const rr in modules) Object.freeze(modules[rr]);