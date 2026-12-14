export const id = 36;
export const ids = [36];
export const modules = {
  64853: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => YT
    });
    var dT = NT(37398);
    const yT = 1e3 / 3;

    function rT(TT, wT, NT) {
      if ("parenthetical-seconds" === wT) return ` (${TT}s)`;
      const dT = `${Math.floor(TT/60)}:${(TT%60).toString().padStart(2,"0")}`;
      return NT ? `${NT}${dT}` : dT
    }

    function xT(TT, wT, NT, yT, rT) {
      var xT;
      const YT = {
        ...yT.baseNametag
      };
      YT.content = [...null !== (xT = yT.baseNametag.content) && void 0 !== xT ? xT : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,dT.d)(rT)}`
      }], TT.setOtherEntitySetting(wT, NT, "nameTagInfo", YT)
    }
    const YT = function(TT, wT, NT, dT) {
      let YT, {
        localPlayerId: GT
      } = dT;
      const oT = new Map,
        VT = new Map;
      let hT = 0,
        mT = 0;
      return {
        onCreate: TT => {
          YT = TT
        },
        wm: TT => {
          const wT = Date.now();
          for (const [dT, yT] of oT) {
            const TT = Math.floor((wT - yT.startTime) / 1e3),
              xT = Math.max(0, yT.remainingSeconds - TT);
            if (xT === yT.lastRenderedSecond) continue;
            yT.lastRenderedSecond = xT;
            const VT = {
                str: rT(xT, yT.format, yT.prefix),
                style: yT.style
              },
              hT = {
                ...yT.baseNametag
              };
            var NT;
            if ("content" === yT.location) hT.content = [...null !== (NT = yT.baseNametag.content) && void 0 !== NT ? NT : [], VT];
            else hT.subtitle = [VT];
            YT.setOtherEntitySetting(GT, dT, "nameTagInfo", hT), xT <= 0 && oT.delete(dT)
          }
          if (VT.size > 0 && wT - hT >= yT) {
            hT = wT, mT = (mT + 1) % 3;
            let TT = 0;
            for (const [NT, dT] of VT) {
              if (TT++ % 3 !== mT) continue;
              const yT = Math.floor((wT - dT.startTime) / 1e3);
              if (yT === dT.lastRenderedSecond) continue;
              dT.lastRenderedSecond = yT;
              const rT = dT.accumulatedIncome + dT.incomePerSecond * BigInt(yT);
              xT(YT, GT, NT, dT, rT)
            }
          }
        },
        onReceivedMessageFromServer: (TT, wT) => {
          if ("startCountdown" === TT) oT.set(wT.eId, {
            baseNametag: wT.baseNametag,
            remainingSeconds: wT.remainingSeconds,
            startTime: Date.now(),
            format: wT.format,
            location: wT.location,
            prefix: wT.prefix,
            style: wT.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === TT) oT.delete(wT.eId);
          else if ("startIncomeTicking" === TT) {
            const TT = {
              baseNametag: wT.baseNametag,
              accumulatedIncome: BigInt(wT.accumulatedIncome),
              incomePerSecond: BigInt(wT.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            VT.set(wT.eId, TT), xT(YT, GT, wT.eId, TT, TT.accumulatedIncome)
          } else "stopIncomeTicking" === TT && VT.delete(wT.eId) && YT.setOtherEntitySetting(GT, wT.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (TT, wT, NT, dT, yT, rT) => {
          if (rT && "Mesh" === YT.getEntityType(rT)) {
            const wT = YT.getEntityName(rT);
            "Upgrades" === wT ? YT.openShop(TT, !1, "Upgrades") : "Items" === wT ? YT.openShop(TT, !1, "Items") : "Prestige" === wT ? YT.openShop(TT, !1, "Prestige") : "Collections" === wT ? YT.openShop(TT, !1, "Collections") : "Base Skins" === wT ? YT.openShop(TT, !1, "Base Skins") : "Gauntlet" === wT ? YT.openShop(TT, !1, "Gauntlet") : "Diamond Shop" === wT && YT.openShop(TT, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  37398: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT,
      f: () => xT
    });
    const dT = [{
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

    function yT(TT) {
      let wT, NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof TT) {
        if (!Number.isFinite(TT)) return "0";
        if (Math.abs(TT) < 100) {
          const wT = TT < 0 ? "-" : "",
            NT = Math.abs(TT);
          return NT >= 10 ? `${wT}${NT.toFixed(1).replace(/\.0$/,"")}` : `${wT}${NT.toFixed(2).replace(/\.?0+$/,"")}`
        }
        wT = BigInt(Math.floor(TT))
      } else wT = TT;
      const yT = wT < 0n ? -wT : wT,
        rT = wT < 0n ? "-" : "",
        xT = yT.toString();
      if (xT.length <= NT) return `${rT}${xT}`;
      const YT = 3 * Math.floor((xT.length - 1) / 3);
      if (YT < 3) return `${rT}${xT}`;
      if (YT > 3 * dT.length) {
        const TT = xT[0],
          wT = xT.slice(1, 3).replace(/0+$/, "");
        return `${rT}${wT?`${TT}.${wT}`:TT}e${xT.length-1}`
      }
      const {
        threshold: GT,
        suffix: oT
      } = dT[dT.length - YT / 3], VT = yT / GT, hT = Number(1000n * (yT % GT) / GT), mT = Number(VT) + hT / 1e3;
      let WT;
      return WT = mT >= 100 ? Math.floor(mT).toString() : mT >= 10 ? mT.toFixed(1).replace(/\.0$/, "") : mT.toFixed(2).replace(/\.?0+$/, ""), `${rT}${WT}${oT}`
    }
    const rT = dT.map((TT => {
      let {
        threshold: wT,
        suffix: NT
      } = TT;
      return {
        threshold: Number(wT),
        suffix: NT
      }
    })).filter((TT => {
      let {
        threshold: wT
      } = TT;
      return Number.isFinite(wT)
    }));

    function xT(TT) {
      const wT = Math.abs(TT),
        NT = TT < 0 ? "-" : "";
      for (const {
          threshold: dT,
          suffix: yT
        }
        of rT)
        if (wT >= dT) {
          const TT = wT / dT;
          if (TT >= 1e3) return `${NT}${wT.toExponential(2).replace("e+","e")}`;
          let rT;
          return rT = TT >= 100 ? Math.floor(TT).toString() : TT >= 10 ? TT.toFixed(1).replace(/\.0$/, "") : TT.toFixed(2).replace(/\.?0+$/, ""), `${NT}${rT}${yT}`
        } return `${NT}${wT}`
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);