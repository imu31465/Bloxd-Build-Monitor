export const id = 36;
export const ids = [36];
export const modules = {
  66029: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Dp
    });
    var Zp = gp(38292);
    const Tp = 1e3 / 3;

    function zp(pp, op, gp) {
      if ("parenthetical-seconds" === op) return ` (${pp}s)`;
      const Zp = `${Math.floor(pp/60)}:${(pp%60).toString().padStart(2,"0")}`;
      return gp ? `${gp}${Zp}` : Zp
    }

    function Op(pp, op, gp, Tp, zp) {
      var Op;
      const Dp = {
        ...Tp.baseNametag
      };
      Dp.content = [...null !== (Op = Tp.baseNametag.content) && void 0 !== Op ? Op : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,Zp.d)(zp)}`
      }], pp.setOtherEntitySetting(op, gp, "nameTagInfo", Dp)
    }
    const Dp = function(pp, op, gp, Zp) {
      let Dp, {
        localPlayerId: ap
      } = Zp;
      const Bp = new Map,
        Ip = new Map;
      let lp = 0,
        bp = 0;
      return {
        onCreate: pp => {
          Dp = pp
        },
        Ll: pp => {
          const op = Date.now();
          for (const [Zp, Tp] of Bp) {
            const pp = Math.floor((op - Tp.startTime) / 1e3),
              Op = Math.max(0, Tp.remainingSeconds - pp);
            if (Op === Tp.lastRenderedSecond) continue;
            Tp.lastRenderedSecond = Op;
            const Ip = {
                str: zp(Op, Tp.format, Tp.prefix),
                style: Tp.style
              },
              lp = {
                ...Tp.baseNametag
              };
            var gp;
            if ("content" === Tp.location) lp.content = [...null !== (gp = Tp.baseNametag.content) && void 0 !== gp ? gp : [], Ip];
            else lp.subtitle = [Ip];
            Dp.setOtherEntitySetting(ap, Zp, "nameTagInfo", lp), Op <= 0 && Bp.delete(Zp)
          }
          if (Ip.size > 0 && op - lp >= Tp) {
            lp = op, bp = (bp + 1) % 3;
            let pp = 0;
            for (const [gp, Zp] of Ip) {
              if (pp++ % 3 !== bp) continue;
              const Tp = Math.floor((op - Zp.startTime) / 1e3);
              if (Tp === Zp.lastRenderedSecond) continue;
              Zp.lastRenderedSecond = Tp;
              const zp = Zp.accumulatedIncome + Zp.incomePerSecond * BigInt(Tp);
              Op(Dp, ap, gp, Zp, zp)
            }
          }
        },
        onReceivedMessageFromServer: (pp, op) => {
          if ("startCountdown" === pp) Bp.set(op.eId, {
            baseNametag: op.baseNametag,
            remainingSeconds: op.remainingSeconds,
            startTime: Date.now(),
            format: op.format,
            location: op.location,
            prefix: op.prefix,
            style: op.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === pp) Bp.delete(op.eId);
          else if ("startIncomeTicking" === pp) {
            const pp = {
              baseNametag: op.baseNametag,
              accumulatedIncome: BigInt(op.accumulatedIncome),
              incomePerSecond: BigInt(op.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Ip.set(op.eId, pp), Op(Dp, ap, op.eId, pp, pp.accumulatedIncome)
          } else "stopIncomeTicking" === pp && Ip.delete(op.eId) && Dp.setOtherEntitySetting(ap, op.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (pp, op, gp, Zp, Tp, zp) => {
          if (zp && "Mesh" === Dp.getEntityType(zp)) {
            const op = Dp.getEntityName(zp);
            "Upgrades" === op ? Dp.openShop(pp, !1, "Upgrades") : "Items" === op ? Dp.openShop(pp, !1, "Items") : "Prestige" === op ? Dp.openShop(pp, !1, "Prestige") : "Collections" === op ? Dp.openShop(pp, !1, "Collections") : "Base Skins" === op ? Dp.openShop(pp, !1, "Base Skins") : "Gauntlet" === op ? Dp.openShop(pp, !1, "Gauntlet") : "Diamond Shop" === op && Dp.openShop(pp, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  38292: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      g: () => Op
    });
    const Zp = [{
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

    function Tp(pp) {
      let op, gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof pp) {
        if (!Number.isFinite(pp)) return "0";
        if (Math.abs(pp) < 100) {
          const op = pp < 0 ? "-" : "",
            gp = Math.abs(pp);
          return gp >= 10 ? `${op}${gp.toFixed(1).replace(/\.0$/,"")}` : `${op}${gp.toFixed(2).replace(/\.?0+$/,"")}`
        }
        op = BigInt(Math.floor(pp))
      } else op = pp;
      const Tp = op < 0n ? -op : op,
        zp = op < 0n ? "-" : "",
        Op = Tp.toString();
      if (Op.length <= gp) return `${zp}${Op}`;
      const Dp = 3 * Math.floor((Op.length - 1) / 3);
      if (Dp < 3) return `${zp}${Op}`;
      if (Dp > 3 * Zp.length) {
        const pp = Op[0],
          op = Op.slice(1, 3).replace(/0+$/, "");
        return `${zp}${op?`${pp}.${op}`:pp}e${Op.length-1}`
      }
      const {
        threshold: ap,
        suffix: Bp
      } = Zp[Zp.length - Dp / 3], Ip = Tp / ap, lp = Number(1000n * (Tp % ap) / ap), bp = Number(Ip) + lp / 1e3;
      let jp;
      return jp = bp >= 100 ? Math.floor(bp).toString() : bp >= 10 ? bp.toFixed(1).replace(/\.0$/, "") : bp.toFixed(2).replace(/\.?0+$/, ""), `${zp}${jp}${Bp}`
    }
    const zp = Zp.map((pp => {
      let {
        threshold: op,
        suffix: gp
      } = pp;
      return {
        threshold: Number(op),
        suffix: gp
      }
    })).filter((pp => {
      let {
        threshold: op
      } = pp;
      return Number.isFinite(op)
    }));

    function Op(pp) {
      const op = Math.abs(pp),
        gp = pp < 0 ? "-" : "";
      for (const {
          threshold: Zp,
          suffix: Tp
        }
        of zp)
        if (op >= Zp) {
          const pp = op / Zp;
          if (pp >= 1e3) return `${gp}${op.toExponential(2).replace("e+","e")}`;
          let zp;
          return zp = pp >= 100 ? Math.floor(pp).toString() : pp >= 10 ? pp.toFixed(1).replace(/\.0$/, "") : pp.toFixed(2).replace(/\.?0+$/, ""), `${gp}${zp}${Tp}`
        } return `${gp}${op}`
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);