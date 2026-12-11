export const id = 36;
export const ids = [36];
export const modules = {
  64848: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => ox
    });
    var Kx = Hx(37539);
    const rx = 1e3 / 3;

    function vx(xx, Ex, Hx) {
      if ("parenthetical-seconds" === Ex) return ` (${xx}s)`;
      const Kx = `${Math.floor(xx/60)}:${(xx%60).toString().padStart(2,"0")}`;
      return Hx ? `${Hx}${Kx}` : Kx
    }

    function Bx(xx, Ex, Hx, rx, vx) {
      var Bx;
      const ox = {
        ...rx.baseNametag
      };
      ox.content = [...null !== (Bx = rx.baseNametag.content) && void 0 !== Bx ? Bx : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,Kx.c)(vx)}`
      }], xx.setOtherEntitySetting(Ex, Hx, "nameTagInfo", ox)
    }
    const ox = function(xx, Ex, Hx, Kx) {
      let ox, {
        localPlayerId: fx
      } = Kx;
      const cx = new Map,
        Tx = new Map;
      let px = 0,
        hx = 0;
      return {
        onCreate: xx => {
          ox = xx
        },
        zp: xx => {
          const Ex = Date.now();
          for (const [Kx, rx] of cx) {
            const xx = Math.floor((Ex - rx.startTime) / 1e3),
              Bx = Math.max(0, rx.remainingSeconds - xx);
            if (Bx === rx.lastRenderedSecond) continue;
            rx.lastRenderedSecond = Bx;
            const Tx = {
                str: vx(Bx, rx.format, rx.prefix),
                style: rx.style
              },
              px = {
                ...rx.baseNametag
              };
            var Hx;
            if ("content" === rx.location) px.content = [...null !== (Hx = rx.baseNametag.content) && void 0 !== Hx ? Hx : [], Tx];
            else px.subtitle = [Tx];
            ox.setOtherEntitySetting(fx, Kx, "nameTagInfo", px), Bx <= 0 && cx.delete(Kx)
          }
          if (Tx.size > 0 && Ex - px >= rx) {
            px = Ex, hx = (hx + 1) % 3;
            let xx = 0;
            for (const [Hx, Kx] of Tx) {
              if (xx++ % 3 !== hx) continue;
              const rx = Math.floor((Ex - Kx.startTime) / 1e3);
              if (rx === Kx.lastRenderedSecond) continue;
              Kx.lastRenderedSecond = rx;
              const vx = Kx.accumulatedIncome + Kx.incomePerSecond * BigInt(rx);
              Bx(ox, fx, Hx, Kx, vx)
            }
          }
        },
        onReceivedMessageFromServer: (xx, Ex) => {
          if ("startCountdown" === xx) cx.set(Ex.eId, {
            baseNametag: Ex.baseNametag,
            remainingSeconds: Ex.remainingSeconds,
            startTime: Date.now(),
            format: Ex.format,
            location: Ex.location,
            prefix: Ex.prefix,
            style: Ex.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === xx) cx.delete(Ex.eId);
          else if ("startIncomeTicking" === xx) {
            const xx = {
              baseNametag: Ex.baseNametag,
              accumulatedIncome: BigInt(Ex.accumulatedIncome),
              incomePerSecond: BigInt(Ex.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Tx.set(Ex.eId, xx), Bx(ox, fx, Ex.eId, xx, xx.accumulatedIncome)
          } else "stopIncomeTicking" === xx && Tx.delete(Ex.eId) && ox.setOtherEntitySetting(fx, Ex.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (xx, Ex, Hx, Kx, rx, vx) => {
          if (vx && "Mesh" === ox.getEntityType(vx)) {
            const Ex = ox.getEntityName(vx);
            "Upgrades" === Ex ? ox.openShop(xx, !1, "Upgrades") : "Items" === Ex ? ox.openShop(xx, !1, "Items") : "Prestige" === Ex ? ox.openShop(xx, !1, "Prestige") : "Collections" === Ex ? ox.openShop(xx, !1, "Collections") : "Base Skins" === Ex ? ox.openShop(xx, !1, "Base Skins") : "Gauntlet" === Ex ? ox.openShop(xx, !1, "Gauntlet") : "Diamond Shop" === Ex && ox.openShop(xx, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  37539: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx,
      d: () => Bx
    });
    const Kx = [{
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

    function rx(xx) {
      let Ex, Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof xx) {
        if (!Number.isFinite(xx)) return "0";
        if (Math.abs(xx) < 100) {
          const Ex = xx < 0 ? "-" : "",
            Hx = Math.abs(xx);
          return Hx >= 10 ? `${Ex}${Hx.toFixed(1).replace(/\.0$/,"")}` : `${Ex}${Hx.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Ex = BigInt(Math.floor(xx))
      } else Ex = xx;
      const rx = Ex < 0n ? -Ex : Ex,
        vx = Ex < 0n ? "-" : "",
        Bx = rx.toString();
      if (Bx.length <= Hx) return `${vx}${Bx}`;
      const ox = 3 * Math.floor((Bx.length - 1) / 3);
      if (ox < 3) return `${vx}${Bx}`;
      if (ox > 3 * Kx.length) {
        const xx = Bx[0],
          Ex = Bx.slice(1, 3).replace(/0+$/, "");
        return `${vx}${Ex?`${xx}.${Ex}`:xx}e${Bx.length-1}`
      }
      const {
        threshold: fx,
        suffix: cx
      } = Kx[Kx.length - ox / 3], Tx = rx / fx, px = Number(1000n * (rx % fx) / fx), hx = Number(Tx) + px / 1e3;
      let Px;
      return Px = hx >= 100 ? Math.floor(hx).toString() : hx >= 10 ? hx.toFixed(1).replace(/\.0$/, "") : hx.toFixed(2).replace(/\.?0+$/, ""), `${vx}${Px}${cx}`
    }
    const vx = Kx.map((xx => {
      let {
        threshold: Ex,
        suffix: Hx
      } = xx;
      return {
        threshold: Number(Ex),
        suffix: Hx
      }
    })).filter((xx => {
      let {
        threshold: Ex
      } = xx;
      return Number.isFinite(Ex)
    }));

    function Bx(xx) {
      const Ex = Math.abs(xx),
        Hx = xx < 0 ? "-" : "";
      for (const {
          threshold: Kx,
          suffix: rx
        }
        of vx)
        if (Ex >= Kx) {
          const xx = Ex / Kx;
          if (xx >= 1e3) return `${Hx}${Ex.toExponential(2).replace("e+","e")}`;
          let vx;
          return vx = xx >= 100 ? Math.floor(xx).toString() : xx >= 10 ? xx.toFixed(1).replace(/\.0$/, "") : xx.toFixed(2).replace(/\.?0+$/, ""), `${Hx}${vx}${rx}`
        } return `${Hx}${Ex}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);