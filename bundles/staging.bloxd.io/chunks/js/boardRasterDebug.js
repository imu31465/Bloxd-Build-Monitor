export const id = 9;
export const ids = [9];
export const modules = {
  7360: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      f: () => VY,
      j: () => fY,
      k: () => qY,
      o: () => CY,
      r: () => oY
    });
    var lY = bY(1765),
      HY = bY(7366);
    const vY = "skyblock_hub";

    function qY() {
      var YY;
      const QY = (0, lY.e)();
      return QY.gameNameWithVariation !== vY || null === QY.websocketUrl ? null : `${QY.websocketUrl} ${null!==(YY=QY.lobbyName)&&void 0!==YY?YY:""}`
    }
    const BY = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      VY = "other",
      yY = new Map;
    let pY = null,
      ZY = new Map;

    function fY() {
      yY.clear(), pY = null
    }

    function CY(YY, QY, bY, lY) {
      var vY, fY;
      const CY = qY();
      if (null === CY) return;
      CY !== pY && (yY.clear(), pY = CY);
      const oY = (0, HY.l)(YY, {}),
        FY = "string" === typeof oY.opts ? oY.opts : null,
        xY = "string" === typeof oY.top ? oY.top : null,
        KY = JSON.stringify(null !== (vY = oY.around) && void 0 !== vY ? vY : null),
        eY = function(YY) {
          var QY;
          const bY = null === (QY = (0, HY.l)(YY, null)) || void 0 === QY ? void 0 : QY.leaderboard;
          return "string" === typeof bY ? bY : ""
        }(FY),
        DY = null !== (fY = BY.get(eY)) && void 0 !== fY ? fY : VY;
      let GY = ZY.get(DY);
      void 0 === GY && (GY = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, ZY.set(DY, GY)), GY.rasters++, GY.pixels += QY * bY, GY.ms += lY;
      const AY = yY.get(eY);
      void 0 === AY ? GY.first++ : AY.text === YY ? GY.same++ : AY.top !== xY ? GY.top++ : AY.around !== KY ? GY.around++ : GY.opts++, yY.set(eY, {
        text: YY,
        top: xY,
        around: KY
      })
    }

    function oY() {
      const YY = ZY;
      return ZY = new Map, YY
    }
  },
  7355: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      startBoardRasterDebug: () => FY
    });
    var lY = bY(7360);
    const HY = 6e4,
      vY = 5,
      qY = [...lY.c.values(), lY.f];
    var BY = bY(1688);
    const VY = 1e3,
      yY = [];
    let pY = 0,
      ZY = 0,
      fY = 0,
      CY = 0,
      oY = !1;

    function FY() {
      (0, BY.r)() && (0, BY.y)((() => {
        KY(), eY()
      })), CY = Date.now(), document.addEventListener("visibilitychange", (() => {
        oY ||= document.hidden
      })), setInterval(xY, VY)
    }

    function xY() {
      const YY = Date.now(),
        QY = Math.max(0, YY - CY);
      CY = YY;
      const bY = oY || document.hidden;
      if (oY = document.hidden, null === (0, lY.k)()) return KY(), void(0, lY.j)();
      ZY += QY, bY && (fY += QY), ZY >= HY && KY()
    }

    function KY() {
      const YY = (0, lY.r)();
      if (0 === YY.size && (0 === ZY || fY >= ZY)) return ZY = 0, void(fY = 0);
      const QY = function(YY) {
        let {
          minute: QY,
          hubMs: bY,
          hiddenMs: lY,
          counts: HY
        } = YY;
        const vY = [`boards v1 min=${QY} hubS=${Math.round(bY/1e3)} hidS=${Math.round(lY/1e3)}`];
        for (const BY of qY) {
          const YY = HY.get(BY);
          if (void 0 === YY || 0 === YY.rasters) continue;
          const QY = (YY.pixels / 1e6).toFixed(1);
          vY.push(`${BY}=${YY.rasters}/${YY.first}/${YY.same}/${YY.top}/${YY.around}/${YY.opts}/${QY}/${Math.round(YY.ms)}`)
        }
        return 1 === vY.length && vY.push("none"), vY.join(" ")
      }({
        minute: pY,
        hubMs: ZY,
        hiddenMs: fY,
        counts: YY
      });
      pY++, ZY = 0, fY = 0, (0, BY.r)() ? (yY.push(QY), yY.length >= vY && eY()) : (0, BY.j)("boards", QY)
    }

    function eY() {
      for (const YY of yY.splice(0))(0, BY.j)("boards", YY)
    }
  },
  7366: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => FY,
      g: () => oY,
      i: () => fY,
      l: () => pY,
      o: () => ZY
    });
    var lY = bY(3848),
      HY = bY(446);
    const vY = 1024,
      qY = 1536,
      BY = 2 * lY.l + 1,
      VY = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      yY = 1.5;

    function pY(YY, QY, bY) {
      if ("string" !== typeof YY) return QY;
      try {
        const bY = JSON.parse(YY);
        return bY && "object" === typeof bY ? bY : QY
      } catch (lY) {
        return void 0 !== bY && console.error(`Couldn't parse ${bY}`, lY), QY
      }
    }

    function ZY(YY) {
      return pY(YY, null, "a leaderboard's rows")
    }

    function fY(YY, QY) {
      var bY, lY;
      return null !== QY && void 0 !== QY ? QY : {
        status: null !== (bY = YY.status) && void 0 !== bY ? bY : "loading",
        entries: null !== (lY = YY.entries) && void 0 !== lY ? lY : []
      }
    }

    function CY(YY, QY) {
      return "number" === typeof YY && Number.isFinite(YY) && YY > 0 ? YY : QY
    }

    function oY(YY, QY) {
      const bY = CY(YY.size, 1);
      let lY = CY(YY.width, CY(2.5 * bY, 2.5)),
        HY = CY(YY.height, CY(3.75 * bY, 3.75));
      Number.isFinite(vY * HY / lY) && Number.isFinite(qY * lY / HY) || (lY = 2.5, HY = 3.75);
      const BY = HY / lY,
        VY = Math.max(1, Math.min(vY, QY / BY));
      return {
        width: lY,
        height: HY,
        layoutWidth: Math.max(vY, qY / BY),
        layoutHeight: Math.max(qY, vY * BY),
        pixelWidth: Math.round(VY),
        pixelHeight: Math.round(Math.max(1, Math.min(QY, VY * BY)))
      }
    }

    function FY(YY, QY, bY, qY, pY, ZY) {
      YY.setTransform(1, 0, 0, 1, 0, 0), YY.fillStyle = HY.C.defaultNameTagBackground, YY.fillRect(0, 0, QY, bY), YY.scale(QY / qY.layoutWidth, bY / qY.layoutHeight), YY.translate((qY.layoutWidth - vY) / 2, 0),
        function(YY, QY, bY, vY) {
          var qY, pY, ZY, fY;
          const {
            top: CY,
            around: oY,
            showPlayerText: FY,
            localPlayerDbId: eY
          } = bY, {
            whiteUiText: DY,
            grayUiText: GY,
            yellowUiText: AY
          } = HY.C;
          YY.textBaseline = "middle";
          const LY = function(QY, bY, lY, HY, vY, qY) {
              let BY = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              YY.font = `bold ${HY}px 'Jetbrains Mono', monospace`, YY.fillStyle = vY, YY.textAlign = BY;
              let VY = QY.replace(/[\r\n\t]/g, " ");
              if (YY.measureText(VY).width > qY) {
                for (; VY.length > 0 && YY.measureText(`${VY}\u2026`).width > qY;) VY = VY.slice(0, -1);
                VY += "\u2026"
              }
              YY.fillText(VY, bY, lY)
            },
            mY = QY => {
              YY.fillStyle = DY, YY.globalAlpha = .15, YY.fillRect(24, QY, 976, 2), YY.globalAlpha = 1
            },
            PY = null === eY ? null : (0, HY.tc)(eY),
            rY = YY => null !== PY && YY.playerHash === PY,
            jY = xY(CY.entries, lY.m),
            cY = "ready" === CY.status && jY.length > 0,
            hY = null === oY ? [] : xY(oY.entries, BY),
            wY = jY.some(rY),
            dY = null === oY ? null : function(YY) {
              const QY = YY;
              if (!QY || !Number.isFinite(QY.rank) || !Number.isFinite(QY.tied) || !Number.isFinite(QY.total)) return null;
              return QY
            }(oY.standing),
            gY = hY.find(rY),
            zY = jY.find(rY),
            iY = null === dY || void 0 === gY ? null : {
              value: gY.value,
              rank: dY.rank
            },
            uY = KY(jY, void 0 === zY || zY.value === (null === iY || void 0 === iY ? void 0 : iY.value) ? iY : null),
            OY = KY(hY, iY),
            WY = (YY, QY) => {
              const bY = YY.findIndex(rY);
              return bY >= 0 ? QY[bY] : null
            },
            tY = null !== (qY = null !== (pY = null === dY || void 0 === dY ? void 0 : dY.rank) && void 0 !== pY ? pY : WY(hY, OY)) && void 0 !== qY ? qY : WY(jY, uY);
          YY.font = "bold 34px 'Jetbrains Mono', monospace";
          const EY = [...cY ? uY : [], ...wY ? [] : OY],
            UY = Math.min(280, Math.max(0, ...EY.map((QY => YY.measureText(VY.format(QY)).width)))),
            NY = UY <= 80,
            IY = NY ? 80 : 32 + UY,
            sY = NY ? 148 : IY + 28,
            nY = 660 - sY;
          LY(`TOP ${lY.m}  /  ALL TIME`, 24, 52, 28, GY, 976), LY(FY ? String(null !== (ZY = QY.title) && void 0 !== ZY ? ZY : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, DY, 976), LY("RANK", 32, 174, 28, GY, sY - 40), LY("PLAYER", sY, 174, 28, GY, nY), LY(FY ? String(null !== (fY = QY.scoreLabel) && void 0 !== fY ? fY : "Score").slice(0, 24) : "Score", 992, 174, 28, GY, 304, "right"), mY(202);
          const MY = (vY - 232) / (lY.m + yY + BY),
            aY = 208 + lY.m * MY,
            XY = aY + yY * MY,
            TY = (QY, bY, lY, HY) => {
              const vY = rY(QY);
              YY.fillStyle = vY ? AY : DY, YY.globalAlpha = vY ? .15 : HY ? .035 : 0, YY.fillRect(24, lY - MY / 2 + 1, 976, MY - 2), YY.globalAlpha = 1;
              const qY = vY ? AY : DY;
              LY(VY.format(bY), IY, lY, 34, qY, NY ? 80 : UY, NY ? "center" : "right"), LY(FY ? String(QY.name).slice(0, 64) : "Player", sY, lY, 34, qY, nY);
              const BY = VY.format(QY.value);
              LY(YY.measureText(BY).width > 304 ? QY.value.toExponential(6) : BY, 992, lY, 34, qY, 304, "right")
            };
          if (cY)
            for (const [lY, HY] of jY.entries()) TY(HY, uY[lY], 208 + (lY + .5) * MY, lY % 2 === 0);
          else {
            const YY = "error" === CY.status,
              QY = YY ? "Couldn't load leaderboard" : "ready" === CY.status ? "No scores yet" : "Loading leaderboard\u2026",
              bY = YY ? "Trying again shortly" : "ready" === CY.status ? "Be the first on the board!" : "Fetching the top players",
              lY = (208 + aY) / 2;
            LY(QY, 512, lY - 28, 40, YY ? HY.C.redUiText : DY, 960, "center"), LY(bY, 512, lY + 27, 30, GY, 960, "center")
          }
          const RY = aY + yY * MY / 2;
          if (null === tY) mY(RY);
          else {
            const QY = null === dY ? 0 : dY.tied - 1,
              bY = `YOUR RANK #${VY.format(tY)}${null===dY?"":` of ${VY.format(dY.total)}`}`;
            YY.font = "bold 36px 'Jetbrains Mono', monospace";
            const lY = Math.max(20, Math.min(36, Math.floor(34560 / YY.measureText(bY).width)));
            LY(bY, 512, RY - (QY > 0 ? 15 : 0), lY, AY, 960, "center"), QY > 0 && LY(`Tied with ${VY.format(QY)} other${1===QY?"":"s"}`, 512, RY + 24, 24, GY, 960, "center")
          }
          if (null === oY) return;
          const SY = XY + BY * MY / 2;
          if (wY) LY(`You're in the top ${lY.m}!`, 512, SY, 40, AY, 960, "center");
          else if (0 === hY.length) LY("You're not on this board yet", 512, SY, 34, GY, 960, "center");
          else
            for (const [lY, HY] of hY.entries()) TY(HY, OY[lY], XY + (lY + .5) * MY, lY % 2 === 0)
        }(YY, pY, ZY, qY.layoutHeight)
    }

    function xY(YY, QY) {
      return Array.isArray(YY) ? YY.slice(0, QY).filter((YY => YY && Number.isFinite(YY.rank) && Number.isFinite(YY.value))) : []
    }

    function KY(YY, QY) {
      const bY = [];
      let lY = !1;
      return YY.forEach(((HY, vY) => {
        if (null !== QY && HY.value === QY.value) return void bY.push(QY.rank);
        const qY = vY > 0 && HY.value === YY[vY - 1].value;
        qY || (lY = 0 === vY && 1 !== HY.rank), bY.push(qY && !lY ? bY[vY - 1] : HY.rank)
      })), bY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);