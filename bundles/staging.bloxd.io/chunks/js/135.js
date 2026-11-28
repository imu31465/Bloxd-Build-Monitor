export const id = 135;
export const ids = [135];
export const modules = {
  5974: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Jt,
      e: () => Ct
    });
    var dt = bt(44),
      qt = bt(1545),
      Kt = bt(1204),
      Wt = bt(75),
      Dt = bt(4363),
      Qt = bt(1317);

    function Ct() {
      return !(0, Wt.isMobile)()
    }

    function Jt(tt) {
      let {
        disabled: jt,
        openFolderPicker: bt,
        onFiles: Wt
      } = tt;
      const {
        t: Jt
      } = (0, Kt.J)(), Vt = (0, dt.useRef)(null);
      return (0, Qt.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Qt.jsx)("input", {
          ref: Vt,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(tt) {
            const jt = Array.from(tt.target.files);
            tt.target.value = "", Wt(jt)
          }
        }), Ct() && (0, Qt.jsx)(qt.f, {
          disabled: jt,
          onClick: bt,
          children: Jt("general:chooseFolder")
        }), (0, Qt.jsx)(qt.f, {
          disabled: jt,
          onClick: () => {
            (0, Dt.c)(Vt.current)
          },
          children: Jt("general:chooseZip")
        })]
      })
    }
  },
  5959: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      g: () => Wt,
      j: () => Kt
    });
    var dt = bt(5966);
    const qt = [tt => tt.strict ? "strict" : "nonStrict", tt => tt.program];

    function Kt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dt = {};
      for (const qt in bt) dt[qt] = `\0${qt}\0`;
      return tt(jt, dt).replace(/\0(\w+)\0/g, ((tt, jt) => bt[jt]))
    }

    function Wt(tt) {
      return null === tt.file ? null : tt.line > 0 ? `${tt.file}:${tt.line}` : tt.file
    }

    function Dt(tt) {
      const jt = new Map(tt.map((tt => [Qt(tt).join("."), tt])));
      if (0 === jt.size) return [];
      const bt = Jt([...jt.values()]);
      return 0 === bt[0].length ? [] : bt
    }

    function Qt(tt) {
      return qt.map((jt => jt(tt)))
    }
    const Ct = qt.map((tt => new Set(dt.g.map(tt)).size));

    function Jt(tt) {
      const jt = qt.map((jt => new Set(tt.map(jt)))),
        bt = jt.reduce(((tt, jt) => tt * jt.size), 1),
        dt = jt.every(((tt, jt) => 1 === tt.size || tt.size === Ct[jt]));
      if (bt === tt.length && dt) return [qt.filter(((tt, bt) => 1 === jt[bt].size)).map((jt => jt(tt[0])))];
      let Kt = null;
      for (let Wt = 0; Wt < qt.length; Wt++) {
        if (1 === jt[Wt].size) continue;
        const bt = Vt(tt, qt[Wt]).flatMap(Jt);
        (null === Kt || bt.length < Kt.length) && (Kt = bt)
      }
      return Kt
    }

    function Vt(tt, jt) {
      const bt = new Map;
      for (const qt of tt) {
        var dt;
        const tt = jt(qt);
        bt.set(tt, [...null !== (dt = bt.get(tt)) && void 0 !== dt ? dt : [], qt])
      }
      return [...bt.values()]
    }
  },
  7556: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      ShaderPackPublishForm: () => Rt
    });
    var dt = bt(44),
      qt = bt(7528),
      Kt = bt(184),
      Wt = bt(5970),
      Dt = bt(1434),
      Qt = bt(1545),
      Ct = bt(1814),
      Jt = bt(1136),
      Vt = bt(7565),
      pt = bt(7573),
      It = bt(1590),
      Tt = bt(1204),
      nt = bt(7575),
      ot = bt(7614),
      rt = bt(7522),
      it = bt(1317);

    function Rt(tt) {
      var jt, bt, Vt;
      let {
        existing: Rt,
        onPublished: lt
      } = tt;
      const {
        t: Yt
      } = (0, Tt.J)(), {
        userContext: Nt,
        isUserContextUpdating: vt
      } = (0, Jt.d)(), [Ot, St] = (0, dt.useState)(null), [Mt, Ht] = (0, dt.useState)(0), [ct, st] = (0, dt.useState)(null !== (jt = null === Rt || void 0 === Rt ? void 0 : Rt.name) && void 0 !== jt ? jt : ""), mt = (0, dt.useRef)(ct), et = (0, dt.useRef)(""), Ut = tt => {
        mt.current = tt, st(tt)
      }, [Gt, xt] = (0, dt.useState)(null !== (bt = null === Rt || void 0 === Rt ? void 0 : Rt.description) && void 0 !== bt ? bt : ""), ht = (0, dt.useRef)(Gt), Zt = (0, dt.useRef)(""), Pt = tt => {
        ht.current = tt, xt(tt)
      }, [ut, gt] = (0, dt.useState)(!1), {
        loading: Xt,
        error: Et,
        setError: Ft,
        onFiles: yt
      } = (0, pt.c)((async tt => {
        const jt = await (0, nt.loadPageShaderPackCompiler)();
        if (!jt) return void Ft(Yt("shaderPack:compilerUnavailable"));
        const bt = await (0, ot.h)(jt, tt.files);
        if (St({
            pack: tt,
            validation: bt,
            sourceBytes: (0, Wt.x)(tt.files)
          }), !Rt) {
          var dt;
          if ("" !== mt.current.trim() && mt.current !== et.current || (et.current = (0, qt.U)(tt.manifest.name.trim(), qt.A), Ut(et.current)), "" === ht.current.trim() || ht.current === Zt.current) Zt.current = (0, qt.U)((null !== (dt = tt.manifest.description) && void 0 !== dt ? dt : "").trim(), qt.w), Pt(Zt.current);
          Ht((tt => tt + 1))
        }
      })), Lt = !vt && !Nt.isLoggedIn() && !Kt.b.offlineMode, kt = ct.trim(), ft = kt.length < qt.E, wt = null !== Ot && !1 !== (null === (Vt = Ot.validation) || void 0 === Vt ? void 0 : Vt.ok) && !Xt && !ft && !Lt && !vt;
      return (0, it.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, it.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: Rt ? Yt("shaderPackListing:uploadIntro", {
            minutes: String(qt.I / 6e4)
          }) : Yt("shaderPackListing:publishIntro")
        }), (0, it.jsx)(Bt, {}), Lt && (0, it.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: Yt("shaderPackListing:publishNeedsLogin")
        }), (0, it.jsx)(pt.b, {
          busy: Xt,
          disabled: Xt || ut,
          onFiles: tt => {
            St(null), yt(tt)
          }
        }), Ot && (0, it.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, it.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: Ot.pack.manifest.name
          }), (0, it.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [Yt("shaderPackListing:sizeValue", {
              kilobytes: String((0, rt.L)(Ot.sourceBytes))
            }), " \xb7", " ", Yt("shaderPackListing:filesValue", {
              files: String(Ot.pack.files.length)
            })]
          }), (0, it.jsx)(zt, {
            picked: Ot
          })]
        }), !Rt && (0, it.jsxs)(it.Fragment, {
          children: [(0, it.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, it.jsx)("span", {
              children: Yt("general:name")
            }), (0, it.jsx)(Ct.c, {
              className: "ShaderPackPublishInput",
              defaultValue: ct,
              maxLength: qt.A,
              onValueChange: Ut
            }, Mt), Ot && ft && (0, it.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: Yt("shaderPackListing:nameTooShort", {
                min: String(qt.E)
              })
            })]
          }), (0, it.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, it.jsx)("span", {
              children: Yt("general:description")
            }), (0, it.jsx)(Ct.c, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: Gt,
              maxLength: qt.w,
              onValueChange: Pt,
              useTextarea: !0
            }, Mt)]
          })]
        }), Et && (0, it.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: Et
        }), (0, it.jsxs)(Qt.q, {
          className: "ShaderPackPublishButton",
          disabled: !wt,
          loading: ut,
          onClick: () => {
            !async function() {
              var tt;
              if (!Ot) return;
              const {
                name: jt,
                description: bt
              } = null !== Rt && void 0 !== Rt ? Rt : {
                name: kt,
                description: Gt.trim()
              }, dt = {
                packId: null !== (tt = null === Rt || void 0 === Rt ? void 0 : Rt.packId) && void 0 !== tt ? tt : null,
                name: jt,
                description: bt,
                apiVersion: Ot.pack.manifest.apiVersion,
                files: (0, Wt.w)(Ot.pack.files),
                keepCircleShadows: !0 === Ot.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(dt)).byteLength > 1024 * qt.T) Ft(Yt("shaderPackListing:publishTooBig", {
                kilobytes: String(qt.T)
              }));
              else {
                gt(!0), Ft(null);
                try {
                  lt(await It.c.publishShaderPack(Nt, dt))
                } catch (Kt) {
                  console.error("Failed to publish the shader pack", Kt), Ft((0, rt.w)(Kt, Yt, "shaderPackListing:publishFailed"))
                } finally {
                  gt(!1)
                }
              }
            }()
          },
          children: [(0, it.jsx)(Dt.d, {
            name: "upload"
          }), " ", Yt(Rt ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function zt(tt) {
      let {
        picked: jt
      } = tt;
      const {
        t: bt
      } = (0, Tt.J)(), {
        validation: dt
      } = jt;
      return null === dt ? (0, it.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: bt("shaderPackListing:publishUnchecked")
      }) : dt.ok ? (0, it.jsxs)(it.Fragment, {
        children: [(0, it.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, it.jsx)(Dt.d, {
            name: "circle-check"
          }), " ", bt("shaderPackListing:publishReady")]
        }), dt.offInStrict.length > 0 && (0, it.jsxs)(it.Fragment, {
          children: [(0, it.jsxs)("div", {
            className: "ShaderPackPublishNote Warning",
            children: [(0, it.jsx)(Dt.d, {
              name: "triangle-exclamation"
            }), " ", bt("shaderPack:offInStrict")]
          }), (0, it.jsx)(Vt.c, {
            diagnostics: dt.offInStrict,
            t: bt
          })]
        })]
      }) : (0, it.jsxs)(it.Fragment, {
        children: [(0, it.jsxs)("div", {
          className: "ShaderPackPublishNote Error",
          children: [(0, it.jsx)(Dt.d, {
            name: "triangle-exclamation"
          }), " ", bt("shaderPackListing:publishHasErrors")]
        }), (0, it.jsx)(Vt.c, {
          diagnostics: dt.errors,
          more: dt.moreErrors,
          t: bt
        })]
      })
    }
    const lt = "\0";

    function Bt() {
      const {
        t: tt
      } = (0, Tt.J)(), [jt, bt] = tt("shaderPackListing:bloxdhubHelp", {
        site: lt
      }).split(lt);
      return (0, it.jsxs)("p", {
        className: "ShaderPackPublishIntro",
        children: [jt, (0, it.jsx)("a", {
          className: "ShaderPackPublishLink",
          href: qt.h,
          target: "_blank",
          rel: "noopener noreferrer",
          children: qt.c
        }), bt]
      })
    }
  },
  5966: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt.g,
      g: () => qt,
      i: () => dt.m
    });
    var dt = bt(5970);
    const qt = [!1, !0].flatMap((tt => ["terrain", "liquid", "model"].map((jt => ({
      strict: tt,
      program: jt
    })))))
  },
  5970: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      f: () => Wt,
      g: () => dt,
      i: () => nt,
      l: () => Vt,
      m: () => qt,
      q: () => Kt,
      u: () => Ct,
      w: () => Jt,
      x: () => pt
    });
    const dt = 5;

    function qt(tt) {
      return tt === dt
    }

    function Kt(tt) {
      return [...tt.features]
    }
    const Wt = 262144,
      Dt = 256,
      Qt = 256;

    function Ct(tt) {
      if ("object" !== typeof tt || null === tt || Array.isArray(tt)) return "The pack has no files.";
      const jt = [];
      for (const [bt, dt] of Object.entries(tt)) {
        if ("string" !== typeof dt) return `${bt} isn't text.`;
        jt.push({
          path: bt,
          source: dt
        })
      }
      return jt.sort(((tt, jt) => Vt(tt.path, jt.path))),
        function(tt) {
          if (0 === tt.length) return "The pack has no .wgsl files.";
          if (tt.length > Dt) return `The pack has more than ${Dt} .wgsl files.`;
          const jt = new Set;
          for (const {
              path: bt
            }
            of tt) {
            const tt = It(bt);
            if (null !== tt) return tt;
            if (jt.has(bt)) return `The pack has two files at ${bt}.`;
            jt.add(bt)
          }
          return pt(tt) > Wt ? `The pack's .wgsl files are over ${Wt/1024} KB in total.` : null
        }(jt) ?? jt
    }

    function Jt(tt) {
      const jt = {};
      for (const bt of tt) jt[bt.path] = bt.source;
      return jt
    }

    function Vt(tt, jt) {
      return tt < jt ? -1 : tt > jt ? 1 : 0
    }

    function pt(tt) {
      const jt = new TextEncoder;
      let bt = 0;
      for (const {
          source: dt
        }
        of tt) bt += jt.encode(dt).byteLength;
      return bt
    }

    function It(tt) {
      if (!tt.toLowerCase().endsWith(".wgsl")) return `${tt} isn't a .wgsl file.`;
      if (tt.length > Qt) return `A file path is over ${Qt} characters.`;
      if (tt.includes("\\") || /[\u0000-\u001f]/.test(tt)) return `${tt} isn't a valid file path.`;
      return tt.split("/").some((tt => "" === tt || "." === tt || ".." === tt)) ? `${tt} isn't a valid file path.` : null
    }
    const Tt = /^(.*)\[rot\[([1-4])$/;

    function nt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const dt = new Map;
      jt.forEach(((tt, jt) => {
        let {
          numAnimStates: bt,
          animStartIdx: qt
        } = tt;
        for (let Kt = 1; Kt < bt; Kt++) dt.set(qt + Kt - 1, jt)
      }));
      const qt = Object.entries(tt),
        Kt = new Map;
      for (const [nt, ot] of qt) {
        const tt = Tt.exec(nt);
        "1" === tt?.[2] && Kt.set(tt[1], ot + 1)
      }
      const Wt = tt => {
          const jt = Tt.exec(tt);
          return jt && Kt.has(jt[1]) ? {
            root: jt[1],
            rotation: Number(jt[2]) - 1
          } : null
        },
        Dt = new Set(qt.map((tt => {
          let [jt] = tt;
          return Wt(jt)?.root ?? jt
        }))),
        Qt = (tt, bt) => {
          const dt = tt.replace(/_?0$/, "");
          return (jt[bt]?.numAnimStates ?? 0) > 1 && !Dt.has(dt) ? dt : tt
        },
        Ct = new Map;
      for (const [Tt, nt] of qt) Ct.set(nt, Qt(Wt(Tt)?.root ?? Tt, nt));
      const Jt = qt.reduce(((tt, jt) => {
          let [, bt] = jt;
          return Math.max(tt, bt + 1)
        }), 0),
        Vt = Array.from({
          length: Jt
        }, ((tt, jt) => ({
          id: jt + 1,
          rotation: 0
        }))),
        pt = new Map,
        It = new Map;
      for (const [Tt, nt] of qt) {
        const tt = Wt(Tt),
          jt = dt.get(nt);
        if (void 0 !== jt) {
          const bt = Ct.get(jt);
          It.set(Tt, {
            name: Tt,
            texture: bt,
            kind: "frame"
          }), tt && !It.has(tt.root) && It.set(tt.root, {
            name: tt.root,
            texture: bt,
            kind: "frame"
          });
          continue
        }
        const bt = Ct.get(nt),
          qt = tt?.root ?? Tt;
        if (bt !== qt && It.set(qt, {
            name: qt,
            texture: bt,
            kind: "frame"
          }), tt) {
          const jt = Kt.get(tt.root);
          Vt[nt] = {
            id: jt,
            rotation: tt.rotation
          }, pt.set(bt, jt), It.set(Tt, {
            name: Tt,
            texture: bt,
            kind: "rotation"
          })
        } else pt.set(bt, nt + 1)
      }
      for (const Tt of pt.keys()) It.delete(Tt);
      for (const [Tt, nt] of bt) {
        const tt = pt.get(nt);
        void 0 === tt || pt.has(Tt) || (pt.set(Tt, tt), It.delete(Tt))
      }
      return {
        named: [...pt].sort(((tt, jt) => {
          let [bt] = tt, [dt] = jt;
          return bt < dt ? -1 : bt > dt ? 1 : 0
        })).map((tt => {
          let [jt, bt] = tt;
          return {
            name: jt,
            id: bt
          }
        })),
        aliases: [...It.values()],
        layers: Vt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);