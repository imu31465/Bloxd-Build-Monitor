export const id = 36;
export const ids = [36];
export const modules = {
  67024: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => dD
    });
    var kD = FD(38785);
    const sD = 1e3 / 3;

    function UD(DD, JD, FD) {
      if ("parenthetical-seconds" === JD) return ` (${DD}s)`;
      const kD = `${Math.floor(DD/60)}:${(DD%60).toString().padStart(2,"0")}`;
      return FD ? `${FD}${kD}` : kD
    }

    function xD(DD, JD, FD, sD, UD) {
      var xD;
      const dD = {
        ...sD.baseNametag
      };
      dD.content = [...null !== (xD = sD.baseNametag.content) && void 0 !== xD ? xD : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,kD.e)(UD)}`
      }], DD.setOtherEntitySetting(JD, FD, "nameTagInfo", dD)
    }
    const dD = function(DD, JD, FD, kD) {
      let dD, {
        localPlayerId: uD
      } = kD;
      const pD = new Map,
        zD = new Map;
      let jD = 0,
        tD = 0;
      return {
        onCreate: DD => {
          dD = DD
        },
        Yj: DD => {
          const JD = Date.now();
          for (const [kD, sD] of pD) {
            const DD = Math.floor((JD - sD.startTime) / 1e3),
              xD = Math.max(0, sD.remainingSeconds - DD);
            if (xD === sD.lastRenderedSecond) continue;
            sD.lastRenderedSecond = xD;
            const zD = {
                str: UD(xD, sD.format, sD.prefix),
                style: sD.style
              },
              jD = {
                ...sD.baseNametag
              };
            var FD;
            if ("content" === sD.location) jD.content = [...null !== (FD = sD.baseNametag.content) && void 0 !== FD ? FD : [], zD];
            else jD.subtitle = [zD];
            dD.setOtherEntitySetting(uD, kD, "nameTagInfo", jD), xD <= 0 && pD.delete(kD)
          }
          if (zD.size > 0 && JD - jD >= sD) {
            jD = JD, tD = (tD + 1) % 3;
            let DD = 0;
            for (const [FD, kD] of zD) {
              if (DD++ % 3 !== tD) continue;
              const sD = Math.floor((JD - kD.startTime) / 1e3);
              if (sD === kD.lastRenderedSecond) continue;
              kD.lastRenderedSecond = sD;
              const UD = kD.accumulatedIncome + kD.incomePerSecond * BigInt(sD);
              xD(dD, uD, FD, kD, UD)
            }
          }
        },
        onReceivedMessageFromServer: (DD, JD) => {
          if ("startCountdown" === DD) pD.set(JD.eId, {
            baseNametag: JD.baseNametag,
            remainingSeconds: JD.remainingSeconds,
            startTime: Date.now(),
            format: JD.format,
            location: JD.location,
            prefix: JD.prefix,
            style: JD.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === DD) pD.delete(JD.eId);
          else if ("startIncomeTicking" === DD) {
            const DD = {
              baseNametag: JD.baseNametag,
              accumulatedIncome: BigInt(JD.accumulatedIncome),
              incomePerSecond: BigInt(JD.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            zD.set(JD.eId, DD), xD(dD, uD, JD.eId, DD, DD.accumulatedIncome)
          } else "stopIncomeTicking" === DD && zD.delete(JD.eId) && dD.setOtherEntitySetting(uD, JD.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (DD, JD, FD, kD, sD, UD) => {
          if (UD && "Mesh" === dD.getEntityType(UD)) {
            const JD = dD.getEntityName(UD);
            "Upgrades" === JD ? dD.openShop(DD, !1, "Upgrades") : "Items" === JD ? dD.openShop(DD, !1, "Items") : "Prestige" === JD ? dD.openShop(DD, !1, "Prestige") : "Collections" === JD ? dD.openShop(DD, !1, "Collections") : "Base Skins" === JD ? dD.openShop(DD, !1, "Base Skins") : "Gauntlet" === JD ? dD.openShop(DD, !1, "Gauntlet") : "Diamond Shop" === JD && dD.openShop(DD, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  38785: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      f: () => xD
    });
    const kD = [{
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

    function sD(DD) {
      let JD, FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof DD) {
        if (!Number.isFinite(DD)) return "0";
        if (Math.abs(DD) < 100) {
          const JD = DD < 0 ? "-" : "",
            FD = Math.abs(DD);
          return FD >= 10 ? `${JD}${FD.toFixed(1).replace(/\.0$/,"")}` : `${JD}${FD.toFixed(2).replace(/\.?0+$/,"")}`
        }
        JD = BigInt(Math.floor(DD))
      } else JD = DD;
      const sD = JD < 0n ? -JD : JD,
        UD = JD < 0n ? "-" : "",
        xD = sD.toString();
      if (xD.length <= FD) return `${UD}${xD}`;
      const dD = 3 * Math.floor((xD.length - 1) / 3);
      if (dD < 3) return `${UD}${xD}`;
      if (dD > 3 * kD.length) {
        const DD = xD[0],
          JD = xD.slice(1, 3).replace(/0+$/, "");
        return `${UD}${JD?`${DD}.${JD}`:DD}e${xD.length-1}`
      }
      const {
        threshold: uD,
        suffix: pD
      } = kD[kD.length - dD / 3], zD = sD / uD, jD = Number(1000n * (sD % uD) / uD), tD = Number(zD) + jD / 1e3;
      let eD;
      return eD = tD >= 100 ? Math.floor(tD).toString() : tD >= 10 ? tD.toFixed(1).replace(/\.0$/, "") : tD.toFixed(2).replace(/\.?0+$/, ""), `${UD}${eD}${pD}`
    }
    const UD = kD.map((DD => {
      let {
        threshold: JD,
        suffix: FD
      } = DD;
      return {
        threshold: Number(JD),
        suffix: FD
      }
    })).filter((DD => {
      let {
        threshold: JD
      } = DD;
      return Number.isFinite(JD)
    }));

    function xD(DD) {
      const JD = Math.abs(DD),
        FD = DD < 0 ? "-" : "";
      for (const {
          threshold: kD,
          suffix: sD
        }
        of UD)
        if (JD >= kD) {
          const DD = JD / kD;
          if (DD >= 1e3) return `${FD}${JD.toExponential(2).replace("e+","e")}`;
          let UD;
          return UD = DD >= 100 ? Math.floor(DD).toString() : DD >= 10 ? DD.toFixed(1).replace(/\.0$/, "") : DD.toFixed(2).replace(/\.?0+$/, ""), `${FD}${UD}${sD}`
        } return `${FD}${JD}`
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);