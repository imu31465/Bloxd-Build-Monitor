export const id = 35;
export const ids = [35];
export const modules = {
  44131: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Ut
    });
    var Lt = ht(37490);
    const Rt = 1e3 / 3;

    function At(tt, pt, ht) {
      if ("parenthetical-seconds" === pt) return ` (${tt}s)`;
      const Lt = `${Math.floor(tt/60)}:${(tt%60).toString().padStart(2,"0")}`;
      return ht ? `${ht}${Lt}` : Lt
    }

    function bt(tt, pt, ht, Rt, At) {
      var bt;
      const Ut = {
        ...Rt.baseNametag
      };
      Ut.content = [...null !== (bt = Rt.baseNametag.content) && void 0 !== bt ? bt : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,Lt.b)(At)}`
      }], tt.setOtherEntitySetting(pt, ht, "nameTagInfo", Ut)
    }
    const Ut = function(tt, pt, ht, Lt) {
      let Ut, {
        localPlayerId: Gt
      } = Lt;
      const et = new Map,
        kt = new Map;
      let mt = 0,
        Tt = 0;
      return {
        onCreate: tt => {
          Ut = tt
        },
        Pm: tt => {
          const pt = Date.now();
          for (const [Lt, Rt] of et) {
            const tt = Math.floor((pt - Rt.startTime) / 1e3),
              bt = Math.max(0, Rt.remainingSeconds - tt);
            if (bt === Rt.lastRenderedSecond) continue;
            Rt.lastRenderedSecond = bt;
            const kt = {
                str: At(bt, Rt.format, Rt.prefix),
                style: Rt.style
              },
              mt = {
                ...Rt.baseNametag
              };
            var ht;
            if ("content" === Rt.location) mt.content = [...null !== (ht = Rt.baseNametag.content) && void 0 !== ht ? ht : [], kt];
            else mt.subtitle = [kt];
            Ut.setOtherEntitySetting(Gt, Lt, "nameTagInfo", mt), bt <= 0 && et.delete(Lt)
          }
          if (kt.size > 0 && pt - mt >= Rt) {
            mt = pt, Tt = (Tt + 1) % 3;
            let tt = 0;
            for (const [ht, Lt] of kt) {
              if (tt++ % 3 !== Tt) continue;
              const Rt = Math.floor((pt - Lt.startTime) / 1e3);
              if (Rt === Lt.lastRenderedSecond) continue;
              Lt.lastRenderedSecond = Rt;
              const At = Lt.accumulatedIncome + Lt.incomePerSecond * BigInt(Rt);
              bt(Ut, Gt, ht, Lt, At)
            }
          }
        },
        onReceivedMessageFromServer: (tt, pt) => {
          if ("startCountdown" === tt) et.set(pt.eId, {
            baseNametag: pt.baseNametag,
            remainingSeconds: pt.remainingSeconds,
            startTime: Date.now(),
            format: pt.format,
            location: pt.location,
            prefix: pt.prefix,
            style: pt.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === tt) et.delete(pt.eId);
          else if ("startIncomeTicking" === tt) {
            const tt = {
              baseNametag: pt.baseNametag,
              accumulatedIncome: BigInt(pt.accumulatedIncome),
              incomePerSecond: BigInt(pt.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            kt.set(pt.eId, tt), bt(Ut, Gt, pt.eId, tt, tt.accumulatedIncome)
          } else "stopIncomeTicking" === tt && kt.delete(pt.eId) && Ut.setOtherEntitySetting(Gt, pt.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (tt, pt, ht, Lt, Rt, At) => {
          if (At && "Mesh" === Ut.getEntityType(At)) {
            const pt = Ut.getEntityName(At);
            "Upgrades" === pt ? Ut.openShop(tt, !1, "Upgrades") : "Items" === pt ? Ut.openShop(tt, !1, "Items") : "Prestige" === pt ? Ut.openShop(tt, !1, "Prestige") : "Collections" === pt ? Ut.openShop(tt, !1, "Collections") : "Base Skins" === pt ? Ut.openShop(tt, !1, "Base Skins") : "Gauntlet" === pt ? Ut.openShop(tt, !1, "Gauntlet") : "Diamond Shop" === pt && Ut.openShop(tt, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  37490: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      e: () => bt
    });
    const Lt = [{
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

    function Rt(tt) {
      let pt, ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof tt) {
        if (!Number.isFinite(tt)) return "0";
        if (Math.abs(tt) < 100) {
          const pt = tt < 0 ? "-" : "",
            ht = Math.abs(tt);
          return ht >= 10 ? `${pt}${ht.toFixed(1).replace(/\.0$/,"")}` : `${pt}${ht.toFixed(2).replace(/\.?0+$/,"")}`
        }
        pt = BigInt(Math.floor(tt))
      } else pt = tt;
      const Rt = pt < 0n ? -pt : pt,
        At = pt < 0n ? "-" : "",
        bt = Rt.toString();
      if (bt.length <= ht) return `${At}${bt}`;
      const Ut = 3 * Math.floor((bt.length - 1) / 3);
      if (Ut < 3) return `${At}${bt}`;
      if (Ut > 3 * Lt.length) {
        const tt = bt[0],
          pt = bt.slice(1, 3).replace(/0+$/, "");
        return `${At}${pt?`${tt}.${pt}`:tt}e${bt.length-1}`
      }
      const {
        threshold: Gt,
        suffix: et
      } = Lt[Lt.length - Ut / 3], kt = Rt / Gt, mt = Number(1000n * (Rt % Gt) / Gt), Tt = Number(kt) + mt / 1e3;
      let Ot;
      return Ot = Tt >= 100 ? Math.floor(Tt).toString() : Tt >= 10 ? Tt.toFixed(1).replace(/\.0$/, "") : Tt.toFixed(2).replace(/\.?0+$/, ""), `${At}${Ot}${et}`
    }
    const At = Lt.map((tt => {
      let {
        threshold: pt,
        suffix: ht
      } = tt;
      return {
        threshold: Number(pt),
        suffix: ht
      }
    })).filter((tt => {
      let {
        threshold: pt
      } = tt;
      return Number.isFinite(pt)
    }));

    function bt(tt) {
      const pt = Math.abs(tt),
        ht = tt < 0 ? "-" : "";
      for (const {
          threshold: Lt,
          suffix: Rt
        }
        of At)
        if (pt >= Lt) {
          const tt = pt / Lt;
          if (tt >= 1e3) return `${ht}${pt.toExponential(2).replace("e+","e")}`;
          let At;
          return At = tt >= 100 ? Math.floor(tt).toString() : tt >= 10 ? tt.toFixed(1).replace(/\.0$/, "") : tt.toFixed(2).replace(/\.?0+$/, ""), `${ht}${At}${Rt}`
        } return `${ht}${pt}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);