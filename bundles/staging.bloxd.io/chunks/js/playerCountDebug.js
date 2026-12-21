export const id = 67;
export const ids = [67];
export const modules = {
  56312: (kk, Rk, jk) => {
    jk.d(Rk, {
      startPlayerCountDebug: () => Tk
    });
    var rk = jk(44229),
      Yk = jk(1720);
    let Qk = 0,
      wk = !1;

    function Tk() {
      wk || (wk = !0, (0, rk.d)((kk => {
        "reset" !== kk.kind || kk.resume || (Qk = 0), ck()
      })), ck())
    }

    function ck() {
      const kk = rk.g.ids().length;
      0 !== kk && kk !== Qk && (Qk = kk, (0, Yk.k)("playercount", `players ${kk}`))
    }
  },
  44229: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ck,
      g: () => ck,
      i: () => Uk
    });
    var rk = jk(2613),
      Yk = jk(1655),
      Qk = jk(43886),
      wk = jk(43894),
      Tk = jk(43912);
    const ck = new class {
      constructor() {
        this.members = new Map
      }
      apply(kk) {
        const Rk = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const rk of kk.Jk) {
          let kk = this.members.get(rk.Nk);
          if (kk || (kk = {
              name: null,
              settings: {}
            }, this.members.set(rk.Nk, kk), Rk.added.push(rk.Nk)), null !== rk.vk && (kk.name = rk.vk), null !== rk.fk || rk.ik.length > 0) {
            const jk = null === rk.fk ? {} : JSON.parse(rk.fk);
            Object.assign(kk.settings, jk);
            for (const Rk of rk.ik) delete kk.settings[Rk], jk[Rk] = void 0;
            Rk.settingChanges.push({
              playerId: rk.Nk,
              settings: jk
            })
          }
        }
        for (const rk of kk.Vk) {
          const kk = this.members.get(rk);
          var jk;
          if (kk) this.members.delete(rk), Rk.removed.push({
            playerId: rk,
            name: null !== (jk = kk.name) && void 0 !== jk ? jk : void 0
          })
        }
        return Rk
      }
      has(kk) {
        return this.members.has(kk)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(kk) {
        var Rk, jk;
        return null !== (Rk = null === (jk = this.members.get(kk)) || void 0 === jk ? void 0 : jk.name) && void 0 !== Rk ? Rk : void 0
      }
      getSettings(kk) {
        var Rk;
        return null === (Rk = this.members.get(kk)) || void 0 === Rk ? void 0 : Rk.settings
      }
      getSetting(kk, Rk) {
        var jk;
        return null === (jk = this.members.get(kk)) || void 0 === jk ? void 0 : jk.settings[Rk]
      }
      clear() {
        this.members.clear()
      }
    };
    let yk = {};

    function Uk(kk) {
      return yk[kk]
    }
    const Ak = new Yk.d;

    function Ck(kk) {
      return Ak.add(kk)
    }

    function Ek(kk) {
      Ak.callEach(kk, "a roster listener")
    }(0, Tk.l)(Qk.U, (kk => {
      const Rk = (0, wk.e)(Qk.U, kk);
      if (void 0 === Rk) return;
      const jk = Rk.Jk.some((kk => {
          let {
            Nk: Rk,
            vk: jk
          } = kk;
          return null !== jk && ck.has(Rk) && ck.getName(Rk) !== jk
        })),
        {
          added: Yk,
          removed: Tk,
          settingChanges: yk
        } = ck.apply(Rk),
        Uk = new Set;
      for (const rk of yk)
        for (const kk in rk.settings) Uk.add(kk);
      const Ak = jk || Yk.length > 0 || Tk.length > 0;
      (Ak || Uk.has("hideNameSeed")) && function() {
        const kk = new Map;
        for (const Rk of ck.ids()) {
          const jk = ck.getName(Rk),
            rk = ck.getSetting(Rk, "hideNameSeed");
          void 0 !== jk && void 0 !== rk && null !== rk && kk.set(jk, rk)
        }
        rk.e.replaceAll(kk)
      }(), Ek({
        kind: "roster",
        members: Ak,
        settings: Uk
      })
    })), (0, Tk.l)(Qk.I, (kk => {
      const Rk = (0, wk.e)(Qk.I, kk);
      if (void 0 !== Rk) {
        for (const {
            dj: kk,
            lj: jk,
            Sj: rk
          }
          of Rk) yk[kk] = {
          ...yk[kk],
          [jk]: rk
        };
        Ek({
          kind: "cosmetics",
          updates: Rk
        })
      }
    })), (0, Tk.f)((() => {
      ck.clear(), yk = {}, rk.e.clear(), Ek({
        kind: "reset",
        resume: !1
      })
    })), (0, Tk.j)((() => {
      ck.clear(), Ek({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);