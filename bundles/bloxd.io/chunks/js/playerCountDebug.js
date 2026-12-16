export const id = 67;
export const ids = [67];
export const modules = {
  56411: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      startPlayerCountDebug: () => pw
    });
    var Fw = Uw(44029),
      Dw = Uw(1691);
    let uw = 0,
      jw = !1;

    function pw() {
      jw || (jw = !0, (0, Fw.b)((ww => {
        "reset" !== ww.kind || ww.resume || (uw = 0), ow()
      })), ow())
    }

    function ow() {
      const ww = Fw.f.ids().length;
      0 !== ww && ww !== uw && (uw = ww, (0, Dw.i)("playercount", `players ${ww}`))
    }
  },
  44029: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ew,
      f: () => ow,
      i: () => Kw
    });
    var Fw = Uw(2634),
      Dw = Uw(1637),
      uw = Uw(43685),
      jw = Uw(43694),
      pw = Uw(43718);
    const ow = new class {
      constructor() {
        this.members = new Map
      }
      apply(ww) {
        const Pw = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Fw of ww.QP) {
          let ww = this.members.get(Fw.hP);
          if (ww || (ww = {
              name: null,
              settings: {}
            }, this.members.set(Fw.hP, ww), Pw.added.push(Fw.hP)), null !== Fw.EP && (ww.name = Fw.EP), null !== Fw.ZP || Fw.gP.length > 0) {
            const Uw = null === Fw.ZP ? {} : JSON.parse(Fw.ZP);
            Object.assign(ww.settings, Uw);
            for (const Pw of Fw.gP) delete ww.settings[Pw], Uw[Pw] = void 0;
            Pw.settingChanges.push({
              playerId: Fw.hP,
              settings: Uw
            })
          }
        }
        for (const Fw of ww.WP) {
          const ww = this.members.get(Fw);
          var Uw;
          if (ww) this.members.delete(Fw), Pw.removed.push({
            playerId: Fw,
            name: null !== (Uw = ww.name) && void 0 !== Uw ? Uw : void 0
          })
        }
        return Pw
      }
      has(ww) {
        return this.members.has(ww)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ww) {
        var Pw, Uw;
        return null !== (Pw = null === (Uw = this.members.get(ww)) || void 0 === Uw ? void 0 : Uw.name) && void 0 !== Pw ? Pw : void 0
      }
      getSettings(ww) {
        var Pw;
        return null === (Pw = this.members.get(ww)) || void 0 === Pw ? void 0 : Pw.settings
      }
      getSetting(ww, Pw) {
        var Uw;
        return null === (Uw = this.members.get(ww)) || void 0 === Uw ? void 0 : Uw.settings[Pw]
      }
      clear() {
        this.members.clear()
      }
    };
    let Lw = {};

    function Kw(ww) {
      return Lw[ww]
    }
    const tw = new Dw.e;

    function ew(ww) {
      return tw.add(ww)
    }

    function Qw(ww) {
      tw.callEach(ww, "a roster listener")
    }(0, pw.l)(uw.X, (ww => {
      const Pw = (0, jw.e)(uw.X, ww);
      if (void 0 === Pw) return;
      const Uw = Pw.QP.some((ww => {
          let {
            hP: Pw,
            EP: Uw
          } = ww;
          return null !== Uw && ow.has(Pw) && ow.getName(Pw) !== Uw
        })),
        {
          added: Dw,
          removed: pw,
          settingChanges: Lw
        } = ow.apply(Pw),
        Kw = new Set;
      for (const Fw of Lw)
        for (const ww in Fw.settings) Kw.add(ww);
      const tw = Uw || Dw.length > 0 || pw.length > 0;
      (tw || Kw.has("hideNameSeed")) && function() {
        const ww = new Map;
        for (const Pw of ow.ids()) {
          const Uw = ow.getName(Pw),
            Fw = ow.getSetting(Pw, "hideNameSeed");
          void 0 !== Uw && void 0 !== Fw && null !== Fw && ww.set(Uw, Fw)
        }
        Fw.b.replaceAll(ww)
      }(), Qw({
        kind: "roster",
        members: tw,
        settings: Kw
      })
    })), (0, pw.l)(uw.K, (ww => {
      const Pw = (0, jw.e)(uw.K, ww);
      if (void 0 !== Pw) {
        for (const {
            uw: ww,
            jw: Uw,
            pw: Fw
          }
          of Pw) Lw[ww] = {
          ...Lw[ww],
          [Uw]: Fw
        };
        Qw({
          kind: "cosmetics",
          updates: Pw
        })
      }
    })), (0, pw.g)((() => {
      ow.clear(), Lw = {}, Fw.b.clear(), Qw({
        kind: "reset",
        resume: !1
      })
    })), (0, pw.h)((() => {
      ow.clear(), Qw({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);