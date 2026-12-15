export const id = 62;
export const ids = [62];
export const modules = {
  55442: (OO, yO, EO) => {
    EO.d(yO, {
      startPlayerCountDebug: () => dO
    });
    var kO = EO(43171),
      LO = EO(1527);
    let zO = 0,
      nO = !1;

    function dO() {
      nO || (nO = !0, (0, kO.e)((OO => {
        "reset" !== OO.kind || OO.resume || (zO = 0), BO()
      })), BO())
    }

    function BO() {
      const OO = kO.f.ids().length;
      0 !== OO && OO !== zO && (zO = OO, (0, LO.j)("playercount", `players ${OO}`))
    }
  },
  43171: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => VO,
      f: () => BO,
      g: () => QO
    });
    var kO = EO(2441),
      LO = EO(1475),
      zO = EO(42822),
      nO = EO(42824),
      dO = EO(42847);
    const BO = new class {
      constructor() {
        this.members = new Map
      }
      apply(OO) {
        const yO = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const kO of OO.UO) {
          let OO = this.members.get(kO.RO);
          if (OO || (OO = {
              name: null,
              settings: {}
            }, this.members.set(kO.RO, OO), yO.added.push(kO.RO)), null !== kO.KO && (OO.name = kO.KO), null !== kO.cO || kO.FO.length > 0) {
            const EO = null === kO.cO ? {} : JSON.parse(kO.cO);
            Object.assign(OO.settings, EO);
            for (const yO of kO.FO) delete OO.settings[yO], EO[yO] = void 0;
            yO.settingChanges.push({
              playerId: kO.RO,
              settings: EO
            })
          }
        }
        for (const kO of OO.fO) {
          const OO = this.members.get(kO);
          var EO;
          if (OO) this.members.delete(kO), yO.removed.push({
            playerId: kO,
            name: null !== (EO = OO.name) && void 0 !== EO ? EO : void 0
          })
        }
        return yO
      }
      has(OO) {
        return this.members.has(OO)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(OO) {
        var yO, EO;
        return null !== (yO = null === (EO = this.members.get(OO)) || void 0 === EO ? void 0 : EO.name) && void 0 !== yO ? yO : void 0
      }
      getSettings(OO) {
        var yO;
        return null === (yO = this.members.get(OO)) || void 0 === yO ? void 0 : yO.settings
      }
      getSetting(OO, yO) {
        var EO;
        return null === (EO = this.members.get(OO)) || void 0 === EO ? void 0 : EO.settings[yO]
      }
      clear() {
        this.members.clear()
      }
    };
    let HO = {};

    function QO(OO) {
      return HO[OO]
    }
    const hO = new LO.d;

    function VO(OO) {
      return hO.add(OO)
    }

    function tO(OO) {
      hO.callEach(OO, "a roster listener")
    }(0, dO.j)(zO.$, (OO => {
      const yO = (0, nO.f)(zO.$, OO);
      if (void 0 === yO) return;
      const EO = yO.UO.some((OO => {
          let {
            RO: yO,
            KO: EO
          } = OO;
          return null !== EO && BO.has(yO) && BO.getName(yO) !== EO
        })),
        {
          added: LO,
          removed: dO,
          settingChanges: HO
        } = BO.apply(yO),
        QO = new Set;
      for (const kO of HO)
        for (const OO in kO.settings) QO.add(OO);
      const hO = EO || LO.length > 0 || dO.length > 0;
      (hO || QO.has("hideNameSeed")) && function() {
        const OO = new Map;
        for (const yO of BO.ids()) {
          const EO = BO.getName(yO),
            kO = BO.getSetting(yO, "hideNameSeed");
          void 0 !== EO && void 0 !== kO && null !== kO && OO.set(EO, kO)
        }
        kO.c.replaceAll(OO)
      }(), tO({
        kind: "roster",
        members: hO,
        settings: QO
      })
    })), (0, dO.j)(zO.T, (OO => {
      const yO = (0, nO.f)(zO.T, OO);
      if (void 0 !== yO) {
        for (const {
            zk: OO,
            nk: EO,
            dk: kO
          }
          of yO) HO[OO] = {
          ...HO[OO],
          [EO]: kO
        };
        tO({
          kind: "cosmetics",
          updates: yO
        })
      }
    })), (0, dO.g)((() => {
      BO.clear(), HO = {}, kO.c.clear(), tO({
        kind: "reset",
        resume: !1
      })
    })), (0, dO.i)((() => {
      BO.clear(), tO({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);