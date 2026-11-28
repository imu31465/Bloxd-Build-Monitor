export const id = 281;
export const ids = [281];
export const modules = {
  42869: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      e: () => Wt
    });
    var dt = bt(2067);
    let qt = !1;

    function Kt() {
      qt = !0
    }

    function Wt() {
      qt && (qt = !1, (0, dt.b)())
    }
  },
  42724: (tt, jt, bt) => {
    bt.d(jt, {
      B: () => et,
      C: () => mt,
      D: () => ft,
      H: () => Gt,
      I: () => Ht,
      L: () => Ut,
      N: () => Mt,
      R: () => Et,
      S: () => Xt,
      U: () => st,
      d: () => Ft,
      h: () => ht,
      l: () => Ot,
      m: () => yt,
      p: () => St,
      r: () => vt,
      v: () => xt,
      z: () => ct
    });
    var dt = bt(1490),
      qt = bt(19),
      Kt = bt(1328),
      Wt = bt(3329),
      Dt = bt(5609),
      Qt = bt(5581);
    let Ct, Jt = !1,
      Vt = !1,
      pt = !1,
      It = !1;
    const Tt = 1300,
      nt = 3e3;
    let ot = 0,
      rt = !1,
      it = !1,
      Rt = 0;
    const zt = 2;
    let lt = !1,
      Bt = !1;
    const Yt = new Set,
      Nt = new Set;

    function vt() {
      return Jt
    }

    function Ot() {
      return it
    }

    function St() {
      return Bt
    }

    function Mt() {
      return (0, Kt.z)() && !Bt
    }

    function Ht(tt) {
      let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (tt !== Bt) {
        Bt = tt;
        for (const tt of [...Nt]) tt(Bt);
        jt && Xt()
      }
    }

    function ct(tt) {
      return Nt.add(tt), () => {
        Nt.delete(tt)
      }
    }

    function st() {
      (0, Dt.i)(Wt.s.Menu, (0, Kt.z)() ? 0 : Wt.s.Menu)
    }

    function mt() {
      it = !1, Rt = 0, st(), Xt()
    }

    function et(tt) {
      return Yt.add(tt), () => {
        Yt.delete(tt)
      }
    }

    function Ut(tt) {
      Vt = !1, tt !== Jt && (Jt = tt, It = !1, clearTimeout(Ct), pt = !Jt && lt, Jt ? (rt = !1, it = !1, Rt = 0) : Mt() && !lt && (it = !0), lt = !1, Jt && !Mt() && kt(), wt(), pt && Xt())
    }

    function Gt(tt) {
      tt !== rt && (rt = tt, tt || Xt())
    }

    function xt() {
      Vt = !1, It || !0 !== ut() || (It = !0, clearTimeout(Ct), Ct = setTimeout(Zt, Tt))
    }

    function ht() {
      return (!Vt || performance.now() - ot > nt) && (Vt = (0, Qt.H)().lockPointer(), ot = performance.now()), Vt
    }

    function Zt() {
      Pt() && gt() && ht()
    }

    function Pt() {
      return Mt() && !Jt && !rt && !(0, dt.i)()
    }

    function ut() {
      var tt;
      return "undefined" === typeof navigator || null === (tt = navigator.userActivation) || void 0 === tt ? void 0 : tt.isActive
    }

    function gt() {
      return pt && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || !1 !== ut()
    }

    function Xt() {
      Mt() ? Pt() && !it && gt() && ht() : Jt && !lt && kt()
    }

    function Et() {
      it ? navigator.vendor.startsWith("Apple") ? Lt() : Rt = zt : Xt()
    }

    function Ft() {
      Rt > 0 && 0 === --Rt && Lt()
    }

    function yt() {
      Rt = 0
    }

    function Lt() {
      Pt() && !0 === ut() && ht()
    }

    function kt() {
      lt = !0, (0, Qt.H)().unlockPointer()
    }

    function ft() {
      Vt = !1, pt = !1, It = !1, clearTimeout(Ct), rt = !1, it = !1, Rt = 0, lt = !1;
      const tt = Jt;
      Jt = !1, tt && wt()
    }

    function wt() {
      for (const tt of [...Yt]) tt(Jt);
      qt.k.kC("pointerLockUpdate", Jt)
    }
  },
  42702: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => pt,
      e: () => Dt,
      g: () => Vt,
      k: () => Ct,
      n: () => Wt,
      o: () => Jt,
      r: () => Qt
    });
    let dt = null,
      qt = null,
      Kt = null;

    function Wt(tt) {
      dt = tt
    }

    function Dt() {
      return dt
    }

    function Qt(tt) {
      qt = tt
    }

    function Ct() {
      return qt
    }

    function Jt(tt) {
      Kt = tt
    }

    function Vt() {
      return Kt
    }

    function pt() {
      var tt, jt;
      return !0 === (null === (tt = qt) || void 0 === tt || null === (jt = tt.currentViewer) || void 0 === jt ? void 0 : jt.inPlayback)
    }
  },
  42864: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      c: () => Kt,
      f: () => Dt
    });
    var dt = bt(42419),
      qt = bt(42435);

    function Kt(tt) {
      if (tt.queries.drawCensus() < dt.Hb.BYTES) return null;
      const jt = tt.memoryData(tt.scratch(), dt.Hb.BYTES, 4, "the draw census");
      return null === jt ? null : {
        terrainOpaque: dt.Hb.terrainOpaque(jt, 0),
        terrainTransparent: dt.Hb.terrainTransparent(jt, 0),
        terrainPack: dt.Hb.terrainPack(jt, 0),
        earthSky: dt.Hb.earthSky(jt, 0),
        skyMeshes: dt.Hb.skyMeshes(jt, 0),
        regular: dt.Hb.regular(jt, 0),
        thin: dt.Hb.thin(jt, 0),
        line: dt.Hb.line(jt, 0),
        text: dt.Hb.text(jt, 0),
        particles: dt.Hb.particles(jt, 0),
        terrainParts: dt.Hb.terrainParts(jt, 0),
        terrainCompiling: dt.Hb.terrainCompiling(jt, 0),
        ringCopiesMax: dt.Hb.ringCopiesMax(jt, 0),
        ringBusyWrites: dt.Hb.ringBusyWrites(jt, 0)
      }
    }

    function Wt(tt) {
      const {
        terrainOpaque: jt,
        terrainTransparent: bt,
        earthSky: dt,
        skyMeshes: qt,
        regular: Kt,
        thin: Wt,
        line: Dt,
        text: Qt,
        particles: Ct
      } = tt;
      return jt + bt + dt + qt + Kt + Wt + Dt + Qt + Ct
    }

    function Dt() {
      const tt = (0, qt.k)();
      return !0 === (null === tt || void 0 === tt ? void 0 : tt.isCoreRunning) ? function(tt) {
        const jt = Kt(tt);
        if (null === jt) return [];
        const {
          terrainOpaque: bt,
          terrainTransparent: dt,
          terrainPack: qt,
          earthSky: Dt,
          skyMeshes: Qt,
          regular: Ct,
          thin: Jt,
          line: Vt,
          text: pt,
          particles: It
        } = jt;
        return [{
          label: "Drawn",
          value: `${Wt(jt)}`
        }, {
          label: "Terrain",
          value: `${bt} opaque / ${dt} transparent (${qt} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Ct} / ${Jt}`
        }, {
          label: "Text / Lines",
          value: `${pt} / ${Vt}`
        }, {
          label: "Sky / Particles",
          value: `${Dt+Qt} / ${It}`
        }]
      }(tt.api) : []
    }
  },
  42844: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Tt,
      h: () => pt,
      k: () => It
    });
    var dt = bt(2073),
      qt = bt(1333),
      Kt = bt(42435),
      Wt = bt(42456),
      Dt = bt(42463),
      Qt = bt(42483);
    const Ct = new qt.c;
    let Jt = !1;

    function Vt(tt) {
      const jt = (0, Kt.k)();
      return null !== jt && +tt === jt.api.localId
    }

    function pt() {
      Jt || (Jt = !0, (0, Qt.m)(Wt.n, (tt => {
        var jt, bt;
        const dt = (0, Dt.f)(Wt.n, tt);
        if (!(0, Dt.d)(dt)) return;
        const qt = dt;
        Vt(qt.AK) && It(qt.tW, {
          icon: qt.bW,
          level: qt.qW,
          displayName: null !== (jt = qt.jW) && void 0 !== jt ? jt : null,
          durationMs: null !== (bt = qt.dW) && void 0 !== bt ? bt : null
        })
      })), (0, Qt.m)(Wt.T, (tt => {
        const jt = (0, Dt.f)(Wt.T, tt);
        if (!(0, Dt.d)(jt)) return;
        const bt = jt;
        Vt(bt.AK) && dt.e.remove(bt.tW)
      })), (0, Qt.g)((() => {
        dt.e.clear()
      })))
    }

    function It(tt, jt) {
      dt.e.update(tt, jt), Ct.forEach((jt => {
        jt(tt)
      }))
    }
    const Tt = {
      localEffectUpdated: {
        watch: tt => Ct.add(tt)
      }
    }
  },
  42849: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Jt
    });
    var dt = bt(5593),
      qt = bt(5589),
      Kt = bt(42472),
      Wt = bt(42483);
    const Dt = new Set(dt.M),
      Qt = dt.M.map((tt => (new TextEncoder).encode(tt))),
      Ct = new Map;

    function Jt(tt, jt) {
      var bt;
      return null === (bt = Ct.get(tt)) || void 0 === bt ? void 0 : bt[jt]
    }(0, Wt.m)(dt.kc.NewOtherEntitySettings, (tt => {
      tt.payloadKind === qt.xc.Msgpack && Qt.some((jt => function(tt, jt) {
        const bt = jt[0];
        for (let dt = tt.indexOf(bt); - 1 !== dt && dt + jt.length <= tt.length; dt = tt.indexOf(bt, dt + 1)) {
          let bt = 1;
          for (; bt < jt.length && tt[dt + bt] === jt[bt];) bt++;
          if (bt === jt.length) return !0
        }
        return !1
      }(tt.payload, jt))) && function(tt) {
        if (null === tt || "object" !== typeof tt || null === tt.settings || "object" !== typeof tt.settings) return;
        const jt = String(tt.eId),
          bt = tt.settings;
        let dt = Ct.get(jt);
        for (const qt in bt) {
          if (!Dt.has(qt)) continue;
          const tt = bt[qt];
          null === tt || void 0 === tt ? dt && delete dt[qt] : (dt ??= {}, dt[qt] = tt)
        }
        dt && Ct.set(jt, dt)
      }((0, Kt.b)(tt.payload))
    })), (0, Wt.g)((() => {
      Ct.clear()
    }))
  },
  42839: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => It,
      d: () => Ct,
      g: () => Vt
    });
    var dt = bt(40491),
      qt = bt(2065),
      Kt = bt(1333),
      Wt = bt(42456),
      Dt = bt(42463),
      Qt = bt(42483);
    const Ct = new dt.c;
    let Jt = {};

    function Vt(tt) {
      return Jt[tt]
    }
    const pt = new Kt.c;

    function It(tt) {
      return pt.add(tt)
    }

    function Tt(tt) {
      pt.callEach(tt, "a roster listener")
    }(0, Qt.m)(Wt.cb, (tt => {
      const jt = (0, Dt.f)(Wt.cb, tt);
      if (void 0 === jt) return;
      const bt = jt.vq.some((tt => {
          let {
            Oq: jt,
            Sq: bt
          } = tt;
          return null !== bt && Ct.has(jt) && Ct.getName(jt) !== bt
        })),
        {
          added: dt,
          removed: Kt,
          settingChanges: Qt
        } = Ct.apply(jt),
        Jt = new Set;
      for (const qt of Qt)
        for (const tt in qt.settings) Jt.add(tt);
      const Vt = bt || dt.length > 0 || Kt.length > 0;
      (Vt || Jt.has("hideNameSeed")) && function() {
        const tt = new Map;
        for (const jt of Ct.ids()) {
          const bt = Ct.getName(jt),
            dt = Ct.getSetting(jt, "hideNameSeed");
          void 0 !== bt && void 0 !== dt && null !== dt && tt.set(bt, dt)
        }
        qt.d.replaceAll(tt)
      }(), Tt({
        kind: "roster",
        members: Vt,
        settings: Jt
      })
    })), (0, Qt.m)(Wt.Q, (tt => {
      const jt = (0, Dt.f)(Wt.Q, tt);
      if (void 0 !== jt) {
        for (const {
            Dq: tt,
            aq: bt,
            Qq: dt
          }
          of jt) Jt[tt] = {
          ...Jt[tt],
          [bt]: dt
        };
        Tt({
          kind: "cosmetics",
          updates: jt
        })
      }
    })), (0, Qt.g)((() => {
      Ct.clear(), Jt = {}, qt.d.clear(), Tt({
        kind: "reset"
      })
    })), (0, Qt.i)((() => {
      Ct.clear(), Tt({
        kind: "reset"
      })
    }))
  },
  42856: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => St,
      f: () => ot,
      i: () => st,
      k: () => mt
    });
    var dt = bt(1295),
      qt = bt(635),
      Kt = bt(75),
      Wt = bt(5593),
      Dt = bt(42419),
      Qt = bt(42454),
      Ct = bt(42435),
      Jt = bt(42849),
      Vt = bt(42839),
      pt = bt(42463),
      It = bt(42483);

    function Tt(tt) {
      let {
        deadEId: jt,
        killerEId: bt,
        killerLifeformType: dt,
        withItem: qt,
        killstreak: Kt
      } = tt;
      return {
        killer: zt({
          eId: bt,
          lifeformType: dt
        }),
        victim: zt({
          eId: jt
        }),
        withItem: qt,
        killstreak: Kt
      }
    }

    function nt(tt) {
      let {
        killer: jt,
        victim: bt,
        withItem: dt
      } = tt;
      return {
        killer: zt(jt),
        victim: zt(bt),
        withItem: dt,
        killstreak: 0
      }
    }

    function ot(tt) {
      Nt && Ot((() => "killed" === tt.kind ? Tt(tt.body) : nt(tt.body)))
    }
    const rt = "#2727f1",
      it = "#912c2c";

    function Rt(tt, jt) {
      var bt;
      return Vt.d.has(tt) ? null === (bt = Vt.d.getSettings(tt)) || void 0 === bt ? void 0 : bt[jt] : (0, Jt.c)(tt, jt)
    }

    function zt(tt) {
      var jt, bt, Wt, Dt, Jt;
      let {
        eId: pt,
        name: It,
        colour: Tt,
        lifeformType: nt
      } = tt;
      if (void 0 === pt || null === pt || "" === pt) {
        const tt = It || null;
        return {
          id: null,
          shownName: tt,
          lifeformType: null === tt && null !== nt && void 0 !== nt ? nt : null,
          colour: Tt || null,
          local: !1,
          realName: null
        }
      }
      const ot = String(pt),
        zt = null === (jt = (0, Ct.k)()) || void 0 === jt ? void 0 : jt.api,
        lt = void 0 !== zt && String(zt.localId) === ot,
        Bt = null !== (bt = Vt.d.getName(ot)) && void 0 !== bt ? bt : null,
        Yt = null !== (Wt = Rt(ot, "hideNameSeed")) && void 0 !== Wt ? Wt : null;
      let Nt = null === Bt ? null : (0, dt.d)(Bt, !Kt.featureFlags.canSeeRealPlayerNames, Yt) || null,
        vt = null;
      if (null === Nt && void 0 !== zt) {
        const tt = zt.getEntityType(ot);
        "Player" !== tt && (Nt = (0, Qt.h)(zt, +ot) || null), vt = qt.l.includes(tt) ? tt : null
      }
      return {
        id: ot,
        shownName: Nt,
        lifeformType: null === Nt && null !== (Dt = null !== (Jt = vt) && void 0 !== Jt ? Jt : nt) && void 0 !== Dt ? Dt : null,
        colour: Tt || Rt(ot, "killfeedColour") || (lt ? rt : it),
        local: lt,
        realName: Bt
      }
    }
    const lt = 32;
    let Bt = [],
      Yt = null,
      Nt = !1,
      vt = !1;

    function Ot(tt) {
      null === Yt ? (Bt.length === lt && Bt.shift(), Bt.push(tt)) : Yt(tt())
    }

    function St() {
      vt || (vt = !0, (0, It.m)(Wt.kc.PlayerKilled, (tt => {
        const jt = (0, pt.i)(tt);
        (0, pt.d)(jt) && Ot((() => Tt(jt)))
      })), (0, It.m)(Wt.kc.CustomKillfeed, (tt => {
        const jt = (0, pt.i)(tt);
        (0, pt.d)(jt) && (0, pt.d)(jt.killer) && (0, pt.d)(jt.victim) && Ot((() => nt(jt)))
      })), (0, It.g)((() => {
        Bt = []
      })))
    }
    const Mt = Object.freeze([0, 0, 0]),
      Ht = [0, 0, 0],
      ct = [0, 0, 0],
      st = {
        kill: {
          watch(tt) {
            if (Nt = !0, 0 === Bt.length) return Yt = tt, () => {
              Nt = !1, Yt = null
            };
            const jt = setTimeout((() => {
              const jt = Bt;
              Bt = [], Yt = tt;
              for (const dt of jt) try {
                tt(dt())
              } catch (bt) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", bt)
              }
            }), 0);
            return () => {
              clearTimeout(jt), Nt = !1, Yt = null
            }
          }
        }
      },
      mt = {
        localPos() {
          const tt = (0, Ct.k)();
          if (null === tt) return Mt;
          const jt = tt.api.apiView;
          for (let bt = 0; bt < 3; bt++) Ht[bt] = Dt.u.localPos(jt, 0, bt);
          return Ht
        },
        targetedBlockPos() {
          const tt = (0, Ct.k)();
          if (null === tt || Dt.u.targetBlockId(tt.api.apiView, 0) === Dt.kd) return null;
          for (let jt = 0; jt < 3; jt++) ct[jt] = Dt.u.targetBlock(tt.api.apiView, 0, jt);
          return ct
        }
      }
  },
  40491: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt
    });
    class dt {
      constructor() {
        this.members = new Map
      }
      apply(tt) {
        const jt = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const dt of tt.vq) {
          let tt = this.members.get(dt.Oq);
          if (tt || (tt = {
              name: null,
              settings: {}
            }, this.members.set(dt.Oq, tt), jt.added.push(dt.Oq)), null !== dt.Sq && (tt.name = dt.Sq), null !== dt.Mq || dt.Hq.length > 0) {
            const bt = null === dt.Mq ? {} : JSON.parse(dt.Mq);
            Object.assign(tt.settings, bt);
            for (const jt of dt.Hq) delete tt.settings[jt], bt[jt] = void 0;
            jt.settingChanges.push({
              playerId: dt.Oq,
              settings: bt
            })
          }
        }
        for (const dt of tt.cq) {
          const tt = this.members.get(dt);
          var bt;
          if (tt) this.members.delete(dt), jt.removed.push({
            playerId: dt,
            name: null !== (bt = tt.name) && void 0 !== bt ? bt : void 0
          })
        }
        return jt
      }
      has(tt) {
        return this.members.has(tt)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(tt) {
        var jt, bt;
        return null !== (jt = null === (bt = this.members.get(tt)) || void 0 === bt ? void 0 : bt.name) && void 0 !== jt ? jt : void 0
      }
      getSettings(tt) {
        var jt;
        return null === (jt = this.members.get(tt)) || void 0 === jt ? void 0 : jt.settings
      }
      getSetting(tt, jt) {
        var bt;
        return null === (bt = this.members.get(tt)) || void 0 === bt ? void 0 : bt.settings[jt]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);