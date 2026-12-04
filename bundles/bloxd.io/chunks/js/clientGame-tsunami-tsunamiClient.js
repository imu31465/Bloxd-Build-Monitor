export const id = 35;
export const ids = [35];
export const modules = {
  42773: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => iF
    });
    var KF = IF(36521);
    const sF = 1e3 / 3;

    function AF(FF, cF, IF) {
      if ("parenthetical-seconds" === cF) return ` (${FF}s)`;
      const KF = `${Math.floor(FF/60)}:${(FF%60).toString().padStart(2,"0")}`;
      return IF ? `${IF}${KF}` : KF
    }

    function uF(FF, cF, IF, sF, AF) {
      var uF;
      const iF = {
        ...sF.baseNametag
      };
      iF.content = [...null !== (uF = sF.baseNametag.content) && void 0 !== uF ? uF : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,KF.d)(AF)}`
      }], FF.setOtherEntitySetting(cF, IF, "nameTagInfo", iF)
    }
    const iF = function(FF, cF, IF, KF) {
      let iF, {
        localPlayerId: bF
      } = KF;
      const oF = new Map,
        rF = new Map;
      let GF = 0,
        kF = 0;
      return {
        onCreate: FF => {
          iF = FF
        },
        mG: FF => {
          const cF = Date.now();
          for (const [KF, sF] of oF) {
            const FF = Math.floor((cF - sF.startTime) / 1e3),
              uF = Math.max(0, sF.remainingSeconds - FF);
            if (uF === sF.lastRenderedSecond) continue;
            sF.lastRenderedSecond = uF;
            const rF = {
                str: AF(uF, sF.format, sF.prefix),
                style: sF.style
              },
              GF = {
                ...sF.baseNametag
              };
            var IF;
            if ("content" === sF.location) GF.content = [...null !== (IF = sF.baseNametag.content) && void 0 !== IF ? IF : [], rF];
            else GF.subtitle = [rF];
            iF.setOtherEntitySetting(bF, KF, "nameTagInfo", GF), uF <= 0 && oF.delete(KF)
          }
          if (rF.size > 0 && cF - GF >= sF) {
            GF = cF, kF = (kF + 1) % 3;
            let FF = 0;
            for (const [IF, KF] of rF) {
              if (FF++ % 3 !== kF) continue;
              const sF = Math.floor((cF - KF.startTime) / 1e3);
              if (sF === KF.lastRenderedSecond) continue;
              KF.lastRenderedSecond = sF;
              const AF = KF.accumulatedIncome + KF.incomePerSecond * BigInt(sF);
              uF(iF, bF, IF, KF, AF)
            }
          }
        },
        onReceivedMessageFromServer: (FF, cF) => {
          if ("startCountdown" === FF) oF.set(cF.eId, {
            baseNametag: cF.baseNametag,
            remainingSeconds: cF.remainingSeconds,
            startTime: Date.now(),
            format: cF.format,
            location: cF.location,
            prefix: cF.prefix,
            style: cF.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === FF) oF.delete(cF.eId);
          else if ("startIncomeTicking" === FF) {
            const FF = {
              baseNametag: cF.baseNametag,
              accumulatedIncome: BigInt(cF.accumulatedIncome),
              incomePerSecond: BigInt(cF.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            rF.set(cF.eId, FF), uF(iF, bF, cF.eId, FF, FF.accumulatedIncome)
          } else "stopIncomeTicking" === FF && rF.delete(cF.eId) && iF.setOtherEntitySetting(bF, cF.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (FF, cF, IF, KF, sF, AF) => {
          if (AF && "Mesh" === iF.getEntityType(AF)) {
            const cF = iF.getEntityName(AF);
            "Upgrades" === cF ? iF.openShop(FF, !1, "Upgrades") : "Items" === cF ? iF.openShop(FF, !1, "Items") : "Prestige" === cF ? iF.openShop(FF, !1, "Prestige") : "Collections" === cF ? iF.openShop(FF, !1, "Collections") : "Base Skins" === cF ? iF.openShop(FF, !1, "Base Skins") : "Gauntlet" === cF ? iF.openShop(FF, !1, "Gauntlet") : "Diamond Shop" === cF && iF.openShop(FF, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  36521: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      e: () => uF
    });
    const KF = [{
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

    function sF(FF) {
      let cF, IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof FF) {
        if (!Number.isFinite(FF)) return "0";
        if (Math.abs(FF) < 100) {
          const cF = FF < 0 ? "-" : "",
            IF = Math.abs(FF);
          return IF >= 10 ? `${cF}${IF.toFixed(1).replace(/\.0$/,"")}` : `${cF}${IF.toFixed(2).replace(/\.?0+$/,"")}`
        }
        cF = BigInt(Math.floor(FF))
      } else cF = FF;
      const sF = cF < 0n ? -cF : cF,
        AF = cF < 0n ? "-" : "",
        uF = sF.toString();
      if (uF.length <= IF) return `${AF}${uF}`;
      const iF = 3 * Math.floor((uF.length - 1) / 3);
      if (iF < 3) return `${AF}${uF}`;
      if (iF > 3 * KF.length) {
        const FF = uF[0],
          cF = uF.slice(1, 3).replace(/0+$/, "");
        return `${AF}${cF?`${FF}.${cF}`:FF}e${uF.length-1}`
      }
      const {
        threshold: bF,
        suffix: oF
      } = KF[KF.length - iF / 3], rF = sF / bF, GF = Number(1000n * (sF % bF) / bF), kF = Number(rF) + GF / 1e3;
      let QF;
      return QF = kF >= 100 ? Math.floor(kF).toString() : kF >= 10 ? kF.toFixed(1).replace(/\.0$/, "") : kF.toFixed(2).replace(/\.?0+$/, ""), `${AF}${QF}${oF}`
    }
    const AF = KF.map((FF => {
      let {
        threshold: cF,
        suffix: IF
      } = FF;
      return {
        threshold: Number(cF),
        suffix: IF
      }
    })).filter((FF => {
      let {
        threshold: cF
      } = FF;
      return Number.isFinite(cF)
    }));

    function uF(FF) {
      const cF = Math.abs(FF),
        IF = FF < 0 ? "-" : "";
      for (const {
          threshold: KF,
          suffix: sF
        }
        of AF)
        if (cF >= KF) {
          const FF = cF / KF;
          if (FF >= 1e3) return `${IF}${cF.toExponential(2).replace("e+","e")}`;
          let AF;
          return AF = FF >= 100 ? Math.floor(FF).toString() : FF >= 10 ? FF.toFixed(1).replace(/\.0$/, "") : FF.toFixed(2).replace(/\.?0+$/, ""), `${IF}${AF}${sF}`
        } return `${IF}${cF}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);