export const id = 34;
export const ids = [34];
export const modules = {
  42687: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => SV
    });
    var tV = PV(36489);
    const pV = 1e3 / 3;

    function fV(VV, XV, PV) {
      if ("parenthetical-seconds" === XV) return ` (${VV}s)`;
      const tV = `${Math.floor(VV/60)}:${(VV%60).toString().padStart(2,"0")}`;
      return PV ? `${PV}${tV}` : tV
    }

    function IV(VV, XV, PV, pV, fV) {
      var IV;
      const SV = {
        ...pV.baseNametag
      };
      SV.content = [...null !== (IV = pV.baseNametag.content) && void 0 !== IV ? IV : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,tV.b)(fV)}`
      }], VV.setOtherEntitySetting(XV, PV, "nameTagInfo", SV)
    }
    const SV = function(VV, XV, PV, tV) {
      let SV, {
        localPlayerId: gV
      } = tV;
      const jV = new Map,
        ZV = new Map;
      let cV = 0,
        bV = 0;
      return {
        onCreate: VV => {
          SV = VV
        },
        rc: VV => {
          const XV = Date.now();
          for (const [tV, pV] of jV) {
            const VV = Math.floor((XV - pV.startTime) / 1e3),
              IV = Math.max(0, pV.remainingSeconds - VV);
            if (IV === pV.lastRenderedSecond) continue;
            pV.lastRenderedSecond = IV;
            const ZV = {
                str: fV(IV, pV.format, pV.prefix),
                style: pV.style
              },
              cV = {
                ...pV.baseNametag
              };
            var PV;
            if ("content" === pV.location) cV.content = [...null !== (PV = pV.baseNametag.content) && void 0 !== PV ? PV : [], ZV];
            else cV.subtitle = [ZV];
            SV.setOtherEntitySetting(gV, tV, "nameTagInfo", cV), IV <= 0 && jV.delete(tV)
          }
          if (ZV.size > 0 && XV - cV >= pV) {
            cV = XV, bV = (bV + 1) % 3;
            let VV = 0;
            for (const [PV, tV] of ZV) {
              if (VV++ % 3 !== bV) continue;
              const pV = Math.floor((XV - tV.startTime) / 1e3);
              if (pV === tV.lastRenderedSecond) continue;
              tV.lastRenderedSecond = pV;
              const fV = tV.accumulatedIncome + tV.incomePerSecond * BigInt(pV);
              IV(SV, gV, PV, tV, fV)
            }
          }
        },
        onReceivedMessageFromServer: (VV, XV) => {
          if ("startCountdown" === VV) jV.set(XV.eId, {
            baseNametag: XV.baseNametag,
            remainingSeconds: XV.remainingSeconds,
            startTime: Date.now(),
            format: XV.format,
            location: XV.location,
            prefix: XV.prefix,
            style: XV.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === VV) jV.delete(XV.eId);
          else if ("startIncomeTicking" === VV) {
            const VV = {
              baseNametag: XV.baseNametag,
              accumulatedIncome: BigInt(XV.accumulatedIncome),
              incomePerSecond: BigInt(XV.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            ZV.set(XV.eId, VV), IV(SV, gV, XV.eId, VV, VV.accumulatedIncome)
          } else "stopIncomeTicking" === VV && ZV.delete(XV.eId) && SV.setOtherEntitySetting(gV, XV.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (VV, XV, PV, tV, pV, fV) => {
          if (fV && "Mesh" === SV.getEntityType(fV)) {
            const XV = SV.getEntityName(fV);
            "Upgrades" === XV ? SV.openShop(VV, !1, "Upgrades") : "Items" === XV ? SV.openShop(VV, !1, "Items") : "Prestige" === XV ? SV.openShop(VV, !1, "Prestige") : "Collections" === XV ? SV.openShop(VV, !1, "Collections") : "Base Skins" === XV ? SV.openShop(VV, !1, "Base Skins") : "Gauntlet" === XV ? SV.openShop(VV, !1, "Gauntlet") : "Diamond Shop" === XV && SV.openShop(VV, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  36489: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV,
      c: () => IV
    });
    const tV = [{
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

    function pV(VV) {
      let XV, PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof VV) {
        if (!Number.isFinite(VV)) return "0";
        if (Math.abs(VV) < 100) {
          const XV = VV < 0 ? "-" : "",
            PV = Math.abs(VV);
          return PV >= 10 ? `${XV}${PV.toFixed(1).replace(/\.0$/,"")}` : `${XV}${PV.toFixed(2).replace(/\.?0+$/,"")}`
        }
        XV = BigInt(Math.floor(VV))
      } else XV = VV;
      const pV = XV < 0n ? -XV : XV,
        fV = XV < 0n ? "-" : "",
        IV = pV.toString();
      if (IV.length <= PV) return `${fV}${IV}`;
      const SV = 3 * Math.floor((IV.length - 1) / 3);
      if (SV < 3) return `${fV}${IV}`;
      if (SV > 3 * tV.length) {
        const VV = IV[0],
          XV = IV.slice(1, 3).replace(/0+$/, "");
        return `${fV}${XV?`${VV}.${XV}`:VV}e${IV.length-1}`
      }
      const {
        threshold: gV,
        suffix: jV
      } = tV[tV.length - SV / 3], ZV = pV / gV, cV = Number(1000n * (pV % gV) / gV), bV = Number(ZV) + cV / 1e3;
      let kV;
      return kV = bV >= 100 ? Math.floor(bV).toString() : bV >= 10 ? bV.toFixed(1).replace(/\.0$/, "") : bV.toFixed(2).replace(/\.?0+$/, ""), `${fV}${kV}${jV}`
    }
    const fV = tV.map((VV => {
      let {
        threshold: XV,
        suffix: PV
      } = VV;
      return {
        threshold: Number(XV),
        suffix: PV
      }
    })).filter((VV => {
      let {
        threshold: XV
      } = VV;
      return Number.isFinite(XV)
    }));

    function IV(VV) {
      const XV = Math.abs(VV),
        PV = VV < 0 ? "-" : "";
      for (const {
          threshold: tV,
          suffix: pV
        }
        of fV)
        if (XV >= tV) {
          const VV = XV / tV;
          if (VV >= 1e3) return `${PV}${XV.toExponential(2).replace("e+","e")}`;
          let fV;
          return fV = VV >= 100 ? Math.floor(VV).toString() : VV >= 10 ? VV.toFixed(1).replace(/\.0$/, "") : VV.toFixed(2).replace(/\.?0+$/, ""), `${PV}${fV}${pV}`
        } return `${PV}${XV}`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);