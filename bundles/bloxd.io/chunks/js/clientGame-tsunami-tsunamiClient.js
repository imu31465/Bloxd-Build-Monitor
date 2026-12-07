export const id = 35;
export const ids = [35];
export const modules = {
  43448: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => rb
    });
    var Yb = Qb(36869);
    const Vb = 1e3 / 3;

    function Hb(bb, Lb, Qb) {
      if ("parenthetical-seconds" === Lb) return ` (${bb}s)`;
      const Yb = `${Math.floor(bb/60)}:${(bb%60).toString().padStart(2,"0")}`;
      return Qb ? `${Qb}${Yb}` : Yb
    }

    function Sb(bb, Lb, Qb, Vb, Hb) {
      var Sb;
      const rb = {
        ...Vb.baseNametag
      };
      rb.content = [...null !== (Sb = Vb.baseNametag.content) && void 0 !== Sb ? Sb : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,Yb.e)(Hb)}`
      }], bb.setOtherEntitySetting(Lb, Qb, "nameTagInfo", rb)
    }
    const rb = function(bb, Lb, Qb, Yb) {
      let rb, {
        localPlayerId: fb
      } = Yb;
      const mb = new Map,
        Ab = new Map;
      let Fb = 0,
        wb = 0;
      return {
        onCreate: bb => {
          rb = bb
        },
        pF: bb => {
          const Lb = Date.now();
          for (const [Yb, Vb] of mb) {
            const bb = Math.floor((Lb - Vb.startTime) / 1e3),
              Sb = Math.max(0, Vb.remainingSeconds - bb);
            if (Sb === Vb.lastRenderedSecond) continue;
            Vb.lastRenderedSecond = Sb;
            const Ab = {
                str: Hb(Sb, Vb.format, Vb.prefix),
                style: Vb.style
              },
              Fb = {
                ...Vb.baseNametag
              };
            var Qb;
            if ("content" === Vb.location) Fb.content = [...null !== (Qb = Vb.baseNametag.content) && void 0 !== Qb ? Qb : [], Ab];
            else Fb.subtitle = [Ab];
            rb.setOtherEntitySetting(fb, Yb, "nameTagInfo", Fb), Sb <= 0 && mb.delete(Yb)
          }
          if (Ab.size > 0 && Lb - Fb >= Vb) {
            Fb = Lb, wb = (wb + 1) % 3;
            let bb = 0;
            for (const [Qb, Yb] of Ab) {
              if (bb++ % 3 !== wb) continue;
              const Vb = Math.floor((Lb - Yb.startTime) / 1e3);
              if (Vb === Yb.lastRenderedSecond) continue;
              Yb.lastRenderedSecond = Vb;
              const Hb = Yb.accumulatedIncome + Yb.incomePerSecond * BigInt(Vb);
              Sb(rb, fb, Qb, Yb, Hb)
            }
          }
        },
        onReceivedMessageFromServer: (bb, Lb) => {
          if ("startCountdown" === bb) mb.set(Lb.eId, {
            baseNametag: Lb.baseNametag,
            remainingSeconds: Lb.remainingSeconds,
            startTime: Date.now(),
            format: Lb.format,
            location: Lb.location,
            prefix: Lb.prefix,
            style: Lb.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === bb) mb.delete(Lb.eId);
          else if ("startIncomeTicking" === bb) {
            const bb = {
              baseNametag: Lb.baseNametag,
              accumulatedIncome: BigInt(Lb.accumulatedIncome),
              incomePerSecond: BigInt(Lb.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Ab.set(Lb.eId, bb), Sb(rb, fb, Lb.eId, bb, bb.accumulatedIncome)
          } else "stopIncomeTicking" === bb && Ab.delete(Lb.eId) && rb.setOtherEntitySetting(fb, Lb.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (bb, Lb, Qb, Yb, Vb, Hb) => {
          if (Hb && "Mesh" === rb.getEntityType(Hb)) {
            const Lb = rb.getEntityName(Hb);
            "Upgrades" === Lb ? rb.openShop(bb, !1, "Upgrades") : "Items" === Lb ? rb.openShop(bb, !1, "Items") : "Prestige" === Lb ? rb.openShop(bb, !1, "Prestige") : "Collections" === Lb ? rb.openShop(bb, !1, "Collections") : "Base Skins" === Lb ? rb.openShop(bb, !1, "Base Skins") : "Gauntlet" === Lb ? rb.openShop(bb, !1, "Gauntlet") : "Diamond Shop" === Lb && rb.openShop(bb, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  36869: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      i: () => Sb
    });
    const Yb = [{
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

    function Vb(bb) {
      let Lb, Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof bb) {
        if (!Number.isFinite(bb)) return "0";
        if (Math.abs(bb) < 100) {
          const Lb = bb < 0 ? "-" : "",
            Qb = Math.abs(bb);
          return Qb >= 10 ? `${Lb}${Qb.toFixed(1).replace(/\.0$/,"")}` : `${Lb}${Qb.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Lb = BigInt(Math.floor(bb))
      } else Lb = bb;
      const Vb = Lb < 0n ? -Lb : Lb,
        Hb = Lb < 0n ? "-" : "",
        Sb = Vb.toString();
      if (Sb.length <= Qb) return `${Hb}${Sb}`;
      const rb = 3 * Math.floor((Sb.length - 1) / 3);
      if (rb < 3) return `${Hb}${Sb}`;
      if (rb > 3 * Yb.length) {
        const bb = Sb[0],
          Lb = Sb.slice(1, 3).replace(/0+$/, "");
        return `${Hb}${Lb?`${bb}.${Lb}`:bb}e${Sb.length-1}`
      }
      const {
        threshold: fb,
        suffix: mb
      } = Yb[Yb.length - rb / 3], Ab = Vb / fb, Fb = Number(1000n * (Vb % fb) / fb), wb = Number(Ab) + Fb / 1e3;
      let Xb;
      return Xb = wb >= 100 ? Math.floor(wb).toString() : wb >= 10 ? wb.toFixed(1).replace(/\.0$/, "") : wb.toFixed(2).replace(/\.?0+$/, ""), `${Hb}${Xb}${mb}`
    }
    const Hb = Yb.map((bb => {
      let {
        threshold: Lb,
        suffix: Qb
      } = bb;
      return {
        threshold: Number(Lb),
        suffix: Qb
      }
    })).filter((bb => {
      let {
        threshold: Lb
      } = bb;
      return Number.isFinite(Lb)
    }));

    function Sb(bb) {
      const Lb = Math.abs(bb),
        Qb = bb < 0 ? "-" : "";
      for (const {
          threshold: Yb,
          suffix: Vb
        }
        of Hb)
        if (Lb >= Yb) {
          const bb = Lb / Yb;
          if (bb >= 1e3) return `${Qb}${Lb.toExponential(2).replace("e+","e")}`;
          let Hb;
          return Hb = bb >= 100 ? Math.floor(bb).toString() : bb >= 10 ? bb.toFixed(1).replace(/\.0$/, "") : bb.toFixed(2).replace(/\.?0+$/, ""), `${Qb}${Hb}${Vb}`
        } return `${Qb}${Lb}`
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);