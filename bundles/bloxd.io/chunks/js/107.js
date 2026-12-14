export const id = 107;
export const ids = [107];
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
  },
  40873: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY
    });
    const lY = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  40878: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => RY,
      c: () => tY,
      f: () => NY
    });
    var lY = bY(40946),
      HY = bY(7360),
      vY = bY(1688),
      qY = bY(40885);
    const BY = 32;

    function VY(YY) {
      return Array.from(YY).length
    }

    function yY(YY) {
      const QY = [""];
      let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        lY = "";
      const HY = () => {
        QY.push(""), bY = 0, lY = ""
      };
      for (const vY of YY.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(vY)) HY();
        else if (/^\s+$/.test(vY)) lY += vY;
      else if (vY.length > 0) {
        const YY = Array.from(vY);
        bY > 0 && bY + lY.length + YY.length > BY && HY(), QY[QY.length - 1] += lY, bY += lY.length, lY = "";
        for (const lY of YY) bY >= BY && HY(), QY[QY.length - 1] += lY, bY++
      }
      return QY[QY.length - 1] += lY, QY
    }
    var pY = bY(40892);

    function ZY(YY, QY, bY) {
      const lY = "object" === typeof YY && null !== YY ? YY : {},
        HY = function(YY, QY, bY) {
          if (!Array.isArray(YY) || 0 === YY.length) return [];
          const lY = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const vY of (0, pY.g)(YY, pY.d.DEFAULT_FONT_SIZE, bY)) {
            if ("text" !== vY.kind) {
              lY[lY.length - 1].items.push({
                content: vY,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === vY.text.length) continue;
            const YY = lY[lY.length - 1].items.reduce(((YY, QY) => YY + ("text" === QY.content.kind ? VY(QY.content.text) : QY.chars)), 0);
            yY(vY.text, YY).forEach(((YY, QY) => {
              QY > 0 && lY.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), YY.length > 0 && lY[lY.length - 1].items.push({
                content: {
                  ...vY,
                  text: YY
                },
                chars: YY.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let HY = pY.d.VERTICAL_PADDING / 2;
          for (const vY of lY) {
            if (0 === vY.items.length) continue;
            const {
              width: YY,
              height: lY,
              sizes: qY
            } = (0, pY.e)(vY.items.map((YY => YY.content)), QY, bY);
            vY.items.forEach(((YY, QY) => {
              YY.size = qY[QY]
            })), vY.width = YY, vY.height = lY, vY.y = HY, HY += lY + pY.d.LINE_SPACING
          }
          return lY
        }(lY.content, QY, bY);
      let vY = 0,
        qY = pY.d.VERTICAL_PADDING,
        BY = 0;
      for (const VY of HY) {
        vY = Math.max(vY, VY.width + 2 * pY.d.HORIZONTAL_PADDING), qY += VY.height + pY.d.LINE_SPACING;
        for (const YY of VY.items) BY += YY.chars
      }
      const ZY = "string" === typeof lY.backgroundColor ? lY.backgroundColor : "#22283b";
      return {
        width: vY,
        height: qY,
        chars: BY,
        draw: (YY, QY) => {
          const lY = [];
          if (YY.fillStyle = ZY, YY.fillRect(0, 0, vY, qY), null === QY)
            for (const vY of HY) vY.items.length > 0 && (0, pY.l)(vY.items.map((YY => YY.content)), 0, vY.y, vY.height, YY, bY, lY);
          else {
            let vY = 0;
            for (const qY of HY)
              for (const HY of qY.items) {
                if (vY >= QY) break;
                const BY = "text" === HY.content.kind ? {
                  ...HY.content,
                  text: HY.content.text.substring(0, QY - vY)
                } : HY.content;
                (0, pY.j)(BY, HY.size.x, qY.y, qY.height, YY, bY, lY, HY.size.width), vY += HY.chars
              }
          }(0, pY.i)(lY, YY)
        }
      }
    }
    var fY = bY(40898),
      CY = bY(425);

    function oY(YY) {
      const QY = /(\d*\.?\d+)px/.exec(YY);
      return QY ? Number(QY[1]) : null
    }

    function FY(YY) {
      return YY.split(/[\s,]+/).pop()
    }
    let xY = !1;
    const KY = {
        debug: !1,
        align: "center",
        vAlign: "middle",
        fontSize: 14,
        fontWeight: "",
        fontStyle: "",
        fontVariant: "",
        font: "Arial",
        lineHeight: null,
        justify: !1,
        drawText: function(YY, QY, lY, HY, vY, qY) {
          if (vY <= 0 || qY <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: BY,
            fontVariant: VY,
            fontWeight: yY,
            fontSize: pY,
            font: ZY
          } = this, fY = [BY, VY, yY, `${pY}px`, ZY].filter(Boolean).join(" "), CY = [
            [yY, `${pY}px`, FY(ZY)].filter(Boolean).join(" "), `${pY}px sans-serif`
          ], KY = YY.font, eY = function(YY, QY, bY) {
            for (const lY of QY) {
              YY.font = lY;
              const QY = oY(YY.font),
                HY = FY(lY);
              if (null !== QY && Math.abs(QY - bY) <= .5 && YY.font.toLowerCase().includes(HY.toLowerCase())) return lY
            }
            return null
          }(YY, [fY, ...CY], pY);
          eY !== fY && function(YY, QY, lY) {
            xY || (xY = !0, Promise.resolve().then((() => bY(1644))).then((bY => {
              let {
                bD: HY
              } = bY;
              HY(new Error("A canvas didn't take canvasTxt's font"), {
                font: YY,
                kp: QY,
                drawnWith: null !== lY && void 0 !== lY ? lY : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(fY, KY, eY);
          const DY = oY(YY.font);
          if (null === eY && null !== DY && DY > 0) {
            const bY = pY / DY;
            YY.save();
            try {
              return YY.scale(bY, bY), {
                height: this.drawLines(YY, QY, lY / bY, HY / bY, vY / bY, qY / bY, DY).height * bY
              }
            } finally {
              YY.restore()
            }
          }
          return this.drawLines(YY, QY, lY, HY, vY, qY, pY)
        },
        drawLines: function(YY, QY, bY, lY, HY, vY, qY) {
          const BY = bY + HY,
            VY = lY + vY;
          let yY, pY = lY + vY / 2 + qY / 2;
          "right" === this.align ? (yY = BY, YY.textAlign = "right") : "left" === this.align ? (yY = bY, YY.textAlign = "left") : (yY = bY + HY / 2, YY.textAlign = "center");
          for (const CY of QY) {
            YY.measureText(CY).width >= HY && (QY = QY.replace(CY, ""))
          }
          QY = (0, CY.M)(QY);
          const ZY = [],
            fY = QY.split("\n"),
            oY = this.justify ? YY.measureText("\u200a").width : 0;
          fY.forEach((QY => {
            let bY = YY.measureText(QY).width;
            if (bY <= HY) ZY.push(QY);
            else {
              let lY = QY;
              const vY = HY;
              let qY, BY, VY;
              for (bY = YY.measureText(lY).width; bY > vY;) {
                for (qY = 0, BY = 0, VY = ""; BY < vY;) qY++, VY = lY.substr(0, qY), BY = YY.measureText(VY).width;
                qY--, VY = VY.substr(0, qY);
                const QY = qY;
                if (" " !== lY.substr(qY, 1)) {
                  for (;
                    " " !== lY.substr(qY, 1) && 0 !== qY;) qY--;
                  0 === qY && (qY = QY), VY = lY.substr(0, qY)
                }
                VY = this.justify ? this.justifyLine(YY, VY, oY, "\u200a", HY) : VY, lY = lY.substr(qY), bY = YY.measureText(lY).width, ZY.push(VY)
              }
              bY > 0 && ZY.push(lY)
            }
          }));
          const FY = this.lineHeight ? this.lineHeight : this.getTextHeight(YY, QY),
            xY = FY * (ZY.length - 1),
            KY = xY / 2;
          let eY = lY;
          "top" === this.vAlign ? pY = lY + qY : "bottom" === this.vAlign ? (pY = VY - xY, eY = VY) : (eY = lY + vY / 2, pY -= KY), ZY.forEach((QY => {
            QY = QY.trim(), YY.fillText(QY, yY, pY), pY += FY
          })), this.debug && (YY.lineWidth = 3, YY.strokeStyle = "#00909e", YY.strokeRect(bY, lY, HY, vY), YY.lineWidth = 2, YY.strokeStyle = "#f6d743", YY.beginPath(), YY.moveTo(yY, lY), YY.lineTo(yY, VY), YY.stroke(), YY.strokeStyle = "#ff6363", YY.beginPath(), YY.moveTo(bY, eY), YY.lineTo(BY, eY), YY.stroke());
          return {
            height: xY + FY
          }
        },
        getTextHeight: function(YY, QY) {
          const bY = YY.textBaseline;
          YY.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: lY
          } = YY.measureText(QY);
          return YY.textBaseline = bY, lY
        },
        justifyLine: function(YY, QY, bY, lY, HY) {
          const vY = QY.trim(),
            qY = YY.measureText(vY).width,
            BY = vY.split(/\s+/).length - 1,
            VY = Math.floor((HY - qY) / bY);
          if (BY <= 0 || VY <= 0) return vY;
          const yY = Math.floor(VY / BY);
          let pY = VY - BY * yY,
            ZY = [];
          for (let fY = 0; fY < yY; fY++) ZY.push(lY);
          ZY = ZY.join("");
          return vY.replace(/\s+/g, (YY => {
            const QY = pY > 0 ? ZY + lY : ZY;
            return pY--, YY + QY
          }))
        }
      },
      eY = 256,
      DY = 1024,
      GY = {
        width: 1,
        height: 7 / 8
      };
    var AY = bY(7366);
    const LY = {
      leaderboard: ""
    };
    var mY = bY(40951),
      PY = bY(40873);
    const rY = 2048,
      jY = 256,
      cY = 10,
      hY = 4,
      wY = 65536,
      dY = new TextDecoder;
    let gY = mY.o,
      zY = -1;
    const iY = new Map,
      uY = new Map;
    let OY = 0;
    const WY = new TextEncoder;

    function tY(YY, QY) {
      const bY = WY.encode(JSON.stringify(QY)),
        lY = new Uint8Array(bY.length + 1);
      return lY[0] = YY, lY.set(bY, 1), lY
    }
    const EY = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        GV: null,
        hideNameSeed: null
      },
      UY = [tY(PY.d.Nametag, EY), tY(PY.d.Nametag, {
        ...EY,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), tY(PY.d.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...lY.b.map(((YY, QY) => tY(PY.d.Board, {
        shared: {
          text: "Ag",
          textSize: QY
        },
        w: 0,
        h: 0
      })))];

    function NY(YY) {
      mY.j.load().then((() => {
        if (YY()) return;
        const QY = "undefined" === typeof document ? (0, qY.e)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var bY;
        QY && (bY = QY.canvas, UY.map((YY => RY(YY, bY))))
      }))
    }
    let IY = mY.s;

    function sY() {
      iY.clear(), uY.clear()
    }

    function nY(YY, QY) {
      const bY = YY.get(QY);
      return void 0 !== bY && (YY.delete(QY), YY.set(QY, bY)), bY
    }

    function MY(YY, QY, bY) {
      YY.set(QY, bY), YY.size > jY && YY.delete(YY.keys().next().value)
    }

    function aY(YY, QY, bY) {
      if (YY === PY.d.Nametag) {
        let YY = nY(iY, QY);
        return void 0 === YY && (YY = (0, fY.d)(JSON.parse(QY), bY, gY), MY(iY, QY, YY)), YY
      }
      if (YY === PY.d.MultilineText) {
        var HY;
        const YY = JSON.parse(QY),
          lY = JSON.stringify(null !== (HY = YY.box) && void 0 !== HY ? HY : null),
          vY = "number" === typeof YY.shown ? YY.shown : null;
        let qY = nY(uY, lY);
        void 0 === qY && (qY = ZY(YY.box, bY, gY), MY(uY, lY, qY));
        const BY = null === vY ? null : Math.min(Math.max(0, Math.floor(vY)), qY.chars),
          VY = qY;
        return {
          width: VY.width,
          height: VY.height,
          draw: YY => {
            VY.draw(YY, BY)
          }
        }
      }
      if (YY === PY.d.Board) return function(YY, QY) {
        var bY;
        if (!QY.canSeePlayerWrittenText) return null;
        const {
          shared: HY,
          w: vY = 0,
          h: qY = 0
        } = YY, BY = !vY;
        let VY;
        if (BY) {
          var yY, pY;
          VY = null !== (yY = null === HY || void 0 === HY || null === (pY = HY.text) || void 0 === pY ? void 0 : pY.toString()) && void 0 !== yY ? yY : ""
        } else {
          if ("string" !== typeof(null === HY || void 0 === HY ? void 0 : HY.text)) return null;
          VY = HY.text
        }
        if ("" === VY.trim()) return null;
        const ZY = null !== (bY = null === HY || void 0 === HY ? void 0 : HY.textSize) && void 0 !== bY ? bY : 0,
          fY = lY.b[ZY].ingameFontSize;
        let CY = GY,
          oY = eY;
        BY || (VY = (0, lY.n)(VY, ZY, vY, qY), CY = (0, lY.u)(vY, qY), oY = Math.min(eY, DY / Math.max(CY.width, CY.height)));
        const FY = Math.round(oY * CY.width),
          xY = Math.round(oY * CY.height),
          AY = oY / eY;
        return {
          width: FY,
          height: xY,
          draw: YY => {
            KY.fontSize = fY * AY, KY.fontWeight = "bold", KY.font = "'Jetbrains Mono', monospace", KY.drawText(YY, VY, 0, (-10 - 7 * ZY) * AY, FY, xY)
          }
        }
      }(JSON.parse(QY), gY);
      if (YY === PY.d.Leaderboard) return function(YY, QY, bY) {
        var lY;
        const HY = (0, AY.l)(YY.opts, LY),
          vY = (0, AY.g)(HY, bY),
          qY = {
            top: (0, AY.i)(HY, (0, AY.o)(YY.top)),
            around: null !== (lY = YY.around) && void 0 !== lY ? lY : null,
            showPlayerText: QY.canSeePlayerWrittenText,
            localPlayerDbId: QY.localPlayerDbId
          };
        return {
          width: vY.pixelWidth,
          height: vY.pixelHeight,
          draw: YY => {
            const {
              a: QY,
              d: bY
            } = YY.getTransform();
            (0, AY.c)(YY, Math.round(vY.pixelWidth * QY), Math.round(vY.pixelHeight * bY), vY, HY, qY)
          }
        }
      }(JSON.parse(QY), gY, rY);
      throw new Error(`unknown text plane kind ${YY}`)
    }

    function XY(YY, QY) {
      OY < cY && (OY++, console.warn(`[bloxd-wasm-client] ${YY}`, QY))
    }
    const TY = 2 ** Math.floor(Math.log2(rY));

    function RY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (YY.length < 2) return [0, 0];
        const VY = (0, qY.b)(QY);
        if (!VY) return [0, 0];
        const yY = IY();
        yY !== zY && (zY = yY, sY());
        const [pY] = YY, ZY = dY.decode(YY.subarray(1));
        pY !== PY.d.Board && pY !== PY.d.Leaderboard || (gY.boardDrawn(ZY, pY === PY.d.Leaderboard), gY.canSeePlayerWrittenText && gY.glyphsShown(ZY));
        const fY = pY === PY.d.Leaderboard && (0, vY.p)("boards") ? performance.now() : null;
        let CY;
        VY.save();
        try {
          CY = aY(pY, ZY, VY)
        } finally {
          VY.restore()
        }
        if (null === CY || !(CY.width > 0 && CY.height > 0)) return [0, 0];
        const oY = Math.min(1, rY / CY.width, rY / CY.height),
          FY = YY => lY ? function(YY) {
            const QY = 2 ** Math.ceil(Math.log2(YY));
            return Math.min(TY, QY - YY > YY - QY / 2 ? QY / 2 : QY)
          }(YY) : Math.min(rY, Math.ceil(YY * oY)),
          [xY, KY] = [FY(CY.width), FY(CY.height)];
        ! function(YY, QY, bY, lY, HY) {
          const vY = Math.max(YY.width, bY),
            qY = Math.max(YY.height, lY),
            BY = HY || vY * qY > Math.max(hY * bY * lY, wY),
            [VY, yY] = BY ? [bY, lY] : [vY, qY];
          VY === YY.width && yY === YY.height ? QY.clearRect(0, 0, VY, yY) : (YY.width = VY, YY.height = yY)
        }(QY, VY, xY, KY, bY), VY.save();
        try {
          const [YY, QY] = lY ? [xY / CY.width, KY / CY.height] : [oY, oY];
          1 === YY && 1 === QY || VY.scale(YY, QY), CY.draw(VY)
        } finally {
          VY.restore()
        }
        if (null !== fY) try {
          (0, HY.o)(ZY, xY, KY, performance.now() - fY)
        } catch (BY) {
          XY("could not count a leaderboard raster", BY)
        }
        return [xY, KY]
      } catch (BY) {
        XY("could not raster a text plane", BY);
        try {
          QY.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  40946: (YY, QY, bY) => {
    bY.d(QY, {
      D: () => KY,
      E: () => eY,
      H: () => AY,
      b: () => HY,
      c: () => oY,
      e: () => qY,
      f: () => FY,
      j: () => GY,
      n: () => fY,
      p: () => LY,
      q: () => vY,
      u: () => pY,
      w: () => ZY,
      z: () => DY
    });
    var lY = bY(2494);
    const HY = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function vY(YY) {
      return (0, lY.o)(YY.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function qY(YY, QY) {
      const {
        numLines: bY,
        charsPerLine: lY
      } = HY[QY];
      return mY(YY, bY, lY, !1)
    }
    const BY = 7 / 8,
      VY = .25,
      yY = 8;

    function pY(YY, QY) {
      return {
        width: Math.min(YY, yY) - 2 * VY,
        height: Math.min(QY, yY) - 2 * VY
      }
    }

    function ZY(YY, QY, bY) {
      const lY = pY(YY, QY),
        {
          numLines: vY,
          charsPerLine: qY
        } = HY[bY];
      return {
        numLines: Math.max(1, Math.floor(vY / BY * lY.height)),
        charsPerLine: Math.max(1, Math.floor(qY * lY.width))
      }
    }

    function fY(YY, QY, bY, lY) {
      const {
        numLines: HY,
        charsPerLine: vY
      } = ZY(bY, lY, QY);
      return mY(YY, HY, vY, !1)
    }
    const CY = Math.max(...HY.map(((YY, QY) => {
        const {
          numLines: bY,
          charsPerLine: lY
        } = ZY(yY, yY, QY);
        return bY * (3 * lY + 1)
      }))),
      oY = (Math.max(17e3, CY + 1e3), 32e3);

    function FY(YY) {
      return YY.slice(0, oY)
    }
    const xY = 512e3,
      KY = 64,
      eY = xY;

    function DY(YY) {
      const QY = Math.max(0, eY - YY);
      return Math.min(xY, QY)
    }

    function GY(YY, QY) {
      return YY.slice(0, DY(QY))
    }
    const AY = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      NV: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function LY(YY, QY) {
      const {
        numLines: bY,
        charsPerLine: lY
      } = AY[QY];
      return mY(YY, bY, lY, !1)
    }

    function mY(YY, QY, bY, lY, HY) {
      (HY || lY) && (YY = YY.slice(0, null !== HY && void 0 !== HY ? HY : QY * bY));
      const vY = YY.split("\n");
      if (vY.length > QY && vY.splice(QY, vY.length - QY), !lY)
        for (let qY = 0; qY < vY.length; qY++) {
          const YY = vY[qY];
          YY.length > bY && (vY[qY] = YY.substring(0, bY), vY.length < QY && vY.splice(qY + 1, 0, YY.substring(bY)))
        }
      return vY.join("\n")
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);