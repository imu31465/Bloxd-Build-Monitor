export const id = 110;
export const ids = [110];
export const modules = {
  7420: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD,
      d: () => uD,
      h: () => tD,
      i: () => xD,
      l: () => eD,
      n: () => yD
    });
    var kD = FD(1725),
      sD = FD(7423);
    const UD = "skyblock_hub";

    function xD() {
      var DD;
      const JD = (0, kD.d)();
      return JD.gameNameWithVariation !== UD || null === JD.websocketUrl ? null : `${JD.websocketUrl} ${null!==(DD=JD.lobbyName)&&void 0!==DD?DD:""}`
    }
    const dD = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      uD = "other",
      pD = new Map;
    let zD = null,
      jD = new Map;

    function tD() {
      pD.clear(), zD = null
    }

    function eD(DD, JD, FD, kD) {
      var UD, tD;
      const eD = xD();
      if (null === eD) return;
      eD !== zD && (pD.clear(), zD = eD);
      const yD = (0, sD.n)(DD, {}),
        hD = "string" === typeof yD.opts ? yD.opts : null,
        rD = "string" === typeof yD.top ? yD.top : null,
        GD = JSON.stringify(null !== (UD = yD.around) && void 0 !== UD ? UD : null),
        BD = function(DD) {
          var JD;
          const FD = null === (JD = (0, sD.n)(DD, null)) || void 0 === JD ? void 0 : JD.leaderboard;
          return "string" === typeof FD ? FD : ""
        }(hD),
        LD = null !== (tD = dD.get(BD)) && void 0 !== tD ? tD : uD;
      let SD = jD.get(LD);
      void 0 === SD && (SD = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, jD.set(LD, SD)), SD.rasters++, SD.pixels += JD * FD, SD.ms += kD;
      const fD = pD.get(BD);
      void 0 === fD ? SD.first++ : fD.text === DD ? SD.same++ : fD.top !== rD ? SD.top++ : fD.around !== GD ? SD.around++ : SD.opts++, pD.set(BD, {
        text: DD,
        top: rD,
        around: GD
      })
    }

    function yD() {
      const DD = jD;
      return jD = new Map, DD
    }
  },
  7423: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => hD,
      g: () => yD,
      j: () => tD,
      n: () => zD,
      r: () => jD
    });
    var kD = FD(3853),
      sD = FD(424);
    const UD = 1024,
      xD = 1536,
      dD = 2 * kD.j + 1,
      uD = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      pD = 1.5;

    function zD(DD, JD, FD) {
      if ("string" !== typeof DD) return JD;
      try {
        const FD = JSON.parse(DD);
        return FD && "object" === typeof FD ? FD : JD
      } catch (kD) {
        return void 0 !== FD && console.error(`Couldn't parse ${FD}`, kD), JD
      }
    }

    function jD(DD) {
      return zD(DD, null, "a leaderboard's rows")
    }

    function tD(DD, JD) {
      var FD, kD;
      return null !== JD && void 0 !== JD ? JD : {
        status: null !== (FD = DD.status) && void 0 !== FD ? FD : "loading",
        entries: null !== (kD = DD.entries) && void 0 !== kD ? kD : []
      }
    }

    function eD(DD, JD) {
      return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? DD : JD
    }

    function yD(DD, JD) {
      const FD = eD(DD.size, 1);
      let kD = eD(DD.width, eD(2.5 * FD, 2.5)),
        sD = eD(DD.height, eD(3.75 * FD, 3.75));
      Number.isFinite(UD * sD / kD) && Number.isFinite(xD * kD / sD) || (kD = 2.5, sD = 3.75);
      const dD = sD / kD,
        uD = Math.max(1, Math.min(UD, JD / dD));
      return {
        width: kD,
        height: sD,
        layoutWidth: Math.max(UD, xD / dD),
        layoutHeight: Math.max(xD, UD * dD),
        pixelWidth: Math.round(uD),
        pixelHeight: Math.round(Math.max(1, Math.min(JD, uD * dD)))
      }
    }

    function hD(DD, JD, FD, xD, zD, jD) {
      DD.setTransform(1, 0, 0, 1, 0, 0), DD.fillStyle = sD.F.defaultNameTagBackground, DD.fillRect(0, 0, JD, FD), DD.scale(JD / xD.layoutWidth, FD / xD.layoutHeight), DD.translate((xD.layoutWidth - UD) / 2, 0),
        function(DD, JD, FD, UD) {
          var xD, zD, jD, tD;
          const {
            top: eD,
            around: yD,
            showPlayerText: hD,
            localPlayerDbId: BD
          } = FD, {
            whiteUiText: LD,
            grayUiText: SD,
            yellowUiText: fD
          } = sD.F;
          DD.textBaseline = "middle";
          const nD = function(JD, FD, kD, sD, UD, xD) {
              let dD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              DD.font = `bold ${sD}px 'Jetbrains Mono', monospace`, DD.fillStyle = UD, DD.textAlign = dD;
              let uD = JD.replace(/[\r\n\t]/g, " ");
              if (DD.measureText(uD).width > xD) {
                for (; uD.length > 0 && DD.measureText(`${uD}\u2026`).width > xD;) uD = uD.slice(0, -1);
                uD += "\u2026"
              }
              DD.fillText(uD, FD, kD)
            },
            qD = JD => {
              DD.fillStyle = LD, DD.globalAlpha = .15, DD.fillRect(24, JD, 976, 2), DD.globalAlpha = 1
            },
            ID = null === BD ? null : (0, sD.Dc)(BD),
            cD = DD => null !== ID && DD.playerHash === ID,
            CD = rD(eD.entries, kD.k),
            ZD = "ready" === eD.status && CD.length > 0,
            VD = null === yD ? [] : rD(yD.entries, dD),
            bD = CD.some(cD),
            TD = null === yD ? null : function(DD) {
              const JD = DD;
              if (!JD || !Number.isFinite(JD.rank) || !Number.isFinite(JD.tied) || !Number.isFinite(JD.total)) return null;
              return JD
            }(yD.standing),
            iD = VD.find(cD),
            mD = CD.find(cD),
            KD = null === TD || void 0 === iD ? null : {
              value: iD.value,
              rank: TD.rank
            },
            ED = GD(CD, void 0 === mD || mD.value === (null === KD || void 0 === KD ? void 0 : KD.value) ? KD : null),
            YD = GD(VD, KD),
            MD = (DD, JD) => {
              const FD = DD.findIndex(cD);
              return FD >= 0 ? JD[FD] : null
            },
            ND = null !== (xD = null !== (zD = null === TD || void 0 === TD ? void 0 : TD.rank) && void 0 !== zD ? zD : MD(VD, YD)) && void 0 !== xD ? xD : MD(CD, ED);
          DD.font = "bold 34px 'Jetbrains Mono', monospace";
          const aD = [...ZD ? ED : [], ...bD ? [] : YD],
            RD = Math.min(280, Math.max(0, ...aD.map((JD => DD.measureText(uD.format(JD)).width)))),
            HD = RD <= 80,
            oD = HD ? 80 : 32 + RD,
            gD = HD ? 148 : oD + 28,
            vD = 660 - gD;
          nD(`TOP ${kD.k}  /  ALL TIME`, 24, 52, 28, SD, 976), nD(hD ? String(null !== (jD = JD.title) && void 0 !== jD ? jD : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, LD, 976), nD("RANK", 32, 174, 28, SD, gD - 40), nD("PLAYER", gD, 174, 28, SD, vD), nD(hD ? String(null !== (tD = JD.scoreLabel) && void 0 !== tD ? tD : "Score").slice(0, 24) : "Score", 992, 174, 28, SD, 304, "right"), qD(202);
          const PD = (UD - 232) / (kD.k + pD + dD),
            lD = 208 + kD.k * PD,
            OD = lD + pD * PD,
            QD = (JD, FD, kD, sD) => {
              const UD = cD(JD);
              DD.fillStyle = UD ? fD : LD, DD.globalAlpha = UD ? .15 : sD ? .035 : 0, DD.fillRect(24, kD - PD / 2 + 1, 976, PD - 2), DD.globalAlpha = 1;
              const xD = UD ? fD : LD;
              nD(uD.format(FD), oD, kD, 34, xD, HD ? 80 : RD, HD ? "center" : "right"), nD(hD ? String(JD.name).slice(0, 64) : "Player", gD, kD, 34, xD, vD);
              const dD = uD.format(JD.value);
              nD(DD.measureText(dD).width > 304 ? JD.value.toExponential(6) : dD, 992, kD, 34, xD, 304, "right")
            };
          if (ZD)
            for (const [kD, sD] of CD.entries()) QD(sD, ED[kD], 208 + (kD + .5) * PD, kD % 2 === 0);
          else {
            const DD = "error" === eD.status,
              JD = DD ? "Couldn't load leaderboard" : "ready" === eD.status ? "No scores yet" : "Loading leaderboard\u2026",
              FD = DD ? "Trying again shortly" : "ready" === eD.status ? "Be the first on the board!" : "Fetching the top players",
              kD = (208 + lD) / 2;
            nD(JD, 512, kD - 28, 40, DD ? sD.F.redUiText : LD, 960, "center"), nD(FD, 512, kD + 27, 30, SD, 960, "center")
          }
          const XD = lD + pD * PD / 2;
          if (null === ND) qD(XD);
          else {
            const JD = null === TD ? 0 : TD.tied - 1,
              FD = `YOUR RANK #${uD.format(ND)}${null===TD?"":` of ${uD.format(TD.total)}`}`;
            DD.font = "bold 36px 'Jetbrains Mono', monospace";
            const kD = Math.max(20, Math.min(36, Math.floor(34560 / DD.measureText(FD).width)));
            nD(FD, 512, XD - (JD > 0 ? 15 : 0), kD, fD, 960, "center"), JD > 0 && nD(`Tied with ${uD.format(JD)} other${1===JD?"":"s"}`, 512, XD + 24, 24, SD, 960, "center")
          }
          if (null === yD) return;
          const wD = OD + dD * PD / 2;
          if (bD) nD(`You're in the top ${kD.k}!`, 512, wD, 40, fD, 960, "center");
          else if (0 === VD.length) nD("You're not on this board yet", 512, wD, 34, SD, 960, "center");
          else
            for (const [kD, sD] of VD.entries()) QD(sD, YD[kD], OD + (kD + .5) * PD, kD % 2 === 0)
        }(DD, zD, jD, xD.layoutHeight)
    }

    function rD(DD, JD) {
      return Array.isArray(DD) ? DD.slice(0, JD).filter((DD => DD && Number.isFinite(DD.rank) && Number.isFinite(DD.value))) : []
    }

    function GD(DD, JD) {
      const FD = [];
      let kD = !1;
      return DD.forEach(((sD, UD) => {
        if (null !== JD && sD.value === JD.value) return void FD.push(JD.rank);
        const xD = UD > 0 && sD.value === DD[UD - 1].value;
        xD || (kD = 0 === UD && 1 !== sD.rank), FD.push(xD && !kD ? FD[UD - 1] : sD.rank)
      })), FD
    }
  },
  41229: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD
    });
    const kD = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  41231: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => XD,
      f: () => ND,
      i: () => HD
    });
    var kD = FD(41328),
      sD = FD(7420),
      UD = FD(1633),
      xD = FD(41240);
    const dD = 32;

    function uD(DD) {
      return Array.from(DD).length
    }

    function pD(DD) {
      const JD = [""];
      let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        kD = "";
      const sD = () => {
        JD.push(""), FD = 0, kD = ""
      };
      for (const UD of DD.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(UD)) sD();
        else if (/^\s+$/.test(UD)) kD += UD;
      else if (UD.length > 0) {
        const DD = Array.from(UD);
        FD > 0 && FD + kD.length + DD.length > dD && sD(), JD[JD.length - 1] += kD, FD += kD.length, kD = "";
        for (const kD of DD) FD >= dD && sD(), JD[JD.length - 1] += kD, FD++
      }
      return JD[JD.length - 1] += kD, JD
    }
    var zD = FD(41248);

    function jD(DD, JD, FD) {
      const kD = "object" === typeof DD && null !== DD ? DD : {},
        sD = function(DD, JD, FD) {
          if (!Array.isArray(DD) || 0 === DD.length) return [];
          const kD = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const UD of (0, zD.i)(DD, zD.d.DEFAULT_FONT_SIZE, FD)) {
            if ("text" !== UD.kind) {
              kD[kD.length - 1].items.push({
                content: UD,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === UD.text.length) continue;
            const DD = kD[kD.length - 1].items.reduce(((DD, JD) => DD + ("text" === JD.content.kind ? uD(JD.content.text) : JD.chars)), 0);
            pD(UD.text, DD).forEach(((DD, JD) => {
              JD > 0 && kD.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), DD.length > 0 && kD[kD.length - 1].items.push({
                content: {
                  ...UD,
                  text: DD
                },
                chars: DD.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let sD = zD.d.VERTICAL_PADDING / 2;
          for (const UD of kD) {
            if (0 === UD.items.length) continue;
            const {
              width: DD,
              height: kD,
              sizes: xD
            } = (0, zD.f)(UD.items.map((DD => DD.content)), JD, FD);
            UD.items.forEach(((DD, JD) => {
              DD.size = xD[JD]
            })), UD.width = DD, UD.height = kD, UD.y = sD, sD += kD + zD.d.LINE_SPACING
          }
          return kD
        }(kD.content, JD, FD);
      let UD = 0,
        xD = zD.d.VERTICAL_PADDING,
        dD = 0;
      for (const uD of sD) {
        UD = Math.max(UD, uD.width + 2 * zD.d.HORIZONTAL_PADDING), xD += uD.height + zD.d.LINE_SPACING;
        for (const DD of uD.items) dD += DD.chars
      }
      const jD = "string" === typeof kD.backgroundColor ? kD.backgroundColor : "#22283b";
      return {
        width: UD,
        height: xD,
        chars: dD,
        draw: (DD, JD) => {
          const kD = [];
          if (DD.fillStyle = jD, DD.fillRect(0, 0, UD, xD), null === JD)
            for (const UD of sD) UD.items.length > 0 && (0, zD.n)(UD.items.map((DD => DD.content)), 0, UD.y, UD.height, DD, FD, kD);
          else {
            let UD = 0;
            for (const xD of sD)
              for (const sD of xD.items) {
                if (UD >= JD) break;
                const dD = "text" === sD.content.kind ? {
                  ...sD.content,
                  text: sD.content.text.substring(0, JD - UD)
                } : sD.content;
                (0, zD.m)(dD, sD.size.x, xD.y, xD.height, DD, FD, kD, sD.size.width), UD += sD.chars
              }
          }(0, zD.j)(kD, DD)
        }
      }
    }
    var tD = FD(41260),
      eD = FD(409);

    function yD(DD) {
      const JD = /(\d*\.?\d+)px/.exec(DD);
      return JD ? Number(JD[1]) : null
    }

    function hD(DD) {
      return DD.split(/[\s,]+/).pop()
    }
    let rD = !1;
    const GD = {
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
        drawText: function(DD, JD, kD, sD, UD, xD) {
          if (UD <= 0 || xD <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: dD,
            fontVariant: uD,
            fontWeight: pD,
            fontSize: zD,
            font: jD
          } = this, tD = [dD, uD, pD, `${zD}px`, jD].filter(Boolean).join(" "), eD = [
            [pD, `${zD}px`, hD(jD)].filter(Boolean).join(" "), `${zD}px sans-serif`
          ], GD = DD.font, BD = function(DD, JD, FD) {
            for (const kD of JD) {
              DD.font = kD;
              const JD = yD(DD.font),
                sD = hD(kD);
              if (null !== JD && Math.abs(JD - FD) <= .5 && DD.font.toLowerCase().includes(sD.toLowerCase())) return kD
            }
            return null
          }(DD, [tD, ...eD], zD);
          BD !== tD && function(DD, JD, kD) {
            rD || (rD = !0, Promise.resolve().then((() => FD(1585))).then((FD => {
              let {
                zB: sD
              } = FD;
              sD(new Error("A canvas didn't take canvasTxt's font"), {
                font: DD,
                ej: JD,
                drawnWith: null !== kD && void 0 !== kD ? kD : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(tD, GD, BD);
          const LD = yD(DD.font);
          if (null === BD && null !== LD && LD > 0) {
            const FD = zD / LD;
            DD.save();
            try {
              return DD.scale(FD, FD), {
                height: this.drawLines(DD, JD, kD / FD, sD / FD, UD / FD, xD / FD, LD).height * FD
              }
            } finally {
              DD.restore()
            }
          }
          return this.drawLines(DD, JD, kD, sD, UD, xD, zD)
        },
        drawLines: function(DD, JD, FD, kD, sD, UD, xD) {
          const dD = FD + sD,
            uD = kD + UD;
          let pD, zD = kD + UD / 2 + xD / 2;
          "right" === this.align ? (pD = dD, DD.textAlign = "right") : "left" === this.align ? (pD = FD, DD.textAlign = "left") : (pD = FD + sD / 2, DD.textAlign = "center");
          for (const eD of JD) {
            DD.measureText(eD).width >= sD && (JD = JD.replace(eD, ""))
          }
          JD = (0, eD.R)(JD);
          const jD = [],
            tD = JD.split("\n"),
            yD = this.justify ? DD.measureText("\u200a").width : 0;
          tD.forEach((JD => {
            let FD = DD.measureText(JD).width;
            if (FD <= sD) jD.push(JD);
            else {
              let kD = JD;
              const UD = sD;
              let xD, dD, uD;
              for (FD = DD.measureText(kD).width; FD > UD;) {
                for (xD = 0, dD = 0, uD = ""; dD < UD;) xD++, uD = kD.substr(0, xD), dD = DD.measureText(uD).width;
                xD--, uD = uD.substr(0, xD);
                const JD = xD;
                if (" " !== kD.substr(xD, 1)) {
                  for (;
                    " " !== kD.substr(xD, 1) && 0 !== xD;) xD--;
                  0 === xD && (xD = JD), uD = kD.substr(0, xD)
                }
                uD = this.justify ? this.justifyLine(DD, uD, yD, "\u200a", sD) : uD, kD = kD.substr(xD), FD = DD.measureText(kD).width, jD.push(uD)
              }
              FD > 0 && jD.push(kD)
            }
          }));
          const hD = this.lineHeight ? this.lineHeight : this.getTextHeight(DD, JD),
            rD = hD * (jD.length - 1),
            GD = rD / 2;
          let BD = kD;
          "top" === this.vAlign ? zD = kD + xD : "bottom" === this.vAlign ? (zD = uD - rD, BD = uD) : (BD = kD + UD / 2, zD -= GD), jD.forEach((JD => {
            JD = JD.trim(), DD.fillText(JD, pD, zD), zD += hD
          })), this.debug && (DD.lineWidth = 3, DD.strokeStyle = "#00909e", DD.strokeRect(FD, kD, sD, UD), DD.lineWidth = 2, DD.strokeStyle = "#f6d743", DD.beginPath(), DD.moveTo(pD, kD), DD.lineTo(pD, uD), DD.stroke(), DD.strokeStyle = "#ff6363", DD.beginPath(), DD.moveTo(FD, BD), DD.lineTo(dD, BD), DD.stroke());
          return {
            height: rD + hD
          }
        },
        getTextHeight: function(DD, JD) {
          const FD = DD.textBaseline;
          DD.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: kD
          } = DD.measureText(JD);
          return DD.textBaseline = FD, kD
        },
        justifyLine: function(DD, JD, FD, kD, sD) {
          const UD = JD.trim(),
            xD = DD.measureText(UD).width,
            dD = UD.split(/\s+/).length - 1,
            uD = Math.floor((sD - xD) / FD);
          if (dD <= 0 || uD <= 0) return UD;
          const pD = Math.floor(uD / dD);
          let zD = uD - dD * pD,
            jD = [];
          for (let tD = 0; tD < pD; tD++) jD.push(kD);
          jD = jD.join("");
          return UD.replace(/\s+/g, (DD => {
            const JD = zD > 0 ? jD + kD : jD;
            return zD--, DD + JD
          }))
        }
      },
      BD = 256,
      LD = 1024,
      SD = {
        width: 1,
        height: 7 / 8
      };
    var fD = FD(7423);
    const nD = {
      leaderboard: ""
    };
    var qD = FD(41337),
      ID = FD(41229);
    const cD = 2048,
      CD = 256,
      ZD = 10,
      VD = 4,
      bD = 65536,
      TD = new TextDecoder;
    let iD = qD.s,
      mD = -1;
    const KD = new Map,
      ED = new Map;
    let YD = 0;
    const MD = new TextEncoder;

    function ND(DD, JD) {
      const FD = MD.encode(JSON.stringify(JD)),
        kD = new Uint8Array(FD.length + 1);
      return kD[0] = DD, kD.set(FD, 1), kD
    }
    const aD = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        Dp: null,
        hideNameSeed: null
      },
      RD = [ND(ID.b.Nametag, aD), ND(ID.b.Nametag, {
        ...aD,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), ND(ID.b.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...kD.b.map(((DD, JD) => ND(ID.b.Board, {
        shared: {
          text: "Ag",
          textSize: JD
        },
        w: 0,
        h: 0
      })))];

    function HD(DD) {
      qD.k.load().then((() => {
        if (DD()) return;
        const JD = "undefined" === typeof document ? (0, xD.f)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var FD;
        JD && (FD = JD.canvas, RD.map((DD => XD(DD, FD))))
      }))
    }
    let oD = qD.v;

    function gD() {
      KD.clear(), ED.clear()
    }

    function vD(DD, JD) {
      const FD = DD.get(JD);
      return void 0 !== FD && (DD.delete(JD), DD.set(JD, FD)), FD
    }

    function PD(DD, JD, FD) {
      DD.set(JD, FD), DD.size > CD && DD.delete(DD.keys().next().value)
    }

    function lD(DD, JD, FD) {
      if (DD === ID.b.Nametag) {
        let DD = vD(KD, JD);
        return void 0 === DD && (DD = (0, tD.c)(JSON.parse(JD), FD, iD), PD(KD, JD, DD)), DD
      }
      if (DD === ID.b.MultilineText) {
        var sD;
        const DD = JSON.parse(JD),
          kD = JSON.stringify(null !== (sD = DD.box) && void 0 !== sD ? sD : null),
          UD = "number" === typeof DD.shown ? DD.shown : null;
        let xD = vD(ED, kD);
        void 0 === xD && (xD = jD(DD.box, FD, iD), PD(ED, kD, xD));
        const dD = null === UD ? null : Math.min(Math.max(0, Math.floor(UD)), xD.chars),
          uD = xD;
        return {
          width: uD.width,
          height: uD.height,
          draw: DD => {
            uD.draw(DD, dD)
          }
        }
      }
      if (DD === ID.b.Board) return function(DD, JD) {
        var FD;
        if (!JD.canSeePlayerWrittenText) return null;
        const {
          shared: sD,
          w: UD = 0,
          h: xD = 0
        } = DD, dD = !UD;
        let uD;
        if (dD) {
          var pD, zD;
          uD = null !== (pD = null === sD || void 0 === sD || null === (zD = sD.text) || void 0 === zD ? void 0 : zD.toString()) && void 0 !== pD ? pD : ""
        } else {
          if ("string" !== typeof(null === sD || void 0 === sD ? void 0 : sD.text)) return null;
          uD = sD.text
        }
        if ("" === uD.trim()) return null;
        const jD = null !== (FD = null === sD || void 0 === sD ? void 0 : sD.textSize) && void 0 !== FD ? FD : 0,
          tD = kD.b[jD].ingameFontSize;
        let eD = SD,
          yD = BD;
        dD || (uD = (0, kD.r)(uD, jD, UD, xD), eD = (0, kD.z)(UD, xD), yD = Math.min(BD, LD / Math.max(eD.width, eD.height)));
        const hD = Math.round(yD * eD.width),
          rD = Math.round(yD * eD.height),
          fD = yD / BD;
        return {
          width: hD,
          height: rD,
          draw: DD => {
            GD.fontSize = tD * fD, GD.fontWeight = "bold", GD.font = "'Jetbrains Mono', monospace", GD.drawText(DD, uD, 0, (-10 - 7 * jD) * fD, hD, rD)
          }
        }
      }(JSON.parse(JD), iD);
      if (DD === ID.b.Leaderboard) return function(DD, JD, FD) {
        var kD;
        const sD = (0, fD.n)(DD.opts, nD),
          UD = (0, fD.g)(sD, FD),
          xD = {
            top: (0, fD.j)(sD, (0, fD.r)(DD.top)),
            around: null !== (kD = DD.around) && void 0 !== kD ? kD : null,
            showPlayerText: JD.canSeePlayerWrittenText,
            localPlayerDbId: JD.localPlayerDbId
          };
        return {
          width: UD.pixelWidth,
          height: UD.pixelHeight,
          draw: DD => {
            const {
              a: JD,
              d: FD
            } = DD.getTransform();
            (0, fD.e)(DD, Math.round(UD.pixelWidth * JD), Math.round(UD.pixelHeight * FD), UD, sD, xD)
          }
        }
      }(JSON.parse(JD), iD, cD);
      throw new Error(`unknown text plane kind ${DD}`)
    }

    function OD(DD, JD) {
      YD < ZD && (YD++, console.warn(`[bloxd-wasm-client] ${DD}`, JD))
    }
    const QD = 2 ** Math.floor(Math.log2(cD));

    function XD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (DD.length < 2) return [0, 0];
        const uD = (0, xD.c)(JD);
        if (!uD) return [0, 0];
        const pD = oD();
        pD !== mD && (mD = pD, gD());
        const [zD] = DD, jD = TD.decode(DD.subarray(1));
        zD !== ID.b.Board && zD !== ID.b.Leaderboard || (iD.boardDrawn(jD, zD === ID.b.Leaderboard), iD.canSeePlayerWrittenText && iD.glyphsShown(jD));
        const tD = zD === ID.b.Leaderboard && (0, UD.n)("boards") ? performance.now() : null;
        let eD;
        uD.save();
        try {
          eD = lD(zD, jD, uD)
        } finally {
          uD.restore()
        }
        if (null === eD || !(eD.width > 0 && eD.height > 0)) return [0, 0];
        const yD = Math.min(1, cD / eD.width, cD / eD.height),
          hD = DD => kD ? function(DD) {
            const JD = 2 ** Math.ceil(Math.log2(DD));
            return Math.min(QD, JD - DD > DD - JD / 2 ? JD / 2 : JD)
          }(DD) : Math.min(cD, Math.ceil(DD * yD)),
          [rD, GD] = [hD(eD.width), hD(eD.height)];
        ! function(DD, JD, FD, kD, sD) {
          const UD = Math.max(DD.width, FD),
            xD = Math.max(DD.height, kD),
            dD = sD || UD * xD > Math.max(VD * FD * kD, bD),
            [uD, pD] = dD ? [FD, kD] : [UD, xD];
          uD === DD.width && pD === DD.height ? JD.clearRect(0, 0, uD, pD) : (DD.width = uD, DD.height = pD)
        }(JD, uD, rD, GD, FD), uD.save();
        try {
          const [DD, JD] = kD ? [rD / eD.width, GD / eD.height] : [yD, yD];
          1 === DD && 1 === JD || uD.scale(DD, JD), eD.draw(uD)
        } finally {
          uD.restore()
        }
        if (null !== tD) try {
          (0, sD.l)(jD, rD, GD, performance.now() - tD)
        } catch (dD) {
          OD("could not count a leaderboard raster", dD)
        }
        return [rD, GD]
      } catch (dD) {
        OD("could not raster a text plane", dD);
        try {
          JD.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  41328: (DD, JD, FD) => {
    FD.d(JD, {
      B: () => jD,
      F: () => LD,
      J: () => GD,
      L: () => BD,
      P: () => fD,
      b: () => sD,
      e: () => yD,
      g: () => xD,
      k: () => hD,
      o: () => SD,
      r: () => tD,
      v: () => nD,
      w: () => UD,
      z: () => zD
    });
    var kD = FD(2673);
    const sD = [{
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

    function UD(DD) {
      return (0, kD.r)(DD.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function xD(DD, JD) {
      const {
        numLines: FD,
        charsPerLine: kD
      } = sD[JD];
      return qD(DD, FD, kD, !1)
    }
    const dD = 7 / 8,
      uD = .25,
      pD = 8;

    function zD(DD, JD) {
      return {
        width: Math.min(DD, pD) - 2 * uD,
        height: Math.min(JD, pD) - 2 * uD
      }
    }

    function jD(DD, JD, FD) {
      const kD = zD(DD, JD),
        {
          numLines: UD,
          charsPerLine: xD
        } = sD[FD];
      return {
        numLines: Math.max(1, Math.floor(UD / dD * kD.height)),
        charsPerLine: Math.max(1, Math.floor(xD * kD.width))
      }
    }

    function tD(DD, JD, FD, kD) {
      const {
        numLines: sD,
        charsPerLine: UD
      } = jD(FD, kD, JD);
      return qD(DD, sD, UD, !1)
    }
    const eD = Math.max(...sD.map(((DD, JD) => {
        const {
          numLines: FD,
          charsPerLine: kD
        } = jD(pD, pD, JD);
        return FD * (3 * kD + 1)
      }))),
      yD = (Math.max(17e3, eD + 1e3), 32e3);

    function hD(DD) {
      return DD.slice(0, yD)
    }
    const rD = 512e3,
      GD = 64,
      BD = rD;

    function LD(DD) {
      const JD = Math.max(0, BD - DD);
      return Math.min(rD, JD)
    }

    function SD(DD, JD) {
      return DD.slice(0, LD(JD))
    }
    const fD = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      wp: {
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

    function nD(DD, JD) {
      const {
        numLines: FD,
        charsPerLine: kD
      } = fD[JD];
      return qD(DD, FD, kD, !1)
    }

    function qD(DD, JD, FD, kD, sD) {
      (sD || kD) && (DD = DD.slice(0, null !== sD && void 0 !== sD ? sD : JD * FD));
      const UD = DD.split("\n");
      if (UD.length > JD && UD.splice(JD, UD.length - JD), !kD)
        for (let xD = 0; xD < UD.length; xD++) {
          const DD = UD[xD];
          DD.length > FD && (UD[xD] = DD.substring(0, FD), UD.length < JD && UD.splice(xD + 1, 0, DD.substring(FD)))
        }
      return UD.join("\n")
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);