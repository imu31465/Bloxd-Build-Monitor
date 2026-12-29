export const id = 66;
export const ids = [66];
export const modules = {
  56177: (kk, ek, Ck) => {
    Ck.d(ek, {
      startPlayerCountDebug: () => ik
    });
    var Xk = Ck(45063),
      Sk = Ck(2417);
    let Tk = 0,
      wk = !1;

    function ik() {
      wk || (wk = !0, (0, Xk.e)((kk => {
        "reset" !== kk.kind || kk.resume || (Tk = 0), Gk()
      })), Gk())
    }

    function Gk() {
      const kk = Xk.g.ids().length;
      0 !== kk && kk !== Tk && (Tk = kk, (0, Sk.i)("playercount", `players ${kk}`))
    }
  },
  45063: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk,
      g: () => Gk,
      k: () => Yk
    });
    var Xk = Ck(2764),
      Sk = Ck(1631),
      Tk = Ck(44657),
      wk = Ck(44664),
      ik = Ck(44683);
    const Gk = new class {
      constructor() {
        this.members = new Map
      }
      apply(kk) {
        const ek = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Xk of kk.UT) {
          let kk = this.members.get(Xk.RT);
          if (kk || (kk = {
              name: null,
              settings: {}
            }, this.members.set(Xk.RT, kk), ek.added.push(Xk.RT)), null !== Xk.lT && (kk.name = Xk.lT), null !== Xk.pT || Xk.nT.length > 0) {
            const Ck = null === Xk.pT ? {} : JSON.parse(Xk.pT);
            Object.assign(kk.settings, Ck);
            for (const ek of Xk.nT) delete kk.settings[ek], Ck[ek] = void 0;
            ek.settingChanges.push({
              playerId: Xk.RT,
              settings: Ck
            })
          }
        }
        for (const Xk of kk.fT) {
          const kk = this.members.get(Xk);
          var Ck;
          if (kk) this.members.delete(Xk), ek.removed.push({
            playerId: Xk,
            name: null !== (Ck = kk.name) && void 0 !== Ck ? Ck : void 0
          })
        }
        return ek
      }
      has(kk) {
        return this.members.has(kk)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(kk) {
        var ek, Ck;
        return null !== (ek = null === (Ck = this.members.get(kk)) || void 0 === Ck ? void 0 : Ck.name) && void 0 !== ek ? ek : void 0
      }
      getSettings(kk) {
        var ek;
        return null === (ek = this.members.get(kk)) || void 0 === ek ? void 0 : ek.settings
      }
      getSetting(kk, ek) {
        var Ck;
        return null === (Ck = this.members.get(kk)) || void 0 === Ck ? void 0 : Ck.settings[ek]
      }
      clear() {
        this.members.clear()
      }
    };
    let Vk = {};

    function Yk(kk) {
      return Vk[kk]
    }
    const dk = new Sk.d;

    function uk(kk) {
      return dk.add(kk)
    }

    function Kk(kk) {
      dk.callEach(kk, "a roster listener")
    }(0, ik.g)(Tk.$, (kk => {
      const ek = (0, wk.g)(Tk.$, kk);
      if (void 0 === ek) return;
      const Ck = ek.UT.some((kk => {
          let {
            RT: ek,
            lT: Ck
          } = kk;
          return null !== Ck && Gk.has(ek) && Gk.getName(ek) !== Ck
        })),
        {
          added: Sk,
          removed: ik,
          settingChanges: Vk
        } = Gk.apply(ek),
        Yk = new Set;
      for (const Xk of Vk)
        for (const kk in Xk.settings) Yk.add(kk);
      const dk = Ck || Sk.length > 0 || ik.length > 0;
      (dk || Yk.has("hideNameSeed")) && function() {
        const kk = new Map;
        for (const ek of Gk.ids()) {
          const Ck = Gk.getName(ek),
            Xk = Gk.getSetting(ek, "hideNameSeed");
          void 0 !== Ck && void 0 !== Xk && null !== Xk && kk.set(Ck, Xk)
        }
        Xk.e.replaceAll(kk)
      }(), Kk({
        kind: "roster",
        members: dk,
        settings: Yk
      })
    })), (0, ik.g)(Tk.S, (kk => {
      const ek = (0, wk.g)(Tk.S, kk);
      if (void 0 !== ek) {
        for (const {
            eS: kk,
            CS: Ck,
            XS: Xk
          }
          of ek) Vk[kk] = {
          ...Vk[kk],
          [Ck]: Xk
        };
        Kk({
          kind: "cosmetics",
          updates: ek
        })
      }
    })), (0, ik.d)((() => {
      Gk.clear(), Vk = {}, Xk.e.clear(), Kk({
        kind: "reset",
        resume: !1
      })
    })), (0, ik.e)((() => {
      Gk.clear(), Kk({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);