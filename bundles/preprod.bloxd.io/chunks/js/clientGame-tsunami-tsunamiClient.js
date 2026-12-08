export const id = 35;
export const ids = [35];
export const modules = {
  43829: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => GP
    });
    var AP = RP(37178);
    const fP = 1e3 / 3;

    function sP(PP, JP, RP) {
      if ("parenthetical-seconds" === JP) return ` (${PP}s)`;
      const AP = `${Math.floor(PP/60)}:${(PP%60).toString().padStart(2,"0")}`;
      return RP ? `${RP}${AP}` : AP
    }

    function SP(PP, JP, RP, fP, sP) {
      var SP;
      const GP = {
        ...fP.baseNametag
      };
      GP.content = [...null !== (SP = fP.baseNametag.content) && void 0 !== SP ? SP : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,AP.b)(sP)}`
      }], PP.setOtherEntitySetting(JP, RP, "nameTagInfo", GP)
    }
    const GP = function(PP, JP, RP, AP) {
      let GP, {
        localPlayerId: lP
      } = AP;
      const wP = new Map,
        IP = new Map;
      let gP = 0,
        jP = 0;
      return {
        onCreate: PP => {
          GP = PP
        },
        cg: PP => {
          const JP = Date.now();
          for (const [AP, fP] of wP) {
            const PP = Math.floor((JP - fP.startTime) / 1e3),
              SP = Math.max(0, fP.remainingSeconds - PP);
            if (SP === fP.lastRenderedSecond) continue;
            fP.lastRenderedSecond = SP;
            const IP = {
                str: sP(SP, fP.format, fP.prefix),
                style: fP.style
              },
              gP = {
                ...fP.baseNametag
              };
            var RP;
            if ("content" === fP.location) gP.content = [...null !== (RP = fP.baseNametag.content) && void 0 !== RP ? RP : [], IP];
            else gP.subtitle = [IP];
            GP.setOtherEntitySetting(lP, AP, "nameTagInfo", gP), SP <= 0 && wP.delete(AP)
          }
          if (IP.size > 0 && JP - gP >= fP) {
            gP = JP, jP = (jP + 1) % 3;
            let PP = 0;
            for (const [RP, AP] of IP) {
              if (PP++ % 3 !== jP) continue;
              const fP = Math.floor((JP - AP.startTime) / 1e3);
              if (fP === AP.lastRenderedSecond) continue;
              AP.lastRenderedSecond = fP;
              const sP = AP.accumulatedIncome + AP.incomePerSecond * BigInt(fP);
              SP(GP, lP, RP, AP, sP)
            }
          }
        },
        onReceivedMessageFromServer: (PP, JP) => {
          if ("startCountdown" === PP) wP.set(JP.eId, {
            baseNametag: JP.baseNametag,
            remainingSeconds: JP.remainingSeconds,
            startTime: Date.now(),
            format: JP.format,
            location: JP.location,
            prefix: JP.prefix,
            style: JP.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === PP) wP.delete(JP.eId);
          else if ("startIncomeTicking" === PP) {
            const PP = {
              baseNametag: JP.baseNametag,
              accumulatedIncome: BigInt(JP.accumulatedIncome),
              incomePerSecond: BigInt(JP.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            IP.set(JP.eId, PP), SP(GP, lP, JP.eId, PP, PP.accumulatedIncome)
          } else "stopIncomeTicking" === PP && IP.delete(JP.eId) && GP.setOtherEntitySetting(lP, JP.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (PP, JP, RP, AP, fP, sP) => {
          if (sP && "Mesh" === GP.getEntityType(sP)) {
            const JP = GP.getEntityName(sP);
            "Upgrades" === JP ? GP.openShop(PP, !1, "Upgrades") : "Items" === JP ? GP.openShop(PP, !1, "Items") : "Prestige" === JP ? GP.openShop(PP, !1, "Prestige") : "Collections" === JP ? GP.openShop(PP, !1, "Collections") : "Base Skins" === JP ? GP.openShop(PP, !1, "Base Skins") : "Gauntlet" === JP ? GP.openShop(PP, !1, "Gauntlet") : "Diamond Shop" === JP && GP.openShop(PP, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  37178: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => SP
    });
    const AP = [{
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

    function fP(PP) {
      let JP, RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof PP) {
        if (!Number.isFinite(PP)) return "0";
        if (Math.abs(PP) < 100) {
          const JP = PP < 0 ? "-" : "",
            RP = Math.abs(PP);
          return RP >= 10 ? `${JP}${RP.toFixed(1).replace(/\.0$/,"")}` : `${JP}${RP.toFixed(2).replace(/\.?0+$/,"")}`
        }
        JP = BigInt(Math.floor(PP))
      } else JP = PP;
      const fP = JP < 0n ? -JP : JP,
        sP = JP < 0n ? "-" : "",
        SP = fP.toString();
      if (SP.length <= RP) return `${sP}${SP}`;
      const GP = 3 * Math.floor((SP.length - 1) / 3);
      if (GP < 3) return `${sP}${SP}`;
      if (GP > 3 * AP.length) {
        const PP = SP[0],
          JP = SP.slice(1, 3).replace(/0+$/, "");
        return `${sP}${JP?`${PP}.${JP}`:PP}e${SP.length-1}`
      }
      const {
        threshold: lP,
        suffix: wP
      } = AP[AP.length - GP / 3], IP = fP / lP, gP = Number(1000n * (fP % lP) / lP), jP = Number(IP) + gP / 1e3;
      let vP;
      return vP = jP >= 100 ? Math.floor(jP).toString() : jP >= 10 ? jP.toFixed(1).replace(/\.0$/, "") : jP.toFixed(2).replace(/\.?0+$/, ""), `${sP}${vP}${wP}`
    }
    const sP = AP.map((PP => {
      let {
        threshold: JP,
        suffix: RP
      } = PP;
      return {
        threshold: Number(JP),
        suffix: RP
      }
    })).filter((PP => {
      let {
        threshold: JP
      } = PP;
      return Number.isFinite(JP)
    }));

    function SP(PP) {
      const JP = Math.abs(PP),
        RP = PP < 0 ? "-" : "";
      for (const {
          threshold: AP,
          suffix: fP
        }
        of sP)
        if (JP >= AP) {
          const PP = JP / AP;
          if (PP >= 1e3) return `${RP}${JP.toExponential(2).replace("e+","e")}`;
          let sP;
          return sP = PP >= 100 ? Math.floor(PP).toString() : PP >= 10 ? PP.toFixed(1).replace(/\.0$/, "") : PP.toFixed(2).replace(/\.?0+$/, ""), `${RP}${sP}${fP}`
        } return `${RP}${JP}`
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);