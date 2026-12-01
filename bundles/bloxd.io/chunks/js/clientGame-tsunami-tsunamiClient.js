export const id = 34;
export const ids = [34];
export const modules = {
  42321: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => Qe
    });
    var Be = Pe(36171);
    const fe = 1e3 / 3;

    function Ee(ee, Me, Pe) {
      if ("parenthetical-seconds" === Me) return ` (${ee}s)`;
      const Be = `${Math.floor(ee/60)}:${(ee%60).toString().padStart(2,"0")}`;
      return Pe ? `${Pe}${Be}` : Be
    }

    function Ne(ee, Me, Pe, fe, Ee) {
      var Ne;
      const Qe = {
        ...fe.baseNametag
      };
      Qe.content = [...null !== (Ne = fe.baseNametag.content) && void 0 !== Ne ? Ne : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,Be.b)(Ee)}`
      }], ee.setOtherEntitySetting(Me, Pe, "nameTagInfo", Qe)
    }
    const Qe = function(ee, Me, Pe, Be) {
      let Qe, {
        localPlayerId: Fe
      } = Be;
      const ge = new Map,
        Ue = new Map;
      let Ke = 0,
        ke = 0;
      return {
        onCreate: ee => {
          Qe = ee
        },
        IK: ee => {
          const Me = Date.now();
          for (const [Be, fe] of ge) {
            const ee = Math.floor((Me - fe.startTime) / 1e3),
              Ne = Math.max(0, fe.remainingSeconds - ee);
            if (Ne === fe.lastRenderedSecond) continue;
            fe.lastRenderedSecond = Ne;
            const Ue = {
                str: Ee(Ne, fe.format, fe.prefix),
                style: fe.style
              },
              Ke = {
                ...fe.baseNametag
              };
            var Pe;
            if ("content" === fe.location) Ke.content = [...null !== (Pe = fe.baseNametag.content) && void 0 !== Pe ? Pe : [], Ue];
            else Ke.subtitle = [Ue];
            Qe.setOtherEntitySetting(Fe, Be, "nameTagInfo", Ke), Ne <= 0 && ge.delete(Be)
          }
          if (Ue.size > 0 && Me - Ke >= fe) {
            Ke = Me, ke = (ke + 1) % 3;
            let ee = 0;
            for (const [Pe, Be] of Ue) {
              if (ee++ % 3 !== ke) continue;
              const fe = Math.floor((Me - Be.startTime) / 1e3);
              if (fe === Be.lastRenderedSecond) continue;
              Be.lastRenderedSecond = fe;
              const Ee = Be.accumulatedIncome + Be.incomePerSecond * BigInt(fe);
              Ne(Qe, Fe, Pe, Be, Ee)
            }
          }
        },
        onReceivedMessageFromServer: (ee, Me) => {
          if ("startCountdown" === ee) ge.set(Me.eId, {
            baseNametag: Me.baseNametag,
            remainingSeconds: Me.remainingSeconds,
            startTime: Date.now(),
            format: Me.format,
            location: Me.location,
            prefix: Me.prefix,
            style: Me.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === ee) ge.delete(Me.eId);
          else if ("startIncomeTicking" === ee) {
            const ee = {
              baseNametag: Me.baseNametag,
              accumulatedIncome: BigInt(Me.accumulatedIncome),
              incomePerSecond: BigInt(Me.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Ue.set(Me.eId, ee), Ne(Qe, Fe, Me.eId, ee, ee.accumulatedIncome)
          } else "stopIncomeTicking" === ee && Ue.delete(Me.eId) && Qe.setOtherEntitySetting(Fe, Me.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (ee, Me, Pe, Be, fe, Ee) => {
          if (Ee && "Mesh" === Qe.getEntityType(Ee)) {
            const Me = Qe.getEntityName(Ee);
            "Upgrades" === Me ? Qe.openShop(ee, !1, "Upgrades") : "Items" === Me ? Qe.openShop(ee, !1, "Items") : "Prestige" === Me ? Qe.openShop(ee, !1, "Prestige") : "Collections" === Me ? Qe.openShop(ee, !1, "Collections") : "Base Skins" === Me ? Qe.openShop(ee, !1, "Base Skins") : "Gauntlet" === Me ? Qe.openShop(ee, !1, "Gauntlet") : "Diamond Shop" === Me && Qe.openShop(ee, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  36171: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe,
      e: () => Ne
    });
    const Be = [{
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

    function fe(ee) {
      let Me, Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ee) {
        if (!Number.isFinite(ee)) return "0";
        if (Math.abs(ee) < 100) {
          const Me = ee < 0 ? "-" : "",
            Pe = Math.abs(ee);
          return Pe >= 10 ? `${Me}${Pe.toFixed(1).replace(/\.0$/,"")}` : `${Me}${Pe.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Me = BigInt(Math.floor(ee))
      } else Me = ee;
      const fe = Me < 0n ? -Me : Me,
        Ee = Me < 0n ? "-" : "",
        Ne = fe.toString();
      if (Ne.length <= Pe) return `${Ee}${Ne}`;
      const Qe = 3 * Math.floor((Ne.length - 1) / 3);
      if (Qe < 3) return `${Ee}${Ne}`;
      if (Qe > 3 * Be.length) {
        const ee = Ne[0],
          Me = Ne.slice(1, 3).replace(/0+$/, "");
        return `${Ee}${Me?`${ee}.${Me}`:ee}e${Ne.length-1}`
      }
      const {
        threshold: Fe,
        suffix: ge
      } = Be[Be.length - Qe / 3], Ue = fe / Fe, Ke = Number(1000n * (fe % Fe) / Fe), ke = Number(Ue) + Ke / 1e3;
      let ie;
      return ie = ke >= 100 ? Math.floor(ke).toString() : ke >= 10 ? ke.toFixed(1).replace(/\.0$/, "") : ke.toFixed(2).replace(/\.?0+$/, ""), `${Ee}${ie}${ge}`
    }
    const Ee = Be.map((ee => {
      let {
        threshold: Me,
        suffix: Pe
      } = ee;
      return {
        threshold: Number(Me),
        suffix: Pe
      }
    })).filter((ee => {
      let {
        threshold: Me
      } = ee;
      return Number.isFinite(Me)
    }));

    function Ne(ee) {
      const Me = Math.abs(ee),
        Pe = ee < 0 ? "-" : "";
      for (const {
          threshold: Be,
          suffix: fe
        }
        of Ee)
        if (Me >= Be) {
          const ee = Me / Be;
          if (ee >= 1e3) return `${Pe}${Me.toExponential(2).replace("e+","e")}`;
          let Ee;
          return Ee = ee >= 100 ? Math.floor(ee).toString() : ee >= 10 ? ee.toFixed(1).replace(/\.0$/, "") : ee.toFixed(2).replace(/\.?0+$/, ""), `${Pe}${Ee}${fe}`
        } return `${Pe}${Me}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);