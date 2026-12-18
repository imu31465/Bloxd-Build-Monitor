export const id = 36;
export const ids = [36];
export const modules = {
  66600: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => te
    });
    var Me = Ne(38953);
    const qe = 1e3 / 3;

    function ye(ee, Pe, Ne) {
      if ("parenthetical-seconds" === Pe) return ` (${ee}s)`;
      const Me = `${Math.floor(ee/60)}:${(ee%60).toString().padStart(2,"0")}`;
      return Ne ? `${Ne}${Me}` : Me
    }

    function Ye(ee, Pe, Ne, qe, ye) {
      var Ye;
      const te = {
        ...qe.baseNametag
      };
      te.content = [...null !== (Ye = qe.baseNametag.content) && void 0 !== Ye ? Ye : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,Me.b)(ye)}`
      }], ee.setOtherEntitySetting(Pe, Ne, "nameTagInfo", te)
    }
    const te = function(ee, Pe, Ne, Me) {
      let te, {
        localPlayerId: le
      } = Me;
      const se = new Map,
        Qe = new Map;
      let xe = 0,
        Re = 0;
      return {
        onCreate: ee => {
          te = ee
        },
        tR: ee => {
          const Pe = Date.now();
          for (const [Me, qe] of se) {
            const ee = Math.floor((Pe - qe.startTime) / 1e3),
              Ye = Math.max(0, qe.remainingSeconds - ee);
            if (Ye === qe.lastRenderedSecond) continue;
            qe.lastRenderedSecond = Ye;
            const Qe = {
                str: ye(Ye, qe.format, qe.prefix),
                style: qe.style
              },
              xe = {
                ...qe.baseNametag
              };
            var Ne;
            if ("content" === qe.location) xe.content = [...null !== (Ne = qe.baseNametag.content) && void 0 !== Ne ? Ne : [], Qe];
            else xe.subtitle = [Qe];
            te.setOtherEntitySetting(le, Me, "nameTagInfo", xe), Ye <= 0 && se.delete(Me)
          }
          if (Qe.size > 0 && Pe - xe >= qe) {
            xe = Pe, Re = (Re + 1) % 3;
            let ee = 0;
            for (const [Ne, Me] of Qe) {
              if (ee++ % 3 !== Re) continue;
              const qe = Math.floor((Pe - Me.startTime) / 1e3);
              if (qe === Me.lastRenderedSecond) continue;
              Me.lastRenderedSecond = qe;
              const ye = Me.accumulatedIncome + Me.incomePerSecond * BigInt(qe);
              Ye(te, le, Ne, Me, ye)
            }
          }
        },
        onReceivedMessageFromServer: (ee, Pe) => {
          if ("startCountdown" === ee) se.set(Pe.eId, {
            baseNametag: Pe.baseNametag,
            remainingSeconds: Pe.remainingSeconds,
            startTime: Date.now(),
            format: Pe.format,
            location: Pe.location,
            prefix: Pe.prefix,
            style: Pe.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === ee) se.delete(Pe.eId);
          else if ("startIncomeTicking" === ee) {
            const ee = {
              baseNametag: Pe.baseNametag,
              accumulatedIncome: BigInt(Pe.accumulatedIncome),
              incomePerSecond: BigInt(Pe.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Qe.set(Pe.eId, ee), Ye(te, le, Pe.eId, ee, ee.accumulatedIncome)
          } else "stopIncomeTicking" === ee && Qe.delete(Pe.eId) && te.setOtherEntitySetting(le, Pe.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (ee, Pe, Ne, Me, qe, ye) => {
          if (ye && "Mesh" === te.getEntityType(ye)) {
            const Pe = te.getEntityName(ye);
            "Upgrades" === Pe ? te.openShop(ee, !1, "Upgrades") : "Items" === Pe ? te.openShop(ee, !1, "Items") : "Prestige" === Pe ? te.openShop(ee, !1, "Prestige") : "Collections" === Pe ? te.openShop(ee, !1, "Collections") : "Base Skins" === Pe ? te.openShop(ee, !1, "Base Skins") : "Gauntlet" === Pe ? te.openShop(ee, !1, "Gauntlet") : "Diamond Shop" === Pe && te.openShop(ee, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  38953: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      e: () => Ye
    });
    const Me = [{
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

    function qe(ee) {
      let Pe, Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ee) {
        if (!Number.isFinite(ee)) return "0";
        if (Math.abs(ee) < 100) {
          const Pe = ee < 0 ? "-" : "",
            Ne = Math.abs(ee);
          return Ne >= 10 ? `${Pe}${Ne.toFixed(1).replace(/\.0$/,"")}` : `${Pe}${Ne.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Pe = BigInt(Math.floor(ee))
      } else Pe = ee;
      const qe = Pe < 0n ? -Pe : Pe,
        ye = Pe < 0n ? "-" : "",
        Ye = qe.toString();
      if (Ye.length <= Ne) return `${ye}${Ye}`;
      const te = 3 * Math.floor((Ye.length - 1) / 3);
      if (te < 3) return `${ye}${Ye}`;
      if (te > 3 * Me.length) {
        const ee = Ye[0],
          Pe = Ye.slice(1, 3).replace(/0+$/, "");
        return `${ye}${Pe?`${ee}.${Pe}`:ee}e${Ye.length-1}`
      }
      const {
        threshold: le,
        suffix: se
      } = Me[Me.length - te / 3], Qe = qe / le, xe = Number(1000n * (qe % le) / le), Re = Number(Qe) + xe / 1e3;
      let Le;
      return Le = Re >= 100 ? Math.floor(Re).toString() : Re >= 10 ? Re.toFixed(1).replace(/\.0$/, "") : Re.toFixed(2).replace(/\.?0+$/, ""), `${ye}${Le}${se}`
    }
    const ye = Me.map((ee => {
      let {
        threshold: Pe,
        suffix: Ne
      } = ee;
      return {
        threshold: Number(Pe),
        suffix: Ne
      }
    })).filter((ee => {
      let {
        threshold: Pe
      } = ee;
      return Number.isFinite(Pe)
    }));

    function Ye(ee) {
      const Pe = Math.abs(ee),
        Ne = ee < 0 ? "-" : "";
      for (const {
          threshold: Me,
          suffix: qe
        }
        of ye)
        if (Pe >= Me) {
          const ee = Pe / Me;
          if (ee >= 1e3) return `${Ne}${Pe.toExponential(2).replace("e+","e")}`;
          let ye;
          return ye = ee >= 100 ? Math.floor(ee).toString() : ee >= 10 ? ee.toFixed(1).replace(/\.0$/, "") : ee.toFixed(2).replace(/\.?0+$/, ""), `${Ne}${ye}${qe}`
        } return `${Ne}${Pe}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);