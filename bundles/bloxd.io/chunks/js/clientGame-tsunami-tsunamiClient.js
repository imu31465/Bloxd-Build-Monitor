export const id = 32;
export const ids = [32];
export const modules = {
  41317: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => oX
    });
    var fX = CX(35523);
    const aX = 1e3 / 3;

    function nX(XX, RX, CX) {
      if ("parenthetical-seconds" === RX) return ` (${XX}s)`;
      const fX = `${Math.floor(XX/60)}:${(XX%60).toString().padStart(2,"0")}`;
      return CX ? `${CX}${fX}` : fX
    }

    function AX(XX, RX, CX, aX, nX) {
      var AX;
      const oX = {
        ...aX.baseNametag
      };
      oX.content = [...null !== (AX = aX.baseNametag.content) && void 0 !== AX ? AX : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,fX.c)(nX)}`
      }], XX.setOtherEntitySetting(RX, CX, "nameTagInfo", oX)
    }
    const oX = function(XX, RX, CX, fX) {
      let oX, {
        localPlayerId: iX
      } = fX;
      const LX = new Map,
        cX = new Map;
      let dX = 0,
        hX = 0;
      return {
        onCreate: XX => {
          oX = XX
        },
        Id: XX => {
          const RX = Date.now();
          for (const [fX, aX] of LX) {
            const XX = Math.floor((RX - aX.startTime) / 1e3),
              AX = Math.max(0, aX.remainingSeconds - XX);
            if (AX === aX.lastRenderedSecond) continue;
            aX.lastRenderedSecond = AX;
            const cX = {
                str: nX(AX, aX.format, aX.prefix),
                style: aX.style
              },
              dX = {
                ...aX.baseNametag
              };
            var CX;
            if ("content" === aX.location) dX.content = [...null !== (CX = aX.baseNametag.content) && void 0 !== CX ? CX : [], cX];
            else dX.subtitle = [cX];
            oX.setOtherEntitySetting(iX, fX, "nameTagInfo", dX), AX <= 0 && LX.delete(fX)
          }
          if (cX.size > 0 && RX - dX >= aX) {
            dX = RX, hX = (hX + 1) % 3;
            let XX = 0;
            for (const [CX, fX] of cX) {
              if (XX++ % 3 !== hX) continue;
              const aX = Math.floor((RX - fX.startTime) / 1e3);
              if (aX === fX.lastRenderedSecond) continue;
              fX.lastRenderedSecond = aX;
              const nX = fX.accumulatedIncome + fX.incomePerSecond * BigInt(aX);
              AX(oX, iX, CX, fX, nX)
            }
          }
        },
        onReceivedMessageFromServer: (XX, RX) => {
          if ("startCountdown" === XX) LX.set(RX.eId, {
            baseNametag: RX.baseNametag,
            remainingSeconds: RX.remainingSeconds,
            startTime: Date.now(),
            format: RX.format,
            location: RX.location,
            prefix: RX.prefix,
            style: RX.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === XX) LX.delete(RX.eId);
          else if ("startIncomeTicking" === XX) {
            const XX = {
              baseNametag: RX.baseNametag,
              accumulatedIncome: BigInt(RX.accumulatedIncome),
              incomePerSecond: BigInt(RX.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            cX.set(RX.eId, XX), AX(oX, iX, RX.eId, XX, XX.accumulatedIncome)
          } else "stopIncomeTicking" === XX && cX.delete(RX.eId) && oX.setOtherEntitySetting(iX, RX.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (XX, RX, CX, fX, aX, nX) => {
          if (nX && "Mesh" === oX.getEntityType(nX)) {
            const RX = oX.getEntityName(nX);
            "Upgrades" === RX ? oX.openShop(XX, !1, "Upgrades") : "Items" === RX ? oX.openShop(XX, !1, "Items") : "Prestige" === RX ? oX.openShop(XX, !1, "Prestige") : "Collections" === RX ? oX.openShop(XX, !1, "Collections") : "Base Skins" === RX ? oX.openShop(XX, !1, "Base Skins") : "Gauntlet" === RX ? oX.openShop(XX, !1, "Gauntlet") : "Diamond Shop" === RX && oX.openShop(XX, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  35523: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      e: () => AX
    });
    const fX = [{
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

    function aX(XX) {
      let RX, CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof XX) {
        if (!Number.isFinite(XX)) return "0";
        if (Math.abs(XX) < 100) {
          const RX = XX < 0 ? "-" : "",
            CX = Math.abs(XX);
          return CX >= 10 ? `${RX}${CX.toFixed(1).replace(/\.0$/,"")}` : `${RX}${CX.toFixed(2).replace(/\.?0+$/,"")}`
        }
        RX = BigInt(Math.floor(XX))
      } else RX = XX;
      const aX = RX < 0n ? -RX : RX,
        nX = RX < 0n ? "-" : "",
        AX = aX.toString();
      if (AX.length <= CX) return `${nX}${AX}`;
      const oX = 3 * Math.floor((AX.length - 1) / 3);
      if (oX < 3) return `${nX}${AX}`;
      if (oX > 3 * fX.length) {
        const XX = AX[0],
          RX = AX.slice(1, 3).replace(/0+$/, "");
        return `${nX}${RX?`${XX}.${RX}`:XX}e${AX.length-1}`
      }
      const {
        threshold: iX,
        suffix: LX
      } = fX[fX.length - oX / 3], cX = aX / iX, dX = Number(1000n * (aX % iX) / iX), hX = Number(cX) + dX / 1e3;
      let PX;
      return PX = hX >= 100 ? Math.floor(hX).toString() : hX >= 10 ? hX.toFixed(1).replace(/\.0$/, "") : hX.toFixed(2).replace(/\.?0+$/, ""), `${nX}${PX}${LX}`
    }
    const nX = fX.map((XX => {
      let {
        threshold: RX,
        suffix: CX
      } = XX;
      return {
        threshold: Number(RX),
        suffix: CX
      }
    })).filter((XX => {
      let {
        threshold: RX
      } = XX;
      return Number.isFinite(RX)
    }));

    function AX(XX) {
      const RX = Math.abs(XX),
        CX = XX < 0 ? "-" : "";
      for (const {
          threshold: fX,
          suffix: aX
        }
        of nX)
        if (RX >= fX) {
          const XX = RX / fX;
          if (XX >= 1e3) return `${CX}${RX.toExponential(2).replace("e+","e")}`;
          let nX;
          return nX = XX >= 100 ? Math.floor(XX).toString() : XX >= 10 ? XX.toFixed(1).replace(/\.0$/, "") : XX.toFixed(2).replace(/\.?0+$/, ""), `${CX}${nX}${aX}`
        } return `${CX}${RX}`
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);