export const id = 107;
export const ids = [107];
export const modules = {
  7141: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      c: () => GT,
      d: () => mT,
      h: () => xT,
      l: () => WT,
      o: () => BT
    });
    var dT = NT(1706),
      yT = NT(7147);
    const rT = "skyblock_hub";

    function xT() {
      var TT;
      const wT = (0, dT.e)();
      return wT.gameNameWithVariation !== rT || null === wT.websocketUrl ? null : `${wT.websocketUrl} ${null!==(TT=wT.lobbyName)&&void 0!==TT?TT:""}`
    }
    const YT = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      GT = "other",
      oT = new Map;
    let VT = null,
      hT = new Map;

    function mT() {
      oT.clear(), VT = null
    }

    function WT(TT, wT, NT, dT) {
      var rT, mT;
      const WT = xT();
      if (null === WT) return;
      WT !== VT && (oT.clear(), VT = WT);
      const BT = (0, yT.j)(TT, {}),
        FT = "string" === typeof BT.opts ? BT.opts : null,
        RT = "string" === typeof BT.top ? BT.top : null,
        ST = JSON.stringify(null !== (rT = BT.around) && void 0 !== rT ? rT : null),
        AT = function(TT) {
          var wT;
          const NT = null === (wT = (0, yT.j)(TT, null)) || void 0 === wT ? void 0 : wT.leaderboard;
          return "string" === typeof NT ? NT : ""
        }(FT),
        DT = null !== (mT = YT.get(AT)) && void 0 !== mT ? mT : GT;
      let MT = hT.get(DT);
      void 0 === MT && (MT = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, hT.set(DT, MT)), MT.rasters++, MT.pixels += wT * NT, MT.ms += dT;
      const uT = oT.get(AT);
      void 0 === uT ? MT.first++ : uT.text === TT ? MT.same++ : uT.top !== RT ? MT.top++ : uT.around !== ST ? MT.around++ : MT.opts++, oT.set(AT, {
        text: TT,
        top: RT,
        around: ST
      })
    }

    function BT() {
      const TT = hT;
      return hT = new Map, TT
    }
  },
  7147: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => FT,
      h: () => BT,
      i: () => mT,
      j: () => VT,
      n: () => hT
    });
    var dT = NT(3777),
      yT = NT(433);
    const rT = 1024,
      xT = 1536,
      YT = 2 * dT.l + 1,
      GT = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      oT = 1.5;

    function VT(TT, wT, NT) {
      if ("string" !== typeof TT) return wT;
      try {
        const NT = JSON.parse(TT);
        return NT && "object" === typeof NT ? NT : wT
      } catch (dT) {
        return void 0 !== NT && console.error(`Couldn't parse ${NT}`, dT), wT
      }
    }

    function hT(TT) {
      return VT(TT, null, "a leaderboard's rows")
    }

    function mT(TT, wT) {
      var NT, dT;
      return null !== wT && void 0 !== wT ? wT : {
        status: null !== (NT = TT.status) && void 0 !== NT ? NT : "loading",
        entries: null !== (dT = TT.entries) && void 0 !== dT ? dT : []
      }
    }

    function WT(TT, wT) {
      return "number" === typeof TT && Number.isFinite(TT) && TT > 0 ? TT : wT
    }

    function BT(TT, wT) {
      const NT = WT(TT.size, 1);
      let dT = WT(TT.width, WT(2.5 * NT, 2.5)),
        yT = WT(TT.height, WT(3.75 * NT, 3.75));
      Number.isFinite(rT * yT / dT) && Number.isFinite(xT * dT / yT) || (dT = 2.5, yT = 3.75);
      const YT = yT / dT,
        GT = Math.max(1, Math.min(rT, wT / YT));
      return {
        width: dT,
        height: yT,
        layoutWidth: Math.max(rT, xT / YT),
        layoutHeight: Math.max(xT, rT * YT),
        pixelWidth: Math.round(GT),
        pixelHeight: Math.round(Math.max(1, Math.min(wT, GT * YT)))
      }
    }

    function FT(TT, wT, NT, xT, VT, hT) {
      TT.setTransform(1, 0, 0, 1, 0, 0), TT.fillStyle = yT.y.defaultNameTagBackground, TT.fillRect(0, 0, wT, NT), TT.scale(wT / xT.layoutWidth, NT / xT.layoutHeight), TT.translate((xT.layoutWidth - rT) / 2, 0),
        function(TT, wT, NT, rT) {
          var xT, VT, hT, mT;
          const {
            top: WT,
            around: BT,
            showPlayerText: FT,
            localPlayerDbId: AT
          } = NT, {
            whiteUiText: DT,
            grayUiText: MT,
            yellowUiText: uT
          } = yT.y;
          TT.textBaseline = "middle";
          const fT = function(wT, NT, dT, yT, rT, xT) {
              let YT = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              TT.font = `bold ${yT}px 'Jetbrains Mono', monospace`, TT.fillStyle = rT, TT.textAlign = YT;
              let GT = wT.replace(/[\r\n\t]/g, " ");
              if (TT.measureText(GT).width > xT) {
                for (; GT.length > 0 && TT.measureText(`${GT}\u2026`).width > xT;) GT = GT.slice(0, -1);
                GT += "\u2026"
              }
              TT.fillText(GT, NT, dT)
            },
            kT = wT => {
              TT.fillStyle = DT, TT.globalAlpha = .15, TT.fillRect(24, wT, 976, 2), TT.globalAlpha = 1
            },
            XT = null === AT ? null : (0, yT.tc)(AT),
            UT = TT => null !== XT && TT.playerHash === XT,
            lT = RT(WT.entries, dT.p),
            bT = "ready" === WT.status && lT.length > 0,
            gT = null === BT ? [] : RT(BT.entries, YT),
            eT = lT.some(UT),
            LT = null === BT ? null : function(TT) {
              const wT = TT;
              if (!wT || !Number.isFinite(wT.rank) || !Number.isFinite(wT.tied) || !Number.isFinite(wT.total)) return null;
              return wT
            }(BT.standing),
            ET = gT.find(UT),
            iT = lT.find(UT),
            cT = null === LT || void 0 === ET ? null : {
              value: ET.value,
              rank: LT.rank
            },
            KT = ST(lT, void 0 === iT || iT.value === (null === cT || void 0 === cT ? void 0 : cT.value) ? cT : null),
            jT = ST(gT, cT),
            PT = (TT, wT) => {
              const NT = TT.findIndex(UT);
              return NT >= 0 ? wT[NT] : null
            },
            qT = null !== (xT = null !== (VT = null === LT || void 0 === LT ? void 0 : LT.rank) && void 0 !== VT ? VT : PT(gT, jT)) && void 0 !== xT ? xT : PT(lT, KT);
          TT.font = "bold 34px 'Jetbrains Mono', monospace";
          const zT = [...bT ? KT : [], ...eT ? [] : jT],
            sT = Math.min(280, Math.max(0, ...zT.map((wT => TT.measureText(GT.format(wT)).width)))),
            aT = sT <= 80,
            pT = aT ? 80 : 32 + sT,
            nT = aT ? 148 : pT + 28,
            vT = 660 - nT;
          fT(`TOP ${dT.p}  /  ALL TIME`, 24, 52, 28, MT, 976), fT(FT ? String(null !== (hT = wT.title) && void 0 !== hT ? hT : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, DT, 976), fT("RANK", 32, 174, 28, MT, nT - 40), fT("PLAYER", nT, 174, 28, MT, vT), fT(FT ? String(null !== (mT = wT.scoreLabel) && void 0 !== mT ? mT : "Score").slice(0, 24) : "Score", 992, 174, 28, MT, 304, "right"), kT(202);
          const JT = (rT - 232) / (dT.p + oT + YT),
            OT = 208 + dT.p * JT,
            CT = OT + oT * JT,
            ZT = (wT, NT, dT, yT) => {
              const rT = UT(wT);
              TT.fillStyle = rT ? uT : DT, TT.globalAlpha = rT ? .15 : yT ? .035 : 0, TT.fillRect(24, dT - JT / 2 + 1, 976, JT - 2), TT.globalAlpha = 1;
              const xT = rT ? uT : DT;
              fT(GT.format(NT), pT, dT, 34, xT, aT ? 80 : sT, aT ? "center" : "right"), fT(FT ? String(wT.name).slice(0, 64) : "Player", nT, dT, 34, xT, vT);
              const YT = GT.format(wT.value);
              fT(TT.measureText(YT).width > 304 ? wT.value.toExponential(6) : YT, 992, dT, 34, xT, 304, "right")
            };
          if (bT)
            for (const [dT, yT] of lT.entries()) ZT(yT, KT[dT], 208 + (dT + .5) * JT, dT % 2 === 0);
          else {
            const TT = "error" === WT.status,
              wT = TT ? "Couldn't load leaderboard" : "ready" === WT.status ? "No scores yet" : "Loading leaderboard\u2026",
              NT = TT ? "Trying again shortly" : "ready" === WT.status ? "Be the first on the board!" : "Fetching the top players",
              dT = (208 + OT) / 2;
            fT(wT, 512, dT - 28, 40, TT ? yT.y.redUiText : DT, 960, "center"), fT(NT, 512, dT + 27, 30, MT, 960, "center")
          }
          const IT = OT + oT * JT / 2;
          if (null === qT) kT(IT);
          else {
            const wT = null === LT ? 0 : LT.tied - 1,
              NT = `YOUR RANK #${GT.format(qT)}${null===LT?"":` of ${GT.format(LT.total)}`}`;
            TT.font = "bold 36px 'Jetbrains Mono', monospace";
            const dT = Math.max(20, Math.min(36, Math.floor(34560 / TT.measureText(NT).width)));
            fT(NT, 512, IT - (wT > 0 ? 15 : 0), dT, uT, 960, "center"), wT > 0 && fT(`Tied with ${GT.format(wT)} other${1===wT?"":"s"}`, 512, IT + 24, 24, MT, 960, "center")
          }
          if (null === BT) return;
          const tT = CT + YT * JT / 2;
          if (eT) fT(`You're in the top ${dT.p}!`, 512, tT, 40, uT, 960, "center");
          else if (0 === gT.length) fT("You're not on this board yet", 512, tT, 34, MT, 960, "center");
          else
            for (const [dT, yT] of gT.entries()) ZT(yT, jT[dT], CT + (dT + .5) * JT, dT % 2 === 0)
        }(TT, VT, hT, xT.layoutHeight)
    }

    function RT(TT, wT) {
      return Array.isArray(TT) ? TT.slice(0, wT).filter((TT => TT && Number.isFinite(TT.rank) && Number.isFinite(TT.value))) : []
    }

    function ST(TT, wT) {
      const NT = [];
      let dT = !1;
      return TT.forEach(((yT, rT) => {
        if (null !== wT && yT.value === wT.value) return void NT.push(wT.rank);
        const xT = rT > 0 && yT.value === TT[rT - 1].value;
        xT || (dT = 0 === rT && 1 !== yT.rank), NT.push(xT && !dT ? NT[rT - 1] : yT.rank)
      })), NT
    }
  },
  39617: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT
    });
    const dT = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  39620: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => IT,
      i: () => qT,
      j: () => aT
    });
    var dT = NT(39686),
      yT = NT(7141),
      rT = NT(1608),
      xT = NT(39625);
    const YT = 32;

    function GT(TT) {
      return Array.from(TT).length
    }

    function oT(TT) {
      const wT = [""];
      let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        dT = "";
      const yT = () => {
        wT.push(""), NT = 0, dT = ""
      };
      for (const rT of TT.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(rT)) yT();
        else if (/^\s+$/.test(rT)) dT += rT;
      else if (rT.length > 0) {
        const TT = Array.from(rT);
        NT > 0 && NT + dT.length + TT.length > YT && yT(), wT[wT.length - 1] += dT, NT += dT.length, dT = "";
        for (const dT of TT) NT >= YT && yT(), wT[wT.length - 1] += dT, NT++
      }
      return wT[wT.length - 1] += dT, wT
    }
    var VT = NT(39632);

    function hT(TT, wT, NT) {
      const dT = "object" === typeof TT && null !== TT ? TT : {},
        yT = function(TT, wT, NT) {
          if (!Array.isArray(TT) || 0 === TT.length) return [];
          const dT = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const rT of (0, VT.i)(TT, VT.d.DEFAULT_FONT_SIZE, NT)) {
            if ("text" !== rT.kind) {
              dT[dT.length - 1].items.push({
                content: rT,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === rT.text.length) continue;
            const TT = dT[dT.length - 1].items.reduce(((TT, wT) => TT + ("text" === wT.content.kind ? GT(wT.content.text) : wT.chars)), 0);
            oT(rT.text, TT).forEach(((TT, wT) => {
              wT > 0 && dT.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), TT.length > 0 && dT[dT.length - 1].items.push({
                content: {
                  ...rT,
                  text: TT
                },
                chars: TT.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let yT = VT.d.VERTICAL_PADDING / 2;
          for (const rT of dT) {
            if (0 === rT.items.length) continue;
            const {
              width: TT,
              height: dT,
              sizes: xT
            } = (0, VT.e)(rT.items.map((TT => TT.content)), wT, NT);
            rT.items.forEach(((TT, wT) => {
              TT.size = xT[wT]
            })), rT.width = TT, rT.height = dT, rT.y = yT, yT += dT + VT.d.LINE_SPACING
          }
          return dT
        }(dT.content, wT, NT);
      let rT = 0,
        xT = VT.d.VERTICAL_PADDING,
        YT = 0;
      for (const GT of yT) {
        rT = Math.max(rT, GT.width + 2 * VT.d.HORIZONTAL_PADDING), xT += GT.height + VT.d.LINE_SPACING;
        for (const TT of GT.items) YT += TT.chars
      }
      const hT = "string" === typeof dT.backgroundColor ? dT.backgroundColor : "#22283b";
      return {
        width: rT,
        height: xT,
        chars: YT,
        draw: (TT, wT) => {
          const dT = [];
          if (TT.fillStyle = hT, TT.fillRect(0, 0, rT, xT), null === wT)
            for (const rT of yT) rT.items.length > 0 && (0, VT.r)(rT.items.map((TT => TT.content)), 0, rT.y, rT.height, TT, NT, dT);
          else {
            let rT = 0;
            for (const xT of yT)
              for (const yT of xT.items) {
                if (rT >= wT) break;
                const YT = "text" === yT.content.kind ? {
                  ...yT.content,
                  text: yT.content.text.substring(0, wT - rT)
                } : yT.content;
                (0, VT.o)(YT, yT.size.x, xT.y, xT.height, TT, NT, dT, yT.size.width), rT += yT.chars
              }
          }(0, VT.l)(dT, TT)
        }
      }
    }
    var mT = NT(39638),
      WT = NT(414);

    function BT(TT) {
      const wT = /(\d*\.?\d+)px/.exec(TT);
      return wT ? Number(wT[1]) : null
    }

    function FT(TT) {
      return TT.split(/[\s,]+/).pop()
    }
    let RT = !1;
    const ST = {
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
        drawText: function(TT, wT, dT, yT, rT, xT) {
          if (rT <= 0 || xT <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: YT,
            fontVariant: GT,
            fontWeight: oT,
            fontSize: VT,
            font: hT
          } = this, mT = [YT, GT, oT, `${VT}px`, hT].filter(Boolean).join(" "), WT = [
            [oT, `${VT}px`, FT(hT)].filter(Boolean).join(" "), `${VT}px sans-serif`
          ], ST = TT.font, AT = function(TT, wT, NT) {
            for (const dT of wT) {
              TT.font = dT;
              const wT = BT(TT.font),
                yT = FT(dT);
              if (null !== wT && Math.abs(wT - NT) <= .5 && TT.font.toLowerCase().includes(yT.toLowerCase())) return dT
            }
            return null
          }(TT, [mT, ...WT], VT);
          AT !== mT && function(TT, wT, dT) {
            RT || (RT = !0, Promise.resolve().then((() => NT(1561))).then((NT => {
              let {
                qD: yT
              } = NT;
              yT(new Error("A canvas didn't take canvasTxt's font"), {
                font: TT,
                gh: wT,
                drawnWith: null !== dT && void 0 !== dT ? dT : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(mT, ST, AT);
          const DT = BT(TT.font);
          if (null === AT && null !== DT && DT > 0) {
            const NT = VT / DT;
            TT.save();
            try {
              return TT.scale(NT, NT), {
                height: this.drawLines(TT, wT, dT / NT, yT / NT, rT / NT, xT / NT, DT).height * NT
              }
            } finally {
              TT.restore()
            }
          }
          return this.drawLines(TT, wT, dT, yT, rT, xT, VT)
        },
        drawLines: function(TT, wT, NT, dT, yT, rT, xT) {
          const YT = NT + yT,
            GT = dT + rT;
          let oT, VT = dT + rT / 2 + xT / 2;
          "right" === this.align ? (oT = YT, TT.textAlign = "right") : "left" === this.align ? (oT = NT, TT.textAlign = "left") : (oT = NT + yT / 2, TT.textAlign = "center");
          for (const WT of wT) {
            TT.measureText(WT).width >= yT && (wT = wT.replace(WT, ""))
          }
          wT = (0, WT.I)(wT);
          const hT = [],
            mT = wT.split("\n"),
            BT = this.justify ? TT.measureText("\u200a").width : 0;
          mT.forEach((wT => {
            let NT = TT.measureText(wT).width;
            if (NT <= yT) hT.push(wT);
            else {
              let dT = wT;
              const rT = yT;
              let xT, YT, GT;
              for (NT = TT.measureText(dT).width; NT > rT;) {
                for (xT = 0, YT = 0, GT = ""; YT < rT;) xT++, GT = dT.substr(0, xT), YT = TT.measureText(GT).width;
                xT--, GT = GT.substr(0, xT);
                const wT = xT;
                if (" " !== dT.substr(xT, 1)) {
                  for (;
                    " " !== dT.substr(xT, 1) && 0 !== xT;) xT--;
                  0 === xT && (xT = wT), GT = dT.substr(0, xT)
                }
                GT = this.justify ? this.justifyLine(TT, GT, BT, "\u200a", yT) : GT, dT = dT.substr(xT), NT = TT.measureText(dT).width, hT.push(GT)
              }
              NT > 0 && hT.push(dT)
            }
          }));
          const FT = this.lineHeight ? this.lineHeight : this.getTextHeight(TT, wT),
            RT = FT * (hT.length - 1),
            ST = RT / 2;
          let AT = dT;
          "top" === this.vAlign ? VT = dT + xT : "bottom" === this.vAlign ? (VT = GT - RT, AT = GT) : (AT = dT + rT / 2, VT -= ST), hT.forEach((wT => {
            wT = wT.trim(), TT.fillText(wT, oT, VT), VT += FT
          })), this.debug && (TT.lineWidth = 3, TT.strokeStyle = "#00909e", TT.strokeRect(NT, dT, yT, rT), TT.lineWidth = 2, TT.strokeStyle = "#f6d743", TT.beginPath(), TT.moveTo(oT, dT), TT.lineTo(oT, GT), TT.stroke(), TT.strokeStyle = "#ff6363", TT.beginPath(), TT.moveTo(NT, AT), TT.lineTo(YT, AT), TT.stroke());
          return {
            height: RT + FT
          }
        },
        getTextHeight: function(TT, wT) {
          const NT = TT.textBaseline;
          TT.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: dT
          } = TT.measureText(wT);
          return TT.textBaseline = NT, dT
        },
        justifyLine: function(TT, wT, NT, dT, yT) {
          const rT = wT.trim(),
            xT = TT.measureText(rT).width,
            YT = rT.split(/\s+/).length - 1,
            GT = Math.floor((yT - xT) / NT);
          if (YT <= 0 || GT <= 0) return rT;
          const oT = Math.floor(GT / YT);
          let VT = GT - YT * oT,
            hT = [];
          for (let mT = 0; mT < oT; mT++) hT.push(dT);
          hT = hT.join("");
          return rT.replace(/\s+/g, (TT => {
            const wT = VT > 0 ? hT + dT : hT;
            return VT--, TT + wT
          }))
        }
      },
      AT = 256,
      DT = 1024,
      MT = {
        width: 1,
        height: 7 / 8
      };
    var uT = NT(7147);
    const fT = {
      leaderboard: ""
    };
    var kT = NT(39695),
      XT = NT(39617);
    const UT = 2048,
      lT = 256,
      bT = 10,
      gT = 4,
      eT = 65536,
      LT = new TextDecoder;
    let ET = kT.p,
      iT = -1;
    const cT = new Map,
      KT = new Map;
    let jT = 0;
    const PT = new TextEncoder;

    function qT(TT, wT) {
      const NT = PT.encode(JSON.stringify(wT)),
        dT = new Uint8Array(NT.length + 1);
      return dT[0] = TT, dT.set(NT, 1), dT
    }
    const zT = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        gx: null,
        hideNameSeed: null
      },
      sT = [qT(XT.d.Nametag, zT), qT(XT.d.Nametag, {
        ...zT,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), qT(XT.d.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...dT.c.map(((TT, wT) => qT(XT.d.Board, {
        shared: {
          text: "Ag",
          textSize: wT
        },
        w: 0,
        h: 0
      })))];

    function aT(TT) {
      kT.i.load().then((() => {
        if (TT()) return;
        const wT = "undefined" === typeof document ? (0, xT.c)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var NT;
        wT && (NT = wT.canvas, sT.map((TT => IT(TT, NT))))
      }))
    }
    let pT = kT.s;

    function nT() {
      cT.clear(), KT.clear()
    }

    function vT(TT, wT) {
      const NT = TT.get(wT);
      return void 0 !== NT && (TT.delete(wT), TT.set(wT, NT)), NT
    }

    function JT(TT, wT, NT) {
      TT.set(wT, NT), TT.size > lT && TT.delete(TT.keys().next().value)
    }

    function OT(TT, wT, NT) {
      if (TT === XT.d.Nametag) {
        let TT = vT(cT, wT);
        return void 0 === TT && (TT = (0, mT.b)(JSON.parse(wT), NT, ET), JT(cT, wT, TT)), TT
      }
      if (TT === XT.d.MultilineText) {
        var yT;
        const TT = JSON.parse(wT),
          dT = JSON.stringify(null !== (yT = TT.box) && void 0 !== yT ? yT : null),
          rT = "number" === typeof TT.shown ? TT.shown : null;
        let xT = vT(KT, dT);
        void 0 === xT && (xT = hT(TT.box, NT, ET), JT(KT, dT, xT));
        const YT = null === rT ? null : Math.min(Math.max(0, Math.floor(rT)), xT.chars),
          GT = xT;
        return {
          width: GT.width,
          height: GT.height,
          draw: TT => {
            GT.draw(TT, YT)
          }
        }
      }
      if (TT === XT.d.Board) return function(TT, wT) {
        var NT;
        if (!wT.canSeePlayerWrittenText) return null;
        const {
          shared: yT,
          w: rT = 0,
          h: xT = 0
        } = TT, YT = !rT;
        let GT;
        if (YT) {
          var oT, VT;
          GT = null !== (oT = null === yT || void 0 === yT || null === (VT = yT.text) || void 0 === VT ? void 0 : VT.toString()) && void 0 !== oT ? oT : ""
        } else {
          if ("string" !== typeof(null === yT || void 0 === yT ? void 0 : yT.text)) return null;
          GT = yT.text
        }
        if ("" === GT.trim()) return null;
        const hT = null !== (NT = null === yT || void 0 === yT ? void 0 : yT.textSize) && void 0 !== NT ? NT : 0,
          mT = dT.c[hT].ingameFontSize;
        let WT = MT,
          BT = AT;
        YT || (GT = (0, dT.o)(GT, hT, rT, xT), WT = (0, dT.w)(rT, xT), BT = Math.min(AT, DT / Math.max(WT.width, WT.height)));
        const FT = Math.round(BT * WT.width),
          RT = Math.round(BT * WT.height),
          uT = BT / AT;
        return {
          width: FT,
          height: RT,
          draw: TT => {
            ST.fontSize = mT * uT, ST.fontWeight = "bold", ST.font = "'Jetbrains Mono', monospace", ST.drawText(TT, GT, 0, (-10 - 7 * hT) * uT, FT, RT)
          }
        }
      }(JSON.parse(wT), ET);
      if (TT === XT.d.Leaderboard) return function(TT, wT, NT) {
        var dT;
        const yT = (0, uT.j)(TT.opts, fT),
          rT = (0, uT.h)(yT, NT),
          xT = {
            top: (0, uT.i)(yT, (0, uT.n)(TT.top)),
            around: null !== (dT = TT.around) && void 0 !== dT ? dT : null,
            showPlayerText: wT.canSeePlayerWrittenText,
            localPlayerDbId: wT.localPlayerDbId
          };
        return {
          width: rT.pixelWidth,
          height: rT.pixelHeight,
          draw: TT => {
            const {
              a: wT,
              d: NT
            } = TT.getTransform();
            (0, uT.d)(TT, Math.round(rT.pixelWidth * wT), Math.round(rT.pixelHeight * NT), rT, yT, xT)
          }
        }
      }(JSON.parse(wT), ET, UT);
      throw new Error(`unknown text plane kind ${TT}`)
    }

    function CT(TT, wT) {
      jT < bT && (jT++, console.warn(`[bloxd-wasm-client] ${TT}`, wT))
    }
    const ZT = 2 ** Math.floor(Math.log2(UT));

    function IT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (TT.length < 2) return [0, 0];
        const GT = (0, xT.b)(wT);
        if (!GT) return [0, 0];
        const oT = pT();
        oT !== iT && (iT = oT, nT());
        const [VT] = TT, hT = LT.decode(TT.subarray(1));
        VT !== XT.d.Board && VT !== XT.d.Leaderboard || (ET.boardDrawn(hT, VT === XT.d.Leaderboard), ET.canSeePlayerWrittenText && ET.glyphsShown(hT));
        const mT = VT === XT.d.Leaderboard && (0, rT.o)("boards") ? performance.now() : null;
        let WT;
        GT.save();
        try {
          WT = OT(VT, hT, GT)
        } finally {
          GT.restore()
        }
        if (null === WT || !(WT.width > 0 && WT.height > 0)) return [0, 0];
        const BT = Math.min(1, UT / WT.width, UT / WT.height),
          FT = TT => dT ? function(TT) {
            const wT = 2 ** Math.ceil(Math.log2(TT));
            return Math.min(ZT, wT - TT > TT - wT / 2 ? wT / 2 : wT)
          }(TT) : Math.min(UT, Math.ceil(TT * BT)),
          [RT, ST] = [FT(WT.width), FT(WT.height)];
        ! function(TT, wT, NT, dT, yT) {
          const rT = Math.max(TT.width, NT),
            xT = Math.max(TT.height, dT),
            YT = yT || rT * xT > Math.max(gT * NT * dT, eT),
            [GT, oT] = YT ? [NT, dT] : [rT, xT];
          GT === TT.width && oT === TT.height ? wT.clearRect(0, 0, GT, oT) : (TT.width = GT, TT.height = oT)
        }(wT, GT, RT, ST, NT), GT.save();
        try {
          const [TT, wT] = dT ? [RT / WT.width, ST / WT.height] : [BT, BT];
          1 === TT && 1 === wT || GT.scale(TT, wT), WT.draw(GT)
        } finally {
          GT.restore()
        }
        if (null !== mT) try {
          (0, yT.l)(hT, RT, ST, performance.now() - mT)
        } catch (YT) {
          CT("could not count a leaderboard raster", YT)
        }
        return [RT, ST]
      } catch (YT) {
        CT("could not raster a text plane", YT);
        try {
          wT.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  39686: (TT, wT, NT) => {
    NT.d(wT, {
      D: () => ST,
      H: () => AT,
      I: () => uT,
      c: () => yT,
      f: () => BT,
      j: () => xT,
      l: () => FT,
      n: () => MT,
      o: () => mT,
      r: () => fT,
      u: () => rT,
      w: () => VT,
      y: () => hT,
      z: () => DT
    });
    var dT = NT(2443);
    const yT = [{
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

    function rT(TT) {
      return (0, dT.v)(TT.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function xT(TT, wT) {
      const {
        numLines: NT,
        charsPerLine: dT
      } = yT[wT];
      return kT(TT, NT, dT, !1)
    }
    const YT = 7 / 8,
      GT = .25,
      oT = 8;

    function VT(TT, wT) {
      return {
        width: Math.min(TT, oT) - 2 * GT,
        height: Math.min(wT, oT) - 2 * GT
      }
    }

    function hT(TT, wT, NT) {
      const dT = VT(TT, wT),
        {
          numLines: rT,
          charsPerLine: xT
        } = yT[NT];
      return {
        numLines: Math.max(1, Math.floor(rT / YT * dT.height)),
        charsPerLine: Math.max(1, Math.floor(xT * dT.width))
      }
    }

    function mT(TT, wT, NT, dT) {
      const {
        numLines: yT,
        charsPerLine: rT
      } = hT(NT, dT, wT);
      return kT(TT, yT, rT, !1)
    }
    const WT = Math.max(...yT.map(((TT, wT) => {
        const {
          numLines: NT,
          charsPerLine: dT
        } = hT(oT, oT, wT);
        return NT * (3 * dT + 1)
      }))),
      BT = (Math.max(17e3, WT + 1e3), 32e3);

    function FT(TT) {
      return TT.slice(0, BT)
    }
    const RT = 512e3,
      ST = 64,
      AT = RT;

    function DT(TT) {
      const wT = Math.max(0, AT - TT);
      return Math.min(RT, wT)
    }

    function MT(TT, wT) {
      return TT.slice(0, DT(wT))
    }
    const uT = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      YY: {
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

    function fT(TT, wT) {
      const {
        numLines: NT,
        charsPerLine: dT
      } = uT[wT];
      return kT(TT, NT, dT, !1)
    }

    function kT(TT, wT, NT, dT, yT) {
      (yT || dT) && (TT = TT.slice(0, null !== yT && void 0 !== yT ? yT : wT * NT));
      const rT = TT.split("\n");
      if (rT.length > wT && rT.splice(wT, rT.length - wT), !dT)
        for (let xT = 0; xT < rT.length; xT++) {
          const TT = rT[xT];
          TT.length > NT && (rT[xT] = TT.substring(0, NT), rT.length < wT && rT.splice(xT + 1, 0, TT.substring(NT)))
        }
      return rT.join("\n")
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);