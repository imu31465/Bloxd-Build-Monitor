export const id = 34;
export const ids = [34];
export const modules = {
  42134: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => tF
    });
    var HF = pF(36088);
    const oF = 1e3 / 3;

    function vF(FF, jF, pF) {
      if ("parenthetical-seconds" === jF) return ` (${FF}s)`;
      const HF = `${Math.floor(FF/60)}:${(FF%60).toString().padStart(2,"0")}`;
      return pF ? `${pF}${HF}` : HF
    }

    function WF(FF, jF, pF, oF, vF) {
      var WF;
      const tF = {
        ...oF.baseNametag
      };
      tF.content = [...null !== (WF = oF.baseNametag.content) && void 0 !== WF ? WF : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,HF.e)(vF)}`
      }], FF.setOtherEntitySetting(jF, pF, "nameTagInfo", tF)
    }
    const tF = function(FF, jF, pF, HF) {
      let tF, {
        localPlayerId: KF
      } = HF;
      const zF = new Map,
        CF = new Map;
      let qF = 0,
        gF = 0;
      return {
        onCreate: FF => {
          tF = FF
        },
        Mq: FF => {
          const jF = Date.now();
          for (const [HF, oF] of zF) {
            const FF = Math.floor((jF - oF.startTime) / 1e3),
              WF = Math.max(0, oF.remainingSeconds - FF);
            if (WF === oF.lastRenderedSecond) continue;
            oF.lastRenderedSecond = WF;
            const CF = {
                str: vF(WF, oF.format, oF.prefix),
                style: oF.style
              },
              qF = {
                ...oF.baseNametag
              };
            var pF;
            if ("content" === oF.location) qF.content = [...null !== (pF = oF.baseNametag.content) && void 0 !== pF ? pF : [], CF];
            else qF.subtitle = [CF];
            tF.setOtherEntitySetting(KF, HF, "nameTagInfo", qF), WF <= 0 && zF.delete(HF)
          }
          if (CF.size > 0 && jF - qF >= oF) {
            qF = jF, gF = (gF + 1) % 3;
            let FF = 0;
            for (const [pF, HF] of CF) {
              if (FF++ % 3 !== gF) continue;
              const oF = Math.floor((jF - HF.startTime) / 1e3);
              if (oF === HF.lastRenderedSecond) continue;
              HF.lastRenderedSecond = oF;
              const vF = HF.accumulatedIncome + HF.incomePerSecond * BigInt(oF);
              WF(tF, KF, pF, HF, vF)
            }
          }
        },
        onReceivedMessageFromServer: (FF, jF) => {
          if ("startCountdown" === FF) zF.set(jF.eId, {
            baseNametag: jF.baseNametag,
            remainingSeconds: jF.remainingSeconds,
            startTime: Date.now(),
            format: jF.format,
            location: jF.location,
            prefix: jF.prefix,
            style: jF.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === FF) zF.delete(jF.eId);
          else if ("startIncomeTicking" === FF) {
            const FF = {
              baseNametag: jF.baseNametag,
              accumulatedIncome: BigInt(jF.accumulatedIncome),
              incomePerSecond: BigInt(jF.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            CF.set(jF.eId, FF), WF(tF, KF, jF.eId, FF, FF.accumulatedIncome)
          } else "stopIncomeTicking" === FF && CF.delete(jF.eId) && tF.setOtherEntitySetting(KF, jF.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (FF, jF, pF, HF, oF, vF) => {
          if (vF && "Mesh" === tF.getEntityType(vF)) {
            const jF = tF.getEntityName(vF);
            "Upgrades" === jF ? tF.openShop(FF, !1, "Upgrades") : "Items" === jF ? tF.openShop(FF, !1, "Items") : "Prestige" === jF ? tF.openShop(FF, !1, "Prestige") : "Collections" === jF ? tF.openShop(FF, !1, "Collections") : "Base Skins" === jF ? tF.openShop(FF, !1, "Base Skins") : "Gauntlet" === jF ? tF.openShop(FF, !1, "Gauntlet") : "Diamond Shop" === jF && tF.openShop(FF, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  36088: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      h: () => WF
    });
    const HF = [{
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

    function oF(FF) {
      let jF, pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof FF) {
        if (!Number.isFinite(FF)) return "0";
        if (Math.abs(FF) < 100) {
          const jF = FF < 0 ? "-" : "",
            pF = Math.abs(FF);
          return pF >= 10 ? `${jF}${pF.toFixed(1).replace(/\.0$/,"")}` : `${jF}${pF.toFixed(2).replace(/\.?0+$/,"")}`
        }
        jF = BigInt(Math.floor(FF))
      } else jF = FF;
      const oF = jF < 0n ? -jF : jF,
        vF = jF < 0n ? "-" : "",
        WF = oF.toString();
      if (WF.length <= pF) return `${vF}${WF}`;
      const tF = 3 * Math.floor((WF.length - 1) / 3);
      if (tF < 3) return `${vF}${WF}`;
      if (tF > 3 * HF.length) {
        const FF = WF[0],
          jF = WF.slice(1, 3).replace(/0+$/, "");
        return `${vF}${jF?`${FF}.${jF}`:FF}e${WF.length-1}`
      }
      const {
        threshold: KF,
        suffix: zF
      } = HF[HF.length - tF / 3], CF = oF / KF, qF = Number(1000n * (oF % KF) / KF), gF = Number(CF) + qF / 1e3;
      let iF;
      return iF = gF >= 100 ? Math.floor(gF).toString() : gF >= 10 ? gF.toFixed(1).replace(/\.0$/, "") : gF.toFixed(2).replace(/\.?0+$/, ""), `${vF}${iF}${zF}`
    }
    const vF = HF.map((FF => {
      let {
        threshold: jF,
        suffix: pF
      } = FF;
      return {
        threshold: Number(jF),
        suffix: pF
      }
    })).filter((FF => {
      let {
        threshold: jF
      } = FF;
      return Number.isFinite(jF)
    }));

    function WF(FF) {
      const jF = Math.abs(FF),
        pF = FF < 0 ? "-" : "";
      for (const {
          threshold: HF,
          suffix: oF
        }
        of vF)
        if (jF >= HF) {
          const FF = jF / HF;
          if (FF >= 1e3) return `${pF}${jF.toExponential(2).replace("e+","e")}`;
          let vF;
          return vF = FF >= 100 ? Math.floor(FF).toString() : FF >= 10 ? FF.toFixed(1).replace(/\.0$/, "") : FF.toFixed(2).replace(/\.?0+$/, ""), `${pF}${vF}${oF}`
        } return `${pF}${jF}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);