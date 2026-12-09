export const id = 35;
export const ids = [35];
export const modules = {
  43769: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => ne
    });
    var le = je(37165);
    const Me = 1e3 / 3;

    function ae(ee, Qe, je) {
      if ("parenthetical-seconds" === Qe) return ` (${ee}s)`;
      const le = `${Math.floor(ee/60)}:${(ee%60).toString().padStart(2,"0")}`;
      return je ? `${je}${le}` : le
    }

    function Re(ee, Qe, je, Me, ae) {
      var Re;
      const ne = {
        ...Me.baseNametag
      };
      ne.content = [...null !== (Re = Me.baseNametag.content) && void 0 !== Re ? Re : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,le.c)(ae)}`
      }], ee.setOtherEntitySetting(Qe, je, "nameTagInfo", ne)
    }
    const ne = function(ee, Qe, je, le) {
      let ne, {
        localPlayerId: Ye
      } = le;
      const re = new Map,
        oe = new Map;
      let Ke = 0,
        ie = 0;
      return {
        onCreate: ee => {
          ne = ee
        },
        IK: ee => {
          const Qe = Date.now();
          for (const [le, Me] of re) {
            const ee = Math.floor((Qe - Me.startTime) / 1e3),
              Re = Math.max(0, Me.remainingSeconds - ee);
            if (Re === Me.lastRenderedSecond) continue;
            Me.lastRenderedSecond = Re;
            const oe = {
                str: ae(Re, Me.format, Me.prefix),
                style: Me.style
              },
              Ke = {
                ...Me.baseNametag
              };
            var je;
            if ("content" === Me.location) Ke.content = [...null !== (je = Me.baseNametag.content) && void 0 !== je ? je : [], oe];
            else Ke.subtitle = [oe];
            ne.setOtherEntitySetting(Ye, le, "nameTagInfo", Ke), Re <= 0 && re.delete(le)
          }
          if (oe.size > 0 && Qe - Ke >= Me) {
            Ke = Qe, ie = (ie + 1) % 3;
            let ee = 0;
            for (const [je, le] of oe) {
              if (ee++ % 3 !== ie) continue;
              const Me = Math.floor((Qe - le.startTime) / 1e3);
              if (Me === le.lastRenderedSecond) continue;
              le.lastRenderedSecond = Me;
              const ae = le.accumulatedIncome + le.incomePerSecond * BigInt(Me);
              Re(ne, Ye, je, le, ae)
            }
          }
        },
        onReceivedMessageFromServer: (ee, Qe) => {
          if ("startCountdown" === ee) re.set(Qe.eId, {
            baseNametag: Qe.baseNametag,
            remainingSeconds: Qe.remainingSeconds,
            startTime: Date.now(),
            format: Qe.format,
            location: Qe.location,
            prefix: Qe.prefix,
            style: Qe.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === ee) re.delete(Qe.eId);
          else if ("startIncomeTicking" === ee) {
            const ee = {
              baseNametag: Qe.baseNametag,
              accumulatedIncome: BigInt(Qe.accumulatedIncome),
              incomePerSecond: BigInt(Qe.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            oe.set(Qe.eId, ee), Re(ne, Ye, Qe.eId, ee, ee.accumulatedIncome)
          } else "stopIncomeTicking" === ee && oe.delete(Qe.eId) && ne.setOtherEntitySetting(Ye, Qe.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (ee, Qe, je, le, Me, ae) => {
          if (ae && "Mesh" === ne.getEntityType(ae)) {
            const Qe = ne.getEntityName(ae);
            "Upgrades" === Qe ? ne.openShop(ee, !1, "Upgrades") : "Items" === Qe ? ne.openShop(ee, !1, "Items") : "Prestige" === Qe ? ne.openShop(ee, !1, "Prestige") : "Collections" === Qe ? ne.openShop(ee, !1, "Collections") : "Base Skins" === Qe ? ne.openShop(ee, !1, "Base Skins") : "Gauntlet" === Qe ? ne.openShop(ee, !1, "Gauntlet") : "Diamond Shop" === Qe && ne.openShop(ee, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  37165: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      e: () => Re
    });
    const le = [{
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

    function Me(ee) {
      let Qe, je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ee) {
        if (!Number.isFinite(ee)) return "0";
        if (Math.abs(ee) < 100) {
          const Qe = ee < 0 ? "-" : "",
            je = Math.abs(ee);
          return je >= 10 ? `${Qe}${je.toFixed(1).replace(/\.0$/,"")}` : `${Qe}${je.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Qe = BigInt(Math.floor(ee))
      } else Qe = ee;
      const Me = Qe < 0n ? -Qe : Qe,
        ae = Qe < 0n ? "-" : "",
        Re = Me.toString();
      if (Re.length <= je) return `${ae}${Re}`;
      const ne = 3 * Math.floor((Re.length - 1) / 3);
      if (ne < 3) return `${ae}${Re}`;
      if (ne > 3 * le.length) {
        const ee = Re[0],
          Qe = Re.slice(1, 3).replace(/0+$/, "");
        return `${ae}${Qe?`${ee}.${Qe}`:ee}e${Re.length-1}`
      }
      const {
        threshold: Ye,
        suffix: re
      } = le[le.length - ne / 3], oe = Me / Ye, Ke = Number(1000n * (Me % Ye) / Ye), ie = Number(oe) + Ke / 1e3;
      let Ae;
      return Ae = ie >= 100 ? Math.floor(ie).toString() : ie >= 10 ? ie.toFixed(1).replace(/\.0$/, "") : ie.toFixed(2).replace(/\.?0+$/, ""), `${ae}${Ae}${re}`
    }
    const ae = le.map((ee => {
      let {
        threshold: Qe,
        suffix: je
      } = ee;
      return {
        threshold: Number(Qe),
        suffix: je
      }
    })).filter((ee => {
      let {
        threshold: Qe
      } = ee;
      return Number.isFinite(Qe)
    }));

    function Re(ee) {
      const Qe = Math.abs(ee),
        je = ee < 0 ? "-" : "";
      for (const {
          threshold: le,
          suffix: Me
        }
        of ae)
        if (Qe >= le) {
          const ee = Qe / le;
          if (ee >= 1e3) return `${je}${Qe.toExponential(2).replace("e+","e")}`;
          let ae;
          return ae = ee >= 100 ? Math.floor(ee).toString() : ee >= 10 ? ee.toFixed(1).replace(/\.0$/, "") : ee.toFixed(2).replace(/\.?0+$/, ""), `${je}${ae}${Me}`
        } return `${je}${Qe}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);