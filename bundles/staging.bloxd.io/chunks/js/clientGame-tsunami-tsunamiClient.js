export const id = 36;
export const ids = [36];
export const modules = {
  66325: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => BY
    });
    var lY = bY(38443);
    const HY = 1e3 / 3;

    function vY(YY, QY, bY) {
      if ("parenthetical-seconds" === QY) return ` (${YY}s)`;
      const lY = `${Math.floor(YY/60)}:${(YY%60).toString().padStart(2,"0")}`;
      return bY ? `${bY}${lY}` : lY
    }

    function qY(YY, QY, bY, HY, vY) {
      var qY;
      const BY = {
        ...HY.baseNametag
      };
      BY.content = [...null !== (qY = HY.baseNametag.content) && void 0 !== qY ? qY : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,lY.c)(vY)}`
      }], YY.setOtherEntitySetting(QY, bY, "nameTagInfo", BY)
    }
    const BY = function(YY, QY, bY, lY) {
      let BY, {
        localPlayerId: VY
      } = lY;
      const yY = new Map,
        pY = new Map;
      let ZY = 0,
        fY = 0;
      return {
        onCreate: YY => {
          BY = YY
        },
        AZ: YY => {
          const QY = Date.now();
          for (const [lY, HY] of yY) {
            const YY = Math.floor((QY - HY.startTime) / 1e3),
              qY = Math.max(0, HY.remainingSeconds - YY);
            if (qY === HY.lastRenderedSecond) continue;
            HY.lastRenderedSecond = qY;
            const pY = {
                str: vY(qY, HY.format, HY.prefix),
                style: HY.style
              },
              ZY = {
                ...HY.baseNametag
              };
            var bY;
            if ("content" === HY.location) ZY.content = [...null !== (bY = HY.baseNametag.content) && void 0 !== bY ? bY : [], pY];
            else ZY.subtitle = [pY];
            BY.setOtherEntitySetting(VY, lY, "nameTagInfo", ZY), qY <= 0 && yY.delete(lY)
          }
          if (pY.size > 0 && QY - ZY >= HY) {
            ZY = QY, fY = (fY + 1) % 3;
            let YY = 0;
            for (const [bY, lY] of pY) {
              if (YY++ % 3 !== fY) continue;
              const HY = Math.floor((QY - lY.startTime) / 1e3);
              if (HY === lY.lastRenderedSecond) continue;
              lY.lastRenderedSecond = HY;
              const vY = lY.accumulatedIncome + lY.incomePerSecond * BigInt(HY);
              qY(BY, VY, bY, lY, vY)
            }
          }
        },
        onReceivedMessageFromServer: (YY, QY) => {
          if ("startCountdown" === YY) yY.set(QY.eId, {
            baseNametag: QY.baseNametag,
            remainingSeconds: QY.remainingSeconds,
            startTime: Date.now(),
            format: QY.format,
            location: QY.location,
            prefix: QY.prefix,
            style: QY.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === YY) yY.delete(QY.eId);
          else if ("startIncomeTicking" === YY) {
            const YY = {
              baseNametag: QY.baseNametag,
              accumulatedIncome: BigInt(QY.accumulatedIncome),
              incomePerSecond: BigInt(QY.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            pY.set(QY.eId, YY), qY(BY, VY, QY.eId, YY, YY.accumulatedIncome)
          } else "stopIncomeTicking" === YY && pY.delete(QY.eId) && BY.setOtherEntitySetting(VY, QY.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (YY, QY, bY, lY, HY, vY) => {
          if (vY && "Mesh" === BY.getEntityType(vY)) {
            const QY = BY.getEntityName(vY);
            "Upgrades" === QY ? BY.openShop(YY, !1, "Upgrades") : "Items" === QY ? BY.openShop(YY, !1, "Items") : "Prestige" === QY ? BY.openShop(YY, !1, "Prestige") : "Collections" === QY ? BY.openShop(YY, !1, "Collections") : "Base Skins" === QY ? BY.openShop(YY, !1, "Base Skins") : "Gauntlet" === QY ? BY.openShop(YY, !1, "Gauntlet") : "Diamond Shop" === QY && BY.openShop(YY, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  38443: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      g: () => qY
    });
    const lY = [{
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

    function HY(YY) {
      let QY, bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof YY) {
        if (!Number.isFinite(YY)) return "0";
        if (Math.abs(YY) < 100) {
          const QY = YY < 0 ? "-" : "",
            bY = Math.abs(YY);
          return bY >= 10 ? `${QY}${bY.toFixed(1).replace(/\.0$/,"")}` : `${QY}${bY.toFixed(2).replace(/\.?0+$/,"")}`
        }
        QY = BigInt(Math.floor(YY))
      } else QY = YY;
      const HY = QY < 0n ? -QY : QY,
        vY = QY < 0n ? "-" : "",
        qY = HY.toString();
      if (qY.length <= bY) return `${vY}${qY}`;
      const BY = 3 * Math.floor((qY.length - 1) / 3);
      if (BY < 3) return `${vY}${qY}`;
      if (BY > 3 * lY.length) {
        const YY = qY[0],
          QY = qY.slice(1, 3).replace(/0+$/, "");
        return `${vY}${QY?`${YY}.${QY}`:YY}e${qY.length-1}`
      }
      const {
        threshold: VY,
        suffix: yY
      } = lY[lY.length - BY / 3], pY = HY / VY, ZY = Number(1000n * (HY % VY) / VY), fY = Number(pY) + ZY / 1e3;
      let CY;
      return CY = fY >= 100 ? Math.floor(fY).toString() : fY >= 10 ? fY.toFixed(1).replace(/\.0$/, "") : fY.toFixed(2).replace(/\.?0+$/, ""), `${vY}${CY}${yY}`
    }
    const vY = lY.map((YY => {
      let {
        threshold: QY,
        suffix: bY
      } = YY;
      return {
        threshold: Number(QY),
        suffix: bY
      }
    })).filter((YY => {
      let {
        threshold: QY
      } = YY;
      return Number.isFinite(QY)
    }));

    function qY(YY) {
      const QY = Math.abs(YY),
        bY = YY < 0 ? "-" : "";
      for (const {
          threshold: lY,
          suffix: HY
        }
        of vY)
        if (QY >= lY) {
          const YY = QY / lY;
          if (YY >= 1e3) return `${bY}${QY.toExponential(2).replace("e+","e")}`;
          let vY;
          return vY = YY >= 100 ? Math.floor(YY).toString() : YY >= 10 ? YY.toFixed(1).replace(/\.0$/, "") : YY.toFixed(2).replace(/\.?0+$/, ""), `${bY}${vY}${HY}`
        } return `${bY}${QY}`
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);