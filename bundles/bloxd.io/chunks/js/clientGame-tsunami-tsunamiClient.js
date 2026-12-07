export const id = 35;
export const ids = [35];
export const modules = {
  43497: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Fx
    });
    var Zx = gx(36989);
    const Px = 1e3 / 3;

    function Ux(xx, px, gx) {
      if ("parenthetical-seconds" === px) return ` (${xx}s)`;
      const Zx = `${Math.floor(xx/60)}:${(xx%60).toString().padStart(2,"0")}`;
      return gx ? `${gx}${Zx}` : Zx
    }

    function bx(xx, px, gx, Px, Ux) {
      var bx;
      const Fx = {
        ...Px.baseNametag
      };
      Fx.content = [...null !== (bx = Px.baseNametag.content) && void 0 !== bx ? bx : [], {
        str: " "
      }, {
        icon: "Gold Coin"
      }, {
        str: `: ${(0,Zx.c)(Ux)}`
      }], xx.setOtherEntitySetting(px, gx, "nameTagInfo", Fx)
    }
    const Fx = function(xx, px, gx, Zx) {
      let Fx, {
        localPlayerId: fx
      } = Zx;
      const zx = new Map,
        kx = new Map;
      let sx = 0,
        ax = 0;
      return {
        onCreate: xx => {
          Fx = xx
        },
        Hs: xx => {
          const px = Date.now();
          for (const [Zx, Px] of zx) {
            const xx = Math.floor((px - Px.startTime) / 1e3),
              bx = Math.max(0, Px.remainingSeconds - xx);
            if (bx === Px.lastRenderedSecond) continue;
            Px.lastRenderedSecond = bx;
            const kx = {
                str: Ux(bx, Px.format, Px.prefix),
                style: Px.style
              },
              sx = {
                ...Px.baseNametag
              };
            var gx;
            if ("content" === Px.location) sx.content = [...null !== (gx = Px.baseNametag.content) && void 0 !== gx ? gx : [], kx];
            else sx.subtitle = [kx];
            Fx.setOtherEntitySetting(fx, Zx, "nameTagInfo", sx), bx <= 0 && zx.delete(Zx)
          }
          if (kx.size > 0 && px - sx >= Px) {
            sx = px, ax = (ax + 1) % 3;
            let xx = 0;
            for (const [gx, Zx] of kx) {
              if (xx++ % 3 !== ax) continue;
              const Px = Math.floor((px - Zx.startTime) / 1e3);
              if (Px === Zx.lastRenderedSecond) continue;
              Zx.lastRenderedSecond = Px;
              const Ux = Zx.accumulatedIncome + Zx.incomePerSecond * BigInt(Px);
              bx(Fx, fx, gx, Zx, Ux)
            }
          }
        },
        onReceivedMessageFromServer: (xx, px) => {
          if ("startCountdown" === xx) zx.set(px.eId, {
            baseNametag: px.baseNametag,
            remainingSeconds: px.remainingSeconds,
            startTime: Date.now(),
            format: px.format,
            location: px.location,
            prefix: px.prefix,
            style: px.style,
            lastRenderedSecond: -1
          });
          else if ("stopCountdown" === xx) zx.delete(px.eId);
          else if ("startIncomeTicking" === xx) {
            const xx = {
              baseNametag: px.baseNametag,
              accumulatedIncome: BigInt(px.accumulatedIncome),
              incomePerSecond: BigInt(px.incomePerSecond),
              startTime: Date.now(),
              lastRenderedSecond: -1
            };
            kx.set(px.eId, xx), bx(Fx, fx, px.eId, xx, xx.accumulatedIncome)
          } else "stopIncomeTicking" === xx && kx.delete(px.eId) && Fx.setOtherEntitySetting(fx, px.eId, "nameTagInfo", {
            content: []
          })
        },
        onPlayerAltAction: (xx, px, gx, Zx, Px, Ux) => {
          if (Ux && "Mesh" === Fx.getEntityType(Ux)) {
            const px = Fx.getEntityName(Ux);
            "Upgrades" === px ? Fx.openShop(xx, !1, "Upgrades") : "Items" === px ? Fx.openShop(xx, !1, "Items") : "Prestige" === px ? Fx.openShop(xx, !1, "Prestige") : "Collections" === px ? Fx.openShop(xx, !1, "Collections") : "Base Skins" === px ? Fx.openShop(xx, !1, "Base Skins") : "Gauntlet" === px ? Fx.openShop(xx, !1, "Gauntlet") : "Diamond Shop" === px && Fx.openShop(xx, !1, "Diamond Shop")
          }
        }
      }
    }
  },
  36989: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px,
      e: () => bx
    });
    const Zx = [{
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

    function Px(xx) {
      let px, gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof xx) {
        if (!Number.isFinite(xx)) return "0";
        if (Math.abs(xx) < 100) {
          const px = xx < 0 ? "-" : "",
            gx = Math.abs(xx);
          return gx >= 10 ? `${px}${gx.toFixed(1).replace(/\.0$/,"")}` : `${px}${gx.toFixed(2).replace(/\.?0+$/,"")}`
        }
        px = BigInt(Math.floor(xx))
      } else px = xx;
      const Px = px < 0n ? -px : px,
        Ux = px < 0n ? "-" : "",
        bx = Px.toString();
      if (bx.length <= gx) return `${Ux}${bx}`;
      const Fx = 3 * Math.floor((bx.length - 1) / 3);
      if (Fx < 3) return `${Ux}${bx}`;
      if (Fx > 3 * Zx.length) {
        const xx = bx[0],
          px = bx.slice(1, 3).replace(/0+$/, "");
        return `${Ux}${px?`${xx}.${px}`:xx}e${bx.length-1}`
      }
      const {
        threshold: fx,
        suffix: zx
      } = Zx[Zx.length - Fx / 3], kx = Px / fx, sx = Number(1000n * (Px % fx) / fx), ax = Number(kx) + sx / 1e3;
      let wx;
      return wx = ax >= 100 ? Math.floor(ax).toString() : ax >= 10 ? ax.toFixed(1).replace(/\.0$/, "") : ax.toFixed(2).replace(/\.?0+$/, ""), `${Ux}${wx}${zx}`
    }
    const Ux = Zx.map((xx => {
      let {
        threshold: px,
        suffix: gx
      } = xx;
      return {
        threshold: Number(px),
        suffix: gx
      }
    })).filter((xx => {
      let {
        threshold: px
      } = xx;
      return Number.isFinite(px)
    }));

    function bx(xx) {
      const px = Math.abs(xx),
        gx = xx < 0 ? "-" : "";
      for (const {
          threshold: Zx,
          suffix: Px
        }
        of Ux)
        if (px >= Zx) {
          const xx = px / Zx;
          if (xx >= 1e3) return `${gx}${px.toExponential(2).replace("e+","e")}`;
          let Ux;
          return Ux = xx >= 100 ? Math.floor(xx).toString() : xx >= 10 ? xx.toFixed(1).replace(/\.0$/, "") : xx.toFixed(2).replace(/\.?0+$/, ""), `${gx}${Ux}${Px}`
        } return `${gx}${px}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);