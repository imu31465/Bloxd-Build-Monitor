export const id = 115;
export const ids = [115];
export const modules = {
  7734: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      e: () => wI,
      f: () => kI,
      i: () => EI,
      m: () => eI,
      p: () => PI
    });
    var pI = iI(1829),
      rI = iI(7736);
    const mI = "skyblock_hub";

    function EI() {
      var II;
      const JI = (0, pI.c)();
      return JI.gameNameWithVariation !== mI || null === JI.websocketUrl ? null : `${JI.websocketUrl} ${null!==(II=JI.lobbyName)&&void 0!==II?II:""}`
    }
    const gI = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      wI = "other",
      MI = new Map;
    let uI = null,
      xI = new Map;

    function kI() {
      MI.clear(), uI = null
    }

    function eI(II, JI, iI, pI) {
      var mI, kI;
      const eI = EI();
      if (null === eI) return;
      eI !== uI && (MI.clear(), uI = eI);
      const PI = (0, rI.k)(II, {}),
        DI = "string" === typeof PI.opts ? PI.opts : null,
        LI = "string" === typeof PI.top ? PI.top : null,
        XI = JSON.stringify(null !== (mI = PI.around) && void 0 !== mI ? mI : null),
        HI = function(II) {
          var JI;
          const iI = null === (JI = (0, rI.k)(II, null)) || void 0 === JI ? void 0 : JI.leaderboard;
          return "string" === typeof iI ? iI : ""
        }(DI),
        qI = null !== (kI = gI.get(HI)) && void 0 !== kI ? kI : wI;
      let hI = xI.get(qI);
      void 0 === hI && (hI = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, xI.set(qI, hI)), hI.rasters++, hI.pixels += JI * iI, hI.ms += pI;
      const ZI = MI.get(HI);
      void 0 === ZI ? hI.first++ : ZI.text === II ? hI.same++ : ZI.top !== LI ? hI.top++ : ZI.around !== XI ? hI.around++ : hI.opts++, MI.set(HI, {
        text: II,
        top: LI,
        around: XI
      })
    }

    function PI() {
      const II = xI;
      return xI = new Map, II
    }
  },
  7736: (II, JI, iI) => {
    iI.d(JI, {
      b: () => DI,
      e: () => PI,
      h: () => kI,
      k: () => uI,
      o: () => xI
    });
    var pI = iI(4034),
      rI = iI(468);
    const mI = 1024,
      EI = 1536,
      gI = 2 * pI.n + 1,
      wI = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      MI = 1.5;

    function uI(II, JI, iI) {
      if ("string" !== typeof II) return JI;
      try {
        const iI = JSON.parse(II);
        return iI && "object" === typeof iI ? iI : JI
      } catch (pI) {
        return void 0 !== iI && console.error(`Couldn't parse ${iI}`, pI), JI
      }
    }

    function xI(II) {
      return uI(II, null, "a leaderboard's rows")
    }

    function kI(II, JI) {
      var iI, pI;
      return null !== JI && void 0 !== JI ? JI : {
        status: null !== (iI = II.status) && void 0 !== iI ? iI : "loading",
        entries: null !== (pI = II.entries) && void 0 !== pI ? pI : []
      }
    }

    function eI(II, JI) {
      return "number" === typeof II && Number.isFinite(II) && II > 0 ? II : JI
    }

    function PI(II, JI) {
      const iI = eI(II.size, 1);
      let pI = eI(II.width, eI(2.5 * iI, 2.5)),
        rI = eI(II.height, eI(3.75 * iI, 3.75));
      Number.isFinite(mI * rI / pI) && Number.isFinite(EI * pI / rI) || (pI = 2.5, rI = 3.75);
      const gI = rI / pI,
        wI = Math.max(1, Math.min(mI, JI / gI));
      return {
        width: pI,
        height: rI,
        layoutWidth: Math.max(mI, EI / gI),
        layoutHeight: Math.max(EI, mI * gI),
        pixelWidth: Math.round(wI),
        pixelHeight: Math.round(Math.max(1, Math.min(JI, wI * gI)))
      }
    }

    function DI(II, JI, iI, EI, uI, xI) {
      II.setTransform(1, 0, 0, 1, 0, 0), II.fillStyle = rI.D.defaultNameTagBackground, II.fillRect(0, 0, JI, iI), II.scale(JI / EI.layoutWidth, iI / EI.layoutHeight), II.translate((EI.layoutWidth - mI) / 2, 0),
        function(II, JI, iI, mI) {
          var EI, uI, xI, kI;
          const {
            top: eI,
            around: PI,
            showPlayerText: DI,
            localPlayerDbId: HI
          } = iI, {
            whiteUiText: qI,
            grayUiText: hI,
            yellowUiText: ZI
          } = rI.D;
          II.textBaseline = "middle";
          const KI = function(JI, iI, pI, rI, mI, EI) {
              let gI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              II.font = `bold ${rI}px 'Jetbrains Mono', monospace`, II.fillStyle = mI, II.textAlign = gI;
              let wI = JI.replace(/[\r\n\t]/g, " ");
              if (II.measureText(wI).width > EI) {
                for (; wI.length > 0 && II.measureText(`${wI}\u2026`).width > EI;) wI = wI.slice(0, -1);
                wI += "\u2026"
              }
              II.fillText(wI, iI, pI)
            },
            yI = JI => {
              II.fillStyle = qI, II.globalAlpha = .15, II.fillRect(24, JI, 976, 2), II.globalAlpha = 1
            },
            cI = null === HI ? null : (0, rI.zc)(HI),
            nI = II => null !== cI && II.playerHash === cI,
            CI = LI(eI.entries, pI.o),
            FI = "ready" === eI.status && CI.length > 0,
            NI = null === PI ? [] : LI(PI.entries, gI),
            AI = CI.some(nI),
            VI = null === PI ? null : function(II) {
              const JI = II;
              if (!JI || !Number.isFinite(JI.rank) || !Number.isFinite(JI.tied) || !Number.isFinite(JI.total)) return null;
              return JI
            }(PI.standing),
            bI = NI.find(nI),
            WI = CI.find(nI),
            GI = null === VI || void 0 === bI ? null : {
              value: bI.value,
              rank: VI.rank
            },
            jI = XI(CI, void 0 === WI || WI.value === (null === GI || void 0 === GI ? void 0 : GI.value) ? GI : null),
            oI = XI(NI, GI),
            fI = (II, JI) => {
              const iI = II.findIndex(nI);
              return iI >= 0 ? JI[iI] : null
            },
            sI = null !== (EI = null !== (uI = null === VI || void 0 === VI ? void 0 : VI.rank) && void 0 !== uI ? uI : fI(NI, oI)) && void 0 !== EI ? EI : fI(CI, jI);
          II.font = "bold 34px 'Jetbrains Mono', monospace";
          const tI = [...FI ? jI : [], ...AI ? [] : oI],
            SI = Math.min(280, Math.max(0, ...tI.map((JI => II.measureText(wI.format(JI)).width)))),
            TI = SI <= 80,
            dI = TI ? 80 : 32 + SI,
            aI = TI ? 148 : dI + 28,
            OI = 660 - aI;
          KI(`TOP ${pI.o}  /  ALL TIME`, 24, 52, 28, hI, 976), KI(DI ? String(null !== (xI = JI.title) && void 0 !== xI ? xI : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, qI, 976), KI("RANK", 32, 174, 28, hI, aI - 40), KI("PLAYER", aI, 174, 28, hI, OI), KI(DI ? String(null !== (kI = JI.scoreLabel) && void 0 !== kI ? kI : "Score").slice(0, 24) : "Score", 992, 174, 28, hI, 304, "right"), yI(202);
          const YI = (mI - 232) / (pI.o + MI + gI),
            RI = 208 + pI.o * YI,
            QI = RI + MI * YI,
            UI = (JI, iI, pI, rI) => {
              const mI = nI(JI);
              II.fillStyle = mI ? ZI : qI, II.globalAlpha = mI ? .15 : rI ? .035 : 0, II.fillRect(24, pI - YI / 2 + 1, 976, YI - 2), II.globalAlpha = 1;
              const EI = mI ? ZI : qI;
              KI(wI.format(iI), dI, pI, 34, EI, TI ? 80 : SI, TI ? "center" : "right"), KI(DI ? String(JI.name).slice(0, 64) : "Player", aI, pI, 34, EI, OI);
              const gI = wI.format(JI.value);
              KI(II.measureText(gI).width > 304 ? JI.value.toExponential(6) : gI, 992, pI, 34, EI, 304, "right")
            };
          if (FI)
            for (const [pI, rI] of CI.entries()) UI(rI, jI[pI], 208 + (pI + .5) * YI, pI % 2 === 0);
          else {
            const II = "error" === eI.status,
              JI = II ? "Couldn't load leaderboard" : "ready" === eI.status ? "No scores yet" : "Loading leaderboard\u2026",
              iI = II ? "Trying again shortly" : "ready" === eI.status ? "Be the first on the board!" : "Fetching the top players",
              pI = (208 + RI) / 2;
            KI(JI, 512, pI - 28, 40, II ? rI.D.redUiText : qI, 960, "center"), KI(iI, 512, pI + 27, 30, hI, 960, "center")
          }
          const lI = RI + MI * YI / 2;
          if (null === sI) yI(lI);
          else {
            const JI = null === VI ? 0 : VI.tied - 1,
              iI = `YOUR RANK #${wI.format(sI)}${null===VI?"":` of ${wI.format(VI.total)}`}`;
            II.font = "bold 36px 'Jetbrains Mono', monospace";
            const pI = Math.max(20, Math.min(36, Math.floor(34560 / II.measureText(iI).width)));
            KI(iI, 512, lI - (JI > 0 ? 15 : 0), pI, ZI, 960, "center"), JI > 0 && KI(`Tied with ${wI.format(JI)} other${1===JI?"":"s"}`, 512, lI + 24, 24, hI, 960, "center")
          }
          if (null === PI) return;
          const vI = QI + gI * YI / 2;
          if (AI) KI(`You're in the top ${pI.o}!`, 512, vI, 40, ZI, 960, "center");
          else if (0 === NI.length) KI("You're not on this board yet", 512, vI, 34, hI, 960, "center");
          else
            for (const [pI, rI] of NI.entries()) UI(rI, oI[pI], QI + (pI + .5) * YI, pI % 2 === 0)
        }(II, uI, xI, EI.layoutHeight)
    }

    function LI(II, JI) {
      return Array.isArray(II) ? II.slice(0, JI).filter((II => II && Number.isFinite(II.rank) && Number.isFinite(II.value))) : []
    }

    function XI(II, JI) {
      const iI = [];
      let pI = !1;
      return II.forEach(((rI, mI) => {
        if (null !== JI && rI.value === JI.value) return void iI.push(JI.rank);
        const EI = mI > 0 && rI.value === II[mI - 1].value;
        EI || (pI = 0 === mI && 1 !== rI.rank), iI.push(EI && !pI ? iI[mI - 1] : rI.rank)
      })), iI
    }
  },
  41634: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  41638: (II, JI, iI) => {
    iI.d(JI, {
      d: () => lI,
      e: () => sI,
      f: () => TI
    });
    var pI = iI(41729),
      rI = iI(7734),
      mI = iI(1746),
      EI = iI(41645);
    const gI = 32;

    function wI(II) {
      return Array.from(II).length
    }

    function MI(II) {
      const JI = [""];
      let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        pI = "";
      const rI = () => {
        JI.push(""), iI = 0, pI = ""
      };
      for (const mI of II.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(mI)) rI();
        else if (/^\s+$/.test(mI)) pI += mI;
      else if (mI.length > 0) {
        const II = Array.from(mI);
        iI > 0 && iI + pI.length + II.length > gI && rI(), JI[JI.length - 1] += pI, iI += pI.length, pI = "";
        for (const pI of II) iI >= gI && rI(), JI[JI.length - 1] += pI, iI++
      }
      return JI[JI.length - 1] += pI, JI
    }
    var uI = iI(41649);

    function xI(II, JI, iI) {
      const pI = "object" === typeof II && null !== II ? II : {},
        rI = function(II, JI, iI) {
          if (!Array.isArray(II) || 0 === II.length) return [];
          const pI = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const mI of (0, uI.e)(II, uI.b.DEFAULT_FONT_SIZE, iI)) {
            if ("text" !== mI.kind) {
              pI[pI.length - 1].items.push({
                content: mI,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === mI.text.length) continue;
            const II = pI[pI.length - 1].items.reduce(((II, JI) => II + ("text" === JI.content.kind ? wI(JI.content.text) : JI.chars)), 0);
            MI(mI.text, II).forEach(((II, JI) => {
              JI > 0 && pI.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), II.length > 0 && pI[pI.length - 1].items.push({
                content: {
                  ...mI,
                  text: II
                },
                chars: II.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let rI = uI.b.VERTICAL_PADDING / 2;
          for (const mI of pI) {
            if (0 === mI.items.length) continue;
            const {
              width: II,
              height: pI,
              sizes: EI
            } = (0, uI.d)(mI.items.map((II => II.content)), JI, iI);
            mI.items.forEach(((II, JI) => {
              II.size = EI[JI]
            })), mI.width = II, mI.height = pI, mI.y = rI, rI += pI + uI.b.LINE_SPACING
          }
          return pI
        }(pI.content, JI, iI);
      let mI = 0,
        EI = uI.b.VERTICAL_PADDING,
        gI = 0;
      for (const wI of rI) {
        mI = Math.max(mI, wI.width + 2 * uI.b.HORIZONTAL_PADDING), EI += wI.height + uI.b.LINE_SPACING;
        for (const II of wI.items) gI += II.chars
      }
      const xI = "string" === typeof pI.backgroundColor ? pI.backgroundColor : "#22283b";
      return {
        width: mI,
        height: EI,
        chars: gI,
        draw: (II, JI) => {
          const pI = [];
          if (II.fillStyle = xI, II.fillRect(0, 0, mI, EI), null === JI)
            for (const mI of rI) mI.items.length > 0 && (0, uI.l)(mI.items.map((II => II.content)), 0, mI.y, mI.height, II, iI, pI);
          else {
            let mI = 0;
            for (const EI of rI)
              for (const rI of EI.items) {
                if (mI >= JI) break;
                const gI = "text" === rI.content.kind ? {
                  ...rI.content,
                  text: rI.content.text.substring(0, JI - mI)
                } : rI.content;
                (0, uI.h)(gI, rI.size.x, EI.y, EI.height, II, iI, pI, rI.size.width), mI += rI.chars
              }
          }(0, uI.g)(pI, II)
        }
      }
    }
    var kI = iI(41664),
      eI = iI(441);

    function PI(II) {
      const JI = /(\d*\.?\d+)px/.exec(II);
      return JI ? Number(JI[1]) : null
    }

    function DI(II) {
      return II.split(/[\s,]+/).pop()
    }
    let LI = !1;
    const XI = {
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
        drawText: function(II, JI, pI, rI, mI, EI) {
          if (mI <= 0 || EI <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: gI,
            fontVariant: wI,
            fontWeight: MI,
            fontSize: uI,
            font: xI
          } = this, kI = [gI, wI, MI, `${uI}px`, xI].filter(Boolean).join(" "), eI = [
            [MI, `${uI}px`, DI(xI)].filter(Boolean).join(" "), `${uI}px sans-serif`
          ], XI = II.font, HI = function(II, JI, iI) {
            for (const pI of JI) {
              II.font = pI;
              const JI = PI(II.font),
                rI = DI(pI);
              if (null !== JI && Math.abs(JI - iI) <= .5 && II.font.toLowerCase().includes(rI.toLowerCase())) return pI
            }
            return null
          }(II, [kI, ...eI], uI);
          HI !== kI && function(II, JI, pI) {
            LI || (LI = !0, Promise.resolve().then((() => iI(1696))).then((iI => {
              let {
                Aq: rI
              } = iI;
              rI(new Error("A canvas didn't take canvasTxt's font"), {
                font: II,
                Px: JI,
                drawnWith: null !== pI && void 0 !== pI ? pI : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(kI, XI, HI);
          const qI = PI(II.font);
          if (null === HI && null !== qI && qI > 0) {
            const iI = uI / qI;
            II.save();
            try {
              return II.scale(iI, iI), {
                height: this.drawLines(II, JI, pI / iI, rI / iI, mI / iI, EI / iI, qI).height * iI
              }
            } finally {
              II.restore()
            }
          }
          return this.drawLines(II, JI, pI, rI, mI, EI, uI)
        },
        drawLines: function(II, JI, iI, pI, rI, mI, EI) {
          const gI = iI + rI,
            wI = pI + mI;
          let MI, uI = pI + mI / 2 + EI / 2;
          "right" === this.align ? (MI = gI, II.textAlign = "right") : "left" === this.align ? (MI = iI, II.textAlign = "left") : (MI = iI + rI / 2, II.textAlign = "center");
          for (const eI of JI) {
            II.measureText(eI).width >= rI && (JI = JI.replace(eI, ""))
          }
          JI = (0, eI.C)(JI);
          const xI = [],
            kI = JI.split("\n"),
            PI = this.justify ? II.measureText("\u200a").width : 0;
          kI.forEach((JI => {
            let iI = II.measureText(JI).width;
            if (iI <= rI) xI.push(JI);
            else {
              let pI = JI;
              const mI = rI;
              let EI, gI, wI;
              for (iI = II.measureText(pI).width; iI > mI;) {
                for (EI = 0, gI = 0, wI = ""; gI < mI;) EI++, wI = pI.substr(0, EI), gI = II.measureText(wI).width;
                EI--, wI = wI.substr(0, EI);
                const JI = EI;
                if (" " !== pI.substr(EI, 1)) {
                  for (;
                    " " !== pI.substr(EI, 1) && 0 !== EI;) EI--;
                  0 === EI && (EI = JI), wI = pI.substr(0, EI)
                }
                wI = this.justify ? this.justifyLine(II, wI, PI, "\u200a", rI) : wI, pI = pI.substr(EI), iI = II.measureText(pI).width, xI.push(wI)
              }
              iI > 0 && xI.push(pI)
            }
          }));
          const DI = this.lineHeight ? this.lineHeight : this.getTextHeight(II, JI),
            LI = DI * (xI.length - 1),
            XI = LI / 2;
          let HI = pI;
          "top" === this.vAlign ? uI = pI + EI : "bottom" === this.vAlign ? (uI = wI - LI, HI = wI) : (HI = pI + mI / 2, uI -= XI), xI.forEach((JI => {
            JI = JI.trim(), II.fillText(JI, MI, uI), uI += DI
          })), this.debug && (II.lineWidth = 3, II.strokeStyle = "#00909e", II.strokeRect(iI, pI, rI, mI), II.lineWidth = 2, II.strokeStyle = "#f6d743", II.beginPath(), II.moveTo(MI, pI), II.lineTo(MI, wI), II.stroke(), II.strokeStyle = "#ff6363", II.beginPath(), II.moveTo(iI, HI), II.lineTo(gI, HI), II.stroke());
          return {
            height: LI + DI
          }
        },
        getTextHeight: function(II, JI) {
          const iI = II.textBaseline;
          II.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: pI
          } = II.measureText(JI);
          return II.textBaseline = iI, pI
        },
        justifyLine: function(II, JI, iI, pI, rI) {
          const mI = JI.trim(),
            EI = II.measureText(mI).width,
            gI = mI.split(/\s+/).length - 1,
            wI = Math.floor((rI - EI) / iI);
          if (gI <= 0 || wI <= 0) return mI;
          const MI = Math.floor(wI / gI);
          let uI = wI - gI * MI,
            xI = [];
          for (let kI = 0; kI < MI; kI++) xI.push(pI);
          xI = xI.join("");
          return mI.replace(/\s+/g, (II => {
            const JI = uI > 0 ? xI + pI : xI;
            return uI--, II + JI
          }))
        }
      },
      HI = 256,
      qI = 1024,
      hI = {
        width: 1,
        height: 7 / 8
      };
    var ZI = iI(7736);
    const KI = {
      leaderboard: ""
    };
    var yI = iI(41732),
      cI = iI(41634);
    const nI = 2048,
      CI = 256,
      FI = 10,
      NI = 4,
      AI = 65536,
      VI = new TextDecoder;
    let bI = yI.s,
      WI = -1;
    const GI = new Map,
      jI = new Map;
    let oI = 0;
    const fI = new TextEncoder;

    function sI(II, JI) {
      const iI = fI.encode(JSON.stringify(JI)),
        pI = new Uint8Array(iI.length + 1);
      return pI[0] = II, pI.set(iI, 1), pI
    }
    const tI = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        Ru: null,
        hideNameSeed: null
      },
      SI = [sI(cI.d.Nametag, tI), sI(cI.d.Nametag, {
        ...tI,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), sI(cI.d.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...pI.b.map(((II, JI) => sI(cI.d.Board, {
        shared: {
          text: "Ag",
          textSize: JI
        },
        w: 0,
        h: 0
      })))];

    function TI(II) {
      yI.l.load().then((() => {
        if (II()) return;
        const JI = "undefined" === typeof document ? (0, EI.g)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var iI;
        JI && (iI = JI.canvas, SI.map((II => lI(II, iI))))
      }))
    }
    let dI = yI.x;

    function aI() {
      GI.clear(), jI.clear()
    }

    function OI(II, JI) {
      const iI = II.get(JI);
      return void 0 !== iI && (II.delete(JI), II.set(JI, iI)), iI
    }

    function YI(II, JI, iI) {
      II.set(JI, iI), II.size > CI && II.delete(II.keys().next().value)
    }

    function RI(II, JI, iI) {
      if (II === cI.d.Nametag) {
        let II = OI(GI, JI);
        return void 0 === II && (II = (0, kI.b)(JSON.parse(JI), iI, bI), YI(GI, JI, II)), II
      }
      if (II === cI.d.MultilineText) {
        var rI;
        const II = JSON.parse(JI),
          pI = JSON.stringify(null !== (rI = II.box) && void 0 !== rI ? rI : null),
          mI = "number" === typeof II.shown ? II.shown : null;
        let EI = OI(jI, pI);
        void 0 === EI && (EI = xI(II.box, iI, bI), YI(jI, pI, EI));
        const gI = null === mI ? null : Math.min(Math.max(0, Math.floor(mI)), EI.chars),
          wI = EI;
        return {
          width: wI.width,
          height: wI.height,
          draw: II => {
            wI.draw(II, gI)
          }
        }
      }
      if (II === cI.d.Board) return function(II, JI) {
        var iI;
        if (!JI.canSeePlayerWrittenText) return null;
        const {
          shared: rI,
          w: mI = 0,
          h: EI = 0
        } = II, gI = !mI;
        let wI;
        if (gI) {
          var MI, uI;
          wI = null !== (MI = null === rI || void 0 === rI || null === (uI = rI.text) || void 0 === uI ? void 0 : uI.toString()) && void 0 !== MI ? MI : ""
        } else {
          if ("string" !== typeof(null === rI || void 0 === rI ? void 0 : rI.text)) return null;
          wI = rI.text
        }
        if ("" === wI.trim()) return null;
        const xI = null !== (iI = null === rI || void 0 === rI ? void 0 : rI.textSize) && void 0 !== iI ? iI : 0,
          kI = pI.b[xI].ingameFontSize;
        let eI = hI,
          PI = HI;
        gI || (wI = (0, pI.l)(wI, xI, mI, EI), eI = (0, pI.r)(mI, EI), PI = Math.min(HI, qI / Math.max(eI.width, eI.height)));
        const DI = Math.round(PI * eI.width),
          LI = Math.round(PI * eI.height),
          ZI = PI / HI;
        return {
          width: DI,
          height: LI,
          draw: II => {
            XI.fontSize = kI * ZI, XI.fontWeight = "bold", XI.font = "'Jetbrains Mono', monospace", XI.drawText(II, wI, 0, (-10 - 7 * xI) * ZI, DI, LI)
          }
        }
      }(JSON.parse(JI), bI);
      if (II === cI.d.Leaderboard) return function(II, JI, iI) {
        var pI;
        const rI = (0, ZI.k)(II.opts, KI),
          mI = (0, ZI.e)(rI, iI),
          EI = {
            top: (0, ZI.h)(rI, (0, ZI.o)(II.top)),
            around: null !== (pI = II.around) && void 0 !== pI ? pI : null,
            showPlayerText: JI.canSeePlayerWrittenText,
            localPlayerDbId: JI.localPlayerDbId
          };
        return {
          width: mI.pixelWidth,
          height: mI.pixelHeight,
          draw: II => {
            const {
              a: JI,
              d: iI
            } = II.getTransform();
            (0, ZI.b)(II, Math.round(mI.pixelWidth * JI), Math.round(mI.pixelHeight * iI), mI, rI, EI)
          }
        }
      }(JSON.parse(JI), bI, nI);
      throw new Error(`unknown text plane kind ${II}`)
    }

    function QI(II, JI) {
      oI < FI && (oI++, console.warn(`[bloxd-wasm-client] ${II}`, JI))
    }
    const UI = 2 ** Math.floor(Math.log2(nI));

    function lI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (II.length < 2) return [0, 0];
        const wI = (0, EI.d)(JI);
        if (!wI) return [0, 0];
        const MI = dI();
        MI !== WI && (WI = MI, aI());
        const [uI] = II, xI = VI.decode(II.subarray(1));
        uI !== cI.d.Board && uI !== cI.d.Leaderboard || (bI.boardDrawn(xI, uI === cI.d.Leaderboard), bI.canSeePlayerWrittenText && bI.glyphsShown(xI));
        const kI = uI === cI.d.Leaderboard && (0, mI.r)("boards") ? performance.now() : null;
        let eI;
        wI.save();
        try {
          eI = RI(uI, xI, wI)
        } finally {
          wI.restore()
        }
        if (null === eI || !(eI.width > 0 && eI.height > 0)) return [0, 0];
        const PI = Math.min(1, nI / eI.width, nI / eI.height),
          DI = II => pI ? function(II) {
            const JI = 2 ** Math.ceil(Math.log2(II));
            return Math.min(UI, JI - II > II - JI / 2 ? JI / 2 : JI)
          }(II) : Math.min(nI, Math.ceil(II * PI)),
          [LI, XI] = [DI(eI.width), DI(eI.height)];
        ! function(II, JI, iI, pI, rI) {
          const mI = Math.max(II.width, iI),
            EI = Math.max(II.height, pI),
            gI = rI || mI * EI > Math.max(NI * iI * pI, AI),
            [wI, MI] = gI ? [iI, pI] : [mI, EI];
          wI === II.width && MI === II.height ? JI.clearRect(0, 0, wI, MI) : (II.width = wI, II.height = MI)
        }(JI, wI, LI, XI, iI), wI.save();
        try {
          const [II, JI] = pI ? [LI / eI.width, XI / eI.height] : [PI, PI];
          1 === II && 1 === JI || wI.scale(II, JI), eI.draw(wI)
        } finally {
          wI.restore()
        }
        if (null !== kI) try {
          (0, rI.m)(xI, LI, XI, performance.now() - kI)
        } catch (gI) {
          QI("could not count a leaderboard raster", gI)
        }
        return [LI, XI]
      } catch (gI) {
        QI("could not raster a text plane", gI);
        try {
          JI.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  41729: (II, JI, iI) => {
    iI.d(JI, {
      B: () => ZI,
      b: () => rI,
      c: () => PI,
      e: () => EI,
      h: () => DI,
      j: () => hI,
      l: () => kI,
      o: () => KI,
      q: () => mI,
      r: () => uI,
      t: () => xI,
      w: () => qI,
      y: () => XI,
      z: () => HI
    });
    var pI = iI(2632);
    const rI = [{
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

    function mI(II) {
      return (0, pI.o)(II.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function EI(II, JI) {
      const {
        numLines: iI,
        charsPerLine: pI
      } = rI[JI];
      return yI(II, iI, pI, !1)
    }
    const gI = 7 / 8,
      wI = .25,
      MI = 8;

    function uI(II, JI) {
      return {
        width: Math.min(II, MI) - 2 * wI,
        height: Math.min(JI, MI) - 2 * wI
      }
    }

    function xI(II, JI, iI) {
      const pI = uI(II, JI),
        {
          numLines: mI,
          charsPerLine: EI
        } = rI[iI];
      return {
        numLines: Math.max(1, Math.floor(mI / gI * pI.height)),
        charsPerLine: Math.max(1, Math.floor(EI * pI.width))
      }
    }

    function kI(II, JI, iI, pI) {
      const {
        numLines: rI,
        charsPerLine: mI
      } = xI(iI, pI, JI);
      return yI(II, rI, mI, !1)
    }
    const eI = Math.max(...rI.map(((II, JI) => {
        const {
          numLines: iI,
          charsPerLine: pI
        } = xI(MI, MI, JI);
        return iI * (3 * pI + 1)
      }))),
      PI = (Math.max(17e3, eI + 1e3), 32e3);

    function DI(II) {
      return II.slice(0, PI)
    }
    const LI = 512e3,
      XI = 64,
      HI = LI;

    function qI(II) {
      const JI = Math.max(0, HI - II);
      return Math.min(LI, JI)
    }

    function hI(II, JI) {
      return II.slice(0, qI(JI))
    }
    const ZI = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      gE: {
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

    function KI(II, JI) {
      const {
        numLines: iI,
        charsPerLine: pI
      } = ZI[JI];
      return yI(II, iI, pI, !1)
    }

    function yI(II, JI, iI, pI, rI) {
      (rI || pI) && (II = II.slice(0, null !== rI && void 0 !== rI ? rI : JI * iI));
      const mI = II.split("\n");
      if (mI.length > JI && mI.splice(JI, mI.length - JI), !pI)
        for (let EI = 0; EI < mI.length; EI++) {
          const II = mI[EI];
          II.length > iI && (mI[EI] = II.substring(0, iI), mI.length < JI && mI.splice(EI + 1, 0, II.substring(iI)))
        }
      return mI.join("\n")
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);