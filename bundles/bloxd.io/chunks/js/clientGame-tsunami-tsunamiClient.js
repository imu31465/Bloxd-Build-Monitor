export const id = 32;
export const ids = [32];
export const modules = {
  42041: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => Jx
    });
    var rx = Ox(36014);
    const Kx = 1e3 / 3;

    function hx(xx, Hx, Ox) {
      if ("parenthetical-seconds" === Hx) return ` (${xx}s)`;
      const rx = `${Math.floor(xx/60)}:${(xx%60).toString().padStart(2,"0")}`;
      return Ox ? `${Ox}${rx}` : rx
    }

    function cx(xx, Hx, Ox, Kx, hx) {
      var cx;
      const Jx = {
        ...Kx.baseNametag
      };
      Jx.content = [...null !== (cx = Kx.baseNametag.content) && void 0 !== cx ? cx : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,rx.c)(hx)}`
      }], xx.setOtherEntitySetting(Hx, Ox, "nameTagInfo", Jx)
    }
    const Jx = function(xx, Hx, Ox, rx) {
      let Jx, {
        localPlayerId: tx
      } = rx;
      const Sx = new Map,
        Dx = new Map;
      let ox = 0,
        ix = 0;
      return {
        onCreate: xx => {
          Jx = xx
        },
        xi: xx => {
          const Hx = Date.now();
          for (const [rx, Kx] of Sx) {
            const xx = Math.floor((Hx - Kx.startTime) / 1e3),
              cx = Math.max(0, Kx.remainingSeconds - xx);
            if (cx === Kx.lastRenderedSecond) continue;
            Kx.lastRenderedSecond = cx;
            const Dx = {
                str: hx(cx, Kx.format, Kx.prefix),
                style: Kx.style
              },
              ox = {
                ...Kx.baseNametag
              };
            var Ox;
            if ("content" === Kx.location) ox.content = [...null !== (Ox = Kx.baseNametag.content) && void 0 !== Ox ? Ox : [], Dx];
            else ox.subtitle = [Dx];
            Jx.setOtherEntitySetting(tx, rx, "nameTagInfo", ox), cx <= 0 && Sx.delete(rx)
          }
          if (Dx.size > 0 && Hx - ox >= Kx) {
            ox = Hx, ix = (ix + 1) % 3;
            let xx = 0;
            for (const [Ox, rx] of Dx) {
              if (xx++ % 3 !== ix) continue;
              const Kx = Math.floor((Hx - rx.startTime) / 1e3);
              if (Kx === rx.lastRenderedSecond) continue;
              rx.lastRenderedSecond = Kx;
              const hx = rx.accumulatedIncome + rx.incomePerSecond * BigInt(Kx);
              cx(Jx, tx, Ox, rx, hx)
            }
          }
        },
        onReceivedMessageFromServer: (xx, Hx) => {
          if ("startCountdown" === xx) Sx.set(Hx.eId, {
            baseNametag: Hx.baseNametag,
            remainingSeconds: Hx.remainingSeconds,
            startTime: Date.now(),
            format: Hx.format,
            location: Hx.location,
            prefix: Hx.prefix,
            style: Hx.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === xx) Sx.delete(Hx.eId);
          else if ("startIncomeTicking" === xx) {
            const xx = {
              baseNametag: Hx.baseNametag,
              accumulatedIncome: BigInt(Hx.accumulatedIncome),
              incomePerSecond: BigInt(Hx.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            Dx.set(Hx.eId, xx), cx(Jx, tx, Hx.eId, xx, xx.accumulatedIncome)
          } else "stopIncomeTicking" === xx && Dx.delete(Hx.eId) && Jx.setOtherEntitySetting(tx, Hx.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (xx, Hx, Ox, rx, Kx, hx) => {
          if (hx && "Mesh" === Jx.getEntityType(hx)) {
            const Hx = Jx.getEntityName(hx);
            "Upgrades" === Hx ? Jx.openShop(xx, !1, "Upgrades") : "Items" === Hx ? Jx.openShop(xx, !1, "Items") : "Prestige" === Hx ? Jx.openShop(xx, !1, "Prestige") : "Collections" === Hx ? Jx.openShop(xx, !1, "Collections") : "Base Skins" === Hx ? Jx.openShop(xx, !1, "Base Skins") : "Gauntlet" === Hx ? Jx.openShop(xx, !1, "Gauntlet") : "Diamond Shop" === Hx && Jx.openShop(xx, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  36014: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx,
      g: () => cx
    });
    const rx = [{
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

    function Kx(xx) {
      let Hx, Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof xx) {
        if (!Number.isFinite(xx)) return "0";
        if (Math.abs(xx) < 100) {
          const Hx = xx < 0 ? "-" : "",
            Ox = Math.abs(xx);
          return Ox >= 10 ? `${Hx}${Ox.toFixed(1).replace(/\.0$/,"")}` : `${Hx}${Ox.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Hx = BigInt(Math.floor(xx))
      } else Hx = xx;
      const Kx = Hx < 0n ? -Hx : Hx,
        hx = Hx < 0n ? "-" : "",
        cx = Kx.toString();
      if (cx.length <= Ox) return `${hx}${cx}`;
      const Jx = 3 * Math.floor((cx.length - 1) / 3);
      if (Jx < 3) return `${hx}${cx}`;
      if (Jx > 3 * rx.length) {
        const xx = cx[0],
          Hx = cx.slice(1, 3).replace(/0+$/, "");
        return `${hx}${Hx?`${xx}.${Hx}`:xx}e${cx.length-1}`
      }
      const {
        threshold: tx,
        suffix: Sx
      } = rx[rx.length - Jx / 3], Dx = Kx / tx, ox = Number(1000n * (Kx % tx) / tx), ix = Number(Dx) + ox / 1e3;
      let Xx;
      return Xx = ix >= 100 ? Math.floor(ix).toString() : ix >= 10 ? ix.toFixed(1).replace(/\.0$/, "") : ix.toFixed(2).replace(/\.?0+$/, ""), `${hx}${Xx}${Sx}`
    }
    const hx = rx.map((xx => {
      let {
        threshold: Hx,
        suffix: Ox
      } = xx;
      return {
        threshold: Number(Hx),
        suffix: Ox
      }
    })).filter((xx => {
      let {
        threshold: Hx
      } = xx;
      return Number.isFinite(Hx)
    }));

    function cx(xx) {
      const Hx = Math.abs(xx),
        Ox = xx < 0 ? "-" : "";
      for (const {
          threshold: rx,
          suffix: Kx
        }
        of hx)
        if (Hx >= rx) {
          const xx = Hx / rx;
          if (xx >= 1e3) return `${Ox}${Hx.toExponential(2).replace("e+","e")}`;
          let hx;
          return hx = xx >= 100 ? Math.floor(xx).toString() : xx >= 10 ? xx.toFixed(1).replace(/\.0$/, "") : xx.toFixed(2).replace(/\.?0+$/, ""), `${Ox}${hx}${Kx}`
        } return `${Ox}${Hx}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);