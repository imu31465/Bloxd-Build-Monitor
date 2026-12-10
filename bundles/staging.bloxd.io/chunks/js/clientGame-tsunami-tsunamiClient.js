export const id = 35;
export const ids = [35];
export const modules = {
  44108: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => KN
    });
    var tN = eN(37474);
    const ON = 1e3 / 3;

    function VN(NN, nN, eN) {
      if ("parenthetical-seconds" === nN) return ` (${NN}s)`;
      const tN = `${Math.floor(NN/60)}:${(NN%60).toString().padStart(2,"0")}`;
      return eN ? `${eN}${tN}` : tN
    }

    function uN(NN, nN, eN, ON, VN) {
      var uN;
      const KN = {
        ...ON.baseNametag
      };
      KN.content = [...null !== (uN = ON.baseNametag.content) && void 0 !== uN ? uN : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,tN.d)(VN)}`
      }], NN.setOtherEntitySetting(nN, eN, "nameTagInfo", KN)
    }
    const KN = function(NN, nN, eN, tN) {
      let KN, {
        localPlayerId: HN
      } = tN;
      const FN = new Map,
        fN = new Map;
      let rN = 0,
        dN = 0;
      return {
        onCreate: NN => {
          KN = NN
        },
        kr: NN => {
          const nN = Date.now();
          for (const [tN, ON] of FN) {
            const NN = Math.floor((nN - ON.startTime) / 1e3),
              uN = Math.max(0, ON.remainingSeconds - NN);
            if (uN === ON.lastRenderedSecond) continue;
            ON.lastRenderedSecond = uN;
            const fN = {
                str: VN(uN, ON.format, ON.prefix),
                style: ON.style
              },
              rN = {
                ...ON.baseNametag
              };
            var eN;
            if ("content" === ON.location) rN.content = [...null !== (eN = ON.baseNametag.content) && void 0 !== eN ? eN : [], fN];
            else rN.subtitle = [fN];
            KN.setOtherEntitySetting(HN, tN, "nameTagInfo", rN), uN <= 0 && FN.delete(tN)
          }
          if (fN.size > 0 && nN - rN >= ON) {
            rN = nN, dN = (dN + 1) % 3;
            let NN = 0;
            for (const [eN, tN] of fN) {
              if (NN++ % 3 !== dN) continue;
              const ON = Math.floor((nN - tN.startTime) / 1e3);
              if (ON === tN.lastRenderedSecond) continue;
              tN.lastRenderedSecond = ON;
              const VN = tN.accumulatedIncome + tN.incomePerSecond * BigInt(ON);
              uN(KN, HN, eN, tN, VN)
            }
          }
        },
        onReceivedMessageFromServer: (NN, nN) => {
          if ("startCountdown" === NN) FN.set(nN.eId, {
            baseNametag: nN.baseNametag,
            remainingSeconds: nN.remainingSeconds,
            startTime: Date.now(),
            format: nN.format,
            location: nN.location,
            prefix: nN.prefix,
            style: nN.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === NN) FN.delete(nN.eId);
          else if ("startIncomeTicking" === NN) {
            const NN = {
              baseNametag: nN.baseNametag,
              accumulatedIncome: BigInt(nN.accumulatedIncome),
              incomePerSecond: BigInt(nN.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            fN.set(nN.eId, NN), uN(KN, HN, nN.eId, NN, NN.accumulatedIncome)
          } else "stopIncomeTicking" === NN && fN.delete(nN.eId) && KN.setOtherEntitySetting(HN, nN.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (NN, nN, eN, tN, ON, VN) => {
          if (VN && "Mesh" === KN.getEntityType(VN)) {
            const nN = KN.getEntityName(VN);
            "Upgrades" === nN ? KN.openShop(NN, !1, "Upgrades") : "Items" === nN ? KN.openShop(NN, !1, "Items") : "Prestige" === nN ? KN.openShop(NN, !1, "Prestige") : "Collections" === nN ? KN.openShop(NN, !1, "Collections") : "Base Skins" === nN ? KN.openShop(NN, !1, "Base Skins") : "Gauntlet" === nN ? KN.openShop(NN, !1, "Gauntlet") : "Diamond Shop" === nN && KN.openShop(NN, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  37474: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      e: () => uN
    });
    const tN = [{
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

    function ON(NN) {
      let nN, eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof NN) {
        if (!Number.isFinite(NN)) return "0";
        if (Math.abs(NN) < 100) {
          const nN = NN < 0 ? "-" : "",
            eN = Math.abs(NN);
          return eN >= 10 ? `${nN}${eN.toFixed(1).replace(/\.0$/,"")}` : `${nN}${eN.toFixed(2).replace(/\.?0+$/,"")}`
        }
        nN = BigInt(Math.floor(NN))
      } else nN = NN;
      const ON = nN < 0n ? -nN : nN,
        VN = nN < 0n ? "-" : "",
        uN = ON.toString();
      if (uN.length <= eN) return `${VN}${uN}`;
      const KN = 3 * Math.floor((uN.length - 1) / 3);
      if (KN < 3) return `${VN}${uN}`;
      if (KN > 3 * tN.length) {
        const NN = uN[0],
          nN = uN.slice(1, 3).replace(/0+$/, "");
        return `${VN}${nN?`${NN}.${nN}`:NN}e${uN.length-1}`
      }
      const {
        threshold: HN,
        suffix: FN
      } = tN[tN.length - KN / 3], fN = ON / HN, rN = Number(1000n * (ON % HN) / HN), dN = Number(fN) + rN / 1e3;
      let LN;
      return LN = dN >= 100 ? Math.floor(dN).toString() : dN >= 10 ? dN.toFixed(1).replace(/\.0$/, "") : dN.toFixed(2).replace(/\.?0+$/, ""), `${VN}${LN}${FN}`
    }
    const VN = tN.map((NN => {
      let {
        threshold: nN,
        suffix: eN
      } = NN;
      return {
        threshold: Number(nN),
        suffix: eN
      }
    })).filter((NN => {
      let {
        threshold: nN
      } = NN;
      return Number.isFinite(nN)
    }));

    function uN(NN) {
      const nN = Math.abs(NN),
        eN = NN < 0 ? "-" : "";
      for (const {
          threshold: tN,
          suffix: ON
        }
        of VN)
        if (nN >= tN) {
          const NN = nN / tN;
          if (NN >= 1e3) return `${eN}${nN.toExponential(2).replace("e+","e")}`;
          let VN;
          return VN = NN >= 100 ? Math.floor(NN).toString() : NN >= 10 ? NN.toFixed(1).replace(/\.0$/, "") : NN.toFixed(2).replace(/\.?0+$/, ""), `${eN}${VN}${ON}`
        } return `${eN}${nN}`
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);