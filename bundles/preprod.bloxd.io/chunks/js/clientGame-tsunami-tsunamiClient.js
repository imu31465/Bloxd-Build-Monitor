export const id = 35;
export const ids = [35];
export const modules = {
  43137: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => nU
    });
    var tU = FU(36794);
    const aU = 1e3 / 3;

    function gU(UU, uU, FU) {
      if ("parenthetical-seconds" === uU) return ` (${UU}s)`;
      const tU = `${Math.floor(UU/60)}:${(UU%60).toString().padStart(2,"0")}`;
      return FU ? `${FU}${tU}` : tU
    }

    function pU(UU, uU, FU, aU, gU) {
      var pU;
      const nU = {
        ...aU.baseNametag
      };
      nU.content = [...null !== (pU = aU.baseNametag.content) && void 0 !== pU ? pU : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,tU.d)(gU)}`
      }], UU.setOtherEntitySetting(uU, FU, "nameTagInfo", nU)
    }
    const nU = function(UU, uU, FU, tU) {
      let nU, {
        localPlayerId: NU
      } = tU;
      const dU = new Map,
        AU = new Map;
      let oU = 0,
        WU = 0;
      return {
        onCreate: UU => {
          nU = UU
        },
        Bo: UU => {
          const uU = Date.now();
          for (const [tU, aU] of dU) {
            const UU = Math.floor((uU - aU.startTime) / 1e3),
              pU = Math.max(0, aU.remainingSeconds - UU);
            if (pU === aU.lastRenderedSecond) continue;
            aU.lastRenderedSecond = pU;
            const AU = {
                str: gU(pU, aU.format, aU.prefix),
                style: aU.style
              },
              oU = {
                ...aU.baseNametag
              };
            var FU;
            if ("content" === aU.location) oU.content = [...null !== (FU = aU.baseNametag.content) && void 0 !== FU ? FU : [], AU];
            else oU.subtitle = [AU];
            nU.setOtherEntitySetting(NU, tU, "nameTagInfo", oU), pU <= 0 && dU.delete(tU)
          }
          if (AU.size > 0 && uU - oU >= aU) {
            oU = uU, WU = (WU + 1) % 3;
            let UU = 0;
            for (const [FU, tU] of AU) {
              if (UU++ % 3 !== WU) continue;
              const aU = Math.floor((uU - tU.startTime) / 1e3);
              if (aU === tU.lastRenderedSecond) continue;
              tU.lastRenderedSecond = aU;
              const gU = tU.accumulatedIncome + tU.incomePerSecond * BigInt(aU);
              pU(nU, NU, FU, tU, gU)
            }
          }
        },
        onReceivedMessageFromServer: (UU, uU) => {
          if ("startCountdown" === UU) dU.set(uU.eId, {
            baseNametag: uU.baseNametag,
            remainingSeconds: uU.remainingSeconds,
            startTime: Date.now(),
            format: uU.format,
            location: uU.location,
            prefix: uU.prefix,
            style: uU.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === UU) dU.delete(uU.eId);
          else if ("startIncomeTicking" === UU) {
            const UU = {
              baseNametag: uU.baseNametag,
              accumulatedIncome: BigInt(uU.accumulatedIncome),
              incomePerSecond: BigInt(uU.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            AU.set(uU.eId, UU), pU(nU, NU, uU.eId, UU, UU.accumulatedIncome)
          } else "stopIncomeTicking" === UU && AU.delete(uU.eId) && nU.setOtherEntitySetting(NU, uU.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (UU, uU, FU, tU, aU, gU) => {
          if (gU && "Mesh" === nU.getEntityType(gU)) {
            const uU = nU.getEntityName(gU);
            "Upgrades" === uU ? nU.openShop(UU, !1, "Upgrades") : "Items" === uU ? nU.openShop(UU, !1, "Items") : "Prestige" === uU ? nU.openShop(UU, !1, "Prestige") : "Collections" === uU ? nU.openShop(UU, !1, "Collections") : "Base Skins" === uU ? nU.openShop(UU, !1, "Base Skins") : "Gauntlet" === uU ? nU.openShop(UU, !1, "Gauntlet") : "Diamond Shop" === uU && nU.openShop(UU, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  36794: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      g: () => pU
    });
    const tU = [{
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

    function aU(UU) {
      let uU, FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof UU) {
        if (!Number.isFinite(UU)) return "0";
        if (Math.abs(UU) < 100) {
          const uU = UU < 0 ? "-" : "",
            FU = Math.abs(UU);
          return FU >= 10 ? `${uU}${FU.toFixed(1).replace(/\.0$/,"")}` : `${uU}${FU.toFixed(2).replace(/\.?0+$/,"")}`
        }
        uU = BigInt(Math.floor(UU))
      } else uU = UU;
      const aU = uU < 0n ? -uU : uU,
        gU = uU < 0n ? "-" : "",
        pU = aU.toString();
      if (pU.length <= FU) return `${gU}${pU}`;
      const nU = 3 * Math.floor((pU.length - 1) / 3);
      if (nU < 3) return `${gU}${pU}`;
      if (nU > 3 * tU.length) {
        const UU = pU[0],
          uU = pU.slice(1, 3).replace(/0+$/, "");
        return `${gU}${uU?`${UU}.${uU}`:UU}e${pU.length-1}`
      }
      const {
        threshold: NU,
        suffix: dU
      } = tU[tU.length - nU / 3], AU = aU / NU, oU = Number(1000n * (aU % NU) / NU), WU = Number(AU) + oU / 1e3;
      let KU;
      return KU = WU >= 100 ? Math.floor(WU).toString() : WU >= 10 ? WU.toFixed(1).replace(/\.0$/, "") : WU.toFixed(2).replace(/\.?0+$/, ""), `${gU}${KU}${dU}`
    }
    const gU = tU.map((UU => {
      let {
        threshold: uU,
        suffix: FU
      } = UU;
      return {
        threshold: Number(uU),
        suffix: FU
      }
    })).filter((UU => {
      let {
        threshold: uU
      } = UU;
      return Number.isFinite(uU)
    }));

    function pU(UU) {
      const uU = Math.abs(UU),
        FU = UU < 0 ? "-" : "";
      for (const {
          threshold: tU,
          suffix: aU
        }
        of gU)
        if (uU >= tU) {
          const UU = uU / tU;
          if (UU >= 1e3) return `${FU}${uU.toExponential(2).replace("e+","e")}`;
          let gU;
          return gU = UU >= 100 ? Math.floor(UU).toString() : UU >= 10 ? UU.toFixed(1).replace(/\.0$/, "") : UU.toFixed(2).replace(/\.?0+$/, ""), `${FU}${gU}${aU}`
        } return `${FU}${uU}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);