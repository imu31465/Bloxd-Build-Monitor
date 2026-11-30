export const id = 32;
export const ids = [32];
export const modules = {
  41844: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => KC
    });
    var oC = lC(35868);
    const aC = 1e3 / 3;

    function PC(CC, DC, lC) {
      if ("parenthetical-seconds" === DC) return ` (${CC}s)`;
      const oC = `${Math.floor(CC/60)}:${(CC%60).toString().padStart(2,"0")}`;
      return lC ? `${lC}${oC}` : oC
    }

    function AC(CC, DC, lC, aC, PC) {
      var AC;
      const KC = {
        ...aC.baseNametag
      };
      KC.content = [...null !== (AC = aC.baseNametag.content) && void 0 !== AC ? AC : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,oC.d)(PC)}`
      }], CC.setOtherEntitySetting(DC, lC, "nameTagInfo", KC)
    }
    const KC = function(CC, DC, lC, oC) {
      let KC, {
        localPlayerId: LC
      } = oC;
      const vC = new Map,
        bC = new Map;
      let cC = 0,
        hC = 0;
      return {
        onCreate: CC => {
          KC = CC
        },
        jc: CC => {
          const DC = Date.now();
          for (const [oC, aC] of vC) {
            const CC = Math.floor((DC - aC.startTime) / 1e3),
              AC = Math.max(0, aC.remainingSeconds - CC);
            if (AC === aC.lastRenderedSecond) continue;
            aC.lastRenderedSecond = AC;
            const bC = {
                str: PC(AC, aC.format, aC.prefix),
                style: aC.style
              },
              cC = {
                ...aC.baseNametag
              };
            var lC;
            if ("content" === aC.location) cC.content = [...null !== (lC = aC.baseNametag.content) && void 0 !== lC ? lC : [], bC];
            else cC.subtitle = [bC];
            KC.setOtherEntitySetting(LC, oC, "nameTagInfo", cC), AC <= 0 && vC.delete(oC)
          }
          if (bC.size > 0 && DC - cC >= aC) {
            cC = DC, hC = (hC + 1) % 3;
            let CC = 0;
            for (const [lC, oC] of bC) {
              if (CC++ % 3 !== hC) continue;
              const aC = Math.floor((DC - oC.startTime) / 1e3);
              if (aC === oC.lastRenderedSecond) continue;
              oC.lastRenderedSecond = aC;
              const PC = oC.accumulatedIncome + oC.incomePerSecond * BigInt(aC);
              AC(KC, LC, lC, oC, PC)
            }
          }
        },
        onReceivedMessageFromServer: (CC, DC) => {
          if ("startCountdown" === CC) vC.set(DC.eId, {
            baseNametag: DC.baseNametag,
            remainingSeconds: DC.remainingSeconds,
            startTime: Date.now(),
            format: DC.format,
            location: DC.location,
            prefix: DC.prefix,
            style: DC.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === CC) vC.delete(DC.eId);
          else if ("startIncomeTicking" === CC) {
            const CC = {
              baseNametag: DC.baseNametag,
              accumulatedIncome: BigInt(DC.accumulatedIncome),
              incomePerSecond: BigInt(DC.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            bC.set(DC.eId, CC), AC(KC, LC, DC.eId, CC, CC.accumulatedIncome)
          } else "stopIncomeTicking" === CC && bC.delete(DC.eId) && KC.setOtherEntitySetting(LC, DC.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (CC, DC, lC, oC, aC, PC) => {
          if (PC && "Mesh" === KC.getEntityType(PC)) {
            const DC = KC.getEntityName(PC);
            "Upgrades" === DC ? KC.openShop(CC, !1, "Upgrades") : "Items" === DC ? KC.openShop(CC, !1, "Items") : "Prestige" === DC ? KC.openShop(CC, !1, "Prestige") : "Collections" === DC ? KC.openShop(CC, !1, "Collections") : "Base Skins" === DC ? KC.openShop(CC, !1, "Base Skins") : "Gauntlet" === DC ? KC.openShop(CC, !1, "Gauntlet") : "Diamond Shop" === DC && KC.openShop(CC, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  35868: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      f: () => AC
    });
    const oC = [{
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

    function aC(CC) {
      let DC, lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof CC) {
        if (!Number.isFinite(CC)) return "0";
        if (Math.abs(CC) < 100) {
          const DC = CC < 0 ? "-" : "",
            lC = Math.abs(CC);
          return lC >= 10 ? `${DC}${lC.toFixed(1).replace(/\.0$/,"")}` : `${DC}${lC.toFixed(2).replace(/\.?0+$/,"")}`
        }
        DC = BigInt(Math.floor(CC))
      } else DC = CC;
      const aC = DC < 0n ? -DC : DC,
        PC = DC < 0n ? "-" : "",
        AC = aC.toString();
      if (AC.length <= lC) return `${PC}${AC}`;
      const KC = 3 * Math.floor((AC.length - 1) / 3);
      if (KC < 3) return `${PC}${AC}`;
      if (KC > 3 * oC.length) {
        const CC = AC[0],
          DC = AC.slice(1, 3).replace(/0+$/, "");
        return `${PC}${DC?`${CC}.${DC}`:CC}e${AC.length-1}`
      }
      const {
        threshold: LC,
        suffix: vC
      } = oC[oC.length - KC / 3], bC = aC / LC, cC = Number(1000n * (aC % LC) / LC), hC = Number(bC) + cC / 1e3;
      let kC;
      return kC = hC >= 100 ? Math.floor(hC).toString() : hC >= 10 ? hC.toFixed(1).replace(/\.0$/, "") : hC.toFixed(2).replace(/\.?0+$/, ""), `${PC}${kC}${vC}`
    }
    const PC = oC.map((CC => {
      let {
        threshold: DC,
        suffix: lC
      } = CC;
      return {
        threshold: Number(DC),
        suffix: lC
      }
    })).filter((CC => {
      let {
        threshold: DC
      } = CC;
      return Number.isFinite(DC)
    }));

    function AC(CC) {
      const DC = Math.abs(CC),
        lC = CC < 0 ? "-" : "";
      for (const {
          threshold: oC,
          suffix: aC
        }
        of PC)
        if (DC >= oC) {
          const CC = DC / oC;
          if (CC >= 1e3) return `${lC}${DC.toExponential(2).replace("e+","e")}`;
          let PC;
          return PC = CC >= 100 ? Math.floor(CC).toString() : CC >= 10 ? CC.toFixed(1).replace(/\.0$/, "") : CC.toFixed(2).replace(/\.?0+$/, ""), `${lC}${PC}${aC}`
        } return `${lC}${DC}`
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);