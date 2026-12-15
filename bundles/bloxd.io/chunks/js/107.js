export const id = 107;
export const ids = [107];
export const modules = {
  7146: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      e: () => BO,
      g: () => VO,
      j: () => nO,
      l: () => tO,
      n: () => gO
    });
    var kO = EO(1611),
      LO = EO(7154);
    const zO = "skyblock_hub";

    function nO() {
      var OO;
      const yO = (0, kO.e)();
      return yO.gameNameWithVariation !== zO || null === yO.websocketUrl ? null : `${yO.websocketUrl} ${null!==(OO=yO.lobbyName)&&void 0!==OO?OO:""}`
    }
    const dO = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      BO = "other",
      HO = new Map;
    let QO = null,
      hO = new Map;

    function VO() {
      HO.clear(), QO = null
    }

    function tO(OO, yO, EO, kO) {
      var zO, VO;
      const tO = nO();
      if (null === tO) return;
      tO !== QO && (HO.clear(), QO = tO);
      const gO = (0, LO.n)(OO, {}),
        wO = "string" === typeof gO.opts ? gO.opts : null,
        bO = "string" === typeof gO.top ? gO.top : null,
        DO = JSON.stringify(null !== (zO = gO.around) && void 0 !== zO ? zO : null),
        UO = function(OO) {
          var yO;
          const EO = null === (yO = (0, LO.n)(OO, null)) || void 0 === yO ? void 0 : yO.leaderboard;
          return "string" === typeof EO ? EO : ""
        }(wO),
        RO = null !== (VO = dO.get(UO)) && void 0 !== VO ? VO : BO;
      let KO = hO.get(RO);
      void 0 === KO && (KO = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, hO.set(RO, KO)), KO.rasters++, KO.pixels += yO * EO, KO.ms += kO;
      const cO = HO.get(UO);
      void 0 === cO ? KO.first++ : cO.text === OO ? KO.same++ : cO.top !== bO ? KO.top++ : cO.around !== DO ? KO.around++ : KO.opts++, HO.set(UO, {
        text: OO,
        top: bO,
        around: DO
      })
    }

    function gO() {
      const OO = hO;
      return hO = new Map, OO
    }
  },
  7154: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => wO,
      i: () => gO,
      m: () => VO,
      n: () => QO,
      q: () => hO
    });
    var kO = EO(3784),
      LO = EO(404);
    const zO = 1024,
      nO = 1536,
      dO = 2 * kO.j + 1,
      BO = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      HO = 1.5;

    function QO(OO, yO, EO) {
      if ("string" !== typeof OO) return yO;
      try {
        const EO = JSON.parse(OO);
        return EO && "object" === typeof EO ? EO : yO
      } catch (kO) {
        return void 0 !== EO && console.error(`Couldn't parse ${EO}`, kO), yO
      }
    }

    function hO(OO) {
      return QO(OO, null, "a leaderboard's rows")
    }

    function VO(OO, yO) {
      var EO, kO;
      return null !== yO && void 0 !== yO ? yO : {
        status: null !== (EO = OO.status) && void 0 !== EO ? EO : "loading",
        entries: null !== (kO = OO.entries) && void 0 !== kO ? kO : []
      }
    }

    function tO(OO, yO) {
      return "number" === typeof OO && Number.isFinite(OO) && OO > 0 ? OO : yO
    }

    function gO(OO, yO) {
      const EO = tO(OO.size, 1);
      let kO = tO(OO.width, tO(2.5 * EO, 2.5)),
        LO = tO(OO.height, tO(3.75 * EO, 3.75));
      Number.isFinite(zO * LO / kO) && Number.isFinite(nO * kO / LO) || (kO = 2.5, LO = 3.75);
      const dO = LO / kO,
        BO = Math.max(1, Math.min(zO, yO / dO));
      return {
        width: kO,
        height: LO,
        layoutWidth: Math.max(zO, nO / dO),
        layoutHeight: Math.max(nO, zO * dO),
        pixelWidth: Math.round(BO),
        pixelHeight: Math.round(Math.max(1, Math.min(yO, BO * dO)))
      }
    }

    function wO(OO, yO, EO, nO, QO, hO) {
      OO.setTransform(1, 0, 0, 1, 0, 0), OO.fillStyle = LO.v.defaultNameTagBackground, OO.fillRect(0, 0, yO, EO), OO.scale(yO / nO.layoutWidth, EO / nO.layoutHeight), OO.translate((nO.layoutWidth - zO) / 2, 0),
        function(OO, yO, EO, zO) {
          var nO, QO, hO, VO;
          const {
            top: tO,
            around: gO,
            showPlayerText: wO,
            localPlayerDbId: UO
          } = EO, {
            whiteUiText: RO,
            grayUiText: KO,
            yellowUiText: cO
          } = LO.v;
          OO.textBaseline = "middle";
          const FO = function(yO, EO, kO, LO, zO, nO) {
              let dO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              OO.font = `bold ${LO}px 'Jetbrains Mono', monospace`, OO.fillStyle = zO, OO.textAlign = dO;
              let BO = yO.replace(/[\r\n\t]/g, " ");
              if (OO.measureText(BO).width > nO) {
                for (; BO.length > 0 && OO.measureText(`${BO}\u2026`).width > nO;) BO = BO.slice(0, -1);
                BO += "\u2026"
              }
              OO.fillText(BO, EO, kO)
            },
            fO = yO => {
              OO.fillStyle = RO, OO.globalAlpha = .15, OO.fillRect(24, yO, 976, 2), OO.globalAlpha = 1
            },
            GO = null === UO ? null : (0, LO.$b)(UO),
            ZO = OO => null !== GO && OO.playerHash === GO,
            vO = bO(tO.entries, kO.l),
            JO = "ready" === tO.status && vO.length > 0,
            pO = null === gO ? [] : bO(gO.entries, dO),
            mO = vO.some(ZO),
            jO = null === gO ? null : function(OO) {
              const yO = OO;
              if (!yO || !Number.isFinite(yO.rank) || !Number.isFinite(yO.tied) || !Number.isFinite(yO.total)) return null;
              return yO
            }(gO.standing),
            sO = pO.find(ZO),
            oO = vO.find(ZO),
            iO = null === jO || void 0 === sO ? null : {
              value: sO.value,
              rank: jO.rank
            },
            lO = DO(vO, void 0 === oO || oO.value === (null === iO || void 0 === iO ? void 0 : iO.value) ? iO : null),
            TO = DO(pO, iO),
            uO = (OO, yO) => {
              const EO = OO.findIndex(ZO);
              return EO >= 0 ? yO[EO] : null
            },
            qO = null !== (nO = null !== (QO = null === jO || void 0 === jO ? void 0 : jO.rank) && void 0 !== QO ? QO : uO(pO, TO)) && void 0 !== nO ? nO : uO(vO, lO);
          OO.font = "bold 34px 'Jetbrains Mono', monospace";
          const xO = [...JO ? lO : [], ...mO ? [] : TO],
            NO = Math.min(280, Math.max(0, ...xO.map((yO => OO.measureText(BO.format(yO)).width)))),
            IO = NO <= 80,
            YO = IO ? 80 : 32 + NO,
            XO = IO ? 148 : YO + 28,
            aO = 660 - XO;
          FO(`TOP ${kO.l}  /  ALL TIME`, 24, 52, 28, KO, 976), FO(wO ? String(null !== (hO = yO.title) && void 0 !== hO ? hO : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, RO, 976), FO("RANK", 32, 174, 28, KO, XO - 40), FO("PLAYER", XO, 174, 28, KO, aO), FO(wO ? String(null !== (VO = yO.scoreLabel) && void 0 !== VO ? VO : "Score").slice(0, 24) : "Score", 992, 174, 28, KO, 304, "right"), fO(202);
          const CO = (zO - 232) / (kO.l + HO + dO),
            PO = 208 + kO.l * CO,
            rO = PO + HO * CO,
            WO = (yO, EO, kO, LO) => {
              const zO = ZO(yO);
              OO.fillStyle = zO ? cO : RO, OO.globalAlpha = zO ? .15 : LO ? .035 : 0, OO.fillRect(24, kO - CO / 2 + 1, 976, CO - 2), OO.globalAlpha = 1;
              const nO = zO ? cO : RO;
              FO(BO.format(EO), YO, kO, 34, nO, IO ? 80 : NO, IO ? "center" : "right"), FO(wO ? String(yO.name).slice(0, 64) : "Player", XO, kO, 34, nO, aO);
              const dO = BO.format(yO.value);
              FO(OO.measureText(dO).width > 304 ? yO.value.toExponential(6) : dO, 992, kO, 34, nO, 304, "right")
            };
          if (JO)
            for (const [kO, LO] of vO.entries()) WO(LO, lO[kO], 208 + (kO + .5) * CO, kO % 2 === 0);
          else {
            const OO = "error" === tO.status,
              yO = OO ? "Couldn't load leaderboard" : "ready" === tO.status ? "No scores yet" : "Loading leaderboard\u2026",
              EO = OO ? "Trying again shortly" : "ready" === tO.status ? "Be the first on the board!" : "Fetching the top players",
              kO = (208 + PO) / 2;
            FO(yO, 512, kO - 28, 40, OO ? LO.v.redUiText : RO, 960, "center"), FO(EO, 512, kO + 27, 30, KO, 960, "center")
          }
          const AO = PO + HO * CO / 2;
          if (null === qO) fO(AO);
          else {
            const yO = null === jO ? 0 : jO.tied - 1,
              EO = `YOUR RANK #${BO.format(qO)}${null===jO?"":` of ${BO.format(jO.total)}`}`;
            OO.font = "bold 36px 'Jetbrains Mono', monospace";
            const kO = Math.max(20, Math.min(36, Math.floor(34560 / OO.measureText(EO).width)));
            FO(EO, 512, AO - (yO > 0 ? 15 : 0), kO, cO, 960, "center"), yO > 0 && FO(`Tied with ${BO.format(yO)} other${1===yO?"":"s"}`, 512, AO + 24, 24, KO, 960, "center")
          }
          if (null === gO) return;
          const eO = rO + dO * CO / 2;
          if (mO) FO(`You're in the top ${kO.l}!`, 512, eO, 40, cO, 960, "center");
          else if (0 === pO.length) FO("You're not on this board yet", 512, eO, 34, KO, 960, "center");
          else
            for (const [kO, LO] of pO.entries()) WO(LO, TO[kO], rO + (kO + .5) * CO, kO % 2 === 0)
        }(OO, QO, hO, nO.layoutHeight)
    }

    function bO(OO, yO) {
      return Array.isArray(OO) ? OO.slice(0, yO).filter((OO => OO && Number.isFinite(OO.rank) && Number.isFinite(OO.value))) : []
    }

    function DO(OO, yO) {
      const EO = [];
      let kO = !1;
      return OO.forEach(((LO, zO) => {
        if (null !== yO && LO.value === yO.value) return void EO.push(yO.rank);
        const nO = zO > 0 && LO.value === OO[zO - 1].value;
        nO || (kO = 0 === zO && 1 !== LO.rank), EO.push(nO && !kO ? EO[zO - 1] : LO.rank)
      })), EO
    }
  },
  40514: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO
    });
    const kO = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  40519: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => AO,
      h: () => qO,
      k: () => IO
    });
    var kO = EO(40599),
      LO = EO(7146),
      zO = EO(1527),
      nO = EO(40525);
    const dO = 32;

    function BO(OO) {
      return Array.from(OO).length
    }

    function HO(OO) {
      const yO = [""];
      let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        kO = "";
      const LO = () => {
        yO.push(""), EO = 0, kO = ""
      };
      for (const zO of OO.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(zO)) LO();
        else if (/^\s+$/.test(zO)) kO += zO;
      else if (zO.length > 0) {
        const OO = Array.from(zO);
        EO > 0 && EO + kO.length + OO.length > dO && LO(), yO[yO.length - 1] += kO, EO += kO.length, kO = "";
        for (const kO of OO) EO >= dO && LO(), yO[yO.length - 1] += kO, EO++
      }
      return yO[yO.length - 1] += kO, yO
    }
    var QO = EO(40532);

    function hO(OO, yO, EO) {
      const kO = "object" === typeof OO && null !== OO ? OO : {},
        LO = function(OO, yO, EO) {
          if (!Array.isArray(OO) || 0 === OO.length) return [];
          const kO = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const zO of (0, QO.h)(OO, QO.d.DEFAULT_FONT_SIZE, EO)) {
            if ("text" !== zO.kind) {
              kO[kO.length - 1].items.push({
                content: zO,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === zO.text.length) continue;
            const OO = kO[kO.length - 1].items.reduce(((OO, yO) => OO + ("text" === yO.content.kind ? BO(yO.content.text) : yO.chars)), 0);
            HO(zO.text, OO).forEach(((OO, yO) => {
              yO > 0 && kO.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), OO.length > 0 && kO[kO.length - 1].items.push({
                content: {
                  ...zO,
                  text: OO
                },
                chars: OO.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let LO = QO.d.VERTICAL_PADDING / 2;
          for (const zO of kO) {
            if (0 === zO.items.length) continue;
            const {
              width: OO,
              height: kO,
              sizes: nO
            } = (0, QO.g)(zO.items.map((OO => OO.content)), yO, EO);
            zO.items.forEach(((OO, yO) => {
              OO.size = nO[yO]
            })), zO.width = OO, zO.height = kO, zO.y = LO, LO += kO + QO.d.LINE_SPACING
          }
          return kO
        }(kO.content, yO, EO);
      let zO = 0,
        nO = QO.d.VERTICAL_PADDING,
        dO = 0;
      for (const BO of LO) {
        zO = Math.max(zO, BO.width + 2 * QO.d.HORIZONTAL_PADDING), nO += BO.height + QO.d.LINE_SPACING;
        for (const OO of BO.items) dO += OO.chars
      }
      const hO = "string" === typeof kO.backgroundColor ? kO.backgroundColor : "#22283b";
      return {
        width: zO,
        height: nO,
        chars: dO,
        draw: (OO, yO) => {
          const kO = [];
          if (OO.fillStyle = hO, OO.fillRect(0, 0, zO, nO), null === yO)
            for (const zO of LO) zO.items.length > 0 && (0, QO.o)(zO.items.map((OO => OO.content)), 0, zO.y, zO.height, OO, EO, kO);
          else {
            let zO = 0;
            for (const nO of LO)
              for (const LO of nO.items) {
                if (zO >= yO) break;
                const dO = "text" === LO.content.kind ? {
                  ...LO.content,
                  text: LO.content.text.substring(0, yO - zO)
                } : LO.content;
                (0, QO.m)(dO, LO.size.x, nO.y, nO.height, OO, EO, kO, LO.size.width), zO += LO.chars
              }
          }(0, QO.k)(kO, OO)
        }
      }
    }
    var VO = EO(40540),
      tO = EO(393);

    function gO(OO) {
      const yO = /(\d*\.?\d+)px/.exec(OO);
      return yO ? Number(yO[1]) : null
    }

    function wO(OO) {
      return OO.split(/[\s,]+/).pop()
    }
    let bO = !1;
    const DO = {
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
        drawText: function(OO, yO, kO, LO, zO, nO) {
          if (zO <= 0 || nO <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: dO,
            fontVariant: BO,
            fontWeight: HO,
            fontSize: QO,
            font: hO
          } = this, VO = [dO, BO, HO, `${QO}px`, hO].filter(Boolean).join(" "), tO = [
            [HO, `${QO}px`, wO(hO)].filter(Boolean).join(" "), `${QO}px sans-serif`
          ], DO = OO.font, UO = function(OO, yO, EO) {
            for (const kO of yO) {
              OO.font = kO;
              const yO = gO(OO.font),
                LO = wO(kO);
              if (null !== yO && Math.abs(yO - EO) <= .5 && OO.font.toLowerCase().includes(LO.toLowerCase())) return kO
            }
            return null
          }(OO, [VO, ...tO], QO);
          UO !== VO && function(OO, yO, kO) {
            bO || (bO = !0, Promise.resolve().then((() => EO(1484))).then((EO => {
              let {
                bR: LO
              } = EO;
              LO(new Error("A canvas didn't take canvasTxt's font"), {
                font: OO,
                hh: yO,
                drawnWith: null !== kO && void 0 !== kO ? kO : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(VO, DO, UO);
          const RO = gO(OO.font);
          if (null === UO && null !== RO && RO > 0) {
            const EO = QO / RO;
            OO.save();
            try {
              return OO.scale(EO, EO), {
                height: this.drawLines(OO, yO, kO / EO, LO / EO, zO / EO, nO / EO, RO).height * EO
              }
            } finally {
              OO.restore()
            }
          }
          return this.drawLines(OO, yO, kO, LO, zO, nO, QO)
        },
        drawLines: function(OO, yO, EO, kO, LO, zO, nO) {
          const dO = EO + LO,
            BO = kO + zO;
          let HO, QO = kO + zO / 2 + nO / 2;
          "right" === this.align ? (HO = dO, OO.textAlign = "right") : "left" === this.align ? (HO = EO, OO.textAlign = "left") : (HO = EO + LO / 2, OO.textAlign = "center");
          for (const tO of yO) {
            OO.measureText(tO).width >= LO && (yO = yO.replace(tO, ""))
          }
          yO = (0, tO.N)(yO);
          const hO = [],
            VO = yO.split("\n"),
            gO = this.justify ? OO.measureText("\u200a").width : 0;
          VO.forEach((yO => {
            let EO = OO.measureText(yO).width;
            if (EO <= LO) hO.push(yO);
            else {
              let kO = yO;
              const zO = LO;
              let nO, dO, BO;
              for (EO = OO.measureText(kO).width; EO > zO;) {
                for (nO = 0, dO = 0, BO = ""; dO < zO;) nO++, BO = kO.substr(0, nO), dO = OO.measureText(BO).width;
                nO--, BO = BO.substr(0, nO);
                const yO = nO;
                if (" " !== kO.substr(nO, 1)) {
                  for (;
                    " " !== kO.substr(nO, 1) && 0 !== nO;) nO--;
                  0 === nO && (nO = yO), BO = kO.substr(0, nO)
                }
                BO = this.justify ? this.justifyLine(OO, BO, gO, "\u200a", LO) : BO, kO = kO.substr(nO), EO = OO.measureText(kO).width, hO.push(BO)
              }
              EO > 0 && hO.push(kO)
            }
          }));
          const wO = this.lineHeight ? this.lineHeight : this.getTextHeight(OO, yO),
            bO = wO * (hO.length - 1),
            DO = bO / 2;
          let UO = kO;
          "top" === this.vAlign ? QO = kO + nO : "bottom" === this.vAlign ? (QO = BO - bO, UO = BO) : (UO = kO + zO / 2, QO -= DO), hO.forEach((yO => {
            yO = yO.trim(), OO.fillText(yO, HO, QO), QO += wO
          })), this.debug && (OO.lineWidth = 3, OO.strokeStyle = "#00909e", OO.strokeRect(EO, kO, LO, zO), OO.lineWidth = 2, OO.strokeStyle = "#f6d743", OO.beginPath(), OO.moveTo(HO, kO), OO.lineTo(HO, BO), OO.stroke(), OO.strokeStyle = "#ff6363", OO.beginPath(), OO.moveTo(EO, UO), OO.lineTo(dO, UO), OO.stroke());
          return {
            height: bO + wO
          }
        },
        getTextHeight: function(OO, yO) {
          const EO = OO.textBaseline;
          OO.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: kO
          } = OO.measureText(yO);
          return OO.textBaseline = EO, kO
        },
        justifyLine: function(OO, yO, EO, kO, LO) {
          const zO = yO.trim(),
            nO = OO.measureText(zO).width,
            dO = zO.split(/\s+/).length - 1,
            BO = Math.floor((LO - nO) / EO);
          if (dO <= 0 || BO <= 0) return zO;
          const HO = Math.floor(BO / dO);
          let QO = BO - dO * HO,
            hO = [];
          for (let VO = 0; VO < HO; VO++) hO.push(kO);
          hO = hO.join("");
          return zO.replace(/\s+/g, (OO => {
            const yO = QO > 0 ? hO + kO : hO;
            return QO--, OO + yO
          }))
        }
      },
      UO = 256,
      RO = 1024,
      KO = {
        width: 1,
        height: 7 / 8
      };
    var cO = EO(7154);
    const FO = {
      leaderboard: ""
    };
    var fO = EO(40606),
      GO = EO(40514);
    const ZO = 2048,
      vO = 256,
      JO = 10,
      pO = 4,
      mO = 65536,
      jO = new TextDecoder;
    let sO = fO.u,
      oO = -1;
    const iO = new Map,
      lO = new Map;
    let TO = 0;
    const uO = new TextEncoder;

    function qO(OO, yO) {
      const EO = uO.encode(JSON.stringify(yO)),
        kO = new Uint8Array(EO.length + 1);
      return kO[0] = OO, kO.set(EO, 1), kO
    }
    const xO = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        qB: null,
        hideNameSeed: null
      },
      NO = [qO(GO.e.Nametag, xO), qO(GO.e.Nametag, {
        ...xO,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), qO(GO.e.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...kO.e.map(((OO, yO) => qO(GO.e.Board, {
        shared: {
          text: "Ag",
          textSize: yO
        },
        w: 0,
        h: 0
      })))];

    function IO(OO) {
      fO.i.load().then((() => {
        if (OO()) return;
        const yO = "undefined" === typeof document ? (0, nO.d)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var EO;
        yO && (EO = yO.canvas, NO.map((OO => AO(OO, EO))))
      }))
    }
    let YO = fO.y;

    function XO() {
      iO.clear(), lO.clear()
    }

    function aO(OO, yO) {
      const EO = OO.get(yO);
      return void 0 !== EO && (OO.delete(yO), OO.set(yO, EO)), EO
    }

    function CO(OO, yO, EO) {
      OO.set(yO, EO), OO.size > vO && OO.delete(OO.keys().next().value)
    }

    function PO(OO, yO, EO) {
      if (OO === GO.e.Nametag) {
        let OO = aO(iO, yO);
        return void 0 === OO && (OO = (0, VO.d)(JSON.parse(yO), EO, sO), CO(iO, yO, OO)), OO
      }
      if (OO === GO.e.MultilineText) {
        var LO;
        const OO = JSON.parse(yO),
          kO = JSON.stringify(null !== (LO = OO.box) && void 0 !== LO ? LO : null),
          zO = "number" === typeof OO.shown ? OO.shown : null;
        let nO = aO(lO, kO);
        void 0 === nO && (nO = hO(OO.box, EO, sO), CO(lO, kO, nO));
        const dO = null === zO ? null : Math.min(Math.max(0, Math.floor(zO)), nO.chars),
          BO = nO;
        return {
          width: BO.width,
          height: BO.height,
          draw: OO => {
            BO.draw(OO, dO)
          }
        }
      }
      if (OO === GO.e.Board) return function(OO, yO) {
        var EO;
        if (!yO.canSeePlayerWrittenText) return null;
        const {
          shared: LO,
          w: zO = 0,
          h: nO = 0
        } = OO, dO = !zO;
        let BO;
        if (dO) {
          var HO, QO;
          BO = null !== (HO = null === LO || void 0 === LO || null === (QO = LO.text) || void 0 === QO ? void 0 : QO.toString()) && void 0 !== HO ? HO : ""
        } else {
          if ("string" !== typeof(null === LO || void 0 === LO ? void 0 : LO.text)) return null;
          BO = LO.text
        }
        if ("" === BO.trim()) return null;
        const hO = null !== (EO = null === LO || void 0 === LO ? void 0 : LO.textSize) && void 0 !== EO ? EO : 0,
          VO = kO.e[hO].ingameFontSize;
        let tO = KO,
          gO = UO;
        dO || (BO = (0, kO.q)(BO, hO, zO, nO), tO = (0, kO.B)(zO, nO), gO = Math.min(UO, RO / Math.max(tO.width, tO.height)));
        const wO = Math.round(gO * tO.width),
          bO = Math.round(gO * tO.height),
          cO = gO / UO;
        return {
          width: wO,
          height: bO,
          draw: OO => {
            DO.fontSize = VO * cO, DO.fontWeight = "bold", DO.font = "'Jetbrains Mono', monospace", DO.drawText(OO, BO, 0, (-10 - 7 * hO) * cO, wO, bO)
          }
        }
      }(JSON.parse(yO), sO);
      if (OO === GO.e.Leaderboard) return function(OO, yO, EO) {
        var kO;
        const LO = (0, cO.n)(OO.opts, FO),
          zO = (0, cO.i)(LO, EO),
          nO = {
            top: (0, cO.m)(LO, (0, cO.q)(OO.top)),
            around: null !== (kO = OO.around) && void 0 !== kO ? kO : null,
            showPlayerText: yO.canSeePlayerWrittenText,
            localPlayerDbId: yO.localPlayerDbId
          };
        return {
          width: zO.pixelWidth,
          height: zO.pixelHeight,
          draw: OO => {
            const {
              a: yO,
              d: EO
            } = OO.getTransform();
            (0, cO.e)(OO, Math.round(zO.pixelWidth * yO), Math.round(zO.pixelHeight * EO), zO, LO, nO)
          }
        }
      }(JSON.parse(yO), sO, ZO);
      throw new Error(`unknown text plane kind ${OO}`)
    }

    function rO(OO, yO) {
      TO < JO && (TO++, console.warn(`[bloxd-wasm-client] ${OO}`, yO))
    }
    const WO = 2 ** Math.floor(Math.log2(ZO));

    function AO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (OO.length < 2) return [0, 0];
        const BO = (0, nO.b)(yO);
        if (!BO) return [0, 0];
        const HO = YO();
        HO !== oO && (oO = HO, XO());
        const [QO] = OO, hO = jO.decode(OO.subarray(1));
        QO !== GO.e.Board && QO !== GO.e.Leaderboard || (sO.boardDrawn(hO, QO === GO.e.Leaderboard), sO.canSeePlayerWrittenText && sO.glyphsShown(hO));
        const VO = QO === GO.e.Leaderboard && (0, zO.n)("boards") ? performance.now() : null;
        let tO;
        BO.save();
        try {
          tO = PO(QO, hO, BO)
        } finally {
          BO.restore()
        }
        if (null === tO || !(tO.width > 0 && tO.height > 0)) return [0, 0];
        const gO = Math.min(1, ZO / tO.width, ZO / tO.height),
          wO = OO => kO ? function(OO) {
            const yO = 2 ** Math.ceil(Math.log2(OO));
            return Math.min(WO, yO - OO > OO - yO / 2 ? yO / 2 : yO)
          }(OO) : Math.min(ZO, Math.ceil(OO * gO)),
          [bO, DO] = [wO(tO.width), wO(tO.height)];
        ! function(OO, yO, EO, kO, LO) {
          const zO = Math.max(OO.width, EO),
            nO = Math.max(OO.height, kO),
            dO = LO || zO * nO > Math.max(pO * EO * kO, mO),
            [BO, HO] = dO ? [EO, kO] : [zO, nO];
          BO === OO.width && HO === OO.height ? yO.clearRect(0, 0, BO, HO) : (OO.width = BO, OO.height = HO)
        }(yO, BO, bO, DO, EO), BO.save();
        try {
          const [OO, yO] = kO ? [bO / tO.width, DO / tO.height] : [gO, gO];
          1 === OO && 1 === yO || BO.scale(OO, yO), tO.draw(BO)
        } finally {
          BO.restore()
        }
        if (null !== VO) try {
          (0, LO.l)(hO, bO, DO, performance.now() - VO)
        } catch (dO) {
          rO("could not count a leaderboard raster", dO)
        }
        return [bO, DO]
      } catch (dO) {
        rO("could not raster a text plane", dO);
        try {
          yO.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  40599: (OO, yO, EO) => {
    EO.d(yO, {
      B: () => QO,
      E: () => hO,
      F: () => RO,
      H: () => DO,
      J: () => UO,
      N: () => cO,
      e: () => LO,
      g: () => gO,
      i: () => nO,
      k: () => wO,
      n: () => KO,
      q: () => VO,
      u: () => FO,
      x: () => zO
    });
    var kO = EO(2382);
    const LO = [{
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

    function zO(OO) {
      return (0, kO.o)(OO.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function nO(OO, yO) {
      const {
        numLines: EO,
        charsPerLine: kO
      } = LO[yO];
      return fO(OO, EO, kO, !1)
    }
    const dO = 7 / 8,
      BO = .25,
      HO = 8;

    function QO(OO, yO) {
      return {
        width: Math.min(OO, HO) - 2 * BO,
        height: Math.min(yO, HO) - 2 * BO
      }
    }

    function hO(OO, yO, EO) {
      const kO = QO(OO, yO),
        {
          numLines: zO,
          charsPerLine: nO
        } = LO[EO];
      return {
        numLines: Math.max(1, Math.floor(zO / dO * kO.height)),
        charsPerLine: Math.max(1, Math.floor(nO * kO.width))
      }
    }

    function VO(OO, yO, EO, kO) {
      const {
        numLines: LO,
        charsPerLine: zO
      } = hO(EO, kO, yO);
      return fO(OO, LO, zO, !1)
    }
    const tO = Math.max(...LO.map(((OO, yO) => {
        const {
          numLines: EO,
          charsPerLine: kO
        } = hO(HO, HO, yO);
        return EO * (3 * kO + 1)
      }))),
      gO = (Math.max(17e3, tO + 1e3), 32e3);

    function wO(OO) {
      return OO.slice(0, gO)
    }
    const bO = 512e3,
      DO = 64,
      UO = bO;

    function RO(OO) {
      const yO = Math.max(0, UO - OO);
      return Math.min(bO, yO)
    }

    function KO(OO, yO) {
      return OO.slice(0, RO(yO))
    }
    const cO = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nH: {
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

    function FO(OO, yO) {
      const {
        numLines: EO,
        charsPerLine: kO
      } = cO[yO];
      return fO(OO, EO, kO, !1)
    }

    function fO(OO, yO, EO, kO, LO) {
      (LO || kO) && (OO = OO.slice(0, null !== LO && void 0 !== LO ? LO : yO * EO));
      const zO = OO.split("\n");
      if (zO.length > yO && zO.splice(yO, zO.length - yO), !kO)
        for (let nO = 0; nO < zO.length; nO++) {
          const OO = zO[nO];
          OO.length > EO && (zO[nO] = OO.substring(0, EO), zO.length < yO && zO.splice(nO + 1, 0, OO.substring(EO)))
        }
      return zO.join("\n")
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);