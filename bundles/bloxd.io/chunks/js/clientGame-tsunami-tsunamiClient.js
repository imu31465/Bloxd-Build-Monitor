export const id = 32;
export const ids = [32];
export const modules = {
  41268: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => PJ
    });
    var eJ = cJ(35497);
    const sJ = 1e3 / 3;

    function nJ(JJ, ZJ, cJ) {
      if ("parenthetical-seconds" === ZJ) return ` (${JJ}s)`;
      const eJ = `${Math.floor(JJ/60)}:${(JJ%60).toString().padStart(2,"0")}`;
      return cJ ? `${cJ}${eJ}` : eJ
    }

    function WJ(JJ, ZJ, cJ, sJ, nJ) {
      var WJ;
      const PJ = {
        ...sJ.baseNametag
      };
      PJ.content = [...null !== (WJ = sJ.baseNametag.content) && void 0 !== WJ ? WJ : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,eJ.e)(nJ)}`
      }], JJ.setOtherEntitySetting(ZJ, cJ, "nameTagInfo", PJ)
    }
    const PJ = function(JJ, ZJ, cJ, eJ) {
      let PJ, {
        localPlayerId: xJ
      } = eJ;
      const FJ = new Map,
        iJ = new Map;
      let hJ = 0,
        SJ = 0;
      return {
        onCreate: JJ => {
          PJ = JJ
        },
        rh: JJ => {
          const ZJ = Date.now();
          for (const [eJ, sJ] of FJ) {
            const JJ = Math.floor((ZJ - sJ.startTime) / 1e3),
              WJ = Math.max(0, sJ.remainingSeconds - JJ);
            if (WJ === sJ.lastRenderedSecond) continue;
            sJ.lastRenderedSecond = WJ;
            const iJ = {
                str: nJ(WJ, sJ.format, sJ.prefix),
                style: sJ.style
              },
              hJ = {
                ...sJ.baseNametag
              };
            var cJ;
            if ("content" === sJ.location) hJ.content = [...null !== (cJ = sJ.baseNametag.content) && void 0 !== cJ ? cJ : [], iJ];
            else hJ.subtitle = [iJ];
            PJ.setOtherEntitySetting(xJ, eJ, "nameTagInfo", hJ), WJ <= 0 && FJ.delete(eJ)
          }
          if (iJ.size > 0 && ZJ - hJ >= sJ) {
            hJ = ZJ, SJ = (SJ + 1) % 3;
            let JJ = 0;
            for (const [cJ, eJ] of iJ) {
              if (JJ++ % 3 !== SJ) continue;
              const sJ = Math.floor((ZJ - eJ.startTime) / 1e3);
              if (sJ === eJ.lastRenderedSecond) continue;
              eJ.lastRenderedSecond = sJ;
              const nJ = eJ.accumulatedIncome + eJ.incomePerSecond * BigInt(sJ);
              WJ(PJ, xJ, cJ, eJ, nJ)
            }
          }
        },
        onReceivedMessageFromServer: (JJ, ZJ) => {
          if ("startCountdown" === JJ) FJ.set(ZJ.eId, {
            baseNametag: ZJ.baseNametag,
            remainingSeconds: ZJ.remainingSeconds,
            startTime: Date.now(),
            format: ZJ.format,
            location: ZJ.location,
            prefix: ZJ.prefix,
            style: ZJ.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === JJ) FJ.delete(ZJ.eId);
          else if ("startIncomeTicking" === JJ) {
            const JJ = {
              baseNametag: ZJ.baseNametag,
              accumulatedIncome: BigInt(ZJ.accumulatedIncome),
              incomePerSecond: BigInt(ZJ.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            iJ.set(ZJ.eId, JJ), WJ(PJ, xJ, ZJ.eId, JJ, JJ.accumulatedIncome)
          } else "stopIncomeTicking" === JJ && iJ.delete(ZJ.eId) && PJ.setOtherEntitySetting(xJ, ZJ.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (JJ, ZJ, cJ, eJ, sJ, nJ) => {
          if (nJ && "Mesh" === PJ.getEntityType(nJ)) {
            const ZJ = PJ.getEntityName(nJ);
            "Upgrades" === ZJ ? PJ.openShop(JJ, !1, "Upgrades") : "Items" === ZJ ? PJ.openShop(JJ, !1, "Items") : "Prestige" === ZJ ? PJ.openShop(JJ, !1, "Prestige") : "Collections" === ZJ ? PJ.openShop(JJ, !1, "Collections") : "Base Skins" === ZJ ? PJ.openShop(JJ, !1, "Base Skins") : "Gauntlet" === ZJ ? PJ.openShop(JJ, !1, "Gauntlet") : "Diamond Shop" === ZJ && PJ.openShop(JJ, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  35497: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ,
      g: () => WJ
    });
    const eJ = [{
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

    function sJ(JJ) {
      let ZJ, cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof JJ) {
        if (!Number.isFinite(JJ)) return "0";
        if (Math.abs(JJ) < 100) {
          const ZJ = JJ < 0 ? "-" : "",
            cJ = Math.abs(JJ);
          return cJ >= 10 ? `${ZJ}${cJ.toFixed(1).replace(/\.0$/,"")}` : `${ZJ}${cJ.toFixed(2).replace(/\.?0+$/,"")}`
        }
        ZJ = BigInt(Math.floor(JJ))
      } else ZJ = JJ;
      const sJ = ZJ < 0n ? -ZJ : ZJ,
        nJ = ZJ < 0n ? "-" : "",
        WJ = sJ.toString();
      if (WJ.length <= cJ) return `${nJ}${WJ}`;
      const PJ = 3 * Math.floor((WJ.length - 1) / 3);
      if (PJ < 3) return `${nJ}${WJ}`;
      if (PJ > 3 * eJ.length) {
        const JJ = WJ[0],
          ZJ = WJ.slice(1, 3).replace(/0+$/, "");
        return `${nJ}${ZJ?`${JJ}.${ZJ}`:JJ}e${WJ.length-1}`
      }
      const {
        threshold: xJ,
        suffix: FJ
      } = eJ[eJ.length - PJ / 3], iJ = sJ / xJ, hJ = Number(1000n * (sJ % xJ) / xJ), SJ = Number(iJ) + hJ / 1e3;
      let RJ;
      return RJ = SJ >= 100 ? Math.floor(SJ).toString() : SJ >= 10 ? SJ.toFixed(1).replace(/\.0$/, "") : SJ.toFixed(2).replace(/\.?0+$/, ""), `${nJ}${RJ}${FJ}`
    }
    const nJ = eJ.map((JJ => {
      let {
        threshold: ZJ,
        suffix: cJ
      } = JJ;
      return {
        threshold: Number(ZJ),
        suffix: cJ
      }
    })).filter((JJ => {
      let {
        threshold: ZJ
      } = JJ;
      return Number.isFinite(ZJ)
    }));

    function WJ(JJ) {
      const ZJ = Math.abs(JJ),
        cJ = JJ < 0 ? "-" : "";
      for (const {
          threshold: eJ,
          suffix: sJ
        }
        of nJ)
        if (ZJ >= eJ) {
          const JJ = ZJ / eJ;
          if (JJ >= 1e3) return `${cJ}${ZJ.toExponential(2).replace("e+","e")}`;
          let nJ;
          return nJ = JJ >= 100 ? Math.floor(JJ).toString() : JJ >= 10 ? JJ.toFixed(1).replace(/\.0$/, "") : JJ.toFixed(2).replace(/\.?0+$/, ""), `${cJ}${nJ}${sJ}`
        } return `${cJ}${ZJ}`
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);