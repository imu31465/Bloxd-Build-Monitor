export const id = 62;
export const ids = [62];
export const modules = {
  55784: (YY, QY, bY) => {
    bY.d(QY, {
      startPlayerCountDebug: () => BY
    });
    var lY = bY(43477),
      HY = bY(1688);
    let vY = 0,
      qY = !1;

    function BY() {
      qY || (qY = !0, (0, lY.d)((YY => {
        "reset" !== YY.kind || YY.resume || (vY = 0), VY()
      })), VY())
    }

    function VY() {
      const YY = lY.f.ids().length;
      0 !== YY && YY !== vY && (vY = YY, (0, HY.j)("playercount", `players ${YY}`))
    }
  },
  43477: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => fY,
      f: () => VY,
      i: () => pY
    });
    var lY = bY(2553),
      HY = bY(1628),
      vY = bY(43171),
      qY = bY(43175),
      BY = bY(43187);
    const VY = new class {
      constructor() {
        this.members = new Map
      }
      apply(YY) {
        const QY = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const lY of YY.eY) {
          let YY = this.members.get(lY.DY);
          if (YY || (YY = {
              name: null,
              settings: {}
            }, this.members.set(lY.DY, YY), QY.added.push(lY.DY)), null !== lY.GY && (YY.name = lY.GY), null !== lY.AY || lY.LY.length > 0) {
            const bY = null === lY.AY ? {} : JSON.parse(lY.AY);
            Object.assign(YY.settings, bY);
            for (const QY of lY.LY) delete YY.settings[QY], bY[QY] = void 0;
            QY.settingChanges.push({
              playerId: lY.DY,
              settings: bY
            })
          }
        }
        for (const lY of YY.mY) {
          const YY = this.members.get(lY);
          var bY;
          if (YY) this.members.delete(lY), QY.removed.push({
            playerId: lY,
            name: null !== (bY = YY.name) && void 0 !== bY ? bY : void 0
          })
        }
        return QY
      }
      has(YY) {
        return this.members.has(YY)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(YY) {
        var QY, bY;
        return null !== (QY = null === (bY = this.members.get(YY)) || void 0 === bY ? void 0 : bY.name) && void 0 !== QY ? QY : void 0
      }
      getSettings(YY) {
        var QY;
        return null === (QY = this.members.get(YY)) || void 0 === QY ? void 0 : QY.settings
      }
      getSetting(YY, QY) {
        var bY;
        return null === (bY = this.members.get(YY)) || void 0 === bY ? void 0 : bY.settings[QY]
      }
      clear() {
        this.members.clear()
      }
    };
    let yY = {};

    function pY(YY) {
      return yY[YY]
    }
    const ZY = new HY.d;

    function fY(YY) {
      return ZY.add(YY)
    }

    function CY(YY) {
      ZY.callEach(YY, "a roster listener")
    }(0, BY.k)(vY.Z, (YY => {
      const QY = (0, qY.d)(vY.Z, YY);
      if (void 0 === QY) return;
      const bY = QY.eY.some((YY => {
          let {
            DY: QY,
            GY: bY
          } = YY;
          return null !== bY && VY.has(QY) && VY.getName(QY) !== bY
        })),
        {
          added: HY,
          removed: BY,
          settingChanges: yY
        } = VY.apply(QY),
        pY = new Set;
      for (const lY of yY)
        for (const YY in lY.settings) pY.add(YY);
      const ZY = bY || HY.length > 0 || BY.length > 0;
      (ZY || pY.has("hideNameSeed")) && function() {
        const YY = new Map;
        for (const QY of VY.ids()) {
          const bY = VY.getName(QY),
            lY = VY.getSetting(QY, "hideNameSeed");
          void 0 !== bY && void 0 !== lY && null !== lY && YY.set(bY, lY)
        }
        lY.d.replaceAll(YY)
      }(), CY({
        kind: "roster",
        members: ZY,
        settings: pY
      })
    })), (0, BY.k)(vY.L, (YY => {
      const QY = (0, qY.d)(vY.L, YY);
      if (void 0 !== QY) {
        for (const {
            kb: YY,
            Yl: bY,
            Ql: lY
          }
          of QY) yY[YY] = {
          ...yY[YY],
          [bY]: lY
        };
        CY({
          kind: "cosmetics",
          updates: QY
        })
      }
    })), (0, BY.f)((() => {
      VY.clear(), yY = {}, lY.d.clear(), CY({
        kind: "reset",
        resume: !1
      })
    })), (0, BY.i)((() => {
      VY.clear(), CY({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);