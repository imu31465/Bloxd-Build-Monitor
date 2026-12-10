export const id = 62;
export const ids = [62];
export const modules = {
  54236: (ff, tf, If) => {
    If.d(tf, {
      startPlayerCountDebug: () => Ef
    });
    var bf = If(42214),
      ef = If(2847);
    let Lf = 0,
      nf = !1;

    function Ef() {
      nf || (nf = !0, (0, bf.b)((ff => {
        "reset" !== ff.kind || ff.resume || (Lf = 0), af()
      })), af())
    }

    function af() {
      const ff = bf.e.ids().length;
      0 !== ff && ff !== Lf && (Lf = ff, (0, ef.i)("playercount", `players ${ff}`))
    }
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
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);