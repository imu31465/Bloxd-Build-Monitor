export const id = 32;
export const ids = [32];
export const modules = {
  41138: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => Dt
    });
    var dt = bt(35485);
    const qt = 1e3 / 3;

    function Kt(tt, jt, bt) {
      if ("parenthetical-seconds" === jt) return ` (${tt}s)`;
      const dt = `${Math.floor(tt/60)}:${(tt%60).toString().padStart(2,"0")}`;
      return bt ? `${bt}${dt}` : dt
    }

    function Wt(tt, jt, bt, qt, Kt) {
      var Wt;
      const Dt = {
        ...qt.baseNametag
      };
      Dt.content = [...null !== (Wt = qt.baseNametag.content) && void 0 !== Wt ? Wt : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,dt.c)(Kt)}`
      }], tt.setOtherEntitySetting(jt, bt, "nameTagInfo", Dt)
    }
    const Dt = function(tt, jt, bt, dt) {
      let Dt, {
        localPlayerId: Qt
      } = dt;
      const Ct = new Map,
        Jt = new Map;
      let Vt = 0,
        pt = 0;
      return {
        onCreate: tt => {
          Dt = tt
        },
        BJ: tt => {
          const jt = Date.now();
          for (const [dt, qt] of Ct) {
            const tt = Math.floor((jt - qt.startTime) / 1e3),
              Wt = Math.max(0, qt.remainingSeconds - tt);
            if (Wt === qt.lastRenderedSecond) continue;
            qt.lastRenderedSecond = Wt;
            const Jt = {
                str: Kt(Wt, qt.format, qt.prefix),
                style: qt.style
              },
              Vt = {
                ...qt.baseNametag
              };
            var bt;
            if ("content" === qt.location) Vt.content = [...null !== (bt = qt.baseNametag.content) && void 0 !== bt ? bt : [], Jt];
            else Vt.subtitle = [Jt];
            Dt.setOtherEntitySetting(Qt, dt, "nameTagInfo", Vt), Wt <= 0 && Ct.delete(dt)
          }
          if (Jt.size > 0 && jt - Vt >= qt) {
            Vt = jt, pt = (pt + 1) % 3;
            let tt = 0;
            for (const [bt, dt] of Jt) {
              if (tt++ % 3 !== pt) continue;
              const qt = Math.floor((jt - dt.startTime) / 1e3);
              if (qt === dt.lastRenderedSecond) continue;
              dt.lastRenderedSecond = qt;
              const Kt = dt.accumulatedIncome + dt.incomePerSecond * BigInt(qt);
              Wt(Dt, Qt, bt, dt, Kt)
            }
          }
        },
        onReceivedMessageFromServer: (tt, jt) => {
          if ("startCountdown" === tt) Ct.set(jt.eId, {
            baseNametag: jt.baseNametag,
            remainingSeconds: jt.remainingSeconds,
            startTime: Date.now(),
            format: jt.format,
            location: jt.location,
            prefix: jt.prefix,
            style: jt.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === tt) Ct.delete(jt.eId);
          else if ("startIncomeTicking" === tt) {
            const tt = {
              baseNametag: jt.baseNametag,
              accumulatedIncome: BigInt(jt.accumulatedIncome),
              incomePerSecond: BigInt(jt.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Jt.set(jt.eId, tt), Wt(Dt, Qt, jt.eId, tt, tt.accumulatedIncome)
          } else "stopIncomeTicking" === tt && Jt.delete(jt.eId) && Dt.setOtherEntitySetting(Qt, jt.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (tt, jt, bt, dt, qt, Kt) => {
          if (Kt && "Mesh" === Dt.getEntityType(Kt)) {
            const jt = Dt.getEntityName(Kt);
            "Upgrades" === jt ? Dt.openShop(tt, !1, "Upgrades") : "Items" === jt ? Dt.openShop(tt, !1, "Items") : "Prestige" === jt ? Dt.openShop(tt, !1, "Prestige") : "Collections" === jt ? Dt.openShop(tt, !1, "Collections") : "Base Skins" === jt ? Dt.openShop(tt, !1, "Base Skins") : "Gauntlet" === jt ? Dt.openShop(tt, !1, "Gauntlet") : "Diamond Shop" === jt && Dt.openShop(tt, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  35485: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt,
      g: () => Wt
    });
    const dt = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function qt(tt) {
      let jt, bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof tt) {
        if (!Number.isFinite(tt)) return "0";
        if (Math.abs(tt) < 100) {
          const jt = tt < 0 ? "-" : "",
            bt = Math.abs(tt);
          return bt >= 10 ? `${jt}${bt.toFixed(1).replace(/\.0$/,"")}` : `${jt}${bt.toFixed(2).replace(/\.?0+$/,"")}`
        }
        jt = BigInt(Math.floor(tt))
      } else jt = tt;
      const qt = jt < 0n ? -jt : jt,
        Kt = jt < 0n ? "-" : "",
        Wt = qt.toString();
      if (Wt.length <= bt) return `${Kt}${Wt}`;
      const Dt = 3 * Math.floor((Wt.length - 1) / 3);
      if (Dt < 3) return `${Kt}${Wt}`;
      if (Dt > 3 * dt.length) {
        const tt = Wt[0],
          jt = Wt.slice(1, 3).replace(/0+$/, "");
        return `${Kt}${jt?`${tt}.${jt}`:tt}e${Wt.length-1}`
      }
      const {
        threshold: Qt,
        suffix: Ct
      } = dt[dt.length - Dt / 3], Jt = qt / Qt, Vt = Number(1000n * (qt % Qt) / Qt), pt = Number(Jt) + Vt / 1e3;
      let It;
      return It = pt >= 100 ? Math.floor(pt).toString() : pt >= 10 ? pt.toFixed(1).replace(/\.0$/, "") : pt.toFixed(2).replace(/\.?0+$/, ""), `${Kt}${It}${Ct}`
    }
    const Kt = dt.map((tt => {
      let {
        threshold: jt,
        suffix: bt
      } = tt;
      return {
        threshold: Number(jt),
        suffix: bt
      }
    })).filter((tt => {
      let {
        threshold: jt
      } = tt;
      return Number.isFinite(jt)
    }));

    function Wt(tt) {
      const jt = Math.abs(tt),
        bt = tt < 0 ? "-" : "";
      for (const {
          threshold: dt,
          suffix: qt
        }
        of Kt)
        if (jt >= dt) {
          const tt = jt / dt;
          if (tt >= 1e3) return `${bt}${jt.toExponential(2).replace("e+","e")}`;
          let Kt;
          return Kt = tt >= 100 ? Math.floor(tt).toString() : tt >= 10 ? tt.toFixed(1).replace(/\.0$/, "") : tt.toFixed(2).replace(/\.?0+$/, ""), `${bt}${Kt}${qt}`
        } return `${bt}${jt}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);