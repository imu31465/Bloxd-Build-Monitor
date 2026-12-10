export const id = 109;
export const ids = [109, 127];
export const modules = {
    6889: (ff, tf, If) => {
        If.r(tf), If.d(tf, {
          default: () => tn
        });
        var bf = If(77),
          ef = If(1293),
          Lf = If.n(ef),
          nf = If(1849),
          Ef = If(1853),
          af = If(22),
          df = If(88),
          sf = If(6892),
          Df = If(6896),
          zf = If(6904),
          uf = If(4856),
          Xf = If(1474);
        const of = "/textures/docs/icons";

        function Cf(ff) {
          let {
            name: tf,
            isTinted: If,
            className: bf,
            style: ef
          } = ff;
          const nf = `${of}/${tf}.png`;
          return If ? (0, Xf.jsxs)("span", {
            className: Lf()("DocsPixelIcon", "Tinted", bf),
            "aria-hidden": "true",
            style: ef,
            children: [(0, Xf.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${nf}")`,
                WebkitMaskImage: `url("${nf}")`
              }
            }), (0, Xf.jsx)("img", {
              src: nf,
              alt: ""
            })]
          }) : (0, Xf.jsx)("img", {
            className: Lf()("DocsPixelIcon", bf),
            src: nf,
            alt: "",
            "aria-hidden": "true",
            style: ef
          })
        }
        const wf = 1500;

        function Uf() {
          const [ff, tf] = (0, bf.useState)(null);
          (0, bf.useEffect)((() => {
            if (null === ff) return;
            const If = setTimeout((() => {
              tf(null)
            }), wf);
            return () => {
              clearTimeout(If)
            }
          }), [ff]);
          return [ff, ff => {
            (0, uf.f)(ff).then((() => {
              tf({
                text: ff,
                failed: !1
              })
            }), (If => {
              console.error("Could not copy to the clipboard", If), tf({
                text: ff,
                failed: !0
              })
            }))
          }]
        }

        function Jf(ff) {
          let {
            text: tf,
            label: If,
            className: bf
          } = ff;
          const [ef, nf] = Uf(), Ef = !1 === (null === ef || void 0 === ef ? void 0 : ef.failed);
          return (0, Xf.jsxs)("button", {
            type: "button",
            className: Lf()("DocsCopyButton", bf, {
              Copied: Ef
            }),
            title: "Copy to clipboard",
            "aria-label": If ? void 0 : `Copy ${tf}`,
            onClick: ff => {
              ff.stopPropagation(), nf(tf)
            },
            children: [(0, Xf.jsx)(Cf, {
              name: Ef ? "check" : "copy"
            }), If && (0, Xf.jsx)("span", {
              children: Ef ? "Copied" : null !== ef && void 0 !== ef && ef.failed ? "Copy failed" : If
            })]
          })
        }
        sf.e.registerLanguage("javascript", Df.c), sf.e.registerLanguage("typescript", zf.c);
        const rf = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript"
          },
          Tf = {
            javascript: "JavaScript",
            typescript: "TypeScript"
          },
          Of = 24;

        function kf(ff) {
          let {
            code: tf,
            lang: If,
            compact: ef = !1
          } = ff;
          const nf = (0, bf.useMemo)((() => function(ff, tf) {
              const If = rf[tf];
              return If ? sf.e.highlight(ff, {
                language: If
              }).value : ff.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(tf, If)), [tf, If]),
            Ef = tf.split("\n").length,
            af = !ef && Ef > Of + 6,
            [df, Df] = (0, bf.useState)(!1),
            zf = rf[If];
          return (0, Xf.jsxs)("div", {
            className: Lf()("DocsCodeBlock", {
              Compact: ef,
              Collapsed: af && !df
            }),
            children: [!ef && (0, Xf.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Xf.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: zf ? Tf[zf] : "Text"
              }), (0, Xf.jsx)(Jf, {
                text: tf,
                label: "Copy"
              })]
            }), (0, Xf.jsx)("pre", {
              children: (0, Xf.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: nf
                }
              })
            }), af && (0, Xf.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": df,
              onClick: () => {
                Df(!df)
              },
              children: [(0, Xf.jsx)(Cf, {
                name: df ? "chevron-up" : "chevron-down"
              }), df ? "Show less" : `Show all ${Ef} lines`]
            })]
          })
        }
        var Kf = If(6922);
        var lf = If(6908);
        const Bf = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function Qf(ff) {
          const tf = new Map;
          let If, bf = [],
            ef = !1;
          const Lf = () => {
            If && tf.set(If.name, If.lines.join("\n").trimEnd())
          };
          for (const nf of ff.split("\n")) {
            const ff = nf.match(Bf);
            ef || nf.startsWith("/*") ? (ef || (Lf(), If = void 0), bf.push(nf), ef = !nf.includes("*/")) : ff ? (Lf(), If = {
              name: ff[1],
              lines: [...bf, nf]
            }, bf = []) : If && (nf.startsWith(" ") || nf.startsWith("\t") || /^[}\])|]/.test(nf)) ? If.lines.push(nf) : If && "" !== nf.trim() && (Lf(), If = void 0)
          }
          return Lf(), tf
        }

        function Yf(ff) {
          return "methods" === ff || "callbacks" === ff || "settings" === ff
        }
        const Af = {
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
              setterSnippet: (ff, tf) => `api.setClientOption(playerId, "${ff}", ${tf})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (ff, tf) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${ff}", ${tf})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (ff, tf) => `api.setMobSetting(mobId, "${ff}", ${tf})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (ff, tf) => `api.setVehicleSetting(vehicleId, "${ff}", ${tf})`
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
          Sf = {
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

        function Vf(ff) {
          return ff.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function jf(ff) {
          let tf = !1;
          return ff.split("\n").map((ff => (ff.startsWith("```") && (tf = !tf), !tf && /^#{3,} /.test(ff) ? ff.slice(1) : ff))).join("\n")
        }

        function Rf(ff) {
          return "readme" === ff ? "getting-started" : Vf(ff)
        }
        const Pf = "## Glossary of Referenced Types";
        const yf = [{
            id: "welcome",
            slug: "",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...lf.e.flatMap((ff => {
            const tf = {
              id: ff.id,
              slug: Rf(ff.id),
              title: ff.title,
              markdown: ff.content,
              ...Af[ff.id]
            };
            if ("readme" === ff.id) return function(ff) {
              const tf = ff.markdown.indexOf(Pf),
                If = ff.markdown.indexOf("\n```", tf),
                bf = ff.markdown.indexOf("\n```", If + 1);
              if (-1 === tf || -1 === If || -1 === bf) throw new Error(`Getting started has no "${Pf}" section with a code block`);
              const ef = ff.markdown.slice(tf + 31, If).trim(),
                Lf = [...Qf(ff.markdown.slice(ff.markdown.indexOf("\n", If + 1) + 1, bf))].map((ff => {
                  let [tf, If] = ff;
                  return `## ${tf}\n\n\`\`\`ts\n${If}\n\`\`\`\n`
                })),
                nf = ff.markdown.slice(ff.markdown.indexOf("\n", bf + 1) + 1);
              return [{
                ...ff,
                markdown: `${ff.markdown.slice(0,tf)}${nf}`
              }, {
                id: "types",
                slug: "types",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${ef}\n\n${Lf.join("\n")}`
              }]
            }(tf);
            if ("howTo" === ff.id) {
              const {
                parent: ff,
                guides: If
              } = function(ff) {
                const [tf, ...If] = ff.markdown.split(/^(?=## )/m), bf = [tf], ef = [];
                for (const nf of If) {
                  var Lf;
                  const tf = nf.indexOf("\n"),
                    If = nf.slice(3, tf).trim(),
                    Ef = nf.slice(tf + 1);
                  if (!Ef.includes("```")) {
                    bf.push(nf);
                    continue
                  }
                  const af = null !== (Lf = Sf[If]) && void 0 !== Lf ? Lf : {
                    icon: "lightbulb",
                    summary: `How to use ${If.toLowerCase()} in World Code.`
                  };
                  ef.push({
                    id: `${ff.id}${If.split(/[^A-Za-z0-9]+/).map((ff=>ff.charAt(0).toUpperCase()+ff.slice(1))).join("")}`,
                    slug: `${ff.slug}-${Vf(If)}`,
                    title: If,
                    layout: "article",
                    sourceAnchor: (0, Kf.t)(If),
                    markdown: `# ${If}\n\n${jf(Ef)}`,
                    ...af
                  })
                }
                return {
                  parent: {
                    ...ff,
                    markdown: bf.join(""),
                    childPageIds: ef.map((ff => ff.id))
                  },
                  guides: ef
                }
              }(tf);
              return [ff, ...If]
            }
            return [tf]
          }))],
          mf = [{
            title: "Get started",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            pageIds: ["howTo", ...yf.filter((ff => void 0 !== ff.sourceAnchor)).map((ff => ff.id))]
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

        function hf(ff) {
          return yf.find((tf => tf.id === ff))
        }
        const vf = new Map;

        function Nf(ff) {
          let tf = vf.get(ff.id);
          return tf || (tf = (0, Kf.y)(ff.markdown, "changelog" === ff.layout ? 3 : 2), vf.set(ff.id, tf)), tf
        }

        function Gf(ff, tf) {
          return Nf(ff).sections.some((ff => ff.heading.anchor === tf || ff.blocks.some((ff => "heading" === ff.kind && ff.anchor === tf))))
        }

        function Zf(ff) {
          const [tf, ...If] = ff.replace(/^#/, "").split("-"), bf = yf.find((ff => ff.id === tf));
          if (!bf) return null;
          const ef = If.length > 0 ? (0, Kf.t)(If.join("-")) : "";
          for (const nf of null !== (Lf = bf.childPageIds) && void 0 !== Lf ? Lf : []) {
            var Lf;
            const ff = hf(nf);
            if (ff.sourceAnchor === ef) return {
              page: ff,
              anchor: ""
            };
            if (Gf(ff, ef)) return {
              page: ff,
              anchor: ef
            }
          }
          return {
            page: bf,
            anchor: ef
          }
        }
        const xf = {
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

        function Mf(ff, tf) {
          let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const bf = tf.slug ? `${ff}/${tf.slug}` : ff;
          return If ? `${bf}#${If}` : bf
        }
        var Wf = If(6929);
        const qf = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          gf = new Set(["GameApi", "Console", "_TypeOf"]),
          pf = 4;

        function Ff(ff) {
          let tf = ff.length;
          for (; tf > 0 && "" === ff[tf - 1].trim();) tf--;
          return ff.slice(0, tf)
        }

        function Hf(ff) {
          var tf;
          const If = Ff(ff);
          if (null === (tf = If.at(-1)) || void 0 === tf || !tf.trimEnd().endsWith("*/")) return {
            lines: If,
            doc: ""
          };
          const bf = If.findLastIndex((ff => ff.startsWith("/**")));
          return -1 === bf ? {
            lines: If,
            doc: ""
          } : {
            lines: Ff(If.slice(0, bf)),
            doc: If.slice(bf).join("\n")
          }
        }

        function ft(ff) {
          var tf;
          const If = ff.split("\n"),
            bf = If.flatMap(((ff, tf) => qf.test(ff) ? [tf] : []));
          let ef = Hf(If.slice(0, null !== (tf = bf[0]) && void 0 !== tf ? tf : If.length)).doc;
          return bf.map(((ff, tf) => {
            var Lf;
            const nf = Hf(If.slice(ff, null !== (Lf = bf[tf + 1]) && void 0 !== Lf ? Lf : If.length)),
              Ef = {
                name: If[ff].match(qf)[1],
                doc: ef,
                lines: nf.lines
              };
            return ef = nf.doc, Ef
          }))
        }

        function tt(ff) {
          var tf;
          const If = ff.match(/^readonly \[([\s\S]*)\]$/);
          return If ? null !== (tf = If[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== tf ? tf : [] : null
        }

        function It(ff) {
          if (!ff.startsWith("{") || !ff.endsWith("}")) return null;
          const tf = {
              keys: [],
              values: []
            },
            If = ff => {
              const If = ff.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              If && (tf.keys.push(If[1].startsWith('"') ? If[1] : `"${If[1]}"`), tf.values.push(If[2].trim()))
            };
          let bf = 0,
            ef = "";
          for (const Lf of ff.slice(1, -1)) "{[(".includes(Lf) ? bf++ : "}])".includes(Lf) && bf--, ";" === Lf && 0 === bf ? (If(ef), ef = "") : ef += Lf;
          return If(ef), tf
        }

        function bt(ff) {
          return ff.length > pf ? `\n\t| ${ff.join("\n\t| ")}` : ff.join(" | ")
        }

        function et(ff, tf) {
          const If = function(ff, tf) {
            return ff.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((ff, If) => {
              var bf;
              const ef = null === (bf = tf.get(If)) || void 0 === bf ? void 0 : bf.object;
              return ef ? bt(ef.values) : ff
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((ff, If) => {
              var bf, ef;
              const Lf = null === (bf = tf.get(If)) || void 0 === bf || null === (ef = bf.object) || void 0 === ef ? void 0 : ef.values.map(tt);
              return null !== Lf && void 0 !== Lf && Lf.every((ff => null !== ff)) ? bt([...new Set(Lf.flat())]) : ff
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((ff, If) => {
              var bf;
              const ef = null === (bf = tf.get(If)) || void 0 === bf ? void 0 : bf.members;
              return ef ? bt(ef) : ff
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((ff, If) => {
              var bf;
              const ef = null === (bf = tf.get(If)) || void 0 === bf ? void 0 : bf.object;
              return ef ? bt(ef.keys) : ff
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((ff, If) => {
              var bf, ef;
              return null !== (bf = null === (ef = tf.get(If)) || void 0 === ef ? void 0 : ef.text) && void 0 !== bf ? bf : ff
            }))
          }(ff.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), tf);
          return [ff.doc, If].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function Lt(ff) {
          const tf = ft(ff),
            If = function(ff) {
              const tf = new Map,
                If = ff.find((ff => "_TypeOf" === ff.name));
              let bf = null;
              const ef = () => {
                if (bf) {
                  const ff = bf.lines.join("\n");
                  tf.set(bf.name, {
                    text: ff,
                    members: tt(ff),
                    object: It(ff)
                  })
                }
              };
              for (const Lf of If.lines.slice(1, -1)) {
                const ff = Lf.match(/^\t([\w$]+): (.+)$/);
                ff ? (ef(), bf = {
                  name: ff[1],
                  lines: [ff[2]]
                }) : bf && bf.lines.push(Lf.replace(/^\t/, ""))
              }
              return ef(), tf
            }(tf),
            bf = new Map;
          for (const ef of tf) gf.has(ef.name) || bf.has(ef.name) || bf.set(ef.name, et(ef, If));
          return bf
        }
        let nt, Et, dt;

        function ct() {
          return Et ??= function(ff) {
            const tf = ft(ff).find((ff => "GameApi" === ff.name)),
              If = new Map,
              bf = tf.lines;
            for (let Lf = 0; Lf < bf.length; Lf++) {
              var ef;
              if (!bf[Lf].trimStart().startsWith("/**")) continue;
              const ff = Lf;
              for (; Lf < bf.length && !bf[Lf].includes("*/");) Lf++;
              const tf = null === (ef = bf[Lf + 1]) || void 0 === ef ? void 0 : ef.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!tf) continue;
              let nf = null;
              const Ef = [];
              let af = "description",
                df = !1;
              for (const If of bf.slice(ff, Lf + 1).join("\n").split("\n").map((ff => ff.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const ff = If.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                ff ? (nf = ff[1].trim(), af = "deprecation") : If.startsWith("@") ? (af = "otherTag", df = !0) : "" === If.trim() ? df || (af = "description", Ef.push(If)) : "deprecation" !== af || /^[A-Z]/.test(If.trim()) ? "otherTag" !== af && (af = "description", Ef.push(If)) : nf = `${nf} ${If.trim()}`.trim()
              }
              If.set(tf[1], {
                deprecation: nf,
                description: Ef.join("\n").trim()
              })
            }
            return If
          }(Wf.default), Et
        }

        function st() {
          if (!dt) {
            dt = new Map;
            for (const ff of yf) {
              const tf = (0, Kf.w)(Nf(ff)).flatMap((ff => ff.blocks));
              for (const ff of (0, Kf.j)(tf))
                if ("ts" === ff.lang || "typescript" === ff.lang)
                  for (const [tf, If] of Qf(ff.code)) dt.set(tf, If)
            }
            for (const [ff, tf] of(nt ??= Lt(Wf.default), nt)) dt.has(ff) || dt.set(ff, tf)
          }
          return dt
        }
        const Dt = {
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
        let zt;

        function ut() {
          if (!zt) {
            zt = new Map;
            for (const ff of yf)
              if (Yf(ff.layout))
                for (const tf of Nf(ff).sections) zt.has(tf.heading.text) || zt.set(tf.heading.text, {
                  pageId: ff.id,
                  anchor: tf.heading.anchor
                })
          }
          return zt
        }

        function Xt(ff) {
          const tf = ff.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
          return tf ? ut().get(tf[1]) : void 0
        }
        var ot = If(1468);
        const Ct = (0, bf.createContext)("/docs"),
          wt = (0, bf.createContext)(null),
          Ut = (0, bf.createContext)(!1),
          Jt = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function rt(ff) {
          const tf = ff.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return tf ? tf[1] : null
        }

        function Tt(ff) {
          let {
            colour: tf
          } = ff;
          return (0, Xf.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: tf
            },
            "aria-hidden": "true"
          })
        }

        function Ot(ff) {
          const tf = [];
          let If = 0;
          for (const bf of ff.matchAll(Jt)) tf.push(ff.slice(If, bf.index), (0, Xf.jsx)(Tt, {
            colour: bf[0]
          }), bf[0]), If = bf.index + bf[0].length;
          return tf.push(ff.slice(If)), tf
        }

        function kt(ff) {
          let {
            href: tf,
            children: If
          } = ff;
          const ef = (0, bf.useContext)(Ct);
          if (tf.startsWith("#")) {
            const ff = Zf(tf);
            if (ff) return (0, Xf.jsx)(nf.b, {
              to: Mf(ef, ff.page, ff.anchor),
              children: (0, Xf.jsx)(Ut.Provider, {
                value: !0,
                children: If
              })
            })
          }
          return (0, Xf.jsx)("a", {
            href: tf,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Xf.jsx)(Ut.Provider, {
              value: !0,
              children: If
            })
          })
        }

        function Kt(ff) {
          let {
            code: tf
          } = ff;
          const If = (0, bf.useContext)(Ct);
          if ((0, bf.useContext)(Ut)) return (0, Xf.jsx)("code", {
            className: "DocsInlineCode",
            children: tf
          });
          if (st().has(tf)) return (0, Xf.jsx)(Yt, {
            type: tf
          });
          const ef = Xt(tf);
          if (ef) return (0, Xf.jsx)(nf.b, {
            className: "DocsInlineCode DocsSymbolLink",
            to: Mf(If, hf(ef.pageId), ef.anchor),
            children: tf
          });
          const Lf = rt(tf);
          return (0, Xf.jsxs)("code", {
            className: "DocsInlineCode",
            children: [Lf && (0, Xf.jsx)(Tt, {
              colour: Lf
            }), tf]
          })
        }

        function lt(ff) {
          let {
            text: tf
          } = ff;
          const If = [];
          let ef = 0;
          for (const bf of tf.matchAll(Kf.c)) {
            bf.index > ef && If.push(...Ot(tf.slice(ef, bf.index)));
            const [, ff, Lf, nf, Ef, af] = bf;
            ff ? If.push((0, Xf.jsx)(Kt, {
              code: (0, Kf.m)(ff, Lf)
            })) : nf ? If.push((0, Xf.jsx)("strong", {
              children: (0, Xf.jsx)(lt, {
                text: nf
              })
            })) : If.push((0, Xf.jsx)(kt, {
              href: af,
              children: (0, Xf.jsx)(lt, {
                text: Ef
              })
            })), ef = bf.index + bf[0].length
          }
          return ef < tf.length && If.push(...Ot(tf.slice(ef))), (0, Xf.jsx)(Xf.Fragment, {
            children: If.map(((ff, tf) => (0, Xf.jsx)(bf.Fragment, {
              children: ff
            }, tf)))
          })
        }
        const Bt = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Qt = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function Yt(ff) {
          let {
            type: tf
          } = ff;
          const If = st(),
            ef = [];
          for (const bf of tf.trim().matchAll(Bt)) {
            const [ff, tf, Lf, nf, Ef] = bf;
            tf ? ef.push((0, Xf.jsx)("span", {
              className: "DocsTypeString",
              children: ff
            })) : Lf && If.has(Lf) ? ef.push((0, Xf.jsx)(jt, {
              name: Lf,
              definition: If.get(Lf)
            })) : Lf ? ef.push((0, Xf.jsx)("span", {
              className: Qt.has(Lf) ? "DocsTypeKeyword" : "DocsTypeName",
              children: ff
            })) : nf ? ef.push((0, Xf.jsx)("span", {
              className: "DocsTypeNumber",
              children: ff
            })) : Ef ? ef.push(" ") : ef.push((0, Xf.jsx)("span", {
              className: "DocsTypePunctuation",
              children: ff
            }))
          }
          return (0, Xf.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: ef.map(((ff, tf) => (0, Xf.jsx)(bf.Fragment, {
              children: ff
            }, tf)))
          })
        }
        const At = 480,
          St = 6;
        let Vt = 0;

        function jt(ff) {
          let {
            name: tf,
            definition: If
          } = ff;
          const ef = (0, bf.useContext)(Ct),
            Lf = Dt[tf],
            Ef = (0, bf.useRef)(null),
            af = (0, bf.useRef)(null),
            sf = (0, bf.useRef)(null),
            [Df, zf] = (0, bf.useState)(!1),
            [uf, of] = (0, bf.useState)(null),
            wf = (0, bf.useRef)(),
            Uf = (0, bf.useContext)(wt),
            [Jf] = (0, bf.useState)((() => "DocsTypePopover-" + Vt++)),
            rf = () => {
              clearTimeout(wf.current), zf(!0)
            },
            Tf = () => {
              clearTimeout(wf.current), wf.current = setTimeout((() => {
                zf(!1)
              }), 120)
            };
          return (0, bf.useEffect)((() => {
            if (!Df) return;
            const ff = ff => {
              if ("Escape" === ff.key) {
                var tf, If;
                if (null !== (tf = af.current) && void 0 !== tf && tf.contains(document.activeElement)) null === (If = Ef.current) || void 0 === If || If.focus();
                zf(!1)
              }
            };
            return document.addEventListener("keydown", ff), () => {
              document.removeEventListener("keydown", ff)
            }
          }), [Df]), (0, bf.useEffect)((() => () => {
            clearTimeout(wf.current)
          }), []), (0, bf.useLayoutEffect)((() => {
            if (!Df || !Ef.current || !af.current) return void of (null);
            const ff = Ef.current.getBoundingClientRect(),
              tf = af.current.offsetHeight,
              If = Math.min(At, window.innerWidth - 32),
              bf = Math.min(Math.max(16, ff.left), window.innerWidth - If - 16),
              ef = ff.bottom + St + tf < window.innerHeight;
            of({
              left: bf,
              top: ef ? ff.bottom + St : Math.max(16, ff.top - St - tf)
            })
          }), [Df]), (0, Xf.jsxs)(Xf.Fragment, {
            children: [(0, Xf.jsx)("button", {
              type: "button",
              ref: Ef,
              className: "DocsTypeLink",
              "aria-expanded": Df,
              "aria-describedby": Df ? Jf : void 0,
              onMouseEnter: rf,
              onMouseLeave: Tf,
              onFocus: rf,
              onBlur: Tf,
              onKeyDown: ff => {
                "Tab" === ff.key && !ff.shiftKey && sf.current && (ff.preventDefault(), sf.current.focus())
              },
              onClick: rf,
              children: tf
            }), Df && (0, df.createPortal)((0, Xf.jsxs)("span", {
              ref: af,
              id: Jf,
              className: "DocsTypePopover",
              role: "tooltip",
              style: uf ? {
                left: uf.left,
                top: uf.top,
                maxWidth: At
              } : {
                visibility: "hidden"
              },
              onMouseEnter: rf,
              onMouseLeave: Tf,
              onFocus: rf,
              onBlur: Tf,
              children: [(0, Xf.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Xf.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: tf
                }), Lf && (0, Xf.jsxs)(nf.b, {
                  ref: sf,
                  className: "DocsTypePopoverLink",
                  to: Mf(ef, hf(Lf)),
                  onClick: () => {
                    zf(!1)
                  },
                  onKeyDown: ff => {
                    if ("Tab" === ff.key) {
                      var tf;
                      if (ff.preventDefault(), ff.shiftKey || !Ef.current || ! function(ff, tf) {
                          const If = [...document.querySelectorAll(ot.d)],
                            bf = If.slice(If.indexOf(ff) + 1).find((ff => ff.getClientRects().length > 0 && !(null !== tf && void 0 !== tf && tf.contains(ff))));
                          return null === bf || void 0 === bf || bf.focus(), void 0 !== bf
                        }(Ef.current, af.current)) null === (tf = Ef.current) || void 0 === tf || tf.focus();
                      ff.shiftKey || zf(!1)
                    }
                  },
                  children: [hf(Lf).title, (0, Xf.jsx)(Cf, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Xf.jsx)(kf, {
                lang: "ts",
                code: If,
                compact: !0
              })]
            }), null !== Uf && void 0 !== Uf ? Uf : document.body)]
          })
        }
        var Rt = If(876),
          Pt = If(6937),
          yt = If(6941),
          mt = If(6950);
        const ht = {
          progressBar: {
            Ue: 30,
            Je: .075,
            Te: 5,
            Oe: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            ke: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Be: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            Qe: !0,
            scale: 3,
            rotation: 15,
            Ye: !1
          },
          gravityBar: {
            Ue: 30,
            Se: .25,
            Ve: 3,
            je: .8,
            gravity: 1,
            Re: 1.5,
            Pe: 8,
            ye: 4,
            Oe: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Ne: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Ze: 5,
            xe: 1200,
            ie: .15,
            Me: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var vt = If(440),
          Nt = If(2389);

        function Gt(ff) {
          return ff.startsWith("fa-")
        }
        const Zt = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          xt = {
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

        function it(ff) {
          return "string" === typeof ff ? "text" : "entityName" in ff || "translationKey" in ff ? "other" : (0, vt.Fb)(ff) ? "progressBar" : (0, vt.Cb)(ff) ? "keyBinding" : "icon" in ff ? "icon" : "str" in ff && "string" === typeof ff.str ? "text" : "other"
        }
        const Mt = [{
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
          Wt = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...Mt],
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
                options: Nt.i
              },
              isRequired: !0
            }, ...Mt],
            other: []
          };

        function qt(ff) {
          return "string" === typeof ff ? {
            str: ff
          } : ff
        }

        function gt(ff, tf) {
          let If = qt(ff);
          for (const bf of tf) If = If && "object" === typeof If ? If[bf] : void 0;
          return If
        }

        function pt(ff, tf, If) {
          const bf = (ff, ef) => {
            var Lf;
            const nf = tf[ef],
              Ef = {
                ...ff
              };
            if (ef === tf.length - 1) return void 0 === If ? delete Ef[nf] : Ef[nf] = If, Ef;
            const af = bf(null !== (Lf = ff[nf]) && void 0 !== Lf ? Lf : {}, ef + 1);
            return 0 === Object.keys(af).length ? delete Ef[nf] : Ef[nf] = af, Ef
          };
          return function(ff) {
            const tf = Object.keys(ff);
            return "string" === typeof ff.str && 1 === tf.length ? ff.str : ff
          }(bf(qt(ff), 0))
        }

        function Ft(ff, tf) {
          const If = it(ff),
            bf = Wt[If].find((ff => ff.path.join(".") === tf.join("."))),
            ef = null !== bf && void 0 !== bf && bf.isRequired && "other" !== If ? gt(xt[If], tf) : void 0;
          return pt(ff, tf, ef)
        }

        function Ht(ff) {
          switch (it(ff)) {
            case "text":
              return String(gt(ff, ["str"]));
            case "icon":
              return String(gt(ff, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(gt(ff,["progress"])))}%`;
            case "keyBinding":
              return String(gt(ff, ["action"]));
            case "other":
              return JSON.stringify(ff)
          }
        }
        const fI = /^[A-Za-z_$][\w$]*$/;

        function tI(ff) {
          if (Array.isArray(ff)) return `[${ff.map(tI).join(", ")}]`;
          if (ff && "object" === typeof ff) {
            const tf = Object.entries(ff).map((ff => {
              let [tf, If] = ff;
              return `${fI.test(tf)?tf:JSON.stringify(tf)}: ${tI(If)}`
            }));
            return 0 === tf.length ? "{}" : `{ ${tf.join(", ")} }`
          }
          return JSON.stringify(ff)
        }

        function II(ff) {
          const tf = ff.map(tI),
            If = `[${tf.join(", ")}]`;
          return If.length <= 60 ? If : `[\n${tf.map((ff=>`    ${ff},`)).join("\n")}\n]`
        }
        const bI = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function eI(ff) {
          let tf = "";
          for (let ef = 0; ef < ff.length; ef++) {
            const Lf = ff[ef];
            if ("\\" === Lf) {
              var If;
              const bf = null !== (If = ff[ef + 1]) && void 0 !== If ? If : "";
              tf += "'" === bf ? "'" : Lf + bf, ef++
            } else if ('"' === Lf) tf += '\\"';
            else {
              var bf;
              tf += null !== (bf = bI[Lf]) && void 0 !== bf ? bf : Lf
            }
          }
          return `"${tf}"`
        }

        function LI(ff) {
          if ("string" === typeof ff) return !0;
          if (!ff || "object" !== typeof ff || Array.isArray(ff)) return !1;
          const tf = ff;
          return "ProgressBar" === tf.type ? "number" === typeof tf.progress : "StyledKeyBinding" === tf.type ? Nt.i.includes(tf.action) : "string" === typeof tf.icon || "string" === typeof tf.str || "string" === typeof tf.entityName || "string" === typeof tf.translationKey
        }

        function nI(ff) {
          let tf;
          try {
            tf = function(ff) {
              let tf = "",
                If = "",
                bf = 0;
              const ef = () => {
                tf += If.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), If = ""
              };
              for (; bf < ff.length;) {
                const Lf = ff.slice(bf).search(/["'`]|\/\//);
                if (-1 === Lf) {
                  If += ff.slice(bf);
                  break
                }
                If += ff.slice(bf, bf + Lf);
                const nf = bf + Lf,
                  Ef = ff[nf];
                if ("/" === Ef) {
                  const tf = ff.indexOf("\n", nf);
                  bf = -1 === tf ? ff.length : tf;
                  continue
                }
                if (ef(), "`" === Ef) throw new Error("Use quotes rather than template strings.");
                let af = nf + 1;
                for (; af < ff.length && ff[af] !== Ef;) af += "\\" === ff[af] ? 2 : 1;
                if (af >= ff.length) throw new Error("A string is missing its closing quote.");
                const df = ff.slice(nf + 1, af);
                tf += eI(df), bf = af + 1
              }
              return ef(), JSON.parse(tf)
            }(ff.trim())
          } catch (bf) {
            return {
              parts: null,
              error: bf instanceof SyntaxError ? "This isn't a valid array yet." : bf.message
            }
          }
          if (!Array.isArray(tf)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const If = tf.findIndex((ff => !LI(ff)));
          return -1 !== If ? {
            parts: null,
            error: `Part ${If+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: tf,
            error: null
          }
        }
        const EI = 1 / Rt.d.clientTicksPerSecond,
          aI = 700,
          dI = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          cI = {
            progressBar: ht.progressBar.ke,
            timedClick: ht.timedClick.icon,
            gravityBar: ht.gravityBar.icon,
            precisionBar: ht.precisionBar.icon,
            rhythmClick: ht.rhythmClick.icon
          };

        function sI(ff) {
          let {
            type: tf
          } = ff;
          const [If, ef] = (0, bf.useState)("ready"), [nf, Ef] = (0, bf.useState)(1), [af, df] = (0, bf.useState)(!0), sf = (0, bf.useRef)(null), Df = (0, bf.useRef)(null), zf = (0, bf.useRef)(null), uf = (0, bf.useRef)(new Set), of = (0, bf.useRef)(!1), wf = cI[tf], Uf = (0, bf.useMemo)((() => ({
            getState: () => {
              var ff, tf;
              return null !== (ff = null === (tf = zf.current) || void 0 === tf ? void 0 : tf.getState()) && void 0 !== ff ? ff : dI
            },
            onFrame: ff => (uf.current.add(ff), () => {
              uf.current.delete(ff)
            })
          })), []);
          (0, bf.useEffect)((() => {
            const ff = sf.current,
              tf = Df.current;
            if (!ff || !tf) return;
            const If = new ResizeObserver((() => {
              Ef(ff.clientWidth / Math.max(1, tf.offsetWidth))
            }));
            return If.observe(ff), () => {
              If.disconnect()
            }
          }), []), (0, bf.useEffect)((() => {
            var ff;
            if ("playing" !== If) return;
            let bf = !1;
            const Lf = new mt.f[tf](ht[tf], (ff => {
              bf = !0, df(!1), ef(ff ? "succeeded" : "failed")
            }), (() => {}));
            zf.current = Lf;
            let nf = 0,
              Ef = performance.now(),
              af = requestAnimationFrame((function ff(tf) {
                for (nf += Math.min(.25, (tf - Ef) / 1e3), Ef = tf; nf >= EI && !bf;) nf -= EI, Lf.handleTick(EI);
                for (const If of uf.current) If();
                bf || (af = requestAnimationFrame(ff))
              }));
            return null === (ff = sf.current) || void 0 === ff || ff.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(af), Lf.tearDown(), zf.current = null, of.current = !1
            }
          }), [If, tf]), (0, bf.useEffect)((() => {
            if (af) return;
            const ff = setTimeout((() => {
              df(!0)
            }), aI);
            return () => {
              clearTimeout(ff)
            }
          }), [af]);
          const Jf = ff => {
            var tf;
            "playing" === If && of.current !== ff && (of.current = ff, null === (tf = zf.current) || void 0 === tf || tf.handleMouseInput(ff))
          };
          return (0, Xf.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Xf.jsxs)("div", {
              ref: sf,
              className: Lf()("DocsQteStage", {
                Playing: "playing" === If
              }),
              tabIndex: "playing" === If ? 0 : -1,
              role: "playing" === If ? "button" : void 0,
              "aria-label": "playing" === If ? `${tf} quick time event: click or press Space` : void 0,
              onPointerDown: ff => {
                0 === ff.button && Jf(!0)
              },
              onPointerUp: () => {
                Jf(!1)
              },
              onPointerLeave: () => {
                Jf(!1)
              },
              onPointerCancel: () => {
                Jf(!1)
              },
              onKeyDown: ff => {
                "playing" !== If || " " !== ff.key && "Enter" !== ff.key || (ff.preventDefault(), Jf(!0))
              },
              onKeyUp: ff => {
                "playing" !== If || " " !== ff.key && "Enter" !== ff.key || Jf(!1)
              },
              children: [(0, Xf.jsx)("div", {
                ref: Df,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${nf})`
                },
                children: "playing" === If && (0, Xf.jsx)(yt.d.Provider, {
                  value: Uf,
                  children: (0, Xf.jsx)(Pt.e, {
                    qte: {
                      type: tf,
                      parameters: ht[tf]
                    }
                  })
                })
              }), "playing" !== If && (0, Xf.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== If && (0, Xf.jsxs)("div", {
                  className: Lf()("DocsQteResult", "succeeded" === If ? "Succeeded" : "Failed"),
                  children: [(0, Xf.jsx)(Cf, {
                    name: "succeeded" === If ? "check" : "cross",
                    isTinted: !0
                  }), (0, Xf.jsx)("span", {
                    children: "succeeded" === If ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Xf.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !af,
                  onClick: () => {
                    ef("playing")
                  },
                  children: [(0, Xf.jsx)(Cf, {
                    name: "ready" === If ? "play" : "replay"
                  }), (0, Xf.jsx)("span", {
                    children: "ready" === If ? `Try ${tf}` : "Play again"
                  })]
                })]
              })]
            }), wf && !Gt(wf) && (0, Xf.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Xf.jsx)("code", {
                children: wf
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function DI(ff) {
          let {
            level: tf,
            text: If,
            anchor: bf,
            className: ef
          } = ff;
          const nf = `h${Math.min(tf,6)}`;
          return (0, Xf.jsxs)(nf, {
                id: bf,
                className: Lf()("DocsHeading", ef),
                children: [(0, Xf.jsx)(lt, {
                      text: If
                    }), (0, Xf.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${bf}`,
                        "aria-label": `Link to ${If.replace(/`/g,"")}`,children:"#"})]})}function zI(ff){let{items:tf,ordered:If}=ff;const bf=If?"ol":"ul";return(0,Xf.jsx)(bf,{className:"DocsList",children:tf.map(((ff,tf)=>(0,Xf.jsxs)("li",{children:[(0,Xf.jsx)(lt,{text:ff.text}),ff.children.length>0&&(0,Xf.jsx)(zI,{items:ff.children,ordered:If})]},tf)))})}function uI(ff){const tf=ff[0],If="paragraph"===(null===tf||void 0===tf?void 0:tf.kind)?tf.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(If)?"warning":/^\*\*(tip|prefer)/.test(If)?"tip":"note"}function XI(ff){let{block:tf}=ff;switch(tf.kind){case"heading":return(0,Xf.jsx)(DI,{level:tf.level,text:tf.text,anchor:tf.anchor});case"paragraph":return(0,Xf.jsx)("p",{children:(0,Xf.jsx)(lt,{text:tf.text})});case"code":{const ff="ts"===tf.lang?function(ff){const tf=ff.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return tf&&Object.hasOwn(ht,tf[1])?tf[1]:null}(tf.code):null;return(0,Xf.jsxs)(Xf.Fragment,{children:[(0,Xf.jsx)(kf,{code:tf.code,lang:tf.lang}),ff&&(0,Xf.jsx)(sI,{type:ff})]})}case"table":return(0,Xf.jsx)("div",{className:"DocsTableScroll",children:(0,Xf.jsxs)("table",{className:"DocsTable",children:[(0,Xf.jsx)("thead",{children:(0,Xf.jsx)("tr",{children:tf.header.map(((ff,tf)=>(0,Xf.jsx)("th",{children:(0,Xf.jsx)(lt,{text:ff})},tf)))})}),(0,Xf.jsx)("tbody",{children:tf.rows.map(((ff,tf)=>(0,Xf.jsx)("tr",{children:ff.map(((ff,tf)=>(0,Xf.jsx)("td",{children:(0,Xf.jsx)(lt,{text:ff})},tf)))},tf)))})]})});case"list":return(0,Xf.jsx)(zI,{items:tf.items,ordered:tf.ordered});case"quote":return(0,Xf.jsx)("aside",{className:Lf()("DocsCallout",uI(tf.blocks)),children:(0,Xf.jsx)(oI,{blocks:tf.blocks})});case"rule":return(0,Xf.jsx)("hr",{className:"DocsRule"})}}function oI(ff){let{blocks:tf}=ff;return(0,Xf.jsx)(Xf.Fragment,{children:tf.map(((ff,tf)=>(0,Xf.jsx)(XI,{block:ff},tf)))})}var CI=If(6911),wI=If(6916);function UI(ff){return"blocks"===ff||"items"===ff}const JI=new Map;function rI(ff){let tf=JI.get(ff);return tf||(tf=function(ff){const tf={entries:[],legend:[],notes:[],examples:[]};let If=!1;for(const Lf of ff.split(/\r?\n/).slice(1)){if(Lf.startsWith("#")){const ff=Lf.replace(/^# ?/,""),bf=ff.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);bf?tf.legend.push({code:bf[1],meaning:bf[2],usage:bf[3].trim()}):/^Examples:/.test(ff.trim())?If=!0:If&&ff.trim()?tf.examples.push(ff.trim()):ff.trim()&&!/^\s/.test(ff)&&tf.notes.push(ff.trim());continue}const ff=Lf.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var bf,ef;ff&&tf.entries.push({name:ff[1],variants:null!==(bf=null===(ef=ff[2])||void 0===ef?void 0:ef.split(","))&&void 0!==bf?bf:[]})}return tf}("blocks"===ff?CI:wI),JI.set(ff,tf)),tf}function TI(ff){let{className:tf,value:If,placeholder:bf,label:ef,onChange:Lf,count:nf,children:Ef}=ff;return(0,Xf.jsxs)("div",{className:tf,children:[(0,Xf.jsx)(Cf,{name:"magnifying-glass"}),(0,Xf.jsx)("input",{type:"search",value:If,placeholder:bf,"aria-label":ef,onChange:ff=>{Lf(ff.target.value)}}),Ef,nf&&(0,Xf.jsxs)("span",{className:"DocsFilterCount",children:[nf.visible," of ",nf.total]})]})}var OI=If(1686);function kI(ff){const tf=ff.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return tf?tf[2]:null}function KI(ff){return"paragraph"===ff.kind&&""===ff.text.trim()}function lI(ff){const tf={name:ff.heading.text,description:[],params:[],returns:null};let If="description";for(const ef of ff.blocks)if(!KI(ef))if("heading"===ef.kind&&/^Parameters:?$/.test(ef.text))If="params";else if("heading"===ef.kind&&/^Returns:?$/.test(ef.text))If="returns",tf.returns={type:"",description:[]};else if("params"!==If||"table"!==ef.kind){if("returns"===If&&"paragraph"===ef.kind&&""===tf.returns.type){const ff=kI(ef.text);if(null!==ff){tf.returns.type=ff.replaceAll("\\|","|");continue}}"returns"===If?tf.returns.description.push(ef):tf.description.push(ef)}else for(const[ff,If,Lf]of ef.rows){var bf;tf.params.push({name:ff,type:null!==(bf=kI(If))&&void 0!==bf?bf:If,description:null!==Lf&&void 0!==Lf?Lf:""})}return tf}const BI=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function QI(ff){return ff.filter((ff=>!KI(ff)))}const YI=/^[\w][\w .'&!:()-]*$/,AI=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function SI(ff){var tf;if("code"===ff.kind&&"text"===ff.lang){const tf=ff.code.split("\n").map((ff=>ff.trim())).filter(Boolean);return tf.length>0&&tf.every((ff=>YI.test(ff)))?tf.map((ff=>({name:ff}))):null}return"paragraph"===ff.kind&&AI.test(ff.text.trim())?[...ff.text.matchAll(/`([ ^ `]+)` / g)].flatMap((ff => ff[1].split(/,\s*/).map((ff => ({
                              name: ff.trim()
                            }))))): "table" === ff.kind && null !== (tf = ff.header[0]) && void 0 !== tf && tf.startsWith("Song") ? ff.rows.map((ff => {
                              let [tf, If] = ff;
                              return {
                                name: tf.replace(/`/g, ""),
                                caption: If
                              }
                            })) : null
                          }

                          function VI(ff) {
                            const tf = [];
                            for (const If of ff) {
                              const ff = SI(If),
                                bf = tf.at(-1),
                                ef = "table" === If.kind;
                              ff ? "names" === (null === bf || void 0 === bf ? void 0 : bf.kind) && bf.isSongs === ef ? bf.names.push(...ff) : tf.push({
                                kind: "names",
                                names: ff,
                                isSongs: ef
                              }) : tf.push({
                                kind: "block",
                                block: If
                              })
                            }
                            return tf
                          }
                          const jI = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function RI(ff, tf) {
                            return `${jI[ff]}-${(0,Kf.t)(tf)}`
                          }
                          const PI = new WeakMap;

                          function yI(ff, tf, If) {
                            let bf = PI.get(tf);
                            if (!bf) {
                              bf = new Map;
                              const If = new Set;
                              for (const ef of (0, Kf.w)(tf)) {
                                const tf = VI(QI(ef.blocks)).map((tf => {
                                  if ("block" === tf.kind) return tf;
                                  return {
                                    kind: "names",
                                    names: tf.names.map((tf => {
                                      var bf, Lf;
                                      const nf = RI(ff, tf.name);
                                      let Ef = nf;
                                      for (let ff = 2; If.has(Ef); ff++) Ef = `${nf}-${ff}`;
                                      return If.add(Ef), {
                                        ...tf,
                                        anchor: Ef,
                                        heading: null !== (bf = null === (Lf = ef.heading) || void 0 === Lf ? void 0 : Lf.text) && void 0 !== bf ? bf : ""
                                      }
                                    })),
                                    isSongs: tf.isSongs
                                  }
                                }));
                                bf.set(ef.blocks, tf)
                              }
                              PI.set(tf, bf)
                            }
                            const ef = bf.get(If);
                            if (!ef) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return ef
                          }
                          const mI = "/textures/docs/skinPreviews",
                            hI = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var vI = If(3643),
                            NI = If(3658);

                          function GI(ff) {
                            return Object.hasOwn(vI.f, ff) ? vI.f[ff] : null
                          }
                          const ZI = {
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
                            blendMode: NI.f.Standard
                          };

                          function xI(ff, tf, If) {
                            return tf + (If - tf) * ff()
                          }

                          function iI(ff, tf, If) {
                            return ff + (tf - ff) * If
                          }

                          function MI(ff) {
                            return ff.length > 0 && "timeFraction" in ff[0]
                          }

                          function WI(ff, tf) {
                            if (0 === ff.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!MI(ff.colorGradients)) {
                              const If = ff.colorGradients,
                                {
                                  color: bf
                                } = If[Math.floor(tf() * If.length) % If.length];
                              return [{
                                at: 0,
                                colour: [bf[0] / 255, bf[1] / 255, bf[2] / 255, 1]
                              }]
                            }
                            return [...ff.colorGradients].sort(((ff, tf) => ff.timeFraction - tf.timeFraction)).map((ff => {
                              var If, bf, ef;
                              const Lf = ff.minColor,
                                nf = null !== (If = ff.maxColor) && void 0 !== If ? If : Lf,
                                Ef = tf(),
                                af = [iI(Lf[0], nf[0], Ef) / 255, iI(Lf[1], nf[1], Ef) / 255, iI(Lf[2], nf[2], Ef) / 255, iI(null !== (bf = Lf[3]) && void 0 !== bf ? bf : 1, null !== (ef = nf[3]) && void 0 !== ef ? ef : 1, Ef)];
                              return {
                                at: ff.timeFraction,
                                colour: af
                              }
                            }))
                          }

                          function qI(ff, tf, If, bf) {
                            const ef = xI(bf, ff.minEmitPower, ff.maxEmitPower),
                              Lf = tf => xI(bf, Math.min(ff.dir1[tf], ff.dir2[tf]), Math.max(ff.dir1[tf], ff.dir2[tf])) * ef,
                              nf = [...ff.velocityGradients].sort(((ff, tf) => ff.timeFraction - tf.timeFraction)).map((ff => ({
                                at: ff.timeFraction,
                                factor: xI(bf, ff.factor, ff.factor2)
                              })));
                            return {
                              pos: [xI(bf, tf[0], If[0]), xI(bf, tf[1], If[1]), xI(bf, tf[2], If[2])],
                              dir: [Lf(0), Lf(1), Lf(2)],
                              age: 0,
                              life: xI(bf, ff.minLifeTime, ff.maxLifeTime),
                              size: xI(bf, ff.minSize, ff.maxSize),
                              colours: WI(ff, bf),
                              velocityFactors: nf
                            }
                          }

                          function gI(ff, tf, If, bf) {
                            if (tf < ff[0].at) return If(Math.min(1, ff.length - 1));
                            for (let ef = 0; ef < ff.length - 1; ef++)
                              if (tf <= ff[ef + 1].at) {
                                const Lf = ff[ef + 1].at - ff[ef].at;
                                return bf(If(ef), If(ef + 1), Lf > 0 ? (tf - ff[ef].at) / Lf : 1)
                              } return If(ff.length - 1)
                          }

                          function pI(ff) {
                            return gI(ff.colours, ff.age / ff.life, (tf => ff.colours[tf].colour), ((ff, tf, If) => [iI(ff[0], tf[0], If), iI(ff[1], tf[1], If), iI(ff[2], tf[2], If), iI(ff[3], tf[3], If)]))
                          }

                          function FI(ff, tf, If) {
                            if (ff.age += If, ff.age >= ff.life) return !1;
                            const bf = function(ff) {
                              return 0 === ff.velocityFactors.length ? 1 : gI(ff.velocityFactors, ff.age / ff.life, (tf => ff.velocityFactors[tf].factor), iI)
                            }(ff) * If;
                            for (let Lf = 0; Lf < 3; Lf++) {
                              var ef;
                              ff.pos[Lf] += ff.dir[Lf] * bf, ff.dir[Lf] += (null !== (ef = tf[Lf]) && void 0 !== ef ? ef : 0) * If
                            }
                            return !0
                          }

                          function HI(ff) {
                            return String(Math.round(1e6 * ff) / 1e6)
                          }

                          function fb(ff) {
                            return `[${ff.map(HI).join(", ")}]`
                          }

                          function tb(ff, tf) {
                            const If = `${tf}    `;
                            return `[\n${(MI(ff)?ff.map((ff=>{const tf=[`${If}    timeFraction: ${HI(ff.timeFraction)},`,`${If}    minColor: ${fb(ff.minColor)},`];return ff.maxColor&&tf.push(`${If}    maxColor: ${fb(ff.maxColor)},`),`${If}{\n${tf.join("\n")}\n${If}},`})):ff.map((ff=>`
                            $ {
                              If
                            } {
                              color: $ {
                                fb(ff.color)
                              }
                            }, `))).join("\n")}\n${tf}]`
                          }
                          const Ib = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            bb = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const eb = .6;

                          function Lb(ff, tf) {
                            return `${tf?"song":"sound"}:${ff}`
                          }
                          let nb = {
                              track: null,
                              volume: eb
                            },
                            Eb = null,
                            ab = 0,
                            db = 0;
                          const cb = new Set;

                          function sb(ff) {
                            nb = {
                              ...nb,
                              ...ff
                            }, cb.forEach((ff => {
                              ff()
                            }))
                          }

                          function Db(ff) {
                            nb.track && sb({
                              track: {
                                ...nb.track,
                                ...ff
                              }
                            })
                          }

                          function zb(ff) {
                            const [tf, If] = (0, bf.useState)((() => ff(nb))), ef = (0, bf.useRef)(ff);
                            return ef.current = ff, (0, bf.useEffect)((() => {
                              const ff = () => {
                                If((() => ef.current(nb)))
                              };
                              return cb.add(ff), ff(), () => {
                                cb.delete(ff)
                              }
                            }), []), tf
                          }

                          function ub() {
                            ab++;
                            const ff = Eb;
                            Eb = null, null === ff || void 0 === ff || ff.stop()
                          }

                          function Xb(ff, tf) {
                            let bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            ub();
                            const ef = ab,
                              {
                                track: Lf
                              } = nb,
                              nf = Lf && Lf.name === ff && Lf.isSong === tf ? Lf.duration : 0;
                            db = bf, sb({
                              track: {
                                name: ff,
                                isSong: tf,
                                status: "loading",
                                duration: nf
                              }
                            }), Promise.all([If.e(284), If.e(297)]).then((() => If(41112))).then((If => {
                              let {
                                playDocsSound: Lf
                              } = If;
                              ef === ab && (Eb = Lf(ff, tf, nb.volume, bf, {
                                onPlay: ff => {
                                  ef === ab && Db({
                                    status: "playing",
                                    duration: ff
                                  })
                                },
                                onEnd: ff => {
                                  var tf, If;
                                  ef === ab && (Eb = null, ff ? sb({
                                    track: null
                                  }) : (db = null !== (tf = null === (If = nb.track) || void 0 === If ? void 0 : If.duration) && void 0 !== tf ? tf : 0, Db({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((tf => {
                              console.error(`Could not play docs sound ${ff}`, tf), ef === ab && sb({
                                track: null
                              })
                            }))
                          }

                          function ob() {
                            const {
                              track: ff
                            } = nb;
                            if (!ff) return;
                            if ("playing" === ff.status && Eb) return db = Eb.PU(), Eb.pause(), void Db({
                              status: "paused"
                            });
                            if ("loading" === ff.status) return ub(), void Db({
                              status: "paused"
                            });
                            if (Eb) return void Eb.resume();
                            const tf = ff.duration > 0 && db >= ff.duration - .05;
                            Xb(ff.name, ff.isSong, tf ? 0 : db)
                          }

                          function Cb() {
                            var ff;
                            return Eb && "playing" === (null === (ff = nb.track) || void 0 === ff ? void 0 : ff.status) ? Eb.PU() : db
                          }

                          function wb(ff) {
                            var tf;
                            null === (tf = Eb) || void 0 === tf || tf.setVolume(ff), sb({
                              volume: ff
                            })
                          }

                          function Ub() {
                            ub(), db = 0, sb({
                              track: null
                            })
                          }
                          const Jb = (0, bf.createContext)(null);
                          let rb = null;

                          function Tb() {
                            const [ff, tf] = (0, bf.useState)(null);
                            return (0, bf.useEffect)((() => {
                              let ff = !1;
                              return rb ??= Promise.all([If.e(97), If.e(101), If.e(98), If.e(100), If.e(102), If.e(99), If.e(233), If.e(40), If.e(296)]).then((() => If(41057))), rb.then((If => {
                                ff || tf(If)
                              }), (ff => {
                                console.error("Could not load the docs gallery's textures", ff), rb = null
                              })), () => {
                                ff = !0
                              }
                            }), []), ff
                          }
                          const Ob = 24,
                            kb = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Kb(ff, tf) {
                            const If = "skins" === ff ? function(ff, tf) {
                              const If = hI.find((tf => ff.startsWith(tf.heading)));
                              return If ? function(ff, tf) {
                                return `${ff}-${tf}`
                              }(If.prefix, tf) : null
                            }(tf.heading, tf.name) : null;
                            return null === If ? null : `${mI}/${If}.webp`
                          }

                          function lb(ff) {
                            let {
                              kind: tf,
                              entry: If,
                              assets: ef,
                              renderedUrl: nf
                            } = ff;
                            const {
                              name: Ef
                            } = If, [af, df] = (0, bf.useState)(!1);
                            if ("icons" === tf && Gt(Ef)) return (0, Xf.jsx)(OI.b, {
                              className: "DocsTileIcon",
                              name: Ef
                            });
                            let sf = null;
                            var Df;
                            if ("icons" === tf) sf = null !== (Df = null === ef || void 0 === ef ? void 0 : ef.getIngameIconUrl(Ef)) && void 0 !== Df ? Df : null;
                            else if ("particles" === tf) {
                              var zf, uf, of;
                              sf = null !== (zf = null === ef || void 0 === ef ? void 0 : ef.getParticleTextureUrl(null !== (uf = null === (of = GI(Ef)) || void 0 === of ? void 0 : of.texture) && void 0 !== uf ? uf : Ef)) && void 0 !== zf ? zf : null
                            } else "skins" === tf && (sf = null !== nf && void 0 !== nf ? nf : kb.test(Ef) ? `/textures/charSkins/previews/${Ef}_preview.png` : null);
                            return !sf || af ? (0, Xf.jsx)(Cf, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === tf ? "person" : "image"
                            }) : (0, Xf.jsx)("img", {
                              className: Lf()("DocsTileImage", {
                                Pixelated: "skins" !== tf
                              }),
                              src: sf,
                              srcSet: sf === nf ? `${sf} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${sf}`), df(!0)
                              }
                            })
                          }

                          function Bb(ff) {
                            let {
                              entry: tf,
                              isSong: If
                            } = ff;
                            const bf = zb((ff => {
                                let {
                                  track: bf
                                } = ff;
                                return (null === bf || void 0 === bf ? void 0 : bf.name) === tf.name && bf.isSong === If ? bf.status : null
                              })),
                              ef = null !== bf && "paused" !== bf;
                            return (0, Xf.jsxs)("button", {
                              type: "button",
                              id: tf.anchor,
                              className: Lf()("DocsSoundTile", {
                                Playing: ef
                              }),
                              "data-docs-track": Lb(tf.name, If),
                              "aria-label": ef ? `Pause ${tf.name}` : `Play ${tf.name}`,
                              onClick: () => {
                                null !== bf ? ob() : Xb(tf.name, If)
                              },
                              children: [(0, Xf.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Xf.jsx)(Cf, {
                                  name: ef ? "pause" : "play"
                                })
                              }), (0, Xf.jsx)("code", {
                                className: "DocsSoundName",
                                children: tf.name
                              }), tf.caption && (0, Xf.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: tf.caption
                              })]
                            })
                          }

                          function Qb(ff) {
                            let {
                              kind: tf,
                              names: If,
                              isSongs: ef
                            } = ff;
                            const nf = Tb(),
                              [Ef, af] = Uf(),
                              df = !1 === (null === Ef || void 0 === Ef ? void 0 : Ef.failed) ? Ef.text : null,
                              sf = (0, bf.useContext)(Jb),
                              [Df, zf] = (0, bf.useState)(""),
                              uf = Df.trim().toLowerCase(),
                              of = uf ? If.filter((ff => ff.name.toLowerCase().includes(uf))) : If;
                            return (0, Xf.jsxs)("div", {
                              className: "DocsGallery",
                              children: [If.length > Ob && (0, Xf.jsx)(TI, {
                                className: "DocsGalleryFilter",
                                value: Df,
                                placeholder: `Filter ${If.length} names\u2026`,
                                label: "Filter names",
                                onChange: zf,
                                count: uf ? {
                                  visible: of.length,
                                  total: If.length
                                } : null
                              }), (0, Xf.jsx)("div", {
                                className: Lf()("DocsGalleryGrid", `Kind-${tf}`, {
                                  Songs: ef
                                }),
                                children: of.map((ff => {
                                  if ("sounds" === tf) return (0, Xf.jsx)(Bb, {
                                    entry: ff,
                                    isSong: ef
                                  }, ff.anchor);
                                  if (sf && "particles" === tf && GI(ff.name)) return (0, Xf.jsxs)("button", {
                                    type: "button",
                                    id: ff.anchor,
                                    className: Lf()("DocsTile Previewable", {
                                      Copied: df === ff.name
                                    }),
                                    title: `Play "${ff.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      sf(ff.name), af(ff.name)
                                    },
                                    children: [(0, Xf.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Xf.jsx)(lb, {
                                        kind: tf,
                                        entry: ff,
                                        assets: nf,
                                        renderedUrl: null
                                      }), (0, Xf.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Xf.jsx)(Cf, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Xf.jsx)("span", {
                                      className: "DocsTileName",
                                      children: df === ff.name ? "Copied!" : ff.name
                                    })]
                                  }, ff.anchor);
                                  const If = Kb(tf, ff);
                                  return (0, Xf.jsxs)("button", {
                                    type: "button",
                                    id: ff.anchor,
                                    className: Lf()("DocsTile", {
                                      Copied: df === ff.name
                                    }),
                                    title: `Copy "${ff.name}"`,
                                    onClick: () => {
                                      af(ff.name)
                                    },
                                    children: [(0, Xf.jsx)("span", {
                                      className: Lf()("DocsTilePreview", {
                                        Rendered: null !== If
                                      }),
                                      children: (0, Xf.jsx)(lb, {
                                        kind: tf,
                                        entry: ff,
                                        assets: nf,
                                        renderedUrl: If
                                      })
                                    }), (0, Xf.jsx)("span", {
                                      className: "DocsTileName",
                                      children: df === ff.name ? "Copied!" : ff.name
                                    })]
                                  }, ff.anchor)
                                }))
                              })]
                            })
                          }

                          function Yb(ff) {
                            let {
                              kind: tf,
                              content: If,
                              blocks: bf
                            } = ff;
                            return (0, Xf.jsx)(Xf.Fragment, {
                              children: yI(tf, If, bf).map(((ff, If) => "block" === ff.kind ? (0, Xf.jsx)(XI, {
                                block: ff.block
                              }, If) : (0, Xf.jsx)(Qb, {
                                kind: tf,
                                names: ff.names,
                                isSongs: ff.isSongs
                              }, If)))
                            })
                          }
                          const Ab = [{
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

                          function Sb(ff) {
                            let {
                              cards: tf = Ab,
                              label: If = "Start here"
                            } = ff;
                            const ef = (0, bf.useContext)(Ct);
                            return (0, Xf.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": If,
                              children: tf.map((ff => {
                                let {
                                  pageId: tf,
                                  countNoun: If
                                } = ff;
                                const bf = hf(tf);
                                return (0, Xf.jsxs)(nf.b, {
                                  to: Mf(ef, bf),
                                  className: "DocsLandingCard",
                                  children: [(0, Xf.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Xf.jsx)(Cf, {
                                      name: bf.icon
                                    })
                                  }), (0, Xf.jsx)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: bf.title
                                  }), (0, Xf.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: bf.summary
                                  }), If && (0, Xf.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Nf(bf).sections.length, " ", If]
                                  })]
                                }, tf)
                              }))
                            })
                          }
                          const Vb = 240;

                          function jb(ff) {
                            let {
                              faces: tf
                            } = ff;
                            return (0, Xf.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Xf.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${tf.top}")`
                                }
                              }), (0, Xf.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${tf.left}")`
                                }
                              }), (0, Xf.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${tf.right}")`
                                }
                              })]
                            })
                          }

                          function Rb(ff) {
                            let {
                              src: tf
                            } = ff;
                            const [If, ef] = (0, bf.useState)(!1);
                            return If ? null : (0, Xf.jsx)("img", {
                              src: tf,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${tf}`), ef(!0)
                              }
                            })
                          }

                          function Pb(ff) {
                            let {
                              kind: tf
                            } = ff;
                            const If = rI(tf),
                              ef = Tb(),
                              nf = (0, Ef.p)(),
                              [af, df] = (0, bf.useState)(""),
                              [sf, Df] = (0, bf.useState)(null),
                              [zf, uf] = (0, bf.useState)(Vb),
                              [of, wf] = (0, bf.useState)(null),
                              Uf = (0, bf.useRef)(null),
                              rf = af.trim().toLowerCase();
                            (0, bf.useEffect)((() => {
                              const ff = (0, Kf.p)(nf.hash),
                                bf = If.entries.find((If => RI(tf, If.name) === ff));
                              if (bf) Uf.current = bf.name, df(bf.name), Df(null), wf(bf.name);
                              else if (null !== Uf.current) {
                                const ff = Uf.current;
                                Uf.current = null, df((tf => tf === ff ? "" : tf)), wf(null)
                              }
                            }), [If, tf, nf.hash, nf.key]), (0, bf.useEffect)((() => {
                              var ff;
                              null !== of && (null === (ff = document.getElementById(RI(tf, of))) || void 0 === ff || ff.scrollIntoView({
                                block: "center"
                              }))
                            }), [tf, of]);
                            const Tf = If.entries.filter((ff => (!rf || ff.name.toLowerCase().includes(rf)) && (!sf || ff.variants.includes(sf))));
                            return (0, Xf.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [If.notes.length > 0 && (0, Xf.jsx)("div", {
                                className: "DocsProse",
                                children: If.notes.map((ff => (0, Xf.jsx)("p", {
                                  children: ff
                                }, ff)))
                              }), If.legend.length > 0 && (0, Xf.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, Xf.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, Xf.jsx)("thead", {
                                    children: (0, Xf.jsxs)("tr", {
                                      children: [(0, Xf.jsx)("th", {
                                        children: "Code"
                                      }), (0, Xf.jsx)("th", {
                                        children: "Variant"
                                      }), (0, Xf.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, Xf.jsx)("tbody", {
                                    children: If.legend.map((ff => (0, Xf.jsxs)("tr", {
                                      children: [(0, Xf.jsx)("td", {
                                        children: (0, Xf.jsx)("button", {
                                          type: "button",
                                          className: Lf()("DocsVariantChip", {
                                            Active: sf === ff.code
                                          }),
                                          "aria-pressed": sf === ff.code,
                                          title: `Show only ${tf} with ${ff.meaning} variants`,
                                          onClick: () => {
                                            Df(sf === ff.code ? null : ff.code)
                                          },
                                          children: ff.code
                                        })
                                      }), (0, Xf.jsx)("td", {
                                        children: ff.meaning
                                      }), (0, Xf.jsx)("td", {
                                        children: (0, Xf.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: ff.usage
                                        })
                                      })]
                                    }, ff.code)))
                                  })]
                                })
                              }), If.examples.length > 0 && (0, Xf.jsx)(kf, {
                                lang: "text",
                                code: If.examples.join("\n")
                              }), (0, Xf.jsx)(TI, {
                                className: "DocsFilterBar",
                                value: af,
                                placeholder: `Search ${If.entries.length} ${tf}\u2026`,
                                label: `Search ${tf}`,
                                onChange: ff => {
                                  df(ff), uf(Vb)
                                },
                                count: rf || sf ? {
                                  visible: Tf.length,
                                  total: If.entries.length
                                } : null,
                                children: sf && (0, Xf.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    Df(null)
                                  },
                                  children: [sf, " ", (0, Xf.jsx)(Cf, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Xf.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: Tf.slice(0, zf).map((ff => {
                                  const If = "blocks" === tf ? null === ef || void 0 === ef ? void 0 : ef.getBlockFaces(ff.name) : null,
                                    bf = ef && !If ? ef.getItemTextureUrl(ff.name) : null;
                                  return (0, Xf.jsxs)("div", {
                                    id: RI(tf, ff.name),
                                    className: Lf()("DocsCatalogueTile", {
                                      Linked: ff.name === of
                                    }),
                                    children: [(0, Xf.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [If && (0, Xf.jsx)(jb, {
                                        faces: If
                                      }), bf && (0, Xf.jsx)(Rb, {
                                        src: bf
                                      })]
                                    }), (0, Xf.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: ff.name
                                    }), ff.variants.length > 0 && (0, Xf.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: ff.variants.map((ff => (0, Xf.jsx)("span", {
                                        children: ff
                                      }, ff)))
                                    }), (0, Xf.jsx)(Jf, {
                                      text: ff.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ff.name)
                                }))
                              }), Tf.length > zf && (0, Xf.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  uf(Tf.length)
                                },
                                children: ["Show all ", Tf.length]
                              }), 0 === Tf.length && (0, Xf.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", tf, " match."]
                              })]
                            })
                          }
                          var yb = If(6980),
                            mb = If(761);
                          const hb = .95 * yb.c;

                          function vb(ff) {
                            return /^\s*```/.test(ff)
                          }

                          function Nb(ff, tf) {
                            const If = [
                              []
                            ];
                            let bf = !1;
                            for (const ef of ff.split("\n")) !bf && tf(ef) && If.at(-1).length > 0 && If.push([]), vb(ef) && (bf = !bf), If.at(-1).push(ef);
                            return If.map((ff => ff.join("\n").trim())).filter(Boolean)
                          }

                          function Gb(ff, tf) {
                            const If = `${"#".repeat(tf)} `,
                              bf = [];
                            let ef = !1;
                            for (const Lf of ff.split("\n")) vb(Lf) ? ef = !ef : !ef && Lf.startsWith(If) && bf.push(Lf.slice(If.length).trim());
                            return bf
                          }

                          function Zb(ff) {
                            return ff.markdown.replace(/^\s*# .*\n/, "").trim()
                          }
                          class xb {
                            constructor(ff, tf) {
                              this.origin = tf, this.pages = void 0, this.partPaths = new Map;
                              const If = ff.map((ff => {
                                const tf = tf => this.resolveLinks(ff, tf).length,
                                  If = function(ff, tf) {
                                    const If = ff.map((ff => tf(ff.markdown) + 2)),
                                      bf = If.reduce(((ff, tf) => ff + tf), 0),
                                      ef = bf / Math.ceil(bf / hb),
                                      Lf = [];
                                    let nf = 0;
                                    return ff.forEach(((ff, tf) => {
                                      const bf = If[tf];
                                      (0 === Lf.length || nf + bf > hb || nf + bf / 2 > ef) && (Lf.push([]), nf = 0), Lf.at(-1).push(ff), nf += bf
                                    })), Lf
                                  }(function(ff, tf) {
                                    return Nb(ff, (ff => ff.startsWith("## "))).flatMap((ff => {
                                      var If;
                                      const bf = null !== (If = Gb(ff, 2)[0]) && void 0 !== If ? If : "";
                                      if (tf(ff) <= hb) return [{
                                        markdown: ff,
                                        section: bf
                                      }];
                                      let ef = !1,
                                        Lf = "";
                                      return Nb(ff, (ff => {
                                        const tf = ef && "" !== ff.trim();
                                        return ef = "" === ff.trim(), tf
                                      })).map((ff => {
                                        var tf;
                                        const If = Gb(ff, 3),
                                          ef = ff.startsWith("### ") ? If[0] : Lf;
                                        return Lf = null !== (tf = If.at(-1)) && void 0 !== tf ? tf : Lf, {
                                          markdown: ff,
                                          section: bf || ef
                                        }
                                      }))
                                    }))
                                  }(Zb(ff), tf), tf);
                                return {
                                  page: ff,
                                  groups: If.length > 1 ? If : []
                                }
                              }));
                              for (const {
                                  page: bf,
                                  groups: ef
                                }
                                of If) ef.forEach(((ff, tf) => {
                                const If = (0, yb.r)(bf.slug, tf);
                                for (const ef of ff.flatMap((ff => [...Gb(ff.markdown, 2), ...Gb(ff.markdown, 3)]))) {
                                  const ff = `${bf.id}#${(0,Kf.t)(ef)}`;
                                  this.partPaths.has(ff) || this.partPaths.set(ff, If)
                                }
                              }));
                              this.pages = If.map((ff => {
                                let {
                                  page: tf,
                                  groups: If
                                } = ff;
                                return {
                                  page: tf,
                                  path: (0, yb.n)(tf.slug),
                                  markdown: `# ${tf.title}\n\n${this.resolveLinks(tf,Zb(tf))}\n`,
                                  parts: If.map(((ff, bf) => this.renderPart(tf, ff, bf, If.length)))
                                }
                              }))
                            }
                            url(ff) {
                              return `${this.origin}${ff}`
                            }
                            getPage(ff) {
                              return this.pages.find((tf => tf.page.id === ff))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((ff => (ff.parts.length > 0 ? ff.parts : [{
                                path: ff.path,
                                label: "",
                                markdown: ff.markdown
                              }]).filter((ff => ff.markdown.length > yb.c))))
                            }
                            markdownUrl(ff, tf) {
                              const If = tf && this.partPaths.get(`${ff.id}#${tf}`) || (0, yb.n)(ff.slug);
                              return this.url(tf ? `${If}#${tf}` : If)
                            }
                            resolveLinks(ff, tf) {
                              return tf.replace(/\]\((#[^)]+)\)/g, ((tf, If) => {
                                var bf;
                                const ef = null !== (bf = Zf(If)) && void 0 !== bf ? bf : this.samePageTarget(ff, If);
                                return ef ? `](${this.markdownUrl(ef.page,ef.anchor)})` : tf
                              }))
                            }
                            samePageTarget(ff, tf) {
                              const If = (0, Kf.t)(tf.slice(1));
                              return Gf(ff, If) ? {
                                page: ff,
                                anchor: If
                              } : null
                            }
                            renderPart(ff, tf, If, bf) {
                              const ef = function(ff) {
                                  const tf = ff.map((ff => ff.section)).filter(Boolean);
                                  if (0 === tf.length) return "";
                                  const If = tf[0],
                                    bf = tf.at(-1);
                                  return If === bf ? If : `${If} to ${bf}`
                                }(tf),
                                Lf = tf.map((ff => ff.markdown)).join("\n\n"),
                                nf = ef ? `It covers ${ef}. ` : "",
                                Ef = `Part ${If+1} of ${bf} of [${ff.title}](${this.url((0,yb.n)(ff.slug))}). ${nf}[llms.txt](${this.url(yb.g)}) lists every part.`;
                              return {
                                path: (0, yb.r)(ff.slug, If),
                                label: ef,
                                markdown: `# ${ff.title}, part ${If+1} of ${bf}\n\n${Ef}\n\n${this.resolveLinks(ff,Lf)}\n`
                              }
                            }
                            llmsTxt(ff) {
                              const tf = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", `Each link is a page of the docs as Markdown. A page longer than about ${ib(yb.c)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const If of mf) {
                                tf.push("", `## ${If.title}`, "");
                                for (const ff of If.pageIds) {
                                  const If = this.getPage(ff),
                                    {
                                      page: bf,
                                      parts: ef
                                    } = If,
                                    Lf = `About ${ib(If.markdown.length)} tokens${ef.length>0?`, in ${ef.length} parts:`:"."}`;
                                  tf.push(`- [${bf.title}](${this.url(If.path)}): ${bf.summary} ${Lf}`), ef.forEach(((ff, If) => {
                                    tf.push(`  - [Part ${If+1}${ff.label?`: ${ff.label}`:""}](${this.url(ff.path)})`)
                                  }))
                                }
                              }
                              return tf.push("", "## Optional", "", `- [Every page in one file](${this.url(yb.d)}): About ${ib(ff.length)} tokens, for a model with a large context window.`, ""), tf.join("\n")
                            }
                            llmsFullTxt() {
                              return mf.flatMap((ff => ff.pageIds.map((ff => this.getPage(ff).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const ff = this.llmsFullTxt(),
                                tf = this.llmsTxt(ff),
                                If = new Map([
                                  [yb.l, tf],
                                  [yb.g, tf],
                                  [yb.d, ff]
                                ]);
                              for (const bf of this.pages) {
                                If.set(bf.path, bf.markdown);
                                for (const ff of bf.parts) If.set(ff.path, ff.markdown)
                              }
                              return If
                            }
                          }

                          function ib(ff) {
                            return `${Math.max(1,Math.round(ff/4e3))}K`
                          }
                          let Mb = null;

                          function Wb() {
                            return Mb ??= new xb(yf, mb.e), Mb
                          }
                          var qb = If(6985);
                          const gb = [qb.g, qb.p];

                          function pb(ff) {
                            return Wb().getPage(ff.id).parts.length > 0 ? `Read ${yb.k}, then the parts of the Bloxd Code API's ${ff.title} page it lists, so I can ask questions about it.` : `Read ${mb.e}${(0,yb.n)(ff.slug)} so I can ask questions about it. ${qb.l}`
                          }

                          function Fb(ff) {
                            let {
                              page: tf
                            } = ff;
                            const [If, bf] = Uf();
                            return (0, Xf.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Xf.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  bf(Wb().getPage(tf.id).markdown)
                                },
                                children: [(0, Xf.jsx)(Cf, {
                                  name: !1 === (null === If || void 0 === If ? void 0 : If.failed) ? "check" : "copy"
                                }), (0, Xf.jsx)("span", {
                                  children: If ? If.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), gb.map((ff => (0, Xf.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, qb.c)(ff, pb(tf)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Xf.jsx)(Cf, {
                                  name: "external-link"
                                }), (0, Xf.jsxs)("span", {
                                  children: ["Open in ", ff.name]
                                })]
                              }, ff.name)))]
                            })
                          }
                          var Hb = If(6989);

                          function fe(ff) {
                            let {
                              label: tf,
                              min: If,
                              max: bf,
                              step: ef,
                              low: Lf,
                              high: nf,
                              onChange: Ef
                            } = ff;
                            return (0, Xf.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Xf.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Xf.jsx)("span", {
                                  children: tf
                                }), (0, Xf.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Lf === nf ? Lf : `${Lf}\u2013${nf}`
                                })]
                              }), (0, Xf.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Xf.jsx)("input", {
                                  type: "range",
                                  min: If,
                                  max: bf,
                                  step: ef,
                                  value: Math.min(bf, Lf),
                                  "aria-label": `Minimum ${tf.toLowerCase()}`,
                                  onChange: ff => {
                                    const tf = Number(ff.target.value);
                                    Ef(tf, Math.max(tf, nf))
                                  }
                                }), (0, Xf.jsx)("input", {
                                  type: "range",
                                  min: If,
                                  max: bf,
                                  step: ef,
                                  value: Math.min(bf, nf),
                                  "aria-label": `Maximum ${tf.toLowerCase()}`,
                                  onChange: ff => {
                                    const tf = Number(ff.target.value);
                                    Ef(Math.min(tf, Lf), tf)
                                  }
                                })]
                              })]
                            })
                          }

                          function te(ff) {
                            let {
                              label: tf,
                              min: If,
                              max: bf,
                              step: ef,
                              value: Lf,
                              onChange: nf,
                              format: Ef = String
                            } = ff;
                            return (0, Xf.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Xf.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Xf.jsx)("span", {
                                  children: tf
                                }), (0, Xf.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Ef(Lf)
                                })]
                              }), (0, Xf.jsx)("input", {
                                type: "range",
                                min: If,
                                max: bf,
                                step: ef,
                                value: Math.min(bf, Math.max(If, Lf)),
                                "aria-label": tf,
                                onChange: ff => {
                                  nf(Number(ff.target.value))
                                }
                              })]
                            })
                          }

                          function Ie(ff) {
                            let {
                              opts: tf,
                              onChange: If
                            } = ff;
                            const bf = tf.colorGradients;
                            if (!MI(bf)) return (0, Xf.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Xf.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Xf.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Xf.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: bf.map(((ff, tf) => (0, Xf.jsx)("input", {
                                  type: "color",
                                  value: (0, Hb.f)(ff.color),
                                  "aria-label": `Colour ${tf+1}`,
                                  onChange: ff => {
                                    const ef = [...bf];
                                    ef[tf] = {
                                      color: (0, Hb.e)(ff.target.value)
                                    }, If(ef)
                                  }
                                }, tf)))
                              })]
                            });
                            const ef = (ff, tf) => {
                              const ef = [...bf];
                              ef[ff] = tf, If(ef)
                            };
                            return (0, Xf.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Xf.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Xf.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, Xf.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), bf.map(((ff, tf) => {
                                var If;
                                const bf = null !== (If = ff.maxColor) && void 0 !== If ? If : ff.minColor;
                                return (0, Xf.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Xf.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * ff.timeFraction), "%"]
                                  }), (0, Xf.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,Hb.f)(ff.minColor)}, ${(0,Hb.f)(bf)})`
                                    }
                                  }), (0, Xf.jsx)("input", {
                                    type: "color",
                                    value: (0, Hb.f)(ff.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*ff.timeFraction)}%`,
                                    onChange: If => {
                                      ef(tf, {
                                        ...ff,
                                        minColor: [...(0, Hb.e)(If.target.value), ff.minColor[3]]
                                      })
                                    }
                                  }), (0, Xf.jsx)("input", {
                                    type: "color",
                                    value: (0, Hb.f)(bf),
                                    "aria-label": `Maximum colour at ${Math.round(100*ff.timeFraction)}%`,
                                    onChange: If => {
                                      ef(tf, {
                                        ...ff,
                                        maxColor: [...(0, Hb.e)(If.target.value), bf[3]]
                                      })
                                    }
                                  })]
                                }, tf)
                              }))]
                            })
                          }
                          const be = [-.5, -.5, -.5],
                            ee = [.5, .5, .5],
                            Le = [0, 1, 2, 3, 4, 5, 6, 7].map((ff => [1 & ff ? ee[0] : be[0], 2 & ff ? ee[1] : be[1], 4 & ff ? ee[2] : be[2]]));class ne {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(ff, tf, If, bf) {
                              const ef = Math.round(31 * tf),
                                Lf = Math.round(31 * If),
                                nf = Math.round(31 * bf),
                                Ef = `${ef}|${Lf}|${nf}`;
                              let af = this.tints.get(ff);
                              (!af || af.size > 2e3) && (af = new Map, this.tints.set(ff, af));
                              let df = af.get(Ef);
                              if (df) return df;
                              df = document.createElement("canvas"), df.width = ff.naturalWidth || 16, df.height = ff.naturalHeight || 16;
                              const sf = df.getContext("2d");
                              return sf ? (sf.imageSmoothingEnabled = !1, sf.drawImage(ff, 0, 0, df.width, df.height), sf.globalCompositeOperation = "multiply", sf.fillStyle = `rgb(${ef/31*255}, ${Lf/31*255}, ${nf/31*255})`, sf.fillRect(0, 0, df.width, df.height), sf.globalCompositeOperation = "destination-in", sf.drawImage(ff, 0, 0, df.width, df.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), af.set(Ef, df), df
                            }
                          }

                          function Ee(ff) {
                            let {
                              opts: tf,
                              textureUrl: If,
                              burst: ef,
                              paused: Lf
                            } = ff;
                            const nf = (0, bf.useRef)(null),
                              Ef = (0, bf.useRef)(tf);
                            Ef.current = tf;
                            const af = (0, bf.useRef)(Lf);
                            af.current = Lf;
                            const df = (0, bf.useRef)(null),
                              sf = (0, bf.useRef)(null),
                              Df = (0, bf.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(ff) {
                                let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const If = [-.5, -.5, -.5],
                                  bf = [.5, .5, .5];
                                let ef = .5;
                                for (let Lf = 0; Lf < 40; Lf++) {
                                  const Lf = qI(ff, If, bf, tf),
                                    nf = Math.max(Lf.life / 30, .001);
                                  for (; FI(Lf, ff.gravity, nf);) ef = Math.max(ef, Math.hypot(Lf.pos[0], Lf.pos[1], Lf.pos[2]) + Lf.size / 2)
                                }
                                return ef
                              }(tf)))), [tf]),
                              zf = (0, bf.useRef)(Df);
                            return zf.current = Df, (0, bf.useEffect)((() => {
                              if (df.current = null, !If) return;
                              const ff = new Image;
                              let tf = !1;
                              return ff.onload = () => {
                                tf || (df.current = ff)
                              }, ff.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${If}`)
                              }, ff.src = If, () => {
                                tf = !0
                              }
                            }), [If]), (0, bf.useEffect)((() => {
                              var ff;
                              null === (ff = sf.current) || void 0 === ff || ff.call(sf)
                            }), [tf, ef]), (0, bf.useEffect)((() => {
                              const ff = nf.current,
                                tf = null === ff || void 0 === ff ? void 0 : ff.getContext("2d");
                              if (!ff || !tf) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const If = new ne;
                              let bf = [],
                                ef = 0,
                                Lf = -.7,
                                Df = zf.current,
                                uf = performance.now(),
                                Xf = 0,
                                of = !0,
                                Cf = null;
                              const wf = () => {
                                const ff = Ef.current,
                                  tf = Math.min(400, Math.max(0, Math.ceil(ff.manualEmitCount)));
                                bf = [];
                                for (let If = 0; If < tf; If++) bf.push(qI(ff, be, ee, Math.random));
                                ef = 0
                              };
                              sf.current = wf, wf();
                              const Uf = nf => {
                                Xf = requestAnimationFrame(Uf);
                                const sf = Math.min(.05, (nf - uf) / 1e3);
                                if (uf = nf, !of) return;
                                const Jf = window.devicePixelRatio || 1,
                                  rf = Math.round(ff.clientWidth * Jf),
                                  Tf = Math.round(ff.clientHeight * Jf);
                                if (0 === rf || 0 === Tf) return;
                                ff.width === rf && ff.height === Tf || (ff.width = rf, ff.height = Tf);
                                const Of = Ef.current;
                                null === Cf && (Lf += .18 * sf), Df += (zf.current - Df) * Math.min(1, 4 * sf);
                                const kf = .6 * sf;
                                bf = bf.filter((ff => FI(ff, Of.gravity, kf))), 0 !== bf.length || af.current || (ef += sf, ef > .6 && wf());
                                const Kf = function(ff, tf, If, bf) {
                                  const ef = 3.2 * bf,
                                    Lf = .44 * Math.min(ff, tf) * ef / bf,
                                    nf = Math.cos(If),
                                    Ef = Math.sin(If),
                                    af = Math.cos(.42),
                                    df = Math.sin(.42);
                                  return (If, bf, sf) => {
                                    const Df = If * Ef + sf * nf,
                                      zf = ef - (bf * df + Df * af);
                                    if (zf < .05) return null;
                                    const uf = Lf / zf;
                                    return {
                                      x: ff / 2 + (If * nf - sf * Ef) * uf,
                                      y: tf / 2 - (bf * af - Df * df) * uf,
                                      scale: uf,
                                      depth: zf
                                    }
                                  }
                                }(rf, Tf, Lf, Df);
                                ! function(ff, tf, If, bf, ef) {
                                  const Lf = ff.createLinearGradient(0, 0, 0, If);
                                  Lf.addColorStop(0, "#23262d"), Lf.addColorStop(1, "#16181c"), ff.globalCompositeOperation = "source-over", ff.globalAlpha = 1, ff.fillStyle = Lf, ff.fillRect(0, 0, tf, If);
                                  const nf = (tf, If) => {
                                      const ef = bf(tf[0], tf[1], tf[2]),
                                        Lf = bf(If[0], If[1], If[2]);
                                      ef && Lf && (ff.beginPath(), ff.moveTo(ef.x, ef.y), ff.lineTo(Lf.x, Lf.y), ff.stroke())
                                    },
                                    Ef = Math.ceil(ef) + 1,
                                    af = be[1];
                                  ff.lineWidth = 1, ff.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let df = -Ef; df <= Ef; df++) nf([df + .5, af, .5 - Ef], [df + .5, af, Ef + .5]), nf([.5 - Ef, af, df + .5], [Ef + .5, af, df + .5]);
                                  ff.strokeStyle = "rgba(255, 255, 255, 0.28)", ff.setLineDash([4, 4]);
                                  for (const df of Le)
                                    for (const ff of Le) {
                                      const tf = [0, 1, 2].filter((tf => df[tf] !== ff[tf]));
                                      1 === tf.length && df[tf[0]] < ff[tf[0]] && nf(df, ff)
                                    }
                                  ff.setLineDash([])
                                }(tf, rf, Tf, Kf, Df);
                                const lf = df.current,
                                  Bf = bf.map((ff => ({
                                    particle: ff,
                                    at: Kf(ff.pos[0], ff.pos[1], ff.pos[2])
                                  }))).filter((ff => null !== ff.at)).sort(((ff, tf) => tf.at.depth - ff.at.depth));
                                tf.imageSmoothingEnabled = !1;
                                for (const ff of function(ff) {
                                    switch (ff) {
                                      case NI.f.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case NI.f.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case NI.f.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case NI.f.MultiplyAdd:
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
                                  }(Of.blendMode)) {
                                  tf.globalCompositeOperation = ff.operation;
                                  for (const {
                                      particle: bf,
                                      at: ef
                                    }
                                    of Bf) {
                                    const [Lf, nf, Ef, af] = pI(bf), df = Math.max(1, bf.size * ef.scale);
                                    tf.globalAlpha = ff.usesAlpha ? Math.min(1, Math.max(0, af)) : 1, lf ? tf.drawImage(If.get(lf, Lf, nf, Ef), ef.x - df / 2, ef.y - df / 2, df, df) : (tf.fillStyle = `rgb(${255*Lf}, ${255*nf}, ${255*Ef})`, tf.fillRect(ef.x - df / 2, ef.y - df / 2, df, df))
                                  }
                                }
                                tf.globalCompositeOperation = "source-over", tf.globalAlpha = 1
                              };
                              Xf = requestAnimationFrame(Uf);
                              const Jf = new IntersectionObserver((ff => {
                                let [tf] = ff;
                                of = tf.isIntersecting
                              }));
                              Jf.observe(ff);
                              const rf = tf => {
                                  Cf = tf.clientX, ff.setPointerCapture(tf.pointerId)
                                },
                                Tf = ff => {
                                  null !== Cf && (Lf += .01 * (ff.clientX - Cf), Cf = ff.clientX)
                                },
                                Of = () => {
                                  Cf = null
                                };
                              return ff.addEventListener("pointerdown", rf), ff.addEventListener("pointermove", Tf), ff.addEventListener("pointerup", Of), ff.addEventListener("pointercancel", Of), () => {
                                cancelAnimationFrame(Xf), Jf.disconnect(), sf.current = null, ff.removeEventListener("pointerdown", rf), ff.removeEventListener("pointermove", Tf), ff.removeEventListener("pointerup", Of), ff.removeEventListener("pointercancel", Of)
                              }
                            }), []), (0, Xf.jsx)("canvas", {
                              ref: nf,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${tf.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const ae = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            de = [{
                              mode: NI.f.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: NI.f.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: NI.f.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: NI.f.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: NI.f.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            ce = (0, bf.forwardRef)((function(ff, tf) {
                              var If, ef;
                              let {
                                textures: nf
                              } = ff;
                              const Ef = Tb(),
                                af = (0, bf.useRef)(null),
                                [df, sf] = (0, bf.useState)(ZI),
                                [Df, zf] = (0, bf.useState)("example"),
                                [uf, of] = (0, bf.useState)(0),
                                [wf, Uf] = (0, bf.useState)(!1),
                                rf = ff => {
                                  const tf = "example" === ff ? ZI : GI(ff);
                                  tf && (sf(tf), zf(ff))
                                };
                              (0, bf.useImperativeHandle)(tf, (() => ({
                                preview: ff => {
                                  var tf;
                                  rf(ff), null === (tf = af.current) || void 0 === tf || tf.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const Tf = ff => {
                                  sf({
                                    ...df,
                                    ...ff
                                  }), zf(null)
                                },
                                Of = function(ff, tf) {
                                  if (null !== tf) return `${Ib}    presetId: "${tf}",\n${bb}\n})`;
                                  const If = ff.velocityGradients.map((ff => `        {\n            timeFraction: ${HI(ff.timeFraction)},\n            factor: ${HI(ff.factor)},\n            factor2: ${HI(ff.factor2)},\n        },`)),
                                    bf = [`    dir1: ${fb(ff.dir1)},`, `    dir2: ${fb(ff.dir2)},`, bb, `    texture: "${ff.texture}",`, `    minLifeTime: ${HI(ff.minLifeTime)},`, `    maxLifeTime: ${HI(ff.maxLifeTime)},`, `    minEmitPower: ${HI(ff.minEmitPower)},`, `    maxEmitPower: ${HI(ff.maxEmitPower)},`, `    minSize: ${HI(ff.minSize)},`, `    maxSize: ${HI(ff.maxSize)},`, `    manualEmitCount: ${HI(ff.manualEmitCount)},`, `    gravity: ${fb(ff.gravity)},`, `    colorGradients: ${tb(ff.colorGradients,"    ")},`, `    velocityGradients: ${If.length>0?`[\n${If.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${HI(ff.blendMode)},`];
                                  return void 0 !== ff.hideDist && bf.push(`    hideDist: ${HI(ff.hideDist)},`), `${Ib}${bf.join("\n")}\n})`
                                }(df, null === Df || "example" === Df ? null : Df),
                                Kf = nf.includes(df.texture) ? nf : [...nf, df.texture];
                              return (0, Xf.jsxs)("section", {
                                ref: af,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, Xf.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, Xf.jsxs)("div", {
                                    children: [(0, Xf.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, Xf.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, Xf.jsx)(Jf, {
                                    text: Of,
                                    label: "Copy code"
                                  })]
                                }), (0, Xf.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Xf.jsx)("button", {
                                    type: "button",
                                    className: Lf()("DocsVariantChip", {
                                      Active: "example" === Df
                                    }),
                                    onClick: () => {
                                      rf("example")
                                    },
                                    children: "Example"
                                  }), ae.filter((ff => null !== GI(ff))).map((ff => (0, Xf.jsx)("button", {
                                    type: "button",
                                    className: Lf()("DocsVariantChip", {
                                      Active: Df === ff
                                    }),
                                    onClick: () => {
                                      rf(ff)
                                    },
                                    children: ff
                                  }, ff))), (0, Xf.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== Df && void 0 !== Df ? Df : "custom",
                                    "aria-label": "Preset",
                                    onChange: ff => {
                                      rf(ff.target.value)
                                    },
                                    children: [(0, Xf.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === Df && (0, Xf.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), vI.e.map((ff => (0, Xf.jsx)("option", {
                                      value: ff,
                                      children: ff
                                    }, ff)))]
                                  })]
                                }), (0, Xf.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Xf.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Xf.jsx)(Ee, {
                                      opts: df,
                                      textureUrl: null !== (If = null === Ef || void 0 === Ef ? void 0 : Ef.getParticleTextureUrl(df.texture)) && void 0 !== If ? If : null,
                                      burst: uf,
                                      paused: wf
                                    }), (0, Xf.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Xf.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          of(uf + 1)
                                        },
                                        children: [(0, Xf.jsx)(Cf, {
                                          name: "replay"
                                        }), (0, Xf.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Xf.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": wf,
                                        onClick: () => {
                                          Uf(!wf)
                                        },
                                        children: [(0, Xf.jsx)(Cf, {
                                          name: wf ? "play" : "pause"
                                        }), (0, Xf.jsx)("span", {
                                          children: wf ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, Xf.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, Xf.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Xf.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, Xf.jsx)("span", {
                                          children: "Texture"
                                        }), (0, Xf.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: df.texture
                                        })]
                                      }), (0, Xf.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: Kf.map((ff => {
                                          var tf;
                                          const If = null !== (tf = null === Ef || void 0 === Ef ? void 0 : Ef.getParticleTextureUrl(ff)) && void 0 !== tf ? tf : null;
                                          return (0, Xf.jsx)("button", {
                                            type: "button",
                                            className: Lf()("DocsParticleTexture", {
                                              Active: df.texture === ff
                                            }),
                                            title: ff,
                                            "aria-label": ff,
                                            "aria-pressed": df.texture === ff,
                                            onClick: () => {
                                              Tf({
                                                texture: ff
                                              })
                                            },
                                            children: If ? (0, Xf.jsx)("img", {
                                              src: If,
                                              alt: ""
                                            }) : (0, Xf.jsx)(Cf, {
                                              name: "image"
                                            })
                                          }, ff)
                                        }))
                                      })]
                                    }), (0, Xf.jsx)(te, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: df.manualEmitCount,
                                      onChange: ff => {
                                        Tf({
                                          manualEmitCount: ff
                                        })
                                      }
                                    }), (0, Xf.jsx)(fe, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: df.minLifeTime,
                                      high: df.maxLifeTime,
                                      onChange: (ff, tf) => {
                                        Tf({
                                          minLifeTime: ff,
                                          maxLifeTime: tf
                                        })
                                      }
                                    }), (0, Xf.jsx)(fe, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: df.minEmitPower,
                                      high: df.maxEmitPower,
                                      onChange: (ff, tf) => {
                                        Tf({
                                          minEmitPower: ff,
                                          maxEmitPower: tf
                                        })
                                      }
                                    }), (0, Xf.jsx)(fe, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: df.minSize,
                                      high: df.maxSize,
                                      onChange: (ff, tf) => {
                                        Tf({
                                          minSize: ff,
                                          maxSize: tf
                                        })
                                      }
                                    }), (0, Xf.jsx)(te, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (ef = df.gravity[1]) && void 0 !== ef ? ef : 0,
                                      onChange: ff => {
                                        var tf, If;
                                        Tf({
                                          gravity: [null !== (tf = df.gravity[0]) && void 0 !== tf ? tf : 0, ff, null !== (If = df.gravity[2]) && void 0 !== If ? If : 0]
                                        })
                                      }
                                    }), (0, Xf.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Xf.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, Xf.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, Xf.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: df.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: ff => {
                                          Tf({
                                            blendMode: Number(ff.target.value)
                                          })
                                        },
                                        children: de.map((ff => {
                                          let {
                                            mode: tf,
                                            label: If
                                          } = ff;
                                          return (0, Xf.jsx)("option", {
                                            value: tf,
                                            children: If
                                          }, tf)
                                        }))
                                      })]
                                    }), (0, Xf.jsx)(Ie, {
                                      opts: df,
                                      onChange: ff => {
                                        Tf({
                                          colorGradients: ff
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Xf.jsx)(kf, {
                                  code: Of,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var se = If(6993),
                            De = If(2373);

                          function ze(ff, tf) {
                            return ff ? se.b.includes(tf) ? ff.getIngameIconUrl(tf) : ff.getItemIconUrl(tf) : null
                          }

                          function ue(ff) {
                            var tf, If, bf;
                            let {
                              part: ef,
                              assets: nf
                            } = ff;
                            const Ef = ze(nf, ef.icon),
                              af = null !== (tf = null === (If = ef.style) || void 0 === If ? void 0 : If.fontSize) && void 0 !== tf ? tf : "1.8em",
                              df = (0, vt.ic)(ef.style);
                            return (0, Xf.jsxs)("span", {
                              className: Lf()("DocsBloxdTextIcon", {
                                Missing: !Ef
                              }),
                              style: {
                                width: af,
                                height: af,
                                opacity: null === (bf = ef.style) || void 0 === bf ? void 0 : bf.opacity
                              },
                              title: Ef ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [Ef && df && (0, Xf.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: df,
                                  maskImage: `url("${Ef}")`,
                                  WebkitMaskImage: `url("${Ef}")`
                                }
                              }), Ef ? (0, Xf.jsx)("img", {
                                src: Ef,
                                alt: "",
                                className: Lf()({
                                  Tinted: df
                                })
                              }) : (0, Xf.jsx)(Cf, {
                                name: "image"
                              })]
                            })
                          }

                          function Xe(ff) {
                            let {
                              parts: tf,
                              className: If
                            } = ff;
                            const bf = Tb(),
                              ef = [];
                            let nf = [];
                            const Ef = ff => {
                              nf.length > 0 && (ef.push((0, Xf.jsx)(De.d, {
                                text: nf
                              }, `run-${ff}`)), nf = [])
                            };
                            return tf.forEach(((ff, tf) => {
                              "icon" !== it(ff) || Gt(ff.icon) ? nf.push(ff) : (Ef(tf), ef.push((0, Xf.jsx)(ue, {
                                part: ff,
                                assets: bf
                              }, `icon-${tf}`)))
                            })), Ef(tf.length), (0, Xf.jsx)("div", {
                              className: Lf()("DocsStyledTextPreview", If),
                              children: ef
                            })
                          }
                          const oe = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let Ce = null;

                          function we(ff) {
                            if (Ce ??= document.createElement("canvas").getContext("2d"), !Ce) return "#000000";
                            Ce.fillStyle = "#000000", Ce.fillStyle = ff;
                            const tf = Ce.fillStyle;
                            return tf.startsWith("#") ? tf : "#000000"
                          }

                          function Ue(ff) {
                            let {
                              value: tf,
                              label: If,
                              onChange: bf
                            } = ff;
                            return (0, Xf.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Xf.jsx)("input", {
                                type: "color",
                                value: we(tf),
                                "aria-label": `${If} picker`,
                                onChange: ff => {
                                  bf(ff.target.value)
                                }
                              }), (0, Xf.jsx)("input", {
                                type: "text",
                                value: tf,
                                placeholder: "#ffb914 or gold",
                                "aria-label": If,
                                spellCheck: !1,
                                onChange: ff => {
                                  bf(ff.target.value)
                                }
                              })]
                            })
                          }

                          function Je(ff) {
                            let {
                              value: tf,
                              fontAwesomeIcons: If,
                              onChange: ef
                            } = ff;
                            const nf = Tb(),
                              [Ef, af] = (0, bf.useState)(Gt(tf) ? "fontAwesome" : "bloxd"),
                              [df, sf] = (0, bf.useState)(""),
                              Df = df.trim().toLowerCase(),
                              zf = "bloxd" === Ef ? se.b : If,
                              uf = Df ? zf.filter((ff => ff.toLowerCase().includes(Df))) : zf;
                            return (0, Xf.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Xf.jsx)("input", {
                                type: "text",
                                value: tf,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: ff => {
                                  ef(ff.target.value)
                                }
                              }), (0, Xf.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, Xf.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((ff => (0, Xf.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": Ef === ff,
                                    className: Lf()("DocsVariantChip", {
                                      Active: Ef === ff
                                    }),
                                    onClick: () => {
                                      af(ff)
                                    },
                                    children: "bloxd" === ff ? `Bloxd icons (${se.b.length})` : `Font Awesome (${If.length})`
                                  }, ff))), (0, Xf.jsx)("input", {
                                    type: "search",
                                    value: df,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: ff => {
                                      sf(ff.target.value)
                                    }
                                  })
                                ]
                              }), (0, Xf.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [uf.map((ff => {
                                  const If = "bloxd" === Ef ? ze(nf, ff) : null;
                                  return (0, Xf.jsx)("button", {
                                    type: "button",
                                    title: ff,
                                    "aria-label": ff,
                                    "aria-pressed": ff === tf,
                                    className: Lf()("DocsIconPickerOption", {
                                      Active: ff === tf
                                    }),
                                    onClick: () => {
                                      ef(ff)
                                    },
                                    children: "fontAwesome" === Ef ? (0, Xf.jsx)(OI.b, {
                                      name: ff
                                    }) : If ? (0, Xf.jsx)("img", {
                                      src: If,
                                      alt: ""
                                    }) : (0, Xf.jsx)(Cf, {
                                      name: "image"
                                    })
                                  }, ff)
                                })), 0 === uf.length && (0, Xf.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", df, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function re(ff) {
                            let {
                              property: tf,
                              value: If,
                              fontAwesomeIcons: bf,
                              onChange: ef
                            } = ff;
                            const {
                              field: Lf,
                              label: nf
                            } = tf, Ef = ff => "" !== ff || tf.isRequired ? ff : void 0;
                            switch (Lf.kind) {
                              case "text":
                                return Lf.multiline ? (0, Xf.jsx)("textarea", {
                                  value: String(null !== If && void 0 !== If ? If : ""),
                                  rows: 2,
                                  "aria-label": nf,
                                  onChange: ff => {
                                    ef(ff.target.value)
                                  }
                                }) : (0, Xf.jsx)("input", {
                                  type: "text",
                                  value: String(null !== If && void 0 !== If ? If : ""),
                                  "aria-label": nf,
                                  onChange: ff => {
                                    ef(Ef(ff.target.value))
                                  }
                                });
                              case "size":
                                return (0, Xf.jsx)("input", {
                                  type: "text",
                                  value: String(null !== If && void 0 !== If ? If : ""),
                                  placeholder: tf.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": nf,
                                  spellCheck: !1,
                                  onChange: ff => {
                                    ef(Ef(ff.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Xf.jsx)(Ue, {
                                  value: String(null !== If && void 0 !== If ? If : ""),
                                  label: nf,
                                  onChange: ff => {
                                    ef(Ef(ff))
                                  }
                                });
                              case "colours": {
                                const ff = Array.isArray(If) ? If : [],
                                  tf = ff => {
                                    ef(ff.length > 0 ? ff : void 0)
                                  };
                                return (0, Xf.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [ff.map(((If, bf) => (0, Xf.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Xf.jsx)(Ue, {
                                      value: If,
                                      label: `${nf} ${bf+1}`,
                                      onChange: If => {
                                        tf(ff.map(((ff, tf) => tf === bf ? If : ff)))
                                      }
                                    }), (0, Xf.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${bf+1}`,
                                      onClick: () => {
                                        tf(ff.filter(((ff, tf) => tf !== bf)))
                                      },
                                      children: (0, Xf.jsx)(Cf, {
                                        name: "cross"
                                      })
                                    })]
                                  }, bf))), (0, Xf.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var If;
                                      tf([...ff, null !== (If = ff.at(-1)) && void 0 !== If ? If : "#ffffff"])
                                    },
                                    children: [(0, Xf.jsx)(Cf, {
                                      name: "plus"
                                    }), 0 === ff.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var af;
                                const ff = "number" === typeof If ? If : Number(null !== (af = tf.defaultText) && void 0 !== af ? af : 0);
                                return (0, Xf.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Xf.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ff,
                                    "aria-label": nf,
                                    onChange: ff => {
                                      ef(Number(ff.target.value))
                                    }
                                  }), (0, Xf.jsx)("output", {
                                    children: ff.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Xf.jsxs)("select", {
                                  value: String(null !== If && void 0 !== If ? If : ""),
                                  "aria-label": nf,
                                  onChange: ff => {
                                    ef(Ef(ff.target.value))
                                  },
                                  children: [!tf.isRequired && (0, Xf.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", tf.defaultText, ")"]
                                  }), Lf.options.map((ff => (0, Xf.jsx)("option", {
                                    value: ff,
                                    children: ff
                                  }, ff)))]
                                });
                              case "icon":
                                return (0, Xf.jsx)(Je, {
                                  value: String(null !== If && void 0 !== If ? If : ""),
                                  fontAwesomeIcons: bf,
                                  onChange: ef
                                })
                            }
                          }

                          function Te(ff) {
                            let tf;
                            try {
                              tf = JSON.parse(ff)
                            } catch (If) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${If.message}`
                              }
                            }
                            return LI(tf) ? {
                              part: tf,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function Oe(ff) {
                            let {
                              parts: tf,
                              index: If,
                              fontAwesomeIcons: ef,
                              onChange: Lf,
                              QV: nf,
                              onClose: Ef
                            } = ff;
                            const af = (0, bf.useContext)(wt),
                              sf = (0, bf.useRef)(null),
                              Df = tf[If],
                              zf = it(Df),
                              [uf, of] = (0, bf.useState)((() => JSON.stringify(Df, null, 2))),
                              wf = (0, bf.useMemo)((() => "other" === zf ? Te(uf).error : null), [zf, uf]);
                            (0, bf.useEffect)((() => {
                              var ff;
                              null === (ff = sf.current) || void 0 === ff || ff.focus()
                            }), []);
                            const Uf = (0, Xf.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: ff => {
                                ff.target === ff.currentTarget && Ef()
                              },
                              children: (0, Xf.jsxs)("div", {
                                ref: sf,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${If+1}: ${Zt[zf]}`,
                                tabIndex: -1,
                                onKeyDown: ff => {
                                  "Escape" === ff.key ? (ff.stopPropagation(), Ef()) : "Tab" === ff.key && sf.current && function(ff, tf) {
                                    const If = Array.from(ff.querySelectorAll(ot.d)),
                                      bf = If[0],
                                      ef = If.at(-1);
                                    if (!bf || !ef) return;
                                    const Lf = document.activeElement;
                                    !tf.shiftKey || Lf !== bf && Lf !== ff ? tf.shiftKey || Lf !== ef || (tf.preventDefault(), bf.focus()) : (tf.preventDefault(), ef.focus())
                                  }(sf.current, ff)
                                },
                                children: [(0, Xf.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Xf.jsxs)("div", {
                                    children: [(0, Xf.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", If + 1]
                                    }), (0, Xf.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Zt[zf]
                                    })]
                                  }), (0, Xf.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: Ef,
                                    children: (0, Xf.jsx)(Cf, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Xf.jsx)(Xe, {
                                  parts: tf,
                                  className: "DocsTextDialogPreview"
                                }), (0, Xf.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === zf ? (0, Xf.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Xf.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Xf.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: uf,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: ff => {
                                        of(ff.target.value);
                                        const tf = Te(ff.target.value);
                                        null !== tf.part && Lf(tf.part)
                                      }
                                    }), wf && (0, Xf.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: wf
                                    })]
                                  }) : Wt[zf].map((ff => {
                                    const tf = gt(Df, ff.path),
                                      If = ff.isRequired ? JSON.stringify(Ft(Df, ff.path)) === JSON.stringify(Df) : void 0 === tf;
                                    return (0, Xf.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Xf.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Xf.jsx)("span", {
                                          children: ff.label
                                        }), (0, Xf.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: If,
                                          "aria-label": `Reset ${ff.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Lf(Ft(Df, ff.path))
                                          },
                                          children: [(0, Xf.jsx)(Cf, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Xf.jsx)(re, {
                                        property: ff,
                                        value: tf,
                                        fontAwesomeIcons: ef,
                                        onChange: tf => {
                                          Lf(pt(Df, ff.path, tf))
                                        }
                                      }), !ff.isRequired && (0, Xf.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", ff.defaultText]
                                      })]
                                    }, ff.path.join("."))
                                  }))
                                }), (0, Xf.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, Xf.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: nf,
                                    children: [(0, Xf.jsx)(Cf, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Xf.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: Ef,
                                    children: "Done"
                                  })]
                                }), (0, Xf.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: oe.map((ff => (0, Xf.jsx)("option", {
                                    value: ff
                                  }, ff)))
                                })]
                              })
                            });
                            return af ? (0, df.createPortal)(Uf, af) : Uf
                          }
                          const ke = [{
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
                            Ke = Object.keys(xt);

                          function le(ff) {
                            let {
                              fontAwesomeIcons: tf
                            } = ff;
                            const [If, ef] = (0, bf.useState)(ke[0].parts), [nf, Ef] = (0, bf.useState)((() => II(ke[0].parts))), [af, df] = (0, bf.useState)(null), [sf, Df] = (0, bf.useState)(!1), [zf, uf] = (0, bf.useState)(null), [of, wf] = (0, bf.useState)(!1), [Uf, Jf] = (0, bf.useState)(null), rf = (0, bf.useRef)(null), Tf = II(If);
                            (0, bf.useLayoutEffect)((() => {
                              var ff;
                              if (!Uf) return;
                              const tf = ff => {
                                  var tf;
                                  return null === (tf = rf.current) || void 0 === tf ? void 0 : tf.querySelector(`[data-focus-key="${ff}"]`)
                                },
                                If = tf(Uf.key);
                              null === (ff = If && !If.disabled ? If : tf(Uf.fallback)) || void 0 === ff || ff.focus(), Jf(null)
                            }), [Uf]);
                            const Of = ff => {
                                ef(ff), Ef(II(ff)), df(null)
                              },
                              Kf = ff => {
                                Of(If.filter(((tf, If) => If !== ff))), Jf({
                                  key: `edit-${Math.min(ff,If.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              lf = (ff, tf) => {
                                const bf = [...If],
                                  [ef] = bf.splice(ff, 1);
                                bf.splice(ff + tf, 0, ef), Of(bf);
                                Jf({
                                  key: `${tf<0?"up":"down"}-${ff+tf}`,
                                  fallback: `edit-${ff+tf}`
                                })
                              };
                            return (0, Xf.jsxs)("section", {
                              ref: rf,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, Xf.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, Xf.jsxs)("div", {
                                  children: [(0, Xf.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, Xf.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, Xf.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: ke.map((ff => (0, Xf.jsx)("button", {
                                  type: "button",
                                  className: Lf()("DocsVariantChip", {
                                    Active: Tf === II(ff.parts)
                                  }),
                                  onClick: () => {
                                    Of(ff.parts)
                                  },
                                  children: ff.label
                                }, ff.label)))
                              }), (0, Xf.jsx)(Xe, {
                                parts: If,
                                className: "DocsTextEditorPreview"
                              }), (0, Xf.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, Xf.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Xf.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, Xf.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [If.map(((ff, tf) => {
                                      const bf = it(ff);
                                      return (0, Xf.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Xf.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${tf}`,
                                          "aria-label": `Edit part ${tf+1}, ${Zt[bf]}`,
                                          onClick: () => {
                                            uf(tf)
                                          },
                                          children: [(0, Xf.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Zt[bf]
                                          }), (0, Xf.jsx)(Xe, {
                                            parts: [ff],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== bf && (0, Xf.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: Ht(ff)
                                          })]
                                        }), (0, Xf.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Xf.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${tf+1} up`,
                                            "data-focus-key": `up-${tf}`,
                                            disabled: 0 === tf,
                                            onClick: () => {
                                              lf(tf, -1)
                                            },
                                            children: (0, Xf.jsx)(Cf, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Xf.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${tf+1} down`,
                                            "data-focus-key": `down-${tf}`,
                                            disabled: tf === If.length - 1,
                                            onClick: () => {
                                              lf(tf, 1)
                                            },
                                            children: (0, Xf.jsx)(Cf, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Xf.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${tf+1}`,
                                            onClick: () => {
                                              Kf(tf)
                                            },
                                            children: (0, Xf.jsx)(Cf, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, tf)
                                    })), 0 === If.length && (0, Xf.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Xf.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: ff => {
                                      "Escape" === ff.key && of && (ff.stopPropagation(), wf(!1), Jf({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Xf.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": of,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        wf(!of)
                                      },
                                      children: [(0, Xf.jsx)(Cf, {
                                        name: "plus"
                                      }), "Add a part", (0, Xf.jsx)(Cf, {
                                        name: of ? "chevron-up" : "chevron-down"
                                      })]
                                    }), of && (0, Xf.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Ke.map((ff => (0, Xf.jsx)("li", {
                                        children: (0, Xf.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (ff => {
                                              Of([...If, xt[ff]]), wf(!1), uf(If.length)
                                            })(ff)
                                          },
                                          children: Zt[ff]
                                        })
                                      }, ff)))
                                    })]
                                  })]
                                }), (0, Xf.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Xf.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, Xf.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": sf,
                                      onClick: () => {
                                        Df(!sf)
                                      },
                                      children: [(0, Xf.jsx)(Cf, {
                                        name: sf ? "check" : "pencil"
                                      }), sf ? "Done" : "Edit"]
                                    })]
                                  }), sf ? (0, Xf.jsxs)(Xf.Fragment, {
                                    children: [(0, Xf.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: nf,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: ff => {
                                        Ef(ff.target.value);
                                        const tf = nI(ff.target.value);
                                        df(tf.error), tf.parts && ef(tf.parts)
                                      }
                                    }), af && (0, Xf.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: af
                                    })]
                                  }) : (0, Xf.jsx)(kf, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${Tf})`
                                  })]
                                })]
                              }), null !== zf && zf < If.length && (0, Xf.jsx)(Oe, {
                                parts: If,
                                index: zf,
                                fontAwesomeIcons: tf,
                                onChange: ff => {
                                  ((ff, tf) => {
                                    Of(If.map(((If, bf) => bf === ff ? tf : If)))
                                  })(zf, ff)
                                },
                                QV: () => {
                                  Kf(zf), uf(null)
                                },
                                onClose: () => {
                                  uf(null), Jf({
                                    key: `edit-${zf}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Be = If(7019),
                            Qe = If(6998),
                            Ye = If(7015),
                            Ae = If(7028);
                          const Se = 40,
                            Ve = 800,
                            je = 150,
                            Re = 8e3,
                            Pe = 2e3;

                          function ye(ff, tf) {
                            return 12 * Math.log2(tf / ff)
                          }

                          function me(ff, tf) {
                            return Math.round(ff * 2 ** (tf / 12) * 10) / 10
                          }

                          function he(ff) {
                            return `${ff} ms`
                          }

                          function ve(ff) {
                            return `${ff} st`
                          }
                          const Ne = [{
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

                          function Ge(ff) {
                            let {
                              synth: tf,
                              onChange: If
                            } = ff;
                            const bf = (0, Be.h)(tf);
                            return (0, Xf.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, Xf.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Xf.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, Xf.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, Xf.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, Xf.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, Xf.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Be.d.map((ff => (0, Xf.jsx)("button", {
                                      type: "button",
                                      className: Lf()("DocsVariantChip", {
                                        Active: tf.waveform === ff
                                      }),
                                      "aria-pressed": tf.waveform === ff,
                                      onClick: () => {
                                        If({
                                          waveform: ff
                                        })
                                      },
                                      children: ff
                                    }, ff)))
                                  })]
                                }), (0, Xf.jsx)(te, {
                                  label: "Pitch",
                                  min: 0,
                                  max: ye(Se, Ve),
                                  step: .1,
                                  value: ye(Se, tf.pitchHz),
                                  format: () => `${tf.pitchHz} Hz`,
                                  onChange: ff => {
                                    If({
                                      pitchHz: me(Se, ff)
                                    })
                                  }
                                }), (0, Xf.jsx)(te, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: tf.syllableMs,
                                  format: he,
                                  onChange: ff => {
                                    If({
                                      syllableMs: ff
                                    })
                                  }
                                }), (0, Xf.jsx)(te, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: tf.volume,
                                  onChange: ff => {
                                    If({
                                      volume: ff
                                    })
                                  }
                                })]
                              }), (0, Xf.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Xf.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Xf.jsx)(te, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: tf.durationMs,
                                  format: he,
                                  onChange: ff => {
                                    If({
                                      durationMs: ff
                                    })
                                  }
                                }), (0, Xf.jsx)(te, {
                                  label: "Fade in",
                                  min: 0,
                                  max: bf.durationMs,
                                  step: 1,
                                  value: bf.attackMs,
                                  format: he,
                                  onChange: ff => {
                                    If({
                                      attackMs: ff
                                    })
                                  }
                                }), (0, Xf.jsx)(te, {
                                  label: "Fade out",
                                  min: 0,
                                  max: bf.durationMs - bf.attackMs,
                                  step: 1,
                                  value: bf.releaseMs,
                                  format: he,
                                  onChange: ff => {
                                    If({
                                      releaseMs: ff
                                    })
                                  }
                                }), (0, Xf.jsx)(te, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: tf.glideSemitones,
                                  format: ve,
                                  onChange: ff => {
                                    If({
                                      glideSemitones: ff
                                    })
                                  }
                                }), (0, Xf.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Xf.jsx)("input", {
                                    type: "checkbox",
                                    checked: null !== tf.lowpassHz,
                                    onChange: ff => {
                                      If({
                                        lowpassHz: ff.target.checked ? Pe : null
                                      })
                                    }
                                  }), (0, Xf.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== tf.lowpassHz && (0, Xf.jsx)(te, {
                                  label: "Filter",
                                  min: 0,
                                  max: ye(je, Re),
                                  step: .1,
                                  value: ye(je, tf.lowpassHz),
                                  format: () => `${tf.lowpassHz} Hz`,
                                  onChange: ff => {
                                    If({
                                      lowpassHz: me(je, ff)
                                    })
                                  }
                                })]
                              }), (0, Xf.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Xf.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Ne.map((ff => {
                                  let {
                                    key: bf,
                                    label: ef,
                                    max: Lf
                                  } = ff;
                                  return (0, Xf.jsx)(te, {
                                    label: ef,
                                    min: 0,
                                    max: Lf,
                                    step: .1,
                                    value: tf.intonation[bf],
                                    format: ve,
                                    onChange: ff => {
                                      If({
                                        intonation: {
                                          ...tf.intonation,
                                          [bf]: ff
                                        }
                                      })
                                    }
                                  }, bf)
                                }))]
                              })]
                            })
                          }
                          const Ze = Object.keys(Be.f),
                            xe = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function ie(ff) {
                            var tf;
                            const If = JSON.stringify((0, Be.h)(ff));
                            return null !== (tf = Ze.find((ff => JSON.stringify((0, Be.h)(Be.f[ff])) === If))) && void 0 !== tf ? tf : null
                          }

                          function Me(ff) {
                            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof ff || null === ff) return JSON.stringify(ff);
                            return `{\n${Object.entries(ff).map((ff=>{let[If,bf]=ff;return`${tf}    ${If}: ${Me(bf,`${tf}    `)},`})).join("\n")}\n${tf}}`
                          }

                          function We(ff, tf, If) {
                            const bf = ie(ff),
                              ef = [`    line: ${JSON.stringify(tf)},`];
                            return If && ef.push(`    speakerName: ${JSON.stringify(If)},`), ef.push("    voice,"), `const voice = ${bf?JSON.stringify(bf):Me((0,Be.h)(ff))}\n\napi.setClientOption(playerId, "dialogue", {\n${ef.join("\n")}\n})`
                          }
                          const qe = 400,
                            ge = 90;
                          let pe = null;

                          function Fe(ff, tf, If) {
                            return pe ??= new AudioContext, pe.resume(), (0, Ae.b)(pe, pe.destination, ff, tf, If, (() => {}))
                          }

                          function He() {
                            const [ff, tf] = (0, bf.useState)(Be.f.regular), [If, ef] = (0, bf.useState)(xe[0]), [nf, Ef] = (0, bf.useState)("Innkeeper"), [af, df] = (0, bf.useState)(0), sf = zb((ff => ff.volume)), Df = (0, bf.useRef)(null), zf = (0, bf.useRef)(0), uf = (0, bf.useRef)(0), of = () => {
                              var ff;
                              null === (ff = Df.current) || void 0 === ff || ff.call(Df), Df.current = null
                            };
                            (0, bf.useEffect)((() => () => {
                              var ff;
                              null === (ff = Df.current) || void 0 === ff || ff.call(Df), window.clearTimeout(zf.current)
                            }), []);
                            const wf = (0, bf.useMemo)((() => ({
                                line: If,
                                speakerName: nf || void 0,
                                voice: ff
                              })), [If, nf, ff]),
                              Uf = (0, bf.useRef)(wf);
                            Uf.current = wf;
                            const rf = ie(ff),
                              Tf = ff => {
                                window.clearTimeout(zf.current), of();
                                const {
                                  plan: tf,
                                  synth: If
                                } = (0, Ye.f)(ff);
                                If && (Df.current = Fe(If, tf.blips, sf)), df((ff => ff + 1))
                              },
                              Of = We(ff, If, nf);
                            return (0, Xf.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, Xf.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, Xf.jsxs)("div", {
                                  children: [(0, Xf.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, Xf.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, Xf.jsx)(Jf, {
                                  text: Of,
                                  label: "Copy code"
                                })]
                              }), (0, Xf.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Ze.map((ff => (0, Xf.jsx)("button", {
                                  type: "button",
                                  className: Lf()("DocsVariantChip", {
                                    Active: rf === ff
                                  }),
                                  "aria-pressed": rf === ff,
                                  onClick: () => {
                                    (ff => {
                                      const If = Be.f[ff];
                                      tf(If), Tf({
                                        ...wf,
                                        voice: If
                                      })
                                    })(ff)
                                  },
                                  children: ff
                                }, ff))), !rf && (0, Xf.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Xf.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Xf.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Xf.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Xf.jsx)(Qe.d, {
                                      display: wf
                                    }, af)
                                  }), (0, Xf.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: ff => {
                                      ff.preventDefault(), Tf(wf)
                                    },
                                    children: [(0, Xf.jsx)("input", {
                                      value: If,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: ff => {
                                        ef(ff.target.value)
                                      }
                                    }), (0, Xf.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Xf.jsx)(Cf, {
                                        name: "play"
                                      }), (0, Xf.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Xf.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: xe.map((ff => (0, Xf.jsx)("button", {
                                      type: "button",
                                      className: Lf()("DocsVariantChip", {
                                        Active: If === ff
                                      }),
                                      onClick: () => {
                                        var tf;
                                        ef(tf = ff), Tf({
                                          ...wf,
                                          line: tf
                                        })
                                      },
                                      children: ff
                                    }, ff)))
                                  }), (0, Xf.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Xf.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Xf.jsx)("input", {
                                      value: nf,
                                      placeholder: "No name",
                                      onChange: ff => {
                                        Ef(ff.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Xf.jsx)(Ge, {
                                  synth: ff,
                                  onChange: If => {
                                    const bf = {
                                      ...ff,
                                      ...If
                                    };
                                    tf(bf);
                                    const ef = {
                                        ...wf,
                                        voice: bf
                                      },
                                      Lf = performance.now();
                                    if (Lf - uf.current >= ge) {
                                      uf.current = Lf, of();
                                      const ff = (0, Ye.f)(ef).plan.blips[0];
                                      ff && (Df.current = Fe((0, Be.h)(bf), [{
                                        ...ff,
                                        atMs: 0
                                      }], sf))
                                    }
                                    window.clearTimeout(zf.current), zf.current = window.setTimeout((() => {
                                      Tf(Uf.current)
                                    }), qe)
                                  }
                                })]
                              }), (0, Xf.jsx)(kf, {
                                code: Of,
                                lang: "ts"
                              })]
                            })
                          }
                          var fL = If(7044);
                          const tL = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            IL = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            bL = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${IL}`, "g"), fL.n],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, fL.n]
                            ];

                          function eL(ff) {
                            return `${ff.pageId}#${ff.anchor}`
                          }
                          let LL, nL, EL;

                          function aL(ff) {
                            const tf = (0, Kf.f)(ff),
                              If = new Set;
                            for (const [, , bf] of tf.matchAll(Kf.b)) {
                              const ff = bf.startsWith("#") ? Zf(bf) : null,
                                tf = ff ? eL({
                                  pageId: ff.page.id,
                                  anchor: ff.anchor
                                }) : null;
                              null !== tf && (LL || (LL = new Set(yf.flatMap((ff => Yf(ff.layout) ? Nf(ff).sections.map((tf => eL({
                                pageId: ff.id,
                                anchor: tf.heading.anchor
                              }))) : [])))), LL).has(tf) && If.add(tf)
                            }
                            for (const [, , bf] of tf.matchAll(tL)) {
                              const ff = Xt(bf);
                              ff && If.add(eL(ff))
                            }
                            return If
                          }

                          function dL(ff, tf) {
                            const If = new Set,
                              bf = function(ff) {
                                return ff.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(ff);
                            for (const [, ef] of bf.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) If.add(ef);
                            for (const [ef, Lf] of bL)
                              for (const [, ff] of(0, fL.g)(bf, ef, Lf)) tf.has(ff) && If.add(ff);
                            return If
                          }

                          function cL(ff, tf, If, bf) {
                            const ef = ff.get(tf);
                            ef ? !bf && ef.some((ff => ff.pageId === If.pageId)) || ef.push(If) : ff.set(tf, [If])
                          }
                          const sL = /^[A-Za-z_$][\w$]*$/;

                          function DL(ff) {
                            return sL.test(ff.name) ? ff.name : "options"
                          }

                          function zL(ff, tf) {
                            const If = ff.params.map(DL).join(", ");
                            return tf ? `${ff.name} = (${If}) => {\n\t\n}` : `api.${ff.name}(${If})`
                          }

                          function uL(ff) {
                            let {
                              method: tf,
                              isCallback: If
                            } = ff;
                            return (0, Xf.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Xf.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [If ? (0, Xf.jsxs)(Xf.Fragment, {
                                  children: [(0, Xf.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: tf.name
                                  }), (0, Xf.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, Xf.jsxs)(Xf.Fragment, {
                                  children: [(0, Xf.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, Xf.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: tf.name
                                  }), (0, Xf.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), tf.params.map(((ff, If) => (0, Xf.jsxs)(bf.Fragment, {
                                  children: [If > 0 && (0, Xf.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Xf.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${tf.name}-${DL(ff)}`,
                                    children: ff.name
                                  })]
                                }, ff.name))), (0, Xf.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: If ? ") => " : ")"
                                }), If && !tf.returns && (0, Xf.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), tf.returns && tf.returns.type && (0, Xf.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!If && (0, Xf.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Xf.jsx)(Yt, {
                                  type: tf.returns.type
                                })]
                              })]
                            })
                          }

                          function XL(ff) {
                            let {
                              title: tf,
                              references: If
                            } = ff;
                            const ef = (0, bf.useContext)(Ct);
                            return (0, Xf.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Xf.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: tf
                              }), If.map((ff => (0, Xf.jsx)(nf.b, {
                                to: Mf(ef, hf(ff.pageId), ff.anchor),
                                children: ff.label
                              }, `${ff.pageId}#${ff.anchor}`)))]
                            })
                          }

                          function oL(ff) {
                            var tf, If;
                            let {
                              pageId: bf,
                              anchor: ef
                            } = ff;
                            const Lf = eL({
                                pageId: bf,
                                anchor: ef
                              }),
                              nf = null !== (tf = function() {
                                if (!EL) {
                                  EL = new Map;
                                  const bf = new Set(yf.filter((ff => "callbacks" === ff.layout)).flatMap((ff => Nf(ff).sections.map((ff => ff.heading.text)))));
                                  for (const ef of yf)
                                    if ("article" === ef.layout || "snippets" === ef.layout)
                                      for (const Lf of (0, Kf.w)(Nf(ef)))
                                        for (const {
                                            code: nf
                                          }
                                          of(0, Kf.j)(Lf.blocks))
                                          for (const Ef of dL(nf, bf)) {
                                            const bf = ut().get(Ef);
                                            if (bf) {
                                              var ff, tf, If;
                                              const nf = {
                                                pageId: ef.id,
                                                anchor: null !== (ff = null === (tf = Lf.heading) || void 0 === tf ? void 0 : tf.anchor) && void 0 !== ff ? ff : "",
                                                label: null !== (If = ef.navTitle) && void 0 !== If ? If : ef.title
                                              };
                                              cL(EL, eL(bf), nf, !1)
                                            }
                                          }
                                }
                                return EL
                              }().get(Lf)) && void 0 !== tf ? tf : [],
                              Ef = null !== (If = function() {
                                if (!nL) {
                                  nL = new Map;
                                  const ff = hf("changelog");
                                  for (const tf of Nf(ff).sections) {
                                    const If = new Set(tf.blocks.flatMap((ff => [...aL(ff)])));
                                    for (const bf of If) {
                                      const If = {
                                        pageId: ff.id,
                                        anchor: tf.heading.anchor,
                                        label: tf.heading.text
                                      };
                                      cL(nL, bf, If, !0)
                                    }
                                  }
                                }
                                return nL
                              }().get(Lf)) && void 0 !== If ? If : [];
                            return 0 === nf.length && 0 === Ef.length ? null : (0, Xf.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [nf.length > 0 && (0, Xf.jsx)(XL, {
                                title: "Used in",
                                references: nf
                              }), Ef.length > 0 && (0, Xf.jsx)(XL, {
                                title: "Changelog",
                                references: Ef
                              })]
                            })
                          }

                          function CL(ff) {
                            let {
                              method: tf,
                              pageId: If,
                              anchor: bf,
                              isCallback: ef
                            } = ff;
                            const Lf = ef ? void 0 : ct().get(tf.name),
                              nf = tf.description.length > 0 || null === Lf || void 0 === Lf || !Lf.description ? tf.description : (0, Kf.B)(Lf.description);
                            return (0, Xf.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Xf.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Xf.jsx)(DI, {
                                  level: 2,
                                  text: tf.name,
                                  anchor: bf,
                                  className: "DocsCardTitle"
                                }), (0, Xf.jsx)(Jf, {
                                  text: zL(tf, ef),
                                  label: ef ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Xf.jsx)(uL, {
                                method: tf,
                                isCallback: ef
                              }), Lf && null !== Lf.deprecation && (0, Xf.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Xf.jsx)("strong", {
                                  children: "Deprecated"
                                }), Lf.deprecation && (0, Xf.jsxs)(Xf.Fragment, {
                                  children: [": ", (0, Xf.jsx)(lt, {
                                    text: (Ef = Lf.deprecation, (0, fL.w)(Ef, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, fL.l)("`\\w"), (ff => {
                                      let [tf] = ff;
                                      return ut().has(tf) ? `\`${tf}\`` : tf
                                    })))
                                  })]
                                })]
                              }), nf.length > 0 && (0, Xf.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Xf.jsx)(oI, {
                                  blocks: nf
                                })
                              }), tf.params.length > 0 && (0, Xf.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Xf.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Xf.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: tf.params.map((ff => (0, Xf.jsxs)("div", {
                                    id: `${tf.name}-${DL(ff)}`,
                                    className: "DocsParam",
                                    children: [(0, Xf.jsxs)("dt", {
                                      children: [(0, Xf.jsx)("code", {
                                        className: "DocsParamName",
                                        children: ff.name
                                      }), (0, Xf.jsx)(Yt, {
                                        type: ff.type
                                      })]
                                    }), ff.description && (0, Xf.jsx)("dd", {
                                      children: (0, Xf.jsx)(lt, {
                                        text: ff.description
                                      })
                                    })]
                                  }, ff.name)))
                                })]
                              }), tf.returns && (tf.returns.type || tf.returns.description.length > 0) && (0, Xf.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Xf.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Xf.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [tf.returns.type && (0, Xf.jsx)(Yt, {
                                    type: tf.returns.type
                                  }), tf.returns.description.length > 0 && (0, Xf.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Xf.jsx)(oI, {
                                      blocks: tf.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Xf.jsx)(oL, {
                                pageId: If,
                                anchor: bf
                              })]
                            });
                            var Ef
                          }

                          function wL(ff) {
                            var tf;
                            return null !== ff.defaultValue && "undefined" !== ff.defaultValue ? ff.defaultValue : null !== (tf = ff.example) && void 0 !== tf ? tf : "value"
                          }

                          function UL(ff) {
                            let {
                              setting: tf,
                              pageId: If,
                              anchor: bf,
                              setterSnippet: ef
                            } = ff;
                            const Lf = null === tf.defaultValue ? null : rt(tf.defaultValue);
                            return (0, Xf.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Xf.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Xf.jsx)(DI, {
                                  level: 2,
                                  text: tf.name,
                                  anchor: bf,
                                  className: "DocsCardTitle"
                                }), (0, Xf.jsx)(Jf, {
                                  text: ef(tf.name, wL(tf)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Xf.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Xf.jsxs)("div", {
                                  children: [(0, Xf.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Xf.jsx)("dd", {
                                    children: (0, Xf.jsx)(Yt, {
                                      type: tf.type
                                    })
                                  })]
                                }), null !== tf.defaultValue && (0, Xf.jsxs)("div", {
                                  children: [(0, Xf.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Xf.jsx)("dd", {
                                    children: (0, Xf.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Lf && (0, Xf.jsx)(Tt, {
                                        colour: Lf
                                      }), tf.defaultValue]
                                    })
                                  })]
                                }), null !== tf.example && (0, Xf.jsxs)("div", {
                                  children: [(0, Xf.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Xf.jsx)("dd", {
                                    children: (0, Xf.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: tf.example
                                    })
                                  })]
                                })]
                              }), tf.description.length > 0 && (0, Xf.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Xf.jsx)(oI, {
                                  blocks: tf.description
                                })
                              }), (0, Xf.jsx)(oL, {
                                pageId: If,
                                anchor: bf
                              })]
                            })
                          }

                          function JL(ff) {
                            let {
                              section: tf
                            } = ff;
                            return (0, Xf.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Xf.jsx)(DI, {
                                level: 2,
                                text: tf.heading.text,
                                anchor: tf.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Xf.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Xf.jsx)(oI, {
                                  blocks: tf.blocks
                                })
                              })]
                            })
                          }

                          function rL(ff) {
                            let {
                              section: tf
                            } = ff;
                            return (0, Xf.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Xf.jsx)(DI, {
                                level: tf.heading.level,
                                text: tf.heading.text,
                                anchor: tf.heading.anchor
                              }), (0, Xf.jsx)(oI, {
                                blocks: tf.blocks
                              })]
                            })
                          }
                          const TL = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections"
                          };

                          function OL(ff) {
                            let {
                              page: tf,
                              section: If
                            } = ff;
                            if ("methods" === tf.layout || "callbacks" === tf.layout) return (0, Xf.jsx)(CL, {
                              method: lI(If),
                              pageId: tf.id,
                              anchor: If.heading.anchor,
                              isCallback: "callbacks" === tf.layout
                            });
                            if ("settings" === tf.layout) {
                              const ff = function(ff) {
                                const tf = {
                                  name: ff.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const bf of ff.blocks) {
                                  var If;
                                  if (KI(bf)) continue;
                                  const ff = "paragraph" === bf.kind ? bf.text.match(BI) : null;
                                  if (!ff) {
                                    tf.description.push(bf);
                                    continue
                                  }
                                  const ef = null !== (If = kI(ff[2])) && void 0 !== If ? If : ff[2];
                                  "Type" === ff[1] ? tf.type = ef : "Default" === ff[1] ? tf.defaultValue = ef : "" !== ef && (tf.example = ef)
                                }
                                return tf.type ? tf : null
                              }(If);
                              if (ff) return (0, Xf.jsx)(UL, {
                                setting: ff,
                                pageId: tf.id,
                                anchor: If.heading.anchor,
                                setterSnippet: tf.setterSnippet
                              })
                            }
                            return "snippets" === tf.layout ? (0, Xf.jsx)(JL, {
                              section: If
                            }) : "changelog" === tf.layout ? (0, Xf.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Xf.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Xf.jsx)(DI, {
                                  level: 2,
                                  text: If.heading.text,
                                  anchor: If.heading.anchor
                                })
                              }), (0, Xf.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Xf.jsx)(oI, {
                                  blocks: QI(If.blocks)
                                })
                              })]
                            }) : tf.gallery ? (0, Xf.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Xf.jsx)(DI, {
                                level: If.heading.level,
                                text: If.heading.text,
                                anchor: If.heading.anchor
                              }), (0, Xf.jsx)(Yb, {
                                kind: tf.gallery,
                                content: Nf(tf),
                                blocks: If.blocks
                              })]
                            }) : (0, Xf.jsx)(rL, {
                              section: If
                            })
                          }

                          function kL(ff) {
                            let {
                              page: tf,
                              onTocChange: If
                            } = ff;
                            const ef = Nf(tf),
                              [Lf, nf] = (0, bf.useState)(""),
                              Ef = "article" !== tf.layout,
                              af = UI(tf.gallery) ? tf.gallery : null,
                              df = null !== af,
                              sf = Lf.trim().toLowerCase(),
                              Df = (0, bf.useRef)(null),
                              zf = (0, bf.useCallback)((ff => {
                                var tf;
                                null === (tf = Df.current) || void 0 === tf || tf.preview(ff)
                              }), []),
                              uf = (0, bf.useMemo)((() => {
                                if (!tf.hasParticlePlayground) return [];
                                const ff = VI(ef.intro).find((ff => "names" === ff.kind && !ff.names.some((ff => null !== GI(ff.name)))));
                                return "names" === (null === ff || void 0 === ff ? void 0 : ff.kind) ? ff.names.map((ff => ff.name)) : []
                              }), [tf, ef]),
                              of = (0, bf.useMemo)((() => {
                                if (!tf.hasTextPlayground) return [];
                                const ff = ef.sections.flatMap((ff => ff.blocks.flatMap((ff => {
                                  var tf;
                                  return (null !== (tf = SI(ff)) && void 0 !== tf ? tf : []).flatMap((ff => Gt(ff.name) ? [ff.name] : []))
                                }))));
                                return [...new Set(ff)]
                              }), [tf, ef]),
                              Cf = (0, bf.useMemo)((() => sf ? ef.sections.filter((ff => function(ff, tf) {
                                return !!ff.heading.text.toLowerCase().includes(tf) || ff.blocks.some((ff => (0, Kf.f)(ff).toLowerCase().includes(tf)))
                              }(ff, sf))) : ef.sections), [ef, sf]),
                              wf = (0, bf.useMemo)((() => function(ff, tf) {
                                return "article" !== ff.layout ? tf.map((ff => ({
                                  anchor: ff.heading.anchor,
                                  text: ff.heading.text,
                                  level: 2
                                }))) : tf.flatMap((ff => {
                                  const tf = ff.blocks.flatMap((ff => "heading" === ff.kind && 3 === ff.level ? [{
                                    anchor: ff.anchor,
                                    text: ff.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: ff.heading.anchor,
                                    text: ff.heading.text,
                                    level: 2
                                  }, ...tf]
                                }))
                              }(tf, Cf)), [tf, Cf]);
                            return (0, bf.useEffect)((() => {
                              If(wf)
                            }), [wf, If]), (0, Xf.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Xf.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Xf.jsx)("h1", {
                                  className: "DocsPageTitle",
                                  children: ef.title || tf.title
                                }), (0, Xf.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: tf.summary
                                }), (0, Xf.jsx)(Fb, {
                                  page: tf
                                }), Ef && (0, Xf.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Xf.jsxs)("span", {
                                    children: [(0, Xf.jsx)("strong", {
                                      children: ef.sections.length
                                    }), " ", TL[tf.layout]]
                                  })
                                })]
                              }), "" === tf.slug && (0, Xf.jsx)(Sb, {}), af && (0, Xf.jsx)(Pb, {
                                kind: af
                              }, af), tf.hasParticlePlayground && (0, Xf.jsx)(ce, {
                                ref: Df,
                                textures: uf
                              }), !df && ef.intro.length > 0 && (0, Xf.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: tf.gallery ? (0, Xf.jsx)(Jb.Provider, {
                                  value: tf.hasParticlePlayground ? zf : null,
                                  children: (0, Xf.jsx)(Yb, {
                                    kind: tf.gallery,
                                    content: ef,
                                    blocks: ef.intro
                                  })
                                }) : (0, Xf.jsx)(oI, {
                                  blocks: QI(ef.intro)
                                })
                              }), tf.hasTextPlayground && (0, Xf.jsx)(le, {
                                fontAwesomeIcons: of
                              }), tf.hasVoicePlayground && (0, Xf.jsx)(He, {}), tf.childPageIds && (0, Xf.jsx)(Sb, {
                                cards: tf.childPageIds.map((ff => ({
                                  pageId: ff
                                }))),
                                label: tf.title
                              }), Ef && (0, Xf.jsx)(TI, {
                                className: "DocsFilterBar",
                                value: Lf,
                                placeholder: `Filter ${ef.sections.length} ${TL[tf.layout]}\u2026`,
                                label: `Filter ${TL[tf.layout]}`,
                                onChange: nf,
                                count: sf ? {
                                  visible: Cf.length,
                                  total: ef.sections.length
                                } : null
                              }), !df && (0, Xf.jsxs)("div", {
                                className: `DocsSections Layout-${tf.layout}`,
                                children: [Cf.map((ff => (0, Xf.jsx)(OL, {
                                  page: tf,
                                  section: ff
                                }, ff.heading.anchor))), 0 === Cf.length && (0, Xf.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", TL[tf.layout], " match \u201c", Lf, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const KL = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function lL(ff) {
                            let {
                              entry: tf,
                              isActive: If,
                              onNavigate: bf,
                              label: ef,
                              children: nf
                            } = ff;
                            return (0, Xf.jsx)("a", {
                              href: `#${tf.anchor}`,
                              "aria-label": ef,
                              className: Lf()(`Level${tf.level}`, {
                                Active: If
                              }),
                              "aria-current": If ? "location" : void 0,
                              onClick: ff => {
                                ff.preventDefault(), bf(tf.anchor)
                              },
                              children: nf
                            })
                          }

                          function BL(ff) {
                            let {
                              toc: tf,
                              activeAnchor: If,
                              onNavigate: ef
                            } = ff;
                            const nf = Math.max(0, tf.findIndex((ff => ff.anchor === If))),
                              Ef = (0, bf.useRef)(null),
                              af = (0, bf.useRef)(!1);
                            (0, bf.useEffect)((() => {
                              var ff, If;
                              const bf = null === (ff = Ef.current) || void 0 === ff ? void 0 : ff.closest(".DocsToc"),
                                ef = null === (If = Ef.current) || void 0 === If ? void 0 : If.querySelector(".DocsTimelineNotch.Active");
                              if (!bf || !ef) return;
                              let Lf = 0;
                              if (nf === tf.length - 1) Lf = bf.scrollHeight;
                              else if (nf > 0) {
                                const ff = bf.getBoundingClientRect(),
                                  tf = ef.getBoundingClientRect();
                                Lf = bf.scrollTop + tf.top + tf.height / 2 - (ff.top + bf.clientHeight / 2)
                              }
                              bf.scrollTo({
                                top: Lf,
                                behavior: af.current ? "smooth" : "auto"
                              }), af.current = !0
                            }), [nf, tf.length]);
                            const df = [];
                            return tf.forEach(((ff, tf) => {
                              var If, bf, ef;
                              const Lf = function(ff) {
                                  const tf = ff.trim().match(KL);
                                  return tf ? {
                                    day: tf[1],
                                    month: `${tf[2]} ${tf[3]}`
                                  } : null
                                }(ff.text),
                                nf = null !== (If = null === Lf || void 0 === Lf ? void 0 : Lf.month) && void 0 !== If ? If : null;
                              null !== nf && (null === (bf = df.at(-1)) || void 0 === bf ? void 0 : bf.month) === nf || df.push({
                                month: nf,
                                entries: []
                              }), df.at(-1).entries.push({
                                entry: ff,
                                day: null !== (ef = null === Lf || void 0 === Lf ? void 0 : Lf.day) && void 0 !== ef ? ef : null,
                                index: tf
                              })
                            })), (0, Xf.jsx)("ol", {
                              ref: Ef,
                              className: "DocsTimeline",
                              children: df.map((ff => {
                                let {
                                  month: tf,
                                  entries: If
                                } = ff;
                                return (0, Xf.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [tf && (0, Xf.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: tf
                                  }), (0, Xf.jsx)("ol", {
                                    children: If.map((ff => {
                                      let {
                                        entry: tf,
                                        day: If,
                                        index: bf
                                      } = ff;
                                      return (0, Xf.jsx)("li", {
                                        className: Lf()("DocsTimelineNotch", {
                                          Passed: bf < nf,
                                          Active: bf === nf
                                        }),
                                        children: (0, Xf.jsx)(lL, {
                                          entry: tf,
                                          isActive: bf === nf,
                                          onNavigate: ef,
                                          label: tf.text,
                                          children: (0, Xf.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== If && void 0 !== If ? If : tf.text
                                          })
                                        })
                                      }, tf.anchor)
                                    }))
                                  })]
                                }, If[0].entry.anchor)
                              }))
                            })
                          }

                          function QL(ff) {
                            let {
                              isChangelog: tf,
                              toc: If,
                              activeAnchor: bf,
                              onNavigate: ef
                            } = ff;
                            return 0 === If.length ? null : (0, Xf.jsxs)(Xf.Fragment, {
                              children: [(0, Xf.jsx)("div", {
                                className: "DocsTocTitle",
                                children: tf ? "Updates" : "On this page"
                              }), tf ? (0, Xf.jsx)(BL, {
                                toc: If,
                                activeAnchor: bf,
                                onNavigate: ef
                              }) : (0, Xf.jsx)("ul", {
                                children: If.map((ff => (0, Xf.jsx)("li", {
                                  children: (0, Xf.jsx)(lL, {
                                    entry: ff,
                                    isActive: ff.anchor === bf,
                                    onNavigate: ef,
                                    children: ff.text.replace(/`/g, "")
                                  })
                                }, ff.anchor)))
                              })]
                            })
                          }
                          const YL = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section"
                            },
                            AL = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            SL = 20,
                            VL = 10,
                            jL = 40,
                            RL = 120;
                          let PL;

                          function yL(ff) {
                            const tf = ff.gallery;
                            if (!tf) return [];
                            if (UI(tf)) return function(ff) {
                              return rI(ff).entries.map((ff => ff.name))
                            }(tf).map((If => ({
                              page: ff,
                              anchor: RI(tf, If),
                              title: If,
                              kind: AL[tf],
                              text: "",
                              listedUnder: ff.title
                            })));
                            const If = Nf(ff);
                            return (0, Kf.w)(If).flatMap((bf => {
                              const ef = bf.heading ? `${ff.title} \u203a ${bf.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : ff.title;
                              return yI(tf, If, bf.blocks).flatMap((If => "names" !== If.kind ? [] : If.names.map((bf => {
                                const Lf = If.isSongs ? "Song" : AL[tf];
                                return {
                                  page: ff,
                                  anchor: bf.anchor,
                                  title: bf.name,
                                  kind: Lf,
                                  text: "",
                                  listedUnder: ef
                                }
                              }))))
                            }))
                          }

                          function mL(ff, tf, If) {
                            const bf = ff.title.toLowerCase();
                            let ef = 0;
                            if (bf === tf) ef = 100;
                            else if (bf.startsWith(tf)) ef = 80;
                            else if (bf.includes(tf)) ef = 60;
                            else if (If.every((ff => bf.includes(ff)))) ef = 45;
                            else {
                              if (!ff.text.toLowerCase().includes(tf)) return 0;
                              ef = 20
                            }
                            return ef - Math.min(bf.length / 10, 9) + ("Page" === ff.kind ? 8 : "Method" === ff.kind ? 3 : 0) - (ff.listedUnder ? SL : 0)
                          }

                          function hL(ff, tf) {
                            const If = ff.toLowerCase().indexOf(tf),
                              bf = Math.max(0, If - RL / 3);
                            return `${bf>0?"\u2026":""}${ff.slice(bf,bf+RL)}${bf+RL<ff.length?"\u2026":""}`
                          }

                          function vL(ff) {
                            let {
                              text: tf,
                              query: If
                            } = ff;
                            const bf = If ? tf.toLowerCase().indexOf(If) : -1;
                            return -1 === bf ? (0, Xf.jsx)(Xf.Fragment, {
                              children: tf
                            }) : (0, Xf.jsxs)(Xf.Fragment, {
                              children: [tf.slice(0, bf), (0, Xf.jsx)("mark", {
                                children: tf.slice(bf, bf + If.length)
                              }), tf.slice(bf + If.length)]
                            })
                          }

                          function NL(ff) {
                            let {
                              basePath: tf,
                              onClose: If
                            } = ff;
                            const ef = (0, Ef.s)(),
                              [nf, af] = (0, bf.useState)(""),
                              [df, sf] = (0, bf.useState)(0),
                              Df = (0, bf.useRef)(null),
                              zf = (0, bf.useRef)(null),
                              uf = nf.trim().toLowerCase(),
                              of = (0, bf.useMemo)((() => {
                                const ff = (PL || (PL = yf.flatMap((ff => {
                                  const tf = Nf(ff);
                                  return [{
                                    page: ff,
                                    anchor: "",
                                    title: ff.title,
                                    kind: "Page",
                                    text: ff.summary
                                  }, ...tf.sections.flatMap((tf => {
                                    const If = tf.blocks.filter((ff => "paragraph" === ff.kind)).map(Kf.f).join(" ").replace(/[`*]/g, ""),
                                      bf = {
                                        page: ff,
                                        anchor: tf.heading.anchor,
                                        title: tf.heading.text.replace(/`/g, ""),
                                        kind: YL[ff.layout],
                                        text: If
                                      },
                                      ef = tf.blocks.flatMap((tf => "article" === ff.layout && "heading" === tf.kind && 3 === tf.level ? [{
                                        page: ff,
                                        anchor: tf.anchor,
                                        title: tf.text.replace(/`/g, ""),
                                        kind: "Section",
                                        text: bf.title
                                      }] : []));
                                    return [bf, ...ef]
                                  })), ...yL(ff)]
                                }))), PL);
                                if (!uf) return ff.filter((ff => "Page" === ff.kind));
                                const tf = uf.split(/\s+/);
                                let If = 0;
                                return ff.map((ff => ({
                                  entry: ff,
                                  score: mL(ff, uf, tf)
                                }))).filter((ff => ff.score > 0)).sort(((ff, tf) => tf.score - ff.score)).filter((ff => !ff.entry.listedUnder || (If++, If <= VL))).slice(0, jL).map((ff => ff.entry))
                              }), [uf]);
                            (0, bf.useEffect)((() => {
                              sf(0)
                            }), [uf]), (0, bf.useEffect)((() => {
                              const ff = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === ff || void 0 === ff || ff.focus()
                              }
                            }), []), (0, bf.useEffect)((() => {
                              var ff, tf;
                              null === (ff = Df.current) || void 0 === ff || null === (tf = ff.querySelector(".Active")) || void 0 === tf || tf.scrollIntoView({
                                block: "nearest"
                              })
                            }), [df]);
                            const wf = ff => {
                              ef(Mf(tf, ff.page, ff.anchor)), If()
                            };
                            return (0, Xf.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: ff => {
                                ff.target === ff.currentTarget && If()
                              },
                              children: (0, Xf.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: ff => {
                                  ff.target !== zf.current && ff.preventDefault()
                                },
                                onKeyDown: ff => {
                                  if ("Escape" === ff.key) If();
                                  else if ("Tab" === ff.key) {
                                    var tf;
                                    ff.preventDefault(), null === (tf = zf.current) || void 0 === tf || tf.focus()
                                  }
                                },
                                children: [(0, Xf.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Xf.jsx)(Cf, {
                                    name: "magnifying-glass"
                                  }), (0, Xf.jsx)("input", {
                                    ref: zf,
                                    autoFocus: !0,
                                    value: nf,
                                    placeholder: "Search methods, callbacks, settings and guides\u2026",
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": of.length > 0 ? `DocsSearchResult-${df}` : void 0,
                                    onChange: ff => {
                                      af(ff.target.value)
                                    },
                                    onKeyDown: ff => {
                                      if ("ArrowDown" === ff.key || "ArrowUp" === ff.key) {
                                        ff.preventDefault();
                                        const tf = "ArrowDown" === ff.key ? 1 : -1;
                                        sf((df + tf + of.length) % Math.max(of.length, 1))
                                      } else "Enter" === ff.key && of [df] && wf(of [df])
                                    }
                                  }), (0, Xf.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Xf.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: Df,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!uf && (0, Xf.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), of.map(((ff, tf) => {
                                    var If;
                                    return (0, Xf.jsxs)("li", {
                                      id: `DocsSearchResult-${tf}`,
                                      role: "option",
                                      "aria-selected": tf === df,
                                      className: Lf()("DocsSearchResult", {
                                        Active: tf === df
                                      }),
                                      onMouseMove: () => {
                                        sf(tf)
                                      },
                                      onClick: () => {
                                        wf(ff)
                                      },
                                      children: [(0, Xf.jsx)(Cf, {
                                        name: ff.page.icon
                                      }), (0, Xf.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Xf.jsx)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: (0, Xf.jsx)(vL, {
                                            text: ff.title,
                                            query: uf
                                          })
                                        }), ff.text && (0, Xf.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Xf.jsx)(vL, {
                                            text: hL(ff.text, uf),
                                            query: uf
                                          })
                                        })]
                                      }), (0, Xf.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === ff.kind ? "Page" : null !== (If = ff.listedUnder) && void 0 !== If ? If : `${ff.kind} \xb7 ${ff.page.title}`
                                      })]
                                    }, `${ff.page.id}#${ff.anchor}`)
                                  })), uf && 0 === of.length && (0, Xf.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", nf, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function GL(ff, tf) {
                            if (tf < 10) return `${ff.toFixed(1)}s`;
                            const If = Math.floor(ff);
                            return `${Math.floor(If/60)}:${String(If%60).padStart(2,"0")}`
                          }

                          function ZL() {
                            const ff = zb((ff => ff.track)),
                              tf = zb((ff => ff.volume)),
                              [If, ef] = (0, bf.useState)(0),
                              nf = (0, bf.useRef)(eb);
                            if ((0, bf.useEffect)((() => {
                                if (!ff) return;
                                if (ef(Cb()), "playing" !== ff.status) return;
                                let tf = 0;
                                const If = () => {
                                  ef(Cb()), tf = requestAnimationFrame(If)
                                };
                                return tf = requestAnimationFrame(If), () => {
                                  cancelAnimationFrame(tf)
                                }
                              }), [ff]), !ff) return null;
                            const Ef = "paused" !== ff.status,
                              af = Math.min(If, ff.duration);
                            return (0, Xf.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Xf.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Xf.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": Ef ? `Pause ${ff.name}` : `Play ${ff.name}`,
                                  onClick: ob,
                                  children: (0, Xf.jsx)(Cf, {
                                    name: Ef ? "pause" : "play"
                                  })
                                }), (0, Xf.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, Xf.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, Xf.jsx)("code", {
                                      children: ff.name
                                    }), (0, Xf.jsx)("span", {
                                      children: ff.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, Xf.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, Xf.jsx)("span", {
                                      children: GL(af, ff.duration)
                                    }), (0, Xf.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: ff.duration || 1,
                                      step: .01,
                                      value: af,
                                      disabled: 0 === ff.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${GL(af,ff.duration)} of ${GL(ff.duration,ff.duration)}`,
                                      onChange: ff => {
                                        const tf = Number(ff.target.value);
                                        ! function(ff) {
                                          var tf;
                                          db = ff, null === (tf = Eb) || void 0 === tf || tf.seek(ff)
                                        }(tf), ef(tf)
                                      }
                                    }), (0, Xf.jsx)("span", {
                                      children: ff.duration > 0 ? GL(ff.duration, ff.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Xf.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Xf.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === tf ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === tf ? wb(nf.current) : (nf.current = tf, wb(0))
                                    },
                                    children: (0, Xf.jsx)(Cf, {
                                      name: "volume",
                                      className: Lf()({
                                        Muted: 0 === tf
                                      })
                                    })
                                  }), (0, Xf.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: tf,
                                    "aria-label": "Volume",
                                    onChange: ff => {
                                      wb(Number(ff.target.value))
                                    }
                                  })]
                                }), (0, Xf.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var tf;
                                    null === (tf = document.querySelector(`[data-docs-track="${CSS.escape(Lb(ff.name,ff.isSong))}"]`)) || void 0 === tf || tf.focus(), Ub()
                                  },
                                  children: (0, Xf.jsx)(Cf, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var xL = If(36);
                          const iL = "docsTheme",
                            ML = window.matchMedia("(prefers-color-scheme: light)");

                          function WL(ff) {
                            let {
                              theme: tf,
                              onChange: If
                            } = ff;
                            const bf = "dark" === tf ? "light" : "dark";
                            return (0, Xf.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${bf} theme`,
                              title: `Switch to ${bf} theme`,
                              onClick: () => {
                                If(bf)
                              },
                              children: (0, Xf.jsx)(Cf, {
                                name: "dark" === tf ? "moon" : "sun"
                              })
                            })
                          }
                          const qL = "https://github.com/Bloxdy/code-api",
                            gL = "https://discord.gg/playbloxd",
                            pL = 180,
                            FL = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function HL(ff) {
                            let {
                              basePath: tf,
                              activePageId: If,
                              onNavigate: bf
                            } = ff;
                            return (0, Xf.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: mf.map((ff => (0, Xf.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Xf.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: ff.title
                                }), ff.pageIds.map((ff => {
                                  var ef;
                                  const Ef = hf(ff);
                                  return (0, Xf.jsxs)(nf.b, {
                                    to: Mf(tf, Ef),
                                    className: Lf()("DocsNavLink", {
                                      Active: Ef.id === If
                                    }),
                                    "aria-current": Ef.id === If ? "page" : void 0,
                                    onClick: bf,
                                    children: [(0, Xf.jsx)(Cf, {
                                      name: Ef.icon
                                    }), (0, Xf.jsx)("span", {
                                      children: null !== (ef = Ef.navTitle) && void 0 !== ef ? ef : Ef.title
                                    })]
                                  }, Ef.id)
                                }))]
                              }, ff.title)))
                            })
                          }

                          function fn(ff) {
                            let {
                              basePath: tf,
                              pageId: If
                            } = ff;
                            const bf = mf.flatMap((ff => ff.pageIds)),
                              ef = bf.indexOf(If),
                              Lf = ef > 0 ? hf(bf[ef - 1]) : null,
                              Ef = ef < bf.length - 1 ? hf(bf[ef + 1]) : null;
                            return (0, Xf.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [Lf ? (0, Xf.jsxs)(nf.b, {
                                className: "DocsPagerLink Previous",
                                to: Mf(tf, Lf),
                                children: [(0, Xf.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Xf.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Lf.title
                                })]
                              }) : (0, Xf.jsx)("span", {}), Ef && (0, Xf.jsxs)(nf.b, {
                                className: "DocsPagerLink Next",
                                to: Mf(tf, Ef),
                                children: [(0, Xf.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Xf.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Ef.title
                                })]
                              })]
                            })
                          }

                          function tn(ff) {
                            let {
                              basePath: tf,
                              embedded: If = !1
                            } = ff;
                            const {
                              pageSlug: ef = ""
                            } = (0, Ef.x)(), df = (0, Ef.p)(), sf = (0, Ef.s)(), Df = (zf = ef, yf.find((ff => ff.slug === zf)));
                            var zf;
                            const [uf, of] = function() {
                              const [ff, tf] = (0, bf.useState)((() => {
                                const ff = xL.l.getItem(iL);
                                return "dark" === ff || "light" === ff ? ff : null
                              })), [If, ef] = (0, bf.useState)(ML.matches ? "light" : "dark");
                              return (0, bf.useEffect)((() => {
                                const ff = () => {
                                  ef(ML.matches ? "light" : "dark")
                                };
                                return ML.addEventListener("change", ff), () => {
                                  ML.removeEventListener("change", ff)
                                }
                              }), []), [null !== ff && void 0 !== ff ? ff : If, ff => {
                                xL.l.setItem(iL, ff), tf(ff)
                              }]
                            }(), [wf, Uf] = (0, bf.useState)(null), [Jf, rf] = (0, bf.useState)(!1), [Tf, Of] = (0, bf.useState)(!1), [kf, lf] = (0, bf.useState)([]), Bf = function(ff, tf) {
                              const [If, ef] = (0, bf.useState)("");
                              return (0, bf.useEffect)((() => {
                                if (!tf) return;
                                let If = 0;
                                const bf = () => {
                                    var bf, Lf;
                                    If = 0;
                                    const nf = tf.getBoundingClientRect().top + pL;
                                    let Ef = null !== (bf = null === (Lf = ff[0]) || void 0 === Lf ? void 0 : Lf.anchor) && void 0 !== bf ? bf : "";
                                    for (const tf of ff) {
                                      const ff = document.getElementById(tf.anchor);
                                      ff && ff.getBoundingClientRect().top <= nf && (Ef = tf.anchor)
                                    }
                                    tf.scrollTop + tf.clientHeight >= tf.scrollHeight - 2 && tf.scrollTop > 0 && ff.length > 0 && (Ef = ff[ff.length - 1].anchor), ef(Ef)
                                  },
                                  Lf = () => {
                                    If || (If = requestAnimationFrame(bf))
                                  };
                                return bf(), tf.addEventListener("scroll", Lf, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(If), tf.removeEventListener("scroll", Lf)
                                }
                              }), [ff, tf]), If
                            }(kf, wf), Qf = "" === ef && df.hash ? function(ff) {
                              const tf = (0, Kf.p)(ff);
                              if (Gf(hf("welcome"), tf)) return null;
                              const If = Object.hasOwn(xf, tf) ? xf[tf] : null;
                              if (If) return {
                                page: hf(If.pageId),
                                anchor: If.anchor
                              };
                              const bf = hf("readme");
                              return Gf(bf, tf) ? {
                                page: bf,
                                anchor: tf
                              } : Zf(`#${tf}`)
                            }(df.hash) : null;
                            (0, bf.useEffect)((() => (af.c.set({
                              musicOnFromPage: !1
                            }), () => {
                              af.c.set({
                                musicOnFromPage: !0
                              }), Ub()
                            })), []), (0, bf.useEffect)((() => {
                              const ff = ff => {
                                const tf = ff.target;
                                if (tf.closest(".DocsTextDialog")) return;
                                const If = tf.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(tf.tagName);
                                "k" === ff.key && (ff.metaKey || ff.ctrlKey) || "/" === ff.key && !If ? (ff.preventDefault(), Of(!0)) : "Escape" === ff.key && rf(!1)
                              };
                              return window.addEventListener("keydown", ff), () => {
                                window.removeEventListener("keydown", ff)
                              }
                            }), []);
                            const Yf = (0, bf.useRef)(null);
                            (0, bf.useLayoutEffect)((() => {
                              var ff, tf;
                              if (!wf) return;
                              const If = Yf.current === df.pathname;
                              Yf.current = df.pathname;
                              const bf = (0, Kf.p)(df.hash),
                                ef = bf ? document.getElementById(bf) : null;
                              if (null === (ff = wf.querySelector(".DocsTargeted")) || void 0 === ff || ff.classList.remove("DocsTargeted"), null === ef || void 0 === ef || null === (tf = ef.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === tf || tf.classList.add("DocsTargeted"), ef) {
                                var Lf;
                                const ff = ef.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Lf = ef.closest(".DocsChangelogEntry")) && void 0 !== Lf ? Lf : ef).scrollIntoView({
                                  block: ff ? "center" : "start",
                                  behavior: If ? "smooth" : "auto"
                                })
                              } else If || wf.scrollTo({
                                top: 0
                              })
                            }), [wf, df.pathname, df.hash, df.key]);
                            const Af = (0, bf.useCallback)((() => {
                                rf(!1)
                              }), []),
                              Sf = (0, bf.useCallback)((ff => {
                                sf({
                                  hash: ff
                                })
                              }), [sf]);
                            if (Qf) return (0, Xf.jsx)(Ef.c, {
                              replace: !0,
                              to: Mf(tf, Qf.page, Qf.anchor)
                            });
                            if (!Df) return (0, Xf.jsx)(Ef.c, {
                              replace: !0,
                              to: tf
                            });
                            const Vf = If ? "div" : "main";
                            return (0, Xf.jsx)(Ct.Provider, {
                              value: tf,
                              children: (0, Xf.jsx)(wt.Provider, {
                                value: wf,
                                children: (0, Xf.jsxs)("div", {
                                  ref: Uf,
                                  className: Lf()("DocsSite", {
                                    Embedded: If,
                                    NavOpen: Jf
                                  }),
                                  "data-theme": uf,
                                  children: [(0, Xf.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Xf.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": Jf ? "Close menu" : "Open menu",
                                      "aria-expanded": Jf,
                                      onClick: () => {
                                        rf(!Jf)
                                      },
                                      children: (0, Xf.jsx)(Cf, {
                                        name: Jf ? "cross" : "menu"
                                      })
                                    }), (0, Xf.jsxs)(nf.b, {
                                      to: tf,
                                      className: "DocsBrand",
                                      children: [(0, Xf.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, Xf.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, Xf.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: "Code API"
                                      })]
                                    }), (0, Xf.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        Of(!0)
                                      },
                                      children: [(0, Xf.jsx)(Cf, {
                                        name: "magnifying-glass"
                                      }), (0, Xf.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Xf.jsxs)("kbd", {
                                        children: [FL ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Xf.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Xf.jsxs)("a", {
                                        href: gL,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Xf.jsx)(Cf, {
                                          name: "discord"
                                        }), (0, Xf.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), (0, Xf.jsxs)("a", {
                                        href: qL,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Xf.jsx)(Cf, {
                                          name: "external-link"
                                        }), (0, Xf.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !If && (0, Xf.jsxs)(nf.b, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Xf.jsx)(Cf, {
                                          name: "play"
                                        }), (0, Xf.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Xf.jsx)(WL, {
                                        theme: uf,
                                        onChange: of
                                      })]
                                    })]
                                  }), (0, Xf.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Xf.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Xf.jsx)(HL, {
                                        basePath: tf,
                                        activePageId: Df.id,
                                        onNavigate: Af
                                      })
                                    }), (0, Xf.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: Af
                                    }), (0, Xf.jsxs)(Vf, {
                                      className: "DocsMain",
                                      children: [(0, Xf.jsx)(kL, {
                                        page: Df,
                                        onTocChange: lf
                                      }, Df.id), (0, Xf.jsx)(fn, {
                                        basePath: tf,
                                        pageId: Df.id
                                      })]
                                    }), (0, Xf.jsx)("aside", {
                                      className: Lf()("DocsToc", {
                                        Timeline: "changelog" === Df.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Xf.jsx)(QL, {
                                        isChangelog: "changelog" === Df.layout,
                                        toc: kf,
                                        activeAnchor: Bf,
                                        onNavigate: Sf
                                      })
                                    })]
                                  }), (0, Xf.jsx)(ZL, {}), Tf && (0, Xf.jsx)(NL, {
                                    basePath: tf,
                                    onClose: () => {
                                      Of(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7028: (ff, tf, If) => {
                          If.d(tf, {
                            b: () => sf,
                            c: () => Df
                          });
                          var bf = If(7033),
                            ef = If(22);
                          const Lf = .25,
                            nf = .85,
                            Ef = .02,
                            af = .01;

                          function df(ff, tf, If, bf, ef, Lf, Ef) {
                            const {
                              waveform: af,
                              pitchHz: df,
                              attackMs: sf,
                              releaseMs: Df,
                              lowpassHz: zf
                            } = If, uf = ef + bf.durationMs / 1e3, Xf = df * 2 ** (bf.semitones / 12), of = ff.createOscillator();
                            of.type = af, of.frequency.setValueAtTime(Xf, ef), of.frequency.exponentialRampToValueAtTime(Xf * 2 ** (bf.glideSemitones / 12), uf);
                            const Cf = ef + Math.min(sf, bf.durationMs) / 1e3,
                              wf = ff.createGain();
                            wf.gain.setValueAtTime(0, ef), wf.gain.linearRampToValueAtTime(Lf, Cf), wf.gain.linearRampToValueAtTime(Lf * nf, Math.max(Cf, uf - Df / 1e3)), wf.gain.linearRampToValueAtTime(0, uf);
                            const Uf = [of];
                            if (null !== zf) {
                              const tf = ff.createBiquadFilter();
                              tf.type = "lowpass", tf.frequency.value = zf, Uf.push(tf)
                            }
                            Uf.push(wf, tf);
                            for (let nf = 1; nf < Uf.length; nf++) Uf[nf - 1].connect(Uf[nf]);
                            return of.onended = () => {
                              for (const ff of Uf.slice(0, -1)) ff.disconnect();
                              Ef()
                            }, of.start(ef), of.stop(uf), of
                          }

                          function sf(ff, tf, If, bf, ef, nf) {
                            if (0 === bf.length) return nf(), () => {};
                            const sf = Lf * If.volume * ef,
                              Df = ff.createGain();
                            Df.connect(tf);
                            const zf = ff.currentTime + Ef,
                              uf = new Set;
                            for (const Lf of bf) {
                              const tf = df(ff, Df, If, Lf, zf + Lf.atMs / 1e3, sf * Lf.level, (() => {
                                uf.delete(tf), 0 === uf.size && (Df.disconnect(), nf())
                              }));
                              uf.add(tf)
                            }
                            return () => {
                              const tf = ff.currentTime;
                              Df.gain.setTargetAtTime(0, tf, af);
                              for (const ff of uf) try {
                                ff.stop(tf + 5 * af)
                              } catch {}
                            }
                          }

                          function Df(ff, tf) {
                            var If;
                            const Lf = bf.Howler.ctx,
                              nf = bf.Howler.masterGain;
                            if (!Lf || !nf || !ef.c.get("soundOnFromAd")) return () => {};
                            const Ef = bf.Howler;
                            return null === (If = Ef._autoResume) || void 0 === If || If.call(Ef), sf(Lf, nf, ff, tf, ef.c.get("soundVolume"), (() => {
                              var ff;
                              null === (ff = Ef._autoSuspend) || void 0 === ff || ff.call(Ef)
                            }))
                          }
                        }, 6985: (ff, tf, If) => {
                          If.d(tf, {
                            c: () => Ef,
                            g: () => ef,
                            i: () => af,
                            l: () => nf,
                            p: () => Lf
                          });
                          var bf = If(6980);
                          const ef = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Lf = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            nf = `${bf.k} lists every page of the Bloxd Code API docs.`;

                          function Ef(ff, tf) {
                            return `${ff.url}${encodeURIComponent(tf.toWellFormed())}`
                          }

                          function af(ff) {
                            const tf = Ef(ef, ff);
                            return tf.length <= 3e4 ? {
                              url: tf,
                              sendsPrompt: !0
                            } : {
                              url: new URL(ef.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7033: (ff, tf, If) => {
                          If.r(tf), If.d(tf, {
                            Howl: () => ef.Howl,
                            Howler: () => ef.Howler,
                            howlerOutput: () => af,
                            howlerResumed: () => kf,
                            musicOutput: () => rf,
                            readyAudioContext: () => lf,
                            resumeHowler: () => Of,
                            whenAudioOutput: () => Cf
                          });
                          var bf, ef = If(7042),
                            Lf = If(5750),
                            nf = If(6453);
                          const Ef = ef.Howler,
                            af = Ef;

                          function df() {
                            var ff, tf;
                            if (Ef.ctx || !Ef.usingWebAudio || "undefined" === typeof AudioContext || !(0, nf.n)()) return;
                            const If = navigator.audioSession;
                            let bf;
                            "auto" === (null === If || void 0 === If ? void 0 : If.type) && (If.type = "ambient");
                            try {
                              bf = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const ef = bf.createGain();
                            ef.gain.setValueAtTime(Ef._muted ? 0 : null !== (ff = Ef._volume) && void 0 !== ff ? ff : 1, bf.currentTime), ef.connect(bf.destination), Ef.ctx = bf, Ef.masterGain = ef, null === (tf = Ef._setup) || void 0 === tf || tf.call(Ef)
                          }
                          Ef._mobileUnloaded = !0;
                          const sf = Ef.volume.bind(ef.Howler);
                          Ef.volume = function() {
                            return df(), sf(...arguments)
                          };
                          const Df = Ef.mute.bind(ef.Howler);
                          Ef.mute = ff => (df(), Df(ff));
                          const zf = ef.Howl.prototype,
                            uf = zf.init;
                          zf.init = function(ff) {
                            return df(), uf.call(this, ff)
                          };
                          let Xf = [];
                          const of = Ef._setup;

                          function Cf(ff) {
                            Ef.ctx && Ef.masterGain ? ff() : Xf.push(ff)
                          }

                          function wf() {
                            for (; Ef._html5AudioPool.length < Ef.html5PoolSize;) {
                              const ff = new Audio;
                              ff._unlocked = !0, Ef._releaseHtml5Audio(ff)
                            }
                            for (const tf of Ef._howls)
                              if (!tf._webAudio)
                                for (const If of tf._getSoundIds()) {
                                  var ff;
                                  const bf = null === (ff = tf._soundById(If)) || void 0 === ff ? void 0 : ff._node;
                                  bf && !bf._unlocked && (bf._unlocked = !0, bf.load())
                                }
                          }
                          Ef._setup = function() {
                            if (null === of || void 0 === of || of.call(this), Ef.ctx && Ef.masterGain && Xf.length > 0) {
                              const tf = Xf;
                              Xf = [];
                              for (const If of tf) try {
                                If()
                              } catch (ff) {
                                console.error("Audio output waiter failed", ff)
                              }
                            }
                          }, (0, nf.n)() && (Ef._unlockAudio = () => {
                            const ff = Ef.ctx;
                            if (Ef._audioUnlocked || !ff) return;
                            Ef.autoUnlock = !1;
                            const tf = ff.createBuffer(1, 1, 22050);
                            Ef._scratchBuffer = tf;
                            const If = new AbortController;
                            let bf = "afterPaint";
                            const ef = () => {
                                var bf;
                                if (Ef._audioUnlocked) return;
                                null === (bf = Ef._autoResume) || void 0 === bf || bf.call(Ef);
                                const ef = ff.createBufferSource();
                                ef.buffer = tf, ef.connect(ff.destination), ef.start(0), ff.resume().catch((() => {})), ef.onended = () => {
                                  ef.disconnect(0), Ef._audioUnlocked = !0, If.abort();
                                  for (const ff of Ef._howls) ff._emit("unlock")
                                }
                              },
                              af = () => {
                                wf(), ef()
                              },
                              df = tf => {
                                if (wf(), "inTap" === bf) {
                                  if ("running" === ff.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), ef()
                                } else "afterPaint" === bf && (bf = "queued", (0, Lf.b)(tf.timeStamp, (() => {
                                  bf = "inTap", ef()
                                })))
                              };
                            for (const Lf of ["touchstart", "touchend"]) document.addEventListener(Lf, af, {
                              capture: !0,
                              signal: If.signal
                            });
                            for (const Lf of nf.e) document.addEventListener(Lf, df, {
                              capture: !0,
                              signal: If.signal
                            })
                          });
                          let Uf = 0;
                          const Jf = null === (bf = Ef._autoSuspend) || void 0 === bf ? void 0 : bf.bind(ef.Howler);

                          function rf() {
                            lf();
                            const {
                              ctx: ff,
                              masterGain: tf
                            } = Ef;
                            return ff && tf ? {
                              ctx: ff,
                              destination: tf,
                              holdAwake: ff => {
                                var tf, If;
                                (Uf += ff ? 1 : -1, ff) ? null === (tf = Ef._autoResume) || void 0 === tf || tf.call(Ef): null === (If = Ef._autoSuspend) || void 0 === If || If.call(Ef)
                              },
                              sleep: () => {
                                var tf;
                                if (Uf > 0 || "suspending" === Ef.state || "running" !== ff.state) return;
                                Tf(), null === (tf = Ef._autoSuspend) || void 0 === tf || tf.call(Ef);
                                const If = Ef._suspendTimer;
                                if (null === If || void 0 === If) return;
                                clearTimeout(If), Ef._suspendTimer = null, Ef.state = "suspending";
                                const bf = () => {
                                  var ff, tf;
                                  (Ef.state = "suspended", Ef._resumeAfterSuspend) && (delete Ef._resumeAfterSuspend, null === (ff = Ef._autoResume) || void 0 === ff || ff.call(Ef), null === (tf = Ef._autoSuspend) || void 0 === tf || tf.call(Ef))
                                };
                                ff.suspend().then(bf, bf)
                              },
                              wake: Of
                            } : null
                          }

                          function Tf() {
                            Ef._suspendTimer && (clearTimeout(Ef._suspendTimer), Ef._suspendTimer = null)
                          }

                          function Of() {
                            const ff = Ef.ctx;
                            if (ff && "running" !== ff.state) {
                              if ("suspending" === Ef.state) return Ef._resumeAfterSuspend = !0, void ff.resume().catch((() => {}));
                              Tf(), ff.resume().then(Kf, (() => {}))
                            }
                          }

                          function kf() {
                            "suspending" !== Ef.state ? Kf() : Ef._resumeAfterSuspend = !0
                          }

                          function Kf() {
                            var ff;
                            Ef.state = "running";
                            for (const tf of Ef._howls) tf._emit("resume");
                            null === (ff = Ef._autoSuspend) || void 0 === ff || ff.call(Ef)
                          }

                          function lf() {
                            var ff;
                            (Ef.volume(), Ef.ctx && Ef.autoUnlock) && (null === (ff = Ef._unlockAudio) || void 0 === ff || ff.call(Ef))
                          }
                          Jf && (Ef._autoSuspend = () => Uf > 0 ? ef.Howler : Jf())
                        }, 6953: (ff, tf, If) => {
                          If.d(tf, {
                            A: () => nf,
                            B: () => Ef,
                            F: () => lf,
                            e: () => Kf,
                            f: () => rf,
                            j: () => Sf,
                            k: () => Af,
                            l: () => wf,
                            m: () => Of,
                            p: () => Jf,
                            q: () => Tf,
                            t: () => Bf,
                            v: () => Qf,
                            w: () => Yf,
                            x: () => Uf
                          });
                          var bf = If(6955);
                          const ef = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let Lf = ef;

                          function nf(ff) {
                            Lf = null !== ff && void 0 !== ff ? ff : ef
                          }

                          function Ef() {
                            return Lf
                          }
                          const af = new Set,
                            df = new Set;
                          let sf = -1;
                          const Df = new Set,
                            zf = new Set;
                          let uf = 0,
                            Xf = 0;
                          const of = new Set, Cf = new Set;

                          function wf(ff) {
                            return af.add(ff), () => {
                              af.delete(ff)
                            }
                          }

                          function Uf(ff, tf) {
                            for (const bf of af) try {
                              bf(ff)
                            } catch (If) {
                              tf(If)
                            }
                          }

                          function Jf(ff) {
                            return df.add(ff), () => {
                              df.delete(ff)
                            }
                          }

                          function rf(ff, tf) {
                            const If = sf < 0 ? 0 : ff - sf;
                            sf = ff;
                            for (const ef of df) try {
                              ef(If)
                            } catch (bf) {
                              tf(bf)
                            }
                          }

                          function Tf(ff) {
                            return Df.add(ff), () => {
                              Df.delete(ff)
                            }
                          }

                          function Of(ff) {
                            return zf.add(ff), () => {
                              zf.delete(ff)
                            }
                          }
                          let kf = 0;

                          function Kf(ff) {
                            kf += ff
                          }

                          function lf() {
                            const ff = kf;
                            return kf = 0, ff
                          }

                          function Bf(ff) {
                            return of.add(ff), () => {
                              of.delete(ff)
                            }
                          }

                          function Qf(ff) {
                            return Cf.add(ff), () => {
                              Cf.delete(ff)
                            }
                          }

                          function Yf() {
                            uf = 0, Xf = 0, sf = -1
                          }

                          function Af(ff, tf) {
                            if ("paced" === ff) return Xf += tf, null;
                            if ("drawn" !== ff && "skipped" !== ff) return null;
                            const If = tf + Xf;
                            return Xf = 0, If
                          }

                          function Sf(ff, tf, If, ef) {
                            const Lf = (0, bf.k)(tf),
                              nf = ff > 0 ? performance.now() : 0;
                            for (let bf = 0; bf < ff; bf++)
                              for (const ff of of) try {
                                ff()
                              } catch (Ef) {
                                ef(Ef)
                              }
                            if (ff > 0 && Kf(performance.now() - nf), null !== If) {
                              for (const ff of Df) try {
                                ff(If)
                              } catch (Ef) {
                                ef(Ef)
                              }
                              uf += If
                            }
                            if ("drawn" === tf) {
                              const ff = uf;
                              uf = 0;
                              for (const tf of zf) try {
                                tf(ff)
                              } catch (Ef) {
                                ef(Ef)
                              }
                            }
                            for (const bf of Cf) try {
                              bf(ff, Lf)
                            } catch (Ef) {
                              ef(Ef)
                            }
                          }
                        }, 6968: (ff, tf, If) => {
                          If.d(tf, {
                            b: () => af,
                            c: () => Lf,
                            e: () => Ef
                          });
                          var bf = If(3924),
                            ef = If(6972);

                          function Lf(ff) {
                            let {
                              action: tf,
                              flags: If
                            } = ff;
                            return "mid-fire" === tf && 0 !== (If & bf.d.AltLeftClick)
                          }
                          const nf = new Set;

                          function Ef(ff) {
                            return nf.add(ff), () => {
                              nf.delete(ff)
                            }
                          }

                          function af(ff) {
                            const tf = ef.b[255 & ff];
                            if (void 0 === tf) return;
                            const If = ff >>> 8 & 255,
                              Lf = {
                                action: tf,
                                down: 0 !== (If & bf.d.Down),
                                flags: If,
                                press: ff >>> 16
                              };
                            for (const bf of nf) bf(Lf)
                          }
                        }, 6972: (ff, tf, If) => {
                          If.d(tf, {
                            b: () => ef,
                            d: () => Lf,
                            h: () => nf,
                            i: () => bf,
                            m: () => Ef
                          });
                          const bf = {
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
                            ef = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            Lf = {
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
                            nf = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            Ef = [16]
                        }, 6974: (ff, tf, If) => {
                          If.d(tf, {
                            c: () => Ef,
                            g: () => nf,
                            h: () => df
                          });
                          var bf = If(3924),
                            ef = If(3927);
                          const Lf = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function nf(ff) {
                            return ff instanceof HTMLElement && (!!(ff.isContentEditable || ff instanceof HTMLTextAreaElement || ff instanceof HTMLSelectElement) || ff instanceof HTMLInputElement && !Lf.has(ff.type))
                          }

                          function Ef(ff) {
                            let tf = null;
                            const If = If => {
                                const ef = nf(If);
                                ef !== tf && (tf = ef, ff(bf.l.UiCapture, bf.x.Keyboard, 0, 0, ef ? bf.x.Keyboard : 0))
                              },
                              ef = ff => {
                                If(ff.target)
                              },
                              Lf = ff => {
                                If(ff.relatedTarget)
                              },
                              Ef = () => {
                                If(document.activeElement)
                              },
                              af = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", ef, af), document.addEventListener("focusout", Lf, af), document.addEventListener("keydown", Ef, af), If(document.activeElement), () => {
                              document.removeEventListener("focusin", ef, af), document.removeEventListener("focusout", Lf, af), document.removeEventListener("keydown", Ef, af)
                            }
                          }
                          const af = new Map;

                          function df(ff, tf) {
                            var If;
                            let bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            af.set(bf, (null !== (If = af.get(bf)) && void 0 !== If ? If : 0) & ~ff | tf & ff);
                            let Lf = 0;
                            for (const ef of af.values()) Lf |= ef;
                            return (0, ef.x)(ff, Lf & ff)
                          }
                        }, 6922: (ff, tf, If) => {
                          If.d(tf, {
                            B: () => zf,
                            b: () => bf,
                            c: () => nf,
                            f: () => Cf,
                            j: () => of,
                            m: () => Ef,
                            p: () => ef,
                            t: () => Lf,
                            w: () => Xf,
                            y: () => uf
                          });
                          const bf = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

                          function ef(ff) {
                            try {
                              return decodeURIComponent(ff.slice(1))
                            } catch {
                              return ff.slice(1)
                            }
                          }

                          function Lf(ff) {
                            return ff.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
                          }
                          const nf = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${bf.source}`, "g");

                          function Ef(ff, tf) {
                            return 2 === ff.length ? tf.replace(/^ (.*) $/, "$1") : tf
                          }

                          function af(ff) {
                            return "" === ff.trim()
                          }

                          function df(ff) {
                            const tf = [];
                            for (const If of ff.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) tf.length > 0 && tf[tf.length - 1].endsWith("\\") ? tf[tf.length - 1] += `|${If}` : tf.push(If);
                            return tf.map((ff => ff.trim().replaceAll("\\|", "|")))
                          }
                          const sf = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

                          function Df(ff) {
                            const tf = [],
                              If = [{
                                indent: -1,
                                items: tf
                              }];
                            let bf = null;
                            for (const ef of ff) {
                              const ff = ef.match(sf);
                              if (!ff) {
                                bf && (bf.text += ` ${ef.trim()}`);
                                continue
                              }
                              const tf = ff[1].replace(/\t/g, "  ").length;
                              for (; tf <= If[If.length - 1].indent;) If.pop();
                              bf = {
                                text: ff[3].trim(),
                                children: []
                              }, If[If.length - 1].items.push(bf), If.push({
                                indent: tf,
                                items: bf.children
                              })
                            }
                            return tf
                          }

                          function zf(ff) {
                            const tf = ff.replace(/\r\n/g, "\n").split("\n"),
                              If = [];
                            let bf = 0;
                            for (; bf < tf.length;) {
                              const ff = tf[bf];
                              if (af(ff)) {
                                bf++;
                                continue
                              }
                              const ef = ff.match(/^\s*```\s*(\w*)\s*$/);
                              if (ef) {
                                const ff = [];
                                for (bf++; bf < tf.length && !/^\s*```\s*$/.test(tf[bf]);) ff.push(tf[bf]), bf++;
                                bf++, If.push({
                                  kind: "code",
                                  lang: ef[1] || "text",
                                  code: ff.join("\n").replace(/\s+$/, "")
                                });
                                continue
                              }
                              const nf = ff.match(/^(#{1,6})\s+(.+?)\s*#*$/);
                              if (nf) {
                                const ff = nf[2].trim();
                                If.push({
                                  kind: "heading",
                                  level: nf[1].length,
                                  text: ff,
                                  anchor: Lf(ff)
                                }), bf++;
                                continue
                              }
                              if (/^\s*(-{3,}|\*{3,})\s*$/.test(ff)) {
                                If.push({
                                  kind: "rule"
                                }), bf++;
                                continue
                              }
                              if (ff.trim().startsWith("|") && bf + 1 < tf.length && /^\s*\|[\s:|-]+\|\s*$/.test(tf[bf + 1])) {
                                const ef = df(ff),
                                  Lf = [];
                                for (bf += 2; bf < tf.length && tf[bf].trim().startsWith("|");) Lf.push(df(tf[bf])), bf++;
                                If.push({
                                  kind: "table",
                                  header: ef,
                                  rows: Lf
                                });
                                continue
                              }
                              if (ff.startsWith(">")) {
                                const ff = [];
                                for (; bf < tf.length && tf[bf].startsWith(">");) ff.push(tf[bf].replace(/^>\s?/, "")), bf++;
                                If.push({
                                  kind: "quote",
                                  blocks: zf(ff.join("\n"))
                                });
                                continue
                              }
                              if (sf.test(ff)) {
                                const ef = [],
                                  Lf = /^\s*\d+\./.test(ff);
                                for (; bf < tf.length && !af(tf[bf]) && (sf.test(tf[bf]) || /^\s+\S/.test(tf[bf]));) ef.push(tf[bf]), bf++;
                                If.push({
                                  kind: "list",
                                  ordered: Lf,
                                  items: Df(ef)
                                });
                                continue
                              }
                              const Ef = [];
                              for (; bf < tf.length && !af(tf[bf]) && !/^\s*```/.test(tf[bf]) && !/^#{1,6}\s/.test(tf[bf]) && !tf[bf].startsWith(">") && !sf.test(tf[bf]) && (!tf[bf].trim().startsWith("|") || 0 !== Ef.length);) Ef.push(tf[bf].trim()), bf++;
                              0 === Ef.length && (Ef.push(tf[bf].trim()), bf++), If.push({
                                kind: "paragraph",
                                text: Ef.join(" ")
                              })
                            }
                            return If
                          }

                          function uf(ff) {
                            let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                            const If = zf(ff);
                            let bf = "";
                            const ef = [],
                              Lf = [],
                              nf = new Map;
                            for (const df of If) {
                              if ("heading" === df.kind) {
                                var Ef;
                                const ff = (null !== (Ef = nf.get(df.anchor)) && void 0 !== Ef ? Ef : 0) + 1;
                                nf.set(df.anchor, ff), ff > 1 && (df.anchor = `${df.anchor}-${ff}`)
                              }
                              if ("heading" === df.kind && 1 === df.level && !bf) {
                                bf = df.text;
                                continue
                              }
                              if ("heading" === df.kind && df.level <= tf) {
                                Lf.push({
                                  heading: df,
                                  blocks: []
                                });
                                continue
                              }
                              const ff = Lf.at(-1);
                              ff ? ff.blocks.push(df) : ef.push(df)
                            }
                            const af = ff => {
                              for (;
                                "rule" === (null === (tf = ff.at(-1)) || void 0 === tf ? void 0 : tf.kind);) {
                                var tf;
                                ff.pop()
                              }
                            };
                            af(ef);
                            for (const df of Lf) af(df.blocks);
                            return {
                              title: bf,
                              intro: ef,
                              sections: Lf
                            }
                          }

                          function Xf(ff) {
                            return [{
                              heading: null,
                              blocks: ff.intro
                            }, ...ff.sections.map((ff => ({
                              heading: ff.heading,
                              blocks: ff.blocks
                            })))]
                          }

                          function of(ff) {
                            return ff.flatMap((ff => "code" === ff.kind ? [ff] : "quote" === ff.kind ? of(ff.blocks) : []))
                          }

                          function Cf(ff) {
                            switch (ff.kind) {
                              case "heading":
                              case "paragraph":
                                return ff.text;
                              case "code":
                                return ff.code;
                              case "table":
                                return [ff.header, ...ff.rows].map((ff => ff.join(" "))).join(" ");
                              case "list": {
                                const tf = ff => ff.map((ff => `${ff.text} ${tf(ff.children)}`)).join(" ");
                                return tf(ff.items)
                              }
                              case "quote":
                                return ff.blocks.map(Cf).join(" ");
                              case "rule":
                                return ""
                            }
                          }
                        }, 6980: (ff, tf, If) => {
                          If.d(tf, {
                            c: () => ef,
                            d: () => af,
                            g: () => Lf,
                            k: () => nf,
                            l: () => Ef,
                            m: () => Cf,
                            n: () => sf,
                            r: () => Df,
                            s: () => of,
                            t: () => uf
                          });
                          var bf = If(761);
                          const ef = 24e3,
                            Lf = "/docs/llms.txt",
                            nf = `${bf.e}${Lf}`,
                            Ef = "/llms.txt",
                            af = "/docs/llms-full.txt";

                          function df(ff) {
                            return ff || "index"
                          }

                          function sf(ff) {
                            return `/docs/${df(ff)}.md`
                          }

                          function Df(ff, tf) {
                            return `/docs/${df(ff)}/${tf+1}.md`
                          }
                          const zf = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;

                          function uf(ff) {
                            const tf = zf.exec(ff);
                            return null === tf ? null : {
                              name: tf[1],
                              part: void 0 === tf[2] ? null : Number(tf[2])
                            }
                          }
                          const Xf = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;

                          function of(ff) {
                            const tf = Xf.exec(ff);
                            if (null === tf) return null;
                            const [, If = "", bf] = tf;
                            return void 0 === bf ? sf(If) : Df(If, Number(bf) - 1)
                          }

                          function Cf(ff) {
                            return `/docsHtml/${df(ff)}.html`
                          }
                        }, 7044: (ff, tf, If) => {
                          function bf(ff) {
                            return {
                              notAfter: ff
                            }
                          }
                          If.d(tf, {
                            A: () => Df,
                            d: () => af,
                            g: () => df,
                            j: () => Ef,
                            l: () => bf,
                            n: () => ef,
                            p: () => Lf,
                            s: () => nf,
                            w: () => sf
                          });
                          const ef = bf("\\w$."),
                            Lf = bf("\\w.,");

                          function nf(ff) {
                            return tf => af(tf, ff)
                          }

                          function Ef(ff) {
                            return tf => !ff.test(tf.input.slice(0, tf.index))
                          }

                          function af(ff, tf) {
                            return ff.index > 0 && new RegExp(`[${tf}]`).test(ff.input[ff.index - 1])
                          }

                          function df(ff, tf, If) {
                            return function(ff) {
                              return void 0 !== ff && "function" !== typeof ff
                            }(If) ? function(ff, tf, If) {
                              const bf = tf.flags.replace(/[gy]/g, ""),
                                ef = new RegExp(`[^${If}](?:${tf.source})`, `${bf}g`),
                                Lf = [],
                                nf = If => {
                                  const bf = If.index + If[0].length;
                                  return ("" === If[0] ? zf(ff, tf, bf) : bf) - 1
                                },
                                Ef = new RegExp(`(?:${tf.source})`, `${bf}y`).exec(ff);
                              if (Ef) {
                                if (Lf.push(Ef), !tf.global) return Lf;
                                ef.lastIndex = nf(Ef)
                              }
                              for (let af = ef.exec(ff); af; af = ef.exec(ff)) {
                                const If = zf(ff, tf, af.index) - af.index;
                                if (af[0] = af[0].slice(If), af.index += If, Lf.push(af), !tf.global) break;
                                ef.lastIndex = nf(af)
                              }
                              return Lf
                            }(ff, tf, If.notAfter) : function(ff, tf, If) {
                              const bf = new RegExp(tf.source, `${tf.flags.replace(/[gy]/g,"")}g`),
                                ef = [];
                              for (let Lf = bf.exec(ff); Lf; Lf = bf.exec(ff))
                                if (!If || If(Lf)) {
                                  if (ef.push(Lf), !tf.global) break;
                                  "" === Lf[0] && (bf.lastIndex = zf(ff, tf, bf.lastIndex))
                                } else bf.lastIndex = zf(ff, tf, Lf.index);
                              return ef
                            }(ff, tf, If)
                          }

                          function sf(ff, tf, If, bf) {
                            let ef = "",
                              Lf = 0;
                            for (const nf of df(ff, tf, If)) ef += ff.slice(Lf, nf.index) + bf(nf), Lf = nf.index + nf[0].length;
                            return ef + ff.slice(Lf)
                          }

                          function Df(ff, tf, If) {
                            const bf = [];
                            let ef = 0;
                            for (const Lf of df(ff, tf, If)) bf.push(ff.slice(ef, Lf.index)), ef = Lf.index + Lf[0].length;
                            return [...bf, ff.slice(ef)]
                          }

                          function zf(ff, tf, If) {
                            var bf;
                            return If + (tf.unicode && (null !== (bf = ff.codePointAt(If)) && void 0 !== bf ? bf : 0) > 65535 ? 2 : 1)
                          }
                        }, 6993: (ff, tf, If) => {
                          If.d(tf, {
                            b: () => bf
                          });
                          const bf = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }
                      }; Object.freeze(modules);
                      for (const ff in modules) Object.freeze(modules[ff]);