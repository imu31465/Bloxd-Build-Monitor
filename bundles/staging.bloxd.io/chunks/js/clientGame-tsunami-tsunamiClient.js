export const id = 36;
export const ids = [36];
export const modules = {
  67180: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => uO
    });
    var TO = MO(39017);
    const SO = 1e3 / 3;

    function HO(OO, DO, MO) {
      if ("parenthetical-seconds" === DO) return ` (${OO}s)`;
      const TO = `${Math.floor(OO/60)}:${(OO%60).toString().padStart(2,"0")}`;
      return MO ? `${MO}${TO}` : TO
    }

    function IO(OO, DO, MO, SO, HO) {
      var IO;
      const uO = {
        ...SO.baseNametag
      };
      uO.content = [...null !== (IO = SO.baseNametag.content) && void 0 !== IO ? IO : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,TO.b)(HO)}`
      }], OO.setOtherEntitySetting(DO, MO, "nameTagInfo", uO)
    }
    const uO = function(OO, DO, MO, TO) {
      let uO, {
        localPlayerId: kO
      } = TO;
      const aO = new Map,
        QO = new Map;
      let LO = 0,
        gO = 0;
      return {
        onCreate: OO => {
          uO = OO
        },
        fL: OO => {
          const DO = Date.now();
          for (const [TO, SO] of aO) {
            const OO = Math.floor((DO - SO.startTime) / 1e3),
              IO = Math.max(0, SO.remainingSeconds - OO);
            if (IO === SO.lastRenderedSecond) continue;
            SO.lastRenderedSecond = IO;
            const QO = {
                str: HO(IO, SO.format, SO.prefix),
                style: SO.style
              },
              LO = {
                ...SO.baseNametag
              };
            var MO;
            if ("content" === SO.location) LO.content = [...null !== (MO = SO.baseNametag.content) && void 0 !== MO ? MO : [], QO];
            else LO.subtitle = [QO];
            uO.setOtherEntitySetting(kO, TO, "nameTagInfo", LO), IO <= 0 && aO.delete(TO)
          }
          if (QO.size > 0 && DO - LO >= SO) {
            LO = DO, gO = (gO + 1) % 3;
            let OO = 0;
            for (const [MO, TO] of QO) {
              if (OO++ % 3 !== gO) continue;
              const SO = Math.floor((DO - TO.startTime) / 1e3);
              if (SO === TO.lastRenderedSecond) continue;
              TO.lastRenderedSecond = SO;
              const HO = TO.accumulatedIncome + TO.incomePerSecond * BigInt(SO);
              IO(uO, kO, MO, TO, HO)
            }
          }
        },
        onReceivedMessageFromServer: (OO, DO) => {
          if ("startCountdown" === OO) aO.set(DO.eId, {
            baseNametag: DO.baseNametag,
            remainingSeconds: DO.remainingSeconds,
            startTime: Date.now(),
            format: DO.format,
            location: DO.location,
            prefix: DO.prefix,
            style: DO.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === OO) aO.delete(DO.eId);
          else if ("startIncomeTicking" === OO) {
            const OO = {
              baseNametag: DO.baseNametag,
              accumulatedIncome: BigInt(DO.accumulatedIncome),
              incomePerSecond: BigInt(DO.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            QO.set(DO.eId, OO), IO(uO, kO, DO.eId, OO, OO.accumulatedIncome)
          } else "stopIncomeTicking" === OO && QO.delete(DO.eId) && uO.setOtherEntitySetting(kO, DO.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (OO, DO, MO, TO, SO, HO) => {
          if (HO && "Mesh" === uO.getEntityType(HO)) {
            const DO = uO.getEntityName(HO);
            "Upgrades" === DO ? uO.openShop(OO, !1, "Upgrades") : "Items" === DO ? uO.openShop(OO, !1, "Items") : "Prestige" === DO ? uO.openShop(OO, !1, "Prestige") : "Collections" === DO ? uO.openShop(OO, !1, "Collections") : "Base Skins" === DO ? uO.openShop(OO, !1, "Base Skins") : "Gauntlet" === DO ? uO.openShop(OO, !1, "Gauntlet") : "Diamond Shop" === DO && uO.openShop(OO, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  39017: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      f: () => IO
    });
    const TO = [{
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

    function SO(OO) {
      let DO, MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof OO) {
        if (!Number.isFinite(OO)) return "0";
        if (Math.abs(OO) < 100) {
          const DO = OO < 0 ? "-" : "",
            MO = Math.abs(OO);
          return MO >= 10 ? `${DO}${MO.toFixed(1).replace(/\.0$/,"")}` : `${DO}${MO.toFixed(2).replace(/\.?0+$/,"")}`
        }
        DO = BigInt(Math.floor(OO))
      } else DO = OO;
      const SO = DO < 0n ? -DO : DO,
        HO = DO < 0n ? "-" : "",
        IO = SO.toString();
      if (IO.length <= MO) return `${HO}${IO}`;
      const uO = 3 * Math.floor((IO.length - 1) / 3);
      if (uO < 3) return `${HO}${IO}`;
      if (uO > 3 * TO.length) {
        const OO = IO[0],
          DO = IO.slice(1, 3).replace(/0+$/, "");
        return `${HO}${DO?`${OO}.${DO}`:OO}e${IO.length-1}`
      }
      const {
        threshold: kO,
        suffix: aO
      } = TO[TO.length - uO / 3], QO = SO / kO, LO = Number(1000n * (SO % kO) / kO), gO = Number(QO) + LO / 1e3;
      let zO;
      return zO = gO >= 100 ? Math.floor(gO).toString() : gO >= 10 ? gO.toFixed(1).replace(/\.0$/, "") : gO.toFixed(2).replace(/\.?0+$/, ""), `${HO}${zO}${aO}`
    }
    const HO = TO.map((OO => {
      let {
        threshold: DO,
        suffix: MO
      } = OO;
      return {
        threshold: Number(DO),
        suffix: MO
      }
    })).filter((OO => {
      let {
        threshold: DO
      } = OO;
      return Number.isFinite(DO)
    }));

    function IO(OO) {
      const DO = Math.abs(OO),
        MO = OO < 0 ? "-" : "";
      for (const {
          threshold: TO,
          suffix: SO
        }
        of HO)
        if (DO >= TO) {
          const OO = DO / TO;
          if (OO >= 1e3) return `${MO}${DO.toExponential(2).replace("e+","e")}`;
          let HO;
          return HO = OO >= 100 ? Math.floor(OO).toString() : OO >= 10 ? OO.toFixed(1).replace(/\.0$/, "") : OO.toFixed(2).replace(/\.?0+$/, ""), `${MO}${HO}${SO}`
        } return `${MO}${DO}`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);