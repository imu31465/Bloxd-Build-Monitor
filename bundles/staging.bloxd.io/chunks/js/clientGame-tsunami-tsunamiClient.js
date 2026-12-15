export const id = 36;
export const ids = [36];
export const modules = {
  65890: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => dO
    });
    var kO = EO(38142);
    const LO = 1e3 / 3;

    function zO(OO, yO, EO) {
      if ("parenthetical-seconds" === yO) return ` (${OO}s)`;
      const kO = `${Math.floor(OO/60)}:${(OO%60).toString().padStart(2,"0")}`;
      return EO ? `${EO}${kO}` : kO
    }

    function nO(OO, yO, EO, LO, zO) {
      var nO;
      const dO = {
        ...LO.baseNametag
      };
      dO.content = [...null !== (nO = LO.baseNametag.content) && void 0 !== nO ? nO : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,kO.b)(zO)}`
      }], OO.setOtherEntitySetting(yO, EO, "nameTagInfo", dO)
    }
    const dO = function(OO, yO, EO, kO) {
      let dO, {
        localPlayerId: BO
      } = kO;
      const HO = new Map,
        QO = new Map;
      let hO = 0,
        VO = 0;
      return {
        onCreate: OO => {
          dO = OO
        },
        xh: OO => {
          const yO = Date.now();
          for (const [kO, LO] of HO) {
            const OO = Math.floor((yO - LO.startTime) / 1e3),
              nO = Math.max(0, LO.remainingSeconds - OO);
            if (nO === LO.lastRenderedSecond) continue;
            LO.lastRenderedSecond = nO;
            const QO = {
                str: zO(nO, LO.format, LO.prefix),
                style: LO.style
              },
              hO = {
                ...LO.baseNametag
              };
            var EO;
            if ("content" === LO.location) hO.content = [...null !== (EO = LO.baseNametag.content) && void 0 !== EO ? EO : [], QO];
            else hO.subtitle = [QO];
            dO.setOtherEntitySetting(BO, kO, "nameTagInfo", hO), nO <= 0 && HO.delete(kO)
          }
          if (QO.size > 0 && yO - hO >= LO) {
            hO = yO, VO = (VO + 1) % 3;
            let OO = 0;
            for (const [EO, kO] of QO) {
              if (OO++ % 3 !== VO) continue;
              const LO = Math.floor((yO - kO.startTime) / 1e3);
              if (LO === kO.lastRenderedSecond) continue;
              kO.lastRenderedSecond = LO;
              const zO = kO.accumulatedIncome + kO.incomePerSecond * BigInt(LO);
              nO(dO, BO, EO, kO, zO)
            }
          }
        },
        onReceivedMessageFromServer: (OO, yO) => {
          if ("startCountdown" === OO) HO.set(yO.eId, {
            baseNametag: yO.baseNametag,
            remainingSeconds: yO.remainingSeconds,
            startTime: Date.now(),
            format: yO.format,
            location: yO.location,
            prefix: yO.prefix,
            style: yO.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === OO) HO.delete(yO.eId);
          else if ("startIncomeTicking" === OO) {
            const OO = {
              baseNametag: yO.baseNametag,
              accumulatedIncome: BigInt(yO.accumulatedIncome),
              incomePerSecond: BigInt(yO.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            QO.set(yO.eId, OO), nO(dO, BO, yO.eId, OO, OO.accumulatedIncome)
          } else "stopIncomeTicking" === OO && QO.delete(yO.eId) && dO.setOtherEntitySetting(BO, yO.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (OO, yO, EO, kO, LO, zO) => {
          if (zO && "Mesh" === dO.getEntityType(zO)) {
            const yO = dO.getEntityName(zO);
            "Upgrades" === yO ? dO.openShop(OO, !1, "Upgrades") : "Items" === yO ? dO.openShop(OO, !1, "Items") : "Prestige" === yO ? dO.openShop(OO, !1, "Prestige") : "Collections" === yO ? dO.openShop(OO, !1, "Collections") : "Base Skins" === yO ? dO.openShop(OO, !1, "Base Skins") : "Gauntlet" === yO ? dO.openShop(OO, !1, "Gauntlet") : "Diamond Shop" === yO && dO.openShop(OO, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  38142: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO,
      c: () => nO
    });
    const kO = [{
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

    function LO(OO) {
      let yO, EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof OO) {
        if (!Number.isFinite(OO)) return "0";
        if (Math.abs(OO) < 100) {
          const yO = OO < 0 ? "-" : "",
            EO = Math.abs(OO);
          return EO >= 10 ? `${yO}${EO.toFixed(1).replace(/\.0$/,"")}` : `${yO}${EO.toFixed(2).replace(/\.?0+$/,"")}`
        }
        yO = BigInt(Math.floor(OO))
      } else yO = OO;
      const LO = yO < 0n ? -yO : yO,
        zO = yO < 0n ? "-" : "",
        nO = LO.toString();
      if (nO.length <= EO) return `${zO}${nO}`;
      const dO = 3 * Math.floor((nO.length - 1) / 3);
      if (dO < 3) return `${zO}${nO}`;
      if (dO > 3 * kO.length) {
        const OO = nO[0],
          yO = nO.slice(1, 3).replace(/0+$/, "");
        return `${zO}${yO?`${OO}.${yO}`:OO}e${nO.length-1}`
      }
      const {
        threshold: BO,
        suffix: HO
      } = kO[kO.length - dO / 3], QO = LO / BO, hO = Number(1000n * (LO % BO) / BO), VO = Number(QO) + hO / 1e3;
      let tO;
      return tO = VO >= 100 ? Math.floor(VO).toString() : VO >= 10 ? VO.toFixed(1).replace(/\.0$/, "") : VO.toFixed(2).replace(/\.?0+$/, ""), `${zO}${tO}${HO}`
    }
    const zO = kO.map((OO => {
      let {
        threshold: yO,
        suffix: EO
      } = OO;
      return {
        threshold: Number(yO),
        suffix: EO
      }
    })).filter((OO => {
      let {
        threshold: yO
      } = OO;
      return Number.isFinite(yO)
    }));

    function nO(OO) {
      const yO = Math.abs(OO),
        EO = OO < 0 ? "-" : "";
      for (const {
          threshold: kO,
          suffix: LO
        }
        of zO)
        if (yO >= kO) {
          const OO = yO / kO;
          if (OO >= 1e3) return `${EO}${yO.toExponential(2).replace("e+","e")}`;
          let zO;
          return zO = OO >= 100 ? Math.floor(OO).toString() : OO >= 10 ? OO.toFixed(1).replace(/\.0$/, "") : OO.toFixed(2).replace(/\.?0+$/, ""), `${EO}${zO}${LO}`
        } return `${EO}${yO}`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);