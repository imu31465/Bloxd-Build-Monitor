export const id = 137;
export const ids = [137, 139, 159, 160];
export const modules = {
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
  7620: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      forgetShaderPackActiveHint: () => Mt,
      isOtherApiVersion: () => Nt,
      isShaderPackActive: () => zt,
      isShaderPackChangePending: () => Yt,
      markShaderPackChangePending: () => Bt,
      pageShaderPackValidationVersion: () => vt,
      reconcileStoredShaderPackHint: () => St,
      removeShaderPack: () => Rt,
      replaceShaderPack: () => ot,
      saveShaderPack: () => nt,
      shaderPackNeedsCheck: () => Ot,
      storedPackOutcome: () => lt,
      storedShaderPackFiles: () => pt,
      toStoredShaderPack: () => Vt
    });
    var dt = bt(5970),
      qt = bt(5966),
      Kt = bt(27),
      Wt = bt(4710),
      Dt = bt(7629),
      Qt = bt(7588);
    const Ct = "shaderPackChangePending";
    let Jt = null;

    function Vt(tt, jt, bt) {
      return {
        manifest: tt.manifest,
        files: (0, dt.w)(tt.files),
        validation: jt,
        ...bt && {
          listing: bt
        }
      }
    }

    function pt(tt) {
      return Object.keys(tt.files).map((jt => ({
        path: jt,
        source: tt.files[jt]
      })))
    }
    let It = Promise.resolve();

    function Tt(tt) {
      const jt = It.then(tt);
      return It = jt.catch((() => {})), jt
    }

    function nt(tt, jt) {
      return Tt((() => rt(tt, jt)))
    }

    function ot(tt, jt, bt) {
      return Tt((async () => JSON.stringify(await (0, Dt.h)()) === JSON.stringify(tt) && (null === jt ? (await it(), !0) : rt(jt, bt))))
    }
    async function rt(tt, jt) {
      const bt = await Kt.e.setItem(Dt.e, tt);
      return bt && Ht(tt, jt), bt
    }
    async function it() {
      await Kt.e.removeItem(Dt.e), Kt.f.removeItem(Wt.c)
    }

    function Rt() {
      return Tt(it)
    }

    function zt(tt, jt) {
      return "active" === lt(tt, jt).kind
    }

    function lt(tt, jt) {
      var bt;
      return null === tt ? {
        kind: "none",
        reason: "nothingStored"
      } : Nt(tt) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (bt = tt.validation) || void 0 === bt ? void 0 : bt.ok) || tt.validation.fromRecheck ? null === jt ? {
        kind: "none",
        reason: "noCompiler"
      } : Ot(tt, jt) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : tt.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function Bt() {
      Kt.j.setItem(Ct, performance.timeOrigin)
    }

    function Yt() {
      return Kt.j.getItem(Ct) === performance.timeOrigin
    }

    function Nt(tt) {
      return !(0, qt.i)(tt.manifest.apiVersion)
    }

    function vt(tt) {
      return Jt ??= tt.vG((0, Qt.shaderPackTextures)()), Jt
    }

    function Ot(tt, jt) {
      var bt;
      return (null === (bt = tt.validation) || void 0 === bt ? void 0 : bt.headerVersion) !== vt(jt)
    }

    function St(tt) {
      return Tt((async () => {
        Ht(await (0, Dt.h)(!0), tt)
      }))
    }

    function Mt() {
      return Tt((async () => {
        Kt.f.removeItem(Wt.c)
      }))
    }

    function Ht(tt, jt) {
      zt(tt, jt) ? Kt.f.setItem(Wt.c, !0) : Kt.f.removeItem(Wt.c)
    }
  },
  7629: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      h: () => Kt
    });
    var dt = bt(27);
    const qt = "shaderPack";
    async function Kt() {
      var tt;
      let jt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (tt = await dt.e.getItem(qt, jt)) && void 0 !== tt ? tt : null
    }
  },
  7588: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      loadShaderPackTextures: () => Wt,
      shaderPackTextures: () => Dt
    });
    var dt = bt(5970);
    let qt = null,
      Kt = null;

    function Wt() {
      return Kt ??= Promise.all([bt.e(85), bt.e(126)]).then((() => bt(42323))).then((tt => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: jt,
          textureNameToIndex: bt,
          textureAnimationData: Kt
        } = tt;
        return qt ??= (0, dt.i)(bt, Kt, jt), qt
      })), Kt
    }

    function Dt() {
      if (null === qt) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return qt
    }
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