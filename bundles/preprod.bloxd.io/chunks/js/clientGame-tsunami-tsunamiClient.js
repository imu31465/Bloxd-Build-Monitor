export const id = 35;
export const ids = [35];
export const modules = {
  42975: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => gI
    });
    var WI = sI(36657);
    const QI = 1e3 / 3;

    function TI(II, RI, sI) {
      if ("parenthetical-seconds" === RI) return ` (${II}s)`;
      const WI = `${Math.floor(II/60)}:${(II%60).toString().padStart(2,"0")}`;
      return sI ? `${sI}${WI}` : WI
    }

    function eI(II, RI, sI, QI, TI) {
      var eI;
      const gI = {
        ...QI.baseNametag
      };
      gI.content = [...null !== (eI = QI.baseNametag.content) && void 0 !== eI ? eI : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,WI.b)(TI)}`
      }], II.setOtherEntitySetting(RI, sI, "nameTagInfo", gI)
    }
    const gI = function(II, RI, sI, WI) {
      let gI, {
        localPlayerId: MI
      } = WI;
      const OI = new Map,
        lI = new Map;
      let AI = 0,
        cI = 0;
      return {
        onCreate: II => {
          gI = II
        },
        nA: II => {
          const RI = Date.now();
          for (const [WI, QI] of OI) {
            const II = Math.floor((RI - QI.startTime) / 1e3),
              eI = Math.max(0, QI.remainingSeconds - II);
            if (eI === QI.lastRenderedSecond) continue;
            QI.lastRenderedSecond = eI;
            const lI = {
                str: TI(eI, QI.format, QI.prefix),
                style: QI.style
              },
              AI = {
                ...QI.baseNametag
              };
            var sI;
            if ("content" === QI.location) AI.content = [...null !== (sI = QI.baseNametag.content) && void 0 !== sI ? sI : [], lI];
            else AI.subtitle = [lI];
            gI.setOtherEntitySetting(MI, WI, "nameTagInfo", AI), eI <= 0 && OI.delete(WI)
          }
          if (lI.size > 0 && RI - AI >= QI) {
            AI = RI, cI = (cI + 1) % 3;
            let II = 0;
            for (const [sI, WI] of lI) {
              if (II++ % 3 !== cI) continue;
              const QI = Math.floor((RI - WI.startTime) / 1e3);
              if (QI === WI.lastRenderedSecond) continue;
              WI.lastRenderedSecond = QI;
              const TI = WI.accumulatedIncome + WI.incomePerSecond * BigInt(QI);
              eI(gI, MI, sI, WI, TI)
            }
          }
        },
        onReceivedMessageFromServer: (II, RI) => {
          if ("startCountdown" === II) OI.set(RI.eId, {
            baseNametag: RI.baseNametag,
            remainingSeconds: RI.remainingSeconds,
            startTime: Date.now(),
            format: RI.format,
            location: RI.location,
            prefix: RI.prefix,
            style: RI.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === II) OI.delete(RI.eId);
          else if ("startIncomeTicking" === II) {
            const II = {
              baseNametag: RI.baseNametag,
              accumulatedIncome: BigInt(RI.accumulatedIncome),
              incomePerSecond: BigInt(RI.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            lI.set(RI.eId, II), eI(gI, MI, RI.eId, II, II.accumulatedIncome)
          } else "stopIncomeTicking" === II && lI.delete(RI.eId) && gI.setOtherEntitySetting(MI, RI.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (II, RI, sI, WI, QI, TI) => {
          if (TI && "Mesh" === gI.getEntityType(TI)) {
            const RI = gI.getEntityName(TI);
            "Upgrades" === RI ? gI.openShop(II, !1, "Upgrades") : "Items" === RI ? gI.openShop(II, !1, "Items") : "Prestige" === RI ? gI.openShop(II, !1, "Prestige") : "Collections" === RI ? gI.openShop(II, !1, "Collections") : "Base Skins" === RI ? gI.openShop(II, !1, "Base Skins") : "Gauntlet" === RI ? gI.openShop(II, !1, "Gauntlet") : "Diamond Shop" === RI && gI.openShop(II, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  36657: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI,
      d: () => eI
    });
    const WI = [{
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

    function QI(II) {
      let RI, sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof II) {
        if (!Number.isFinite(II)) return "0";
        if (Math.abs(II) < 100) {
          const RI = II < 0 ? "-" : "",
            sI = Math.abs(II);
          return sI >= 10 ? `${RI}${sI.toFixed(1).replace(/\.0$/,"")}` : `${RI}${sI.toFixed(2).replace(/\.?0+$/,"")}`
        }
        RI = BigInt(Math.floor(II))
      } else RI = II;
      const QI = RI < 0n ? -RI : RI,
        TI = RI < 0n ? "-" : "",
        eI = QI.toString();
      if (eI.length <= sI) return `${TI}${eI}`;
      const gI = 3 * Math.floor((eI.length - 1) / 3);
      if (gI < 3) return `${TI}${eI}`;
      if (gI > 3 * WI.length) {
        const II = eI[0],
          RI = eI.slice(1, 3).replace(/0+$/, "");
        return `${TI}${RI?`${II}.${RI}`:II}e${eI.length-1}`
      }
      const {
        threshold: MI,
        suffix: OI
      } = WI[WI.length - gI / 3], lI = QI / MI, AI = Number(1000n * (QI % MI) / MI), cI = Number(lI) + AI / 1e3;
      let zI;
      return zI = cI >= 100 ? Math.floor(cI).toString() : cI >= 10 ? cI.toFixed(1).replace(/\.0$/, "") : cI.toFixed(2).replace(/\.?0+$/, ""), `${TI}${zI}${OI}`
    }
    const TI = WI.map((II => {
      let {
        threshold: RI,
        suffix: sI
      } = II;
      return {
        threshold: Number(RI),
        suffix: sI
      }
    })).filter((II => {
      let {
        threshold: RI
      } = II;
      return Number.isFinite(RI)
    }));

    function eI(II) {
      const RI = Math.abs(II),
        sI = II < 0 ? "-" : "";
      for (const {
          threshold: WI,
          suffix: QI
        }
        of TI)
        if (RI >= WI) {
          const II = RI / WI;
          if (II >= 1e3) return `${sI}${RI.toExponential(2).replace("e+","e")}`;
          let TI;
          return TI = II >= 100 ? Math.floor(II).toString() : II >= 10 ? II.toFixed(1).replace(/\.0$/, "") : II.toFixed(2).replace(/\.?0+$/, ""), `${sI}${TI}${QI}`
        } return `${sI}${RI}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);