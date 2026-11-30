export const id = 130;
export const ids = [130];
export const modules = {
  6177: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Us,
      e: () => vs
    });
    var Ts = fs(53),
      ws = fs(1602),
      Ds = fs(1260),
      Ks = fs(101),
      ls = fs(4567),
      Fs = fs(1357);

    function vs() {
      return !(0, Ks.isMobile)()
    }

    function Us(ss) {
      let {
        disabled: Qs,
        openFolderPicker: fs,
        onFiles: Ks
      } = ss;
      const {
        t: Us
      } = (0, Ds.D)(), Hs = (0, Ts.useRef)(null);
      return (0, Fs.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Fs.jsx)("input", {
          ref: Hs,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ss) {
            const Qs = Array.from(ss.target.files);
            ss.target.value = "", Ks(Qs)
          }
        }), vs() && (0, Fs.jsx)(ws.h, {
          disabled: Qs,
          onClick: fs,
          children: Us("general:chooseFolder")
        }), (0, Fs.jsx)(ws.h, {
          disabled: Qs,
          onClick: () => {
            (0, ls.f)(Hs.current)
          },
          children: Us("general:chooseZip")
        })]
      })
    }
  },
  6162: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      d: () => Ks,
      g: () => Ds
    });
    var Ts = fs(6171);
    const ws = [ss => ss.strict ? "strict" : "nonStrict", ss => ss.program];

    function Ds(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Ts = {};
      for (const ws in fs) Ts[ws] = `\0${ws}\0`;
      return ss(Qs, Ts).replace(/\0(\w+)\0/g, ((ss, Qs) => fs[Qs]))
    }

    function Ks(ss) {
      return null === ss.file ? null : ss.line > 0 ? `${ss.file}:${ss.line}` : ss.file
    }

    function ls(ss) {
      const Qs = new Map(ss.map((ss => [Fs(ss).join("."), ss])));
      if (0 === Qs.size) return [];
      const fs = Us([...Qs.values()]);
      return 0 === fs[0].length ? [] : fs
    }

    function Fs(ss) {
      return ws.map((Qs => Qs(ss)))
    }
    const vs = ws.map((ss => new Set(Ts.e.map(ss)).size));

    function Us(ss) {
      const Qs = ws.map((Qs => new Set(ss.map(Qs)))),
        fs = Qs.reduce(((ss, Qs) => ss * Qs.size), 1),
        Ts = Qs.every(((ss, Qs) => 1 === ss.size || ss.size === vs[Qs]));
      if (fs === ss.length && Ts) return [ws.filter(((ss, fs) => 1 === Qs[fs].size)).map((Qs => Qs(ss[0])))];
      let Ds = null;
      for (let Ks = 0; Ks < ws.length; Ks++) {
        if (1 === Qs[Ks].size) continue;
        const fs = Hs(ss, ws[Ks]).flatMap(Us);
        (null === Ds || fs.length < Ds.length) && (Ds = fs)
      }
      return Ds
    }

    function Hs(ss, Qs) {
      const fs = new Map;
      for (const ws of ss) {
        var Ts;
        const ss = Qs(ws);
        fs.set(ss, [...null !== (Ts = fs.get(ss)) && void 0 !== Ts ? Ts : [], ws])
      }
      return [...fs.values()]
    }
  },
  7758: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      ShaderPackPublishForm: () => ns
    });
    var Ts = fs(53),
      ws = fs(7725),
      Ds = fs(194),
      Ks = fs(6175),
      ls = fs(1500),
      Fs = fs(1602),
      vs = fs(1839),
      Us = fs(1183),
      Hs = fs(7764),
      as = fs(7772),
      Bs = fs(1653),
      Os = fs(1260),
      As = fs(7778),
      Ms = fs(7815),
      ys = fs(7722),
      es = fs(1357);

    function ns(ss) {
      var Qs, fs, Hs;
      let {
        existing: ns,
        onPublished: cs
      } = ss;
      const {
        t: Cs
      } = (0, Os.D)(), {
        userContext: ks,
        isUserContextUpdating: hs
      } = (0, Us.e)(), [Zs, Ls] = (0, Ts.useState)(null), [ds, ts] = (0, Ts.useState)(0), [rs, us] = (0, Ts.useState)(null !== (Qs = null === ns || void 0 === ns ? void 0 : ns.name) && void 0 !== Qs ? Qs : ""), Is = (0, Ts.useRef)(rs), ps = (0, Ts.useRef)(""), xs = ss => {
        Is.current = ss, us(ss)
      }, [qs, ms] = (0, Ts.useState)(null !== (fs = null === ns || void 0 === ns ? void 0 : ns.description) && void 0 !== fs ? fs : ""), is = (0, Ts.useRef)(qs), Vs = (0, Ts.useRef)(""), Es = ss => {
        is.current = ss, ms(ss)
      }, [zs, Ys] = (0, Ts.useState)(!1), {
        loading: gs,
        error: bs,
        setError: Ws,
        onFiles: Xs
      } = (0, as.i)((async ss => {
        const Qs = await (0, As.loadPageShaderPackCompiler)();
        if (!Qs) return void Ws(Cs("shaderPack:compilerUnavailable"));
        const fs = await (0, Ms.e)(Qs, ss.files);
        if (Ls({
            pack: ss,
            validation: fs,
            sourceBytes: (0, Ks.y)(ss.files)
          }), !ns) {
          var Ts;
          if ("" !== Is.current.trim() && Is.current !== ps.current || (ps.current = (0, ws.R)(ss.manifest.name.trim(), ws.w), xs(ps.current)), "" === is.current.trim() || is.current === Vs.current) Vs.current = (0, ws.R)((null !== (Ts = ss.manifest.description) && void 0 !== Ts ? Ts : "").trim(), ws.p), Es(Vs.current);
          ts((ss => ss + 1))
        }
      })), Rs = !hs && !ks.isLoggedIn() && !Ds.d.offlineMode, Ps = rs.trim(), os = Ps.length < ws.A, Ss = null !== Zs && !1 !== (null === (Hs = Zs.validation) || void 0 === Hs ? void 0 : Hs.ok) && !gs && !os && !Rs && !hs;
      return (0, es.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, es.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: ns ? Cs("shaderPackListing:uploadIntro", {
            minutes: String(ws.G / 6e4)
          }) : Cs("shaderPackListing:publishIntro")
        }), (0, es.jsx)(Gs, {}), Rs && (0, es.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: Cs("shaderPackListing:publishNeedsLogin")
        }), (0, es.jsx)(as.e, {
          busy: gs,
          disabled: gs || zs,
          onFiles: ss => {
            Ls(null), Xs(ss)
          }
        }), Zs && (0, es.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, es.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Zs.pack.manifest.name
          }), (0, es.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [Cs("shaderPackListing:sizeValue", {
              kilobytes: String((0, ys.W)(Zs.sourceBytes))
            }), " \xb7", " ", Cs("shaderPackListing:filesValue", {
              files: String(Zs.pack.files.length)
            })]
          }), (0, es.jsx)(Ns, {
            picked: Zs
          })]
        }), !ns && (0, es.jsxs)(es.Fragment, {
          children: [(0, es.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, es.jsx)("span", {
              children: Cs("general:name")
            }), (0, es.jsx)(vs.e, {
              className: "ShaderPackPublishInput",
              defaultValue: rs,
              maxLength: ws.w,
              onValueChange: xs
            }, ds), Zs && os && (0, es.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: Cs("shaderPackListing:nameTooShort", {
                min: String(ws.A)
              })
            })]
          }), (0, es.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, es.jsx)("span", {
              children: Cs("general:description")
            }), (0, es.jsx)(vs.e, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: qs,
              maxLength: ws.p,
              onValueChange: Es,
              useTextarea: !0
            }, ds)]
          })]
        }), bs && (0, es.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: bs
        }), (0, es.jsxs)(Fs.o, {
          className: "ShaderPackPublishButton",
          disabled: !Ss,
          loading: zs,
          onClick: () => {
            !async function() {
              var ss;
              if (!Zs) return;
              const {
                name: Qs,
                description: fs
              } = null !== ns && void 0 !== ns ? ns : {
                name: Ps,
                description: qs.trim()
              }, Ts = {
                packId: null !== (ss = null === ns || void 0 === ns ? void 0 : ns.packId) && void 0 !== ss ? ss : null,
                name: Qs,
                description: fs,
                apiVersion: Zs.pack.manifest.apiVersion,
                files: (0, Ks.x)(Zs.pack.files),
                keepCircleShadows: !0 === Zs.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(Ts)).byteLength > 1024 * ws.P) Ws(Cs("shaderPackListing:publishTooBig", {
                kilobytes: String(ws.P)
              }));
              else {
                Ys(!0), Ws(null);
                try {
                  cs(await Bs.c.publishShaderPack(ks, Ts))
                } catch (Ds) {
                  console.error("Failed to publish the shader pack", Ds), Ws((0, ys.z)(Ds, Cs, "shaderPackListing:publishFailed"))
                } finally {
                  Ys(!1)
                }
              }
            }()
          },
          children: [(0, es.jsx)(ls.e, {
            name: "upload"
          }), " ", Cs(ns ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function Ns(ss) {
      let {
        picked: Qs
      } = ss;
      const {
        t: fs
      } = (0, Os.D)(), {
        validation: Ts
      } = Qs;
      return null === Ts ? (0, es.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: fs("shaderPackListing:publishUnchecked")
      }) : Ts.ok ? (0, es.jsxs)(es.Fragment, {
        children: [(0, es.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, es.jsx)(ls.e, {
            name: "circle-check"
          }), " ", fs("shaderPackListing:publishReady")]
        }), Ts.offInStrict.length > 0 && (0, es.jsxs)(es.Fragment, {
          children: [(0, es.jsxs)("div", {
            className: "ShaderPackPublishNote Warning",
            children: [(0, es.jsx)(ls.e, {
              name: "triangle-exclamation"
            }), " ", fs("shaderPack:offInStrict")]
          }), (0, es.jsx)(Hs.b, {
            diagnostics: Ts.offInStrict,
            t: fs
          })]
        })]
      }) : (0, es.jsxs)(es.Fragment, {
        children: [(0, es.jsxs)("div", {
          className: "ShaderPackPublishNote Error",
          children: [(0, es.jsx)(ls.e, {
            name: "triangle-exclamation"
          }), " ", fs("shaderPackListing:publishHasErrors")]
        }), (0, es.jsx)(Hs.b, {
          diagnostics: Ts.errors,
          more: Ts.moreErrors,
          t: fs
        })]
      })
    }
    const cs = "\0";

    function Gs() {
      const {
        t: ss
      } = (0, Os.D)(), [Qs, fs] = ss("shaderPackListing:bloxdhubHelp", {
        site: cs
      }).split(cs);
      return (0, es.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [Qs, (0, es.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: ws.i,
          target: "_blank",
          rel: "noopener noreferrer",
          children: ws.b
        }), fs]
      })
    }
  },
  6171: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts.l,
      e: () => ws,
      h: () => Ts.r
    });
    var Ts = fs(6175);
    const ws = [!1, !0].flatMap((ss => ["terrain", "liquid", "model"].map((Qs => ({
      strict: ss,
      program: Qs
    })))))
  },
  6175: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls,
      i: () => Ks,
      l: () => Ts,
      m: () => As,
      o: () => Hs,
      r: () => ws,
      u: () => Ds,
      v: () => vs,
      x: () => Us,
      y: () => as
    });
    const Ts = 5;

    function ws(ss) {
      return ss === Ts
    }

    function Ds(ss) {
      return [...ss.features]
    }
    const Ks = 262144,
      ls = 256,
      Fs = 256;

    function vs(ss) {
      if ("object" !== typeof ss || null === ss || Array.isArray(ss)) return "The pack has no files.";
      const Qs = [];
      for (const [fs, Ts] of Object.entries(ss)) {
        if ("string" !== typeof Ts) return `${fs} isn't text.`;
        Qs.push({
          path: fs,
          source: Ts
        })
      }
      return Qs.sort(((ss, Qs) => Hs(ss.path, Qs.path))),
        function(ss) {
          if (0 === ss.length) return "The pack has no .wgsl files.";
          if (ss.length > ls) return `The pack has more than ${ls} .wgsl files.`;
          const Qs = new Set;
          for (const {
              path: fs
            }
            of ss) {
            const ss = Bs(fs);
            if (null !== ss) return ss;
            if (Qs.has(fs)) return `The pack has two files at ${fs}.`;
            Qs.add(fs)
          }
          return as(ss) > Ks ? `The pack's .wgsl files are over ${Ks/1024} KB in total.` : null
        }(Qs) ?? Qs
    }

    function Us(ss) {
      const Qs = {};
      for (const fs of ss) Qs[fs.path] = fs.source;
      return Qs
    }

    function Hs(ss, Qs) {
      return ss < Qs ? -1 : ss > Qs ? 1 : 0
    }

    function as(ss) {
      const Qs = new TextEncoder;
      let fs = 0;
      for (const {
          source: Ts
        }
        of ss) fs += Qs.encode(Ts).byteLength;
      return fs
    }

    function Bs(ss) {
      if (!ss.toLowerCase().endsWith(".wgsl")) return `${ss} isn't a .wgsl file.`;
      if (ss.length > Fs) return `A file path is over ${Fs} characters.`;
      if (ss.includes("\\") || /[\u0000-\u001f]/.test(ss)) return `${ss} isn't a valid file path.`;
      return ss.split("/").some((ss => "" === ss || "." === ss || ".." === ss)) ? `${ss} isn't a valid file path.` : null
    }
    const Os = /^(.*)\[rot\[([1-4])$/;

    function As(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const Ts = new Map;
      Qs.forEach(((ss, Qs) => {
        let {
          numAnimStates: fs,
          animStartIdx: ws
        } = ss;
        for (let Ds = 1; Ds < fs; Ds++) Ts.set(ws + Ds - 1, Qs)
      }));
      const ws = Object.entries(ss),
        Ds = new Map;
      for (const [As, Ms] of ws) {
        const ss = Os.exec(As);
        "1" === ss?.[2] && Ds.set(ss[1], Ms + 1)
      }
      const Ks = ss => {
          const Qs = Os.exec(ss);
          return Qs && Ds.has(Qs[1]) ? {
            root: Qs[1],
            rotation: Number(Qs[2]) - 1
          } : null
        },
        ls = new Set(ws.map((ss => {
          let [Qs] = ss;
          return Ks(Qs)?.root ?? Qs
        }))),
        Fs = (ss, fs) => {
          const Ts = ss.replace(/_?0$/, "");
          return (Qs[fs]?.numAnimStates ?? 0) > 1 && !ls.has(Ts) ? Ts : ss
        },
        vs = new Map;
      for (const [Os, As] of ws) vs.set(As, Fs(Ks(Os)?.root ?? Os, As));
      const Us = ws.reduce(((ss, Qs) => {
          let [, fs] = Qs;
          return Math.max(ss, fs + 1)
        }), 0),
        Hs = Array.from({
          length: Us
        }, ((ss, Qs) => ({
          id: Qs + 1,
          rotation: 0
        }))),
        as = new Map,
        Bs = new Map;
      for (const [Os, As] of ws) {
        const ss = Ks(Os),
          Qs = Ts.get(As);
        if (void 0 !== Qs) {
          const fs = vs.get(Qs);
          Bs.set(Os, {
            name: Os,
            texture: fs,
            kind: "frame"
          }), ss && !Bs.has(ss.root) && Bs.set(ss.root, {
            name: ss.root,
            texture: fs,
            kind: "frame"
          });
          continue
        }
        const fs = vs.get(As),
          ws = ss?.root ?? Os;
        if (fs !== ws && Bs.set(ws, {
            name: ws,
            texture: fs,
            kind: "frame"
          }), ss) {
          const Qs = Ds.get(ss.root);
          Hs[As] = {
            id: Qs,
            rotation: ss.rotation
          }, as.set(fs, Qs), Bs.set(Os, {
            name: Os,
            texture: fs,
            kind: "rotation"
          })
        } else as.set(fs, As + 1)
      }
      for (const Os of as.keys()) Bs.delete(Os);
      for (const [Os, As] of fs) {
        const ss = as.get(As);
        void 0 === ss || as.has(Os) || (as.set(Os, ss), Bs.delete(Os))
      }
      return {
        named: [...as].sort(((ss, Qs) => {
          let [fs] = ss, [Ts] = Qs;
          return fs < Ts ? -1 : fs > Ts ? 1 : 0
        })).map((ss => {
          let [Qs, fs] = ss;
          return {
            name: Qs,
            id: fs
          }
        })),
        aliases: [...Bs.values()],
        layers: Hs
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);