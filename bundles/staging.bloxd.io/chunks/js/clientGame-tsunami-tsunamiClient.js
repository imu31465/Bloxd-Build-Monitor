export const id = 36;
export const ids = [36];
export const modules = {
  67195: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => KU
    });
    var nU = eU(39448);
    const FU = 1e3 / 3;

    function OU(UU, jU, eU) {
      if ("parenthetical-seconds" === jU) return ` (${UU}s)`;
      const nU = `${Math.floor(UU/60)}:${(UU%60).toString().padStart(2,"0")}`;
      return eU ? `${eU}${nU}` : nU
    }

    function pU(UU, jU, eU, FU, OU) {
      var pU;
      const KU = {
        ...FU.baseNametag
      };
      KU.content = [...null !== (pU = FU.baseNametag.content) && void 0 !== pU ? pU : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,nU.e)(OU)}`
      }], UU.setOtherEntitySetting(jU, eU, "nameTagInfo", KU)
    }
    const KU = function(UU, jU, eU, nU) {
      let KU, {
        localPlayerId: TU
      } = nU;
      const wU = new Map,
        qU = new Map;
      let uU = 0,
        AU = 0;
      return {
        onCreate: UU => {
          KU = UU
        },
        yu: UU => {
          const jU = Date.now();
          for (const [nU, FU] of wU) {
            const UU = Math.floor((jU - FU.startTime) / 1e3),
              pU = Math.max(0, FU.remainingSeconds - UU);
            if (pU === FU.lastRenderedSecond) continue;
            FU.lastRenderedSecond = pU;
            const qU = {
                str: OU(pU, FU.format, FU.prefix),
                style: FU.style
              },
              uU = {
                ...FU.baseNametag
              };
            var eU;
            if ("content" === FU.location) uU.content = [...null !== (eU = FU.baseNametag.content) && void 0 !== eU ? eU : [], qU];
            else uU.subtitle = [qU];
            KU.setOtherEntitySetting(TU, nU, "nameTagInfo", uU), pU <= 0 && wU.delete(nU)
          }
          if (qU.size > 0 && jU - uU >= FU) {
            uU = jU, AU = (AU + 1) % 3;
            let UU = 0;
            for (const [eU, nU] of qU) {
              if (UU++ % 3 !== AU) continue;
              const FU = Math.floor((jU - nU.startTime) / 1e3);
              if (FU === nU.lastRenderedSecond) continue;
              nU.lastRenderedSecond = FU;
              const OU = nU.accumulatedIncome + nU.incomePerSecond * BigInt(FU);
              pU(KU, TU, eU, nU, OU)
            }
          }
        },
        onReceivedMessageFromServer: (UU, jU) => {
          if ("startCountdown" === UU) wU.set(jU.eId, {
            baseNametag: jU.baseNametag,
            remainingSeconds: jU.remainingSeconds,
            startTime: Date.now(),
            format: jU.format,
            location: jU.location,
            prefix: jU.prefix,
            style: jU.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === UU) wU.delete(jU.eId);
          else if ("startIncomeTicking" === UU) {
            const UU = {
              baseNametag: jU.baseNametag,
              accumulatedIncome: BigInt(jU.accumulatedIncome),
              incomePerSecond: BigInt(jU.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            qU.set(jU.eId, UU), pU(KU, TU, jU.eId, UU, UU.accumulatedIncome)
          } else "stopIncomeTicking" === UU && qU.delete(jU.eId) && KU.setOtherEntitySetting(TU, jU.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (UU, jU, eU, nU, FU, OU) => {
          if (OU && "Mesh" === KU.getEntityType(OU)) {
            const jU = KU.getEntityName(OU);
            "Upgrades" === jU ? KU.openShop(UU, !1, "Upgrades") : "Items" === jU ? KU.openShop(UU, !1, "Items") : "Prestige" === jU ? KU.openShop(UU, !1, "Prestige") : "Collections" === jU ? KU.openShop(UU, !1, "Collections") : "Base Skins" === jU ? KU.openShop(UU, !1, "Base Skins") : "Gauntlet" === jU ? KU.openShop(UU, !1, "Gauntlet") : "Diamond Shop" === jU && KU.openShop(UU, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  39448: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU,
      g: () => pU
    });
    const nU = [{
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

    function FU(UU) {
      let jU, eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof UU) {
        if (!Number.isFinite(UU)) return "0";
        if (Math.abs(UU) < 100) {
          const jU = UU < 0 ? "-" : "",
            eU = Math.abs(UU);
          return eU >= 10 ? `${jU}${eU.toFixed(1).replace(/\.0$/,"")}` : `${jU}${eU.toFixed(2).replace(/\.?0+$/,"")}`
        }
        jU = BigInt(Math.floor(UU))
      } else jU = UU;
      const FU = jU < 0n ? -jU : jU,
        OU = jU < 0n ? "-" : "",
        pU = FU.toString();
      if (pU.length <= eU) return `${OU}${pU}`;
      const KU = 3 * Math.floor((pU.length - 1) / 3);
      if (KU < 3) return `${OU}${pU}`;
      if (KU > 3 * nU.length) {
        const UU = pU[0],
          jU = pU.slice(1, 3).replace(/0+$/, "");
        return `${OU}${jU?`${UU}.${jU}`:UU}e${pU.length-1}`
      }
      const {
        threshold: TU,
        suffix: wU
      } = nU[nU.length - KU / 3], qU = FU / TU, uU = Number(1000n * (FU % TU) / TU), AU = Number(qU) + uU / 1e3;
      let lU;
      return lU = AU >= 100 ? Math.floor(AU).toString() : AU >= 10 ? AU.toFixed(1).replace(/\.0$/, "") : AU.toFixed(2).replace(/\.?0+$/, ""), `${OU}${lU}${wU}`
    }
    const OU = nU.map((UU => {
      let {
        threshold: jU,
        suffix: eU
      } = UU;
      return {
        threshold: Number(jU),
        suffix: eU
      }
    })).filter((UU => {
      let {
        threshold: jU
      } = UU;
      return Number.isFinite(jU)
    }));

    function pU(UU) {
      const jU = Math.abs(UU),
        eU = UU < 0 ? "-" : "";
      for (const {
          threshold: nU,
          suffix: FU
        }
        of OU)
        if (jU >= nU) {
          const UU = jU / nU;
          if (UU >= 1e3) return `${eU}${jU.toExponential(2).replace("e+","e")}`;
          let OU;
          return OU = UU >= 100 ? Math.floor(UU).toString() : UU >= 10 ? UU.toFixed(1).replace(/\.0$/, "") : UU.toFixed(2).replace(/\.?0+$/, ""), `${eU}${OU}${FU}`
        } return `${eU}${jU}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);