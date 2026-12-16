export const id = 36;
export const ids = [36];
export const modules = {
  67505: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => gI
    });
    var pI = iI(39130);
    const rI = 1e3 / 3;

    function mI(II, JI, iI) {
      if ("parenthetical-seconds" === JI) return ` (${II}s)`;
      const pI = `${Math.floor(II/60)}:${(II%60).toString().padStart(2,"0")}`;
      return iI ? `${iI}${pI}` : pI
    }

    function EI(II, JI, iI, rI, mI) {
      var EI;
      const gI = {
        ...rI.baseNametag
      };
      gI.content = [...null !== (EI = rI.baseNametag.content) && void 0 !== EI ? EI : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,pI.d)(mI)}`
      }], II.setOtherEntitySetting(JI, iI, "nameTagInfo", gI)
    }
    const gI = function(II, JI, iI, pI) {
      let gI, {
        localPlayerId: wI
      } = pI;
      const MI = new Map,
        uI = new Map;
      let xI = 0,
        kI = 0;
      return {
        onCreate: II => {
          gI = II
        },
        Tx: II => {
          const JI = Date.now();
          for (const [pI, rI] of MI) {
            const II = Math.floor((JI - rI.startTime) / 1e3),
              EI = Math.max(0, rI.remainingSeconds - II);
            if (EI === rI.lastRenderedSecond) continue;
            rI.lastRenderedSecond = EI;
            const uI = {
                str: mI(EI, rI.format, rI.prefix),
                style: rI.style
              },
              xI = {
                ...rI.baseNametag
              };
            var iI;
            if ("content" === rI.location) xI.content = [...null !== (iI = rI.baseNametag.content) && void 0 !== iI ? iI : [], uI];
            else xI.subtitle = [uI];
            gI.setOtherEntitySetting(wI, pI, "nameTagInfo", xI), EI <= 0 && MI.delete(pI)
          }
          if (uI.size > 0 && JI - xI >= rI) {
            xI = JI, kI = (kI + 1) % 3;
            let II = 0;
            for (const [iI, pI] of uI) {
              if (II++ % 3 !== kI) continue;
              const rI = Math.floor((JI - pI.startTime) / 1e3);
              if (rI === pI.lastRenderedSecond) continue;
              pI.lastRenderedSecond = rI;
              const mI = pI.accumulatedIncome + pI.incomePerSecond * BigInt(rI);
              EI(gI, wI, iI, pI, mI)
            }
          }
        },
        onReceivedMessageFromServer: (II, JI) => {
          if ("startCountdown" === II) MI.set(JI.eId, {
            baseNametag: JI.baseNametag,
            remainingSeconds: JI.remainingSeconds,
            startTime: Date.now(),
            format: JI.format,
            location: JI.location,
            prefix: JI.prefix,
            style: JI.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === II) MI.delete(JI.eId);
          else if ("startIncomeTicking" === II) {
            const II = {
              baseNametag: JI.baseNametag,
              accumulatedIncome: BigInt(JI.accumulatedIncome),
              incomePerSecond: BigInt(JI.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            uI.set(JI.eId, II), EI(gI, wI, JI.eId, II, II.accumulatedIncome)
          } else "stopIncomeTicking" === II && uI.delete(JI.eId) && gI.setOtherEntitySetting(wI, JI.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (II, JI, iI, pI, rI, mI) => {
          if (mI && "Mesh" === gI.getEntityType(mI)) {
            const JI = gI.getEntityName(mI);
            "Upgrades" === JI ? gI.openShop(II, !1, "Upgrades") : "Items" === JI ? gI.openShop(II, !1, "Items") : "Prestige" === JI ? gI.openShop(II, !1, "Prestige") : "Collections" === JI ? gI.openShop(II, !1, "Collections") : "Base Skins" === JI ? gI.openShop(II, !1, "Base Skins") : "Gauntlet" === JI ? gI.openShop(II, !1, "Gauntlet") : "Diamond Shop" === JI && gI.openShop(II, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  39130: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI,
      e: () => EI
    });
    const pI = [{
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

    function rI(II) {
      let JI, iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof II) {
        if (!Number.isFinite(II)) return "0";
        if (Math.abs(II) < 100) {
          const JI = II < 0 ? "-" : "",
            iI = Math.abs(II);
          return iI >= 10 ? `${JI}${iI.toFixed(1).replace(/\.0$/,"")}` : `${JI}${iI.toFixed(2).replace(/\.?0+$/,"")}`
        }
        JI = BigInt(Math.floor(II))
      } else JI = II;
      const rI = JI < 0n ? -JI : JI,
        mI = JI < 0n ? "-" : "",
        EI = rI.toString();
      if (EI.length <= iI) return `${mI}${EI}`;
      const gI = 3 * Math.floor((EI.length - 1) / 3);
      if (gI < 3) return `${mI}${EI}`;
      if (gI > 3 * pI.length) {
        const II = EI[0],
          JI = EI.slice(1, 3).replace(/0+$/, "");
        return `${mI}${JI?`${II}.${JI}`:II}e${EI.length-1}`
      }
      const {
        threshold: wI,
        suffix: MI
      } = pI[pI.length - gI / 3], uI = rI / wI, xI = Number(1000n * (rI % wI) / wI), kI = Number(uI) + xI / 1e3;
      let eI;
      return eI = kI >= 100 ? Math.floor(kI).toString() : kI >= 10 ? kI.toFixed(1).replace(/\.0$/, "") : kI.toFixed(2).replace(/\.?0+$/, ""), `${mI}${eI}${MI}`
    }
    const mI = pI.map((II => {
      let {
        threshold: JI,
        suffix: iI
      } = II;
      return {
        threshold: Number(JI),
        suffix: iI
      }
    })).filter((II => {
      let {
        threshold: JI
      } = II;
      return Number.isFinite(JI)
    }));

    function EI(II) {
      const JI = Math.abs(II),
        iI = II < 0 ? "-" : "";
      for (const {
          threshold: pI,
          suffix: rI
        }
        of mI)
        if (JI >= pI) {
          const II = JI / pI;
          if (II >= 1e3) return `${iI}${JI.toExponential(2).replace("e+","e")}`;
          let mI;
          return mI = II >= 100 ? Math.floor(II).toString() : II >= 10 ? II.toFixed(1).replace(/\.0$/, "") : II.toFixed(2).replace(/\.?0+$/, ""), `${iI}${mI}${rI}`
        } return `${iI}${JI}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);