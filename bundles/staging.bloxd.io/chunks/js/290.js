export const id = 290;
export const ids = [290];
export const modules = {
  42263: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      g: () => nf
    });
    var bf = If(2426);
    let ef = !1;

    function Lf() {
      ef = !0
    }

    function nf() {
      ef && (ef = !1, (0, bf.c)())
    }
  },
  40284: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf,
      f: () => nf,
      i: () => Ef
    });
    let bf = !1;
    const ef = [];

    function Lf() {
      return bf
    }

    function nf(ff) {
      if (bf === ff) return !1;
      bf = ff;
      for (const tf of ef) tf();
      return !0
    }

    function Ef(ff) {
      ef.push(ff)
    }
  },
  42054: (ff, tf, If) => {
    If.d(tf, {
      A: () => Rf,
      B: () => Ff,
      E: () => mf,
      G: () => Sf,
      K: () => yf,
      M: () => Af,
      P: () => Mf,
      S: () => xf,
      U: () => jf,
      b: () => Wf,
      f: () => vf,
      g: () => Qf,
      h: () => qf,
      i: () => Yf,
      l: () => Bf,
      p: () => hf,
      s: () => Vf,
      w: () => Pf
    });
    var bf = If(1708),
      ef = If(28),
      Lf = If(1480),
      nf = If(3924),
      Ef = If(6974),
      af = If(6953),
      df = If(5762);
    let sf, Df = !1,
      zf = !1,
      uf = !1,
      Xf = !1;
    const of = 1300, Cf = 3e3;
    let wf = 0,
      Uf = !1,
      Jf = !1,
      rf = 0;
    const Tf = 2;
    let Of = !1,
      kf = !1;
    const Kf = new Set,
      lf = new Set;

    function Bf() {
      return Df
    }

    function Qf() {
      return Jf
    }

    function Yf() {
      return kf
    }

    function Af() {
      return (0, Lf.s)() && !kf
    }

    function Sf(ff) {
      let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ff !== kf) {
        kf = ff;
        for (const ff of [...lf]) ff(kf);
        tf && xf()
      }
    }

    function Vf(ff) {
      return lf.add(ff), () => {
        lf.delete(ff)
      }
    }

    function jf() {
      (0, Ef.h)(nf.x.Menu, (0, Lf.s)() ? 0 : nf.x.Menu)
    }

    function Rf() {
      Jf = !1, rf = 0, jf(), xf()
    }

    function Pf(ff) {
      return Kf.add(ff), () => {
        Kf.delete(ff)
      }
    }

    function yf(ff) {
      zf = !1, ff !== Df && (Df = ff, Xf = !1, clearTimeout(sf), uf = !Df && Of, Df ? (Uf = !1, Jf = !1, rf = 0) : Af() && !Of && (Jf = !0), Of = !1, Df && !Af() && pf(), Hf(), uf && xf())
    }

    function mf(ff) {
      ff !== Uf && (Uf = ff, ff || xf())
    }

    function hf() {
      zf = !1, Xf || !0 !== (0, df.l)() || (Xf = !0, clearTimeout(sf), sf = setTimeout(Nf, of))
    }

    function vf() {
      return (!zf || performance.now() - wf > Cf) && (zf = (0, af.B)().lockPointer(), wf = performance.now()), zf
    }

    function Nf() {
      Gf() && Zf() && vf()
    }

    function Gf() {
      return Af() && !Df && !Uf && !(0, bf.i)()
    }

    function Zf() {
      return uf && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, df.e)()
    }

    function xf() {
      Af() ? Gf() && !Jf && Zf() && vf() : Df && !Of && pf()
    }

    function Mf() {
      Jf ? (0, df.i)() ? gf() : rf = Tf : xf()
    }

    function Wf() {
      rf > 0 && 0 === --rf && gf()
    }

    function qf() {
      rf = 0
    }

    function gf() {
      Gf() && !0 === (0, df.l)() && vf()
    }

    function pf() {
      Of = !0, (0, af.B)().unlockPointer()
    }

    function Ff() {
      zf = !1, uf = !1, Xf = !1, clearTimeout(sf), Uf = !1, Jf = !1, rf = 0, Of = !1;
      const ff = Df;
      Df = !1, ff && Hf()
    }

    function Hf() {
      for (const ff of [...Kf]) ff(Df);
      ef.f.Os("pointerLockUpdate", Df)
    }
  },
  40924: (ff, tf, If) => {
    If.d(tf, {
      e: () => zf,
      f: () => Ef,
      g: () => Df,
      i: () => df,
      m: () => nf,
      q: () => sf,
      s: () => af
    });
    let bf = null,
      ef = null,
      Lf = null;

    function nf(ff) {
      bf = ff
    }

    function Ef() {
      return bf
    }

    function af(ff) {
      ef = ff
    }

    function df() {
      return ef
    }

    function sf(ff) {
      Lf = ff
    }

    function Df() {
      return Lf
    }

    function zf() {
      var ff, tf;
      return !0 === (null === (ff = ef) || void 0 === ff || null === (tf = ff.currentViewer) || void 0 === tf ? void 0 : tf.inPlayback)
    }
  },
  42253: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      g: () => Lf,
      j: () => Ef
    });
    var bf = If(41866),
      ef = If(39900);
    new Set(Object.keys({
      glCalls: !0,
      glDraws: !0,
      glBufferBinds: !0,
      glRangeBinds: !0,
      glAttributes: !0,
      glUniforms: !0,
      glBufferWrites: !0,
      glBufferBytes: !0,
      glTextureUploads: !0,
      glTextureBytes: !0,
      glPrograms: !0,
      glTextureBinds: !0
    }));

    function Lf(ff) {
      if (ff.queries.drawCensus() < bf.Ob.BYTES) return null;
      const tf = ff.memoryData(ff.scratch(), bf.Ob.BYTES, 4, "the draw census");
      return null === tf ? null : {
        terrainOpaque: bf.Ob.terrainOpaque(tf, 0),
        terrainTransparent: bf.Ob.terrainTransparent(tf, 0),
        terrainPack: bf.Ob.terrainPack(tf, 0),
        earthSky: bf.Ob.earthSky(tf, 0),
        skyMeshes: bf.Ob.skyMeshes(tf, 0),
        regular: bf.Ob.regular(tf, 0),
        thin: bf.Ob.thin(tf, 0),
        line: bf.Ob.line(tf, 0),
        text: bf.Ob.text(tf, 0),
        particles: bf.Ob.particles(tf, 0),
        terrainParts: bf.Ob.terrainParts(tf, 0),
        terrainCompiling: bf.Ob.terrainCompiling(tf, 0),
        ringCopiesMax: bf.Ob.ringCopiesMax(tf, 0),
        ringBusyWrites: bf.Ob.ringBusyWrites(tf, 0),
        glCalls: bf.Ob.glCalls(tf, 0),
        glDraws: bf.Ob.glDraws(tf, 0),
        glBufferBinds: bf.Ob.glBufferBinds(tf, 0),
        glRangeBinds: bf.Ob.glRangeBinds(tf, 0),
        glAttributes: bf.Ob.glAttributes(tf, 0),
        glUniforms: bf.Ob.glUniforms(tf, 0),
        glBufferWrites: bf.Ob.glBufferWrites(tf, 0),
        glBufferBytes: bf.Ob.glBufferBytes(tf, 0),
        glTextureUploads: bf.Ob.glTextureUploads(tf, 0),
        glTextureBytes: bf.Ob.glTextureBytes(tf, 0),
        glPrograms: bf.Ob.glPrograms(tf, 0),
        glTextureBinds: bf.Ob.glTextureBinds(tf, 0)
      }
    }

    function nf(ff) {
      const {
        terrainOpaque: tf,
        terrainTransparent: If,
        earthSky: bf,
        skyMeshes: ef,
        regular: Lf,
        thin: nf,
        line: Ef,
        text: af,
        particles: df
      } = ff;
      return tf + If + bf + ef + Lf + nf + Ef + af + df
    }

    function Ef() {
      const ff = (0, ef.i)();
      return !0 === (null === ff || void 0 === ff ? void 0 : ff.isCoreRunning) ? function(ff) {
        const tf = Lf(ff);
        if (null === tf) return [];
        const {
          terrainOpaque: If,
          terrainTransparent: bf,
          terrainPack: ef,
          earthSky: Ef,
          skyMeshes: af,
          regular: df,
          thin: sf,
          line: Df,
          text: zf,
          particles: uf
        } = tf;
        return [{
          label: "Drawn",
          value: `${nf(tf)}`
        }, {
          label: "Terrain",
          value: `${If} opaque / ${bf} transparent (${ef} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${df} / ${sf}`
        }, {
          label: "Text / Lines",
          value: `${zf} / ${Df}`
        }, {
          label: "Sky / Particles",
          value: `${Ef+af} / ${uf}`
        }]
      }(ff.api) : []
    }
  },
  42221: (ff, tf, If) => {
    If.d(tf, {
      c: () => of,
      g: () => uf,
      h: () => Xf
    });
    var bf = If(2428),
      ef = If(11218),
      Lf = If(1487),
      nf = If(39900),
      Ef = If(41904),
      af = If(41908),
      df = If(41923);
    const sf = new Lf.c;
    let Df = !1;

    function zf(ff) {
      const tf = (0, nf.i)();
      return null !== tf && +ff === tf.api.localId
    }

    function uf() {
      Df || (Df = !0, (0, df.g)(Ef.l, (ff => {
        var tf, If;
        const bf = (0, af.f)(Ef.l, ff);
        if (!(0, af.c)(bf)) return;
        const Lf = bf;
        (0, ef.b)(Lf.uI, zf) && Xf(Lf.XI, {
          icon: Lf.bL,
          level: Lf.LL,
          displayName: null !== (tf = Lf.oI) && void 0 !== tf ? tf : null,
          durationMs: null !== (If = Lf.eL) && void 0 !== If ? If : null
        })
      })), (0, df.g)(Ef.Q, (ff => {
        const tf = (0, af.f)(Ef.Q, ff);
        if (!(0, af.c)(tf)) return;
        const If = tf;
        (0, ef.b)(If.uI, zf) && bf.d.remove(If.XI)
      })), (0, df.d)((() => {
        bf.d.clear()
      })), (0, ef.l)((() => {
        bf.d.clear()
      })))
    }

    function Xf(ff, tf) {
      bf.d.update(ff, tf), sf.forEach((tf => {
        tf(ff)
      }))
    }
    const of = {
      localEffectUpdated: {
        watch: ff => sf.add(ff)
      }
    }
  },
  42237: (ff, tf, If) => {
    If.d(tf, {
      b: () => sf
    });
    var bf = If(6964),
      ef = If(6959),
      Lf = If(41911),
      nf = If(41923);
    const Ef = new Set(bf.Q),
      af = bf.Q.map((ff => (new TextEncoder).encode(ff))),
      df = new Map;

    function sf(ff, tf) {
      var If;
      return null === (If = df.get(ff)) || void 0 === If ? void 0 : If[tf]
    }(0, nf.g)(bf.Ic.NewOtherEntitySettings, (ff => {
      ff.payloadKind === ef.ic.Msgpack && af.some((tf => function(ff, tf) {
        const If = tf[0];
        for (let bf = ff.indexOf(If); - 1 !== bf && bf + tf.length <= ff.length; bf = ff.indexOf(If, bf + 1)) {
          let If = 1;
          for (; If < tf.length && ff[bf + If] === tf[If];) If++;
          if (If === tf.length) return !0
        }
        return !1
      }(ff.payload, tf))) && function(ff) {
        if (null === ff || "object" !== typeof ff || null === ff.settings || "object" !== typeof ff.settings) return;
        const tf = String(ff.eId),
          If = ff.settings;
        let bf = df.get(tf);
        for (const ef in If) {
          if (!Ef.has(ef)) continue;
          const ff = If[ef];
          null === ff || void 0 === ff ? bf && delete bf[ef] : (bf ??= {}, bf[ef] = ff)
        }
        bf && df.set(tf, bf)
      }((0, Lf.e)(ff.payload))
    })), (0, nf.d)((() => {
      df.clear()
    }))
  },
  42214: (ff, tf, If) => {
    If.d(tf, {
      b: () => zf,
      e: () => af,
      g: () => sf
    });
    var bf = If(2421),
      ef = If(1487),
      Lf = If(41904),
      nf = If(41908),
      Ef = If(41923);
    const af = new class {
      constructor() {
        this.members = new Map
      }
      apply(ff) {
        const tf = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const bf of ff.hL) {
          let ff = this.members.get(bf.vL);
          if (ff || (ff = {
              name: null,
              settings: {}
            }, this.members.set(bf.vL, ff), tf.added.push(bf.vL)), null !== bf.NL && (ff.name = bf.NL), null !== bf.GL || bf.ZL.length > 0) {
            const If = null === bf.GL ? {} : JSON.parse(bf.GL);
            Object.assign(ff.settings, If);
            for (const tf of bf.ZL) delete ff.settings[tf], If[tf] = void 0;
            tf.settingChanges.push({
              playerId: bf.vL,
              settings: If
            })
          }
        }
        for (const bf of ff.xL) {
          const ff = this.members.get(bf);
          var If;
          if (ff) this.members.delete(bf), tf.removed.push({
            playerId: bf,
            name: null !== (If = ff.name) && void 0 !== If ? If : void 0
          })
        }
        return tf
      }
      has(ff) {
        return this.members.has(ff)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ff) {
        var tf, If;
        return null !== (tf = null === (If = this.members.get(ff)) || void 0 === If ? void 0 : If.name) && void 0 !== tf ? tf : void 0
      }
      getSettings(ff) {
        var tf;
        return null === (tf = this.members.get(ff)) || void 0 === tf ? void 0 : tf.settings
      }
      getSetting(ff, tf) {
        var If;
        return null === (If = this.members.get(ff)) || void 0 === If ? void 0 : If.settings[tf]
      }
      clear() {
        this.members.clear()
      }
    };
    let df = {};

    function sf(ff) {
      return df[ff]
    }
    const Df = new ef.c;

    function zf(ff) {
      return Df.add(ff)
    }

    function uf(ff) {
      Df.callEach(ff, "a roster listener")
    }(0, Ef.g)(Lf.Z, (ff => {
      const tf = (0, nf.f)(Lf.Z, ff);
      if (void 0 === tf) return;
      const If = tf.hL.some((ff => {
          let {
            vL: tf,
            NL: If
          } = ff;
          return null !== If && af.has(tf) && af.getName(tf) !== If
        })),
        {
          added: ef,
          removed: Ef,
          settingChanges: df
        } = af.apply(tf),
        sf = new Set;
      for (const bf of df)
        for (const ff in bf.settings) sf.add(ff);
      const Df = If || ef.length > 0 || Ef.length > 0;
      (Df || sf.has("hideNameSeed")) && function() {
        const ff = new Map;
        for (const tf of af.ids()) {
          const If = af.getName(tf),
            bf = af.getSetting(tf, "hideNameSeed");
          void 0 !== If && void 0 !== bf && null !== bf && ff.set(If, bf)
        }
        bf.c.replaceAll(ff)
      }(), uf({
        kind: "roster",
        members: Df,
        settings: sf
      })
    })), (0, Ef.g)(Lf.P, (ff => {
      const tf = (0, nf.f)(Lf.P, ff);
      if (void 0 !== tf) {
        for (const {
            UL: ff,
            JL: If,
            rL: bf
          }
          of tf) df[ff] = {
          ...df[ff],
          [If]: bf
        };
        uf({
          kind: "cosmetics",
          updates: tf
        })
      }
    })), (0, Ef.d)((() => {
      af.clear(), df = {}, bf.c.clear(), uf({
        kind: "reset",
        resume: !1
      })
    })), (0, Ef.f)((() => {
      af.clear(), uf({
        kind: "reset",
        resume: !0
      })
    }))
  },
  42240: (ff, tf, If) => {
    If.d(tf, {
      d: () => Qf,
      g: () => Cf,
      k: () => Vf,
      n: () => jf
    });
    var bf = If(1447),
      ef = If(726),
      Lf = If(99),
      nf = If(6964),
      Ef = If(41866),
      af = If(41900),
      df = If(39900),
      sf = If(42237),
      Df = If(42214),
      zf = If(41908),
      uf = If(41923);

    function Xf(ff) {
      let {
        deadEId: tf,
        killerEId: If,
        killerLifeformType: bf,
        withItem: ef,
        killstreak: Lf
      } = ff;
      return {
        killer: rf({
          eId: If,
          lifeformType: bf
        }),
        victim: rf({
          eId: tf
        }),
        withItem: ef,
        killstreak: Lf
      }
    }

    function of(ff) {
      let {
        killer: tf,
        victim: If,
        withItem: bf
      } = ff;
      return {
        killer: rf(tf),
        victim: rf(If),
        withItem: bf,
        killstreak: 0
      }
    }

    function Cf(ff) {
      Kf && Bf((() => "killed" === ff.kind ? Xf(ff.body) : of(ff.body)))
    }
    const wf = "#2727f1",
      Uf = "#912c2c";

    function Jf(ff, tf) {
      var If;
      return Df.e.has(ff) ? null === (If = Df.e.getSettings(ff)) || void 0 === If ? void 0 : If[tf] : (0, sf.b)(ff, tf)
    }

    function rf(ff) {
      var tf, If, nf, Ef, sf;
      let {
        eId: zf,
        name: uf,
        colour: Xf,
        lifeformType: of
      } = ff;
      if (void 0 === zf || null === zf || "" === zf) {
        const ff = uf || null;
        return {
          id: null,
          shownName: ff,
          lifeformType: null === ff && null !== of && void 0 !== of ? of : null,
          colour: Xf || null,
          local: !1,
          realName: null
        }
      }
      const Cf = String(zf),
        rf = null === (tf = (0, df.i)()) || void 0 === tf ? void 0 : tf.api,
        Tf = void 0 !== rf && String(rf.localId) === Cf,
        Of = null !== (If = Df.e.getName(Cf)) && void 0 !== If ? If : null,
        kf = null !== (nf = Jf(Cf, "hideNameSeed")) && void 0 !== nf ? nf : null;
      let Kf = null === Of ? null : (0, bf.c)(Of, !Lf.featureFlags.canSeeRealPlayerNames, kf) || null,
        lf = null;
      if (null === Kf && void 0 !== rf) {
        const ff = rf.getEntityType(Cf);
        "Player" !== ff && (Kf = (0, af.h)(rf, +Cf) || null), lf = ef.i.includes(ff) ? ff : null
      }
      return {
        id: Cf,
        shownName: Kf,
        lifeformType: null === Kf && null !== (Ef = null !== (sf = lf) && void 0 !== sf ? sf : of) && void 0 !== Ef ? Ef : null,
        colour: Xf || Jf(Cf, "killfeedColour") || (Tf ? wf : Uf),
        local: Tf,
        realName: Of
      }
    }
    const Tf = 32;
    let Of = [],
      kf = null,
      Kf = !1,
      lf = !1;

    function Bf(ff) {
      null === kf ? (Of.length === Tf && Of.shift(), Of.push(ff)) : kf(ff())
    }

    function Qf() {
      lf || (lf = !0, (0, uf.g)(nf.Ic.PlayerKilled, (ff => {
        const tf = (0, zf.h)(ff);
        (0, zf.c)(tf) && Bf((() => Xf(tf)))
      })), (0, uf.g)(nf.Ic.CustomKillfeed, (ff => {
        const tf = (0, zf.h)(ff);
        (0, zf.c)(tf) && (0, zf.c)(tf.killer) && (0, zf.c)(tf.victim) && Bf((() => of(tf)))
      })), (0, uf.d)((() => {
        Of = []
      })))
    }
    const Yf = Object.freeze([0, 0, 0]),
      Af = [0, 0, 0],
      Sf = [0, 0, 0],
      Vf = {
        kill: {
          watch(ff) {
            if (Kf = !0, 0 === Of.length) return kf = ff, () => {
              Kf = !1, kf = null
            };
            const tf = setTimeout((() => {
              const tf = Of;
              Of = [], kf = ff;
              for (const bf of tf) try {
                ff(bf())
              } catch (If) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", If)
              }
            }), 0);
            return () => {
              clearTimeout(tf), Kf = !1, kf = null
            }
          }
        }
      },
      jf = {
        localPos() {
          const ff = (0, df.i)();
          if (null === ff) return Yf;
          const tf = ff.api.apiView;
          for (let If = 0; If < 3; If++) Af[If] = Ef.y.localPos(tf, 0, If);
          return Af
        },
        targetedBlockPos() {
          const ff = (0, df.i)();
          if (null === ff || Ef.y.targetBlockId(ff.api.apiView, 0) === Ef.vd) return null;
          for (let tf = 0; tf < 3; tf++) Sf[tf] = Ef.y.targetBlock(ff.api.apiView, 0, tf);
          return Sf
        }
      }
  },
  41900: (ff, tf, If) => {
    If.d(tf, {
      b: () => df,
      f: () => af,
      h: () => Ef
    });
    var bf = If(1447),
      ef = If(41866);
    const Lf = new TextDecoder,
      nf = new TextEncoder;

    function Ef(ff, tf) {
      const If = ff.queries.entityName(tf);
      if (If === ef.$c) return;
      const nf = ff.memoryData(ff.scratch(), 4 + If, 4, "entity_name's answer");
      if (!nf) return;
      const Ef = nf.getUint32(0, !0),
        af = Lf.decode(new Uint8Array(nf.buffer, nf.byteOffset + 4, If));
      return (0, bf.c)(af, !1, Ef === ef.ue ? null : Ef)
    }

    function af(ff, tf, If) {
      const bf = nf.encode(If);
      if (bf.length > ef.Pb) return !1;
      const Lf = ff.memoryView(Uint8Array, ff.scratch(), bf.length, "has_effect's name");
      return !!Lf && (Lf.set(bf), 1 === ff.queries.hasEffect(tf, bf.length))
    }

    function df(ff, tf, If, bf) {
      const nf = ff.queries.blockData(tf, If, bf);
      if (nf === ef.$c) return;
      const Ef = ff.memoryView(Uint8Array, ff.scratch(), nf, "block_data's answer");
      return Ef ? JSON.parse(Lf.decode(Ef)) : void 0
    }
  },
  41884: (ff, tf, If) => {
    If.d(tf, {
      A: () => Pf,
      B: () => Qf,
      E: () => lf,
      G: () => kf,
      J: () => Af,
      M: () => rf,
      P: () => Tf,
      Q: () => Cf,
      U: () => Bf,
      X: () => Vf,
      Z: () => Xf,
      ab: () => yf,
      d: () => ef,
      db: () => Uf,
      eb: () => wf,
      h: () => Rf,
      ib: () => Jf,
      j: () => jf,
      mb: () => Of,
      n: () => Sf,
      r: () => uf,
      u: () => of,
      w: () => Yf,
      z: () => Kf
    });
    var bf = If(3625);
    const ef = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function Lf(ff, tf) {
      return !ArrayBuffer.isView(ff) || ff instanceof DataView ? Array.isArray(ff) ? ff.map((ff => tf(ff))) : ff : Array.from(ff, (ff => tf(ff)))
    }

    function nf(ff) {
      if ("string" !== typeof ff) return ff;
      for (let tf = 0; tf < ff.length; tf++) {
        const If = ff.charCodeAt(tf);
        if (If >= 55296 && If <= 57343) return af.decode(Ef.encode(ff))
      }
      return ff
    }
    const Ef = new TextEncoder,
      af = new TextDecoder;

    function df(ff) {
      return ff
    }
    let sf;

    function Df(ff) {
      return null === ff || "object" !== typeof ff ? ff : [nf(ff.policy), nf(ff.Sa)]
    }

    function zf(ff) {
      return null === ff || "object" !== typeof ff ? ff : [Lf(ff.jt, df), Lf(ff.Aa, df)]
    }

    function uf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Xn), nf(tf.Cn)];
      var tf
    }

    function Xf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [tf.id, tf.Us];
      var tf
    }

    function of(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [tf.JI, nf(tf.rI), tf.TI, nf(tf.KI), tf.YI, tf.AI, tf.lc, nf(tf.Bc), nf(tf.Qc)];
      var tf
    }

    function Cf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [Lf(tf.jc, df), tf.Rc];
      var tf
    }

    function wf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [Lf(tf.Is, (ff => nf(ff))), nf(tf.bs), tf.es];
      var tf
    }

    function Uf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [Lf(tf.zd, df), nf(tf.ud), nf(tf.Xd), tf.od];
      var tf
    }

    function Jf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.JL), nf(tf.rL)];
      var tf
    }

    function rf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.uc)];
      var tf
    }

    function Tf(ff) {
      return nf(ff)
    }

    function Of(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Xc), nf(tf.oc), nf(tf.policy), nf(tf.Sa), Lf(tf.Cc, (ff => nf(ff)))];
      var tf
    }

    function kf(ff) {
      return Df(ff)
    }

    function Kf(ff) {
      return Df(ff)
    }

    function lf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Kc)];
      var tf
    }

    function Bf(ff) {
      return ff
    }

    function Qf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.rs), nf(tf.Ts)];
      var tf
    }

    function Yf(ff) {
      return nf(ff)
    }

    function Af(ff) {
      return zf(ff)
    }

    function Sf(ff) {
      return zf(ff)
    }

    function Vf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Hc)];
      var tf
    }

    function jf(ff) {
      return (sf ??= (0, bf.d)().map((ff => ff.name)), sf).map((tf => {
        return "string" === typeof(If = ff[tf]) ? nf(If) : Lf(If, df);
        var If
      }))
    }

    function Rf(ff) {
      return nf(ff)
    }

    function Pf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [nf(tf.Oc), nf(tf.kc)];
      var tf
    }

    function yf(ff) {
      return null === (tf = ff) || "object" !== typeof tf ? tf : [tf.wc, tf.Uc, tf.Jc];
      var tf
    }
  },
  41959: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      g: () => Ef
    });
    var bf = If(452),
      ef = If(11921);
    const Lf = new Set(ef.p),
      nf = new Map;

    function Ef(ff, tf) {
      let If = nf.get(tf);
      void 0 === If && (If = new Map, nf.set(tf, If));
      let ef = If.get(ff);
      return void 0 === ef && (ef = `${ff}${(0,bf.u)(tf)}`, If.set(ff, ef)), ef
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);