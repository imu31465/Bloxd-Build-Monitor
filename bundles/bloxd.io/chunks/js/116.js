export const id = 116;
export const ids = [116];
export const modules = {
  7861: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      g: () => TU,
      i: () => AU,
      j: () => pU,
      m: () => lU,
      q: () => JU
    });
    var nU = eU(1827),
      FU = eU(7864);
    const OU = "skyblock_hub";

    function pU() {
      var UU;
      const jU = (0, nU.d)();
      return jU.gameNameWithVariation !== OU || null === jU.websocketUrl ? null : `${jU.websocketUrl} ${null!==(UU=jU.lobbyName)&&void 0!==UU?UU:""}`
    }
    const KU = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      TU = "other",
      wU = new Map;
    let qU = null,
      uU = new Map;

    function AU() {
      wU.clear(), qU = null
    }

    function lU(UU, jU, eU, nU) {
      var OU, AU;
      const lU = pU();
      if (null === lU) return;
      lU !== qU && (wU.clear(), qU = lU);
      const JU = (0, FU.m)(UU, {}),
        WU = "string" === typeof JU.opts ? JU.opts : null,
        aU = "string" === typeof JU.top ? JU.top : null,
        zU = JSON.stringify(null !== (OU = JU.around) && void 0 !== OU ? OU : null),
        fU = function(UU) {
          var jU;
          const eU = null === (jU = (0, FU.m)(UU, null)) || void 0 === jU ? void 0 : jU.leaderboard;
          return "string" === typeof eU ? eU : ""
        }(WU),
        tU = null !== (AU = KU.get(fU)) && void 0 !== AU ? AU : TU;
      let HU = uU.get(tU);
      void 0 === HU && (HU = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, uU.set(tU, HU)), HU.rasters++, HU.pixels += jU * eU, HU.ms += nU;
      const DU = wU.get(fU);
      void 0 === DU ? HU.first++ : DU.text === UU ? HU.same++ : DU.top !== aU ? HU.top++ : DU.around !== zU ? HU.around++ : HU.opts++, wU.set(fU, {
        text: UU,
        top: aU,
        around: zU
      })
    }

    function JU() {
      const UU = uU;
      return uU = new Map, UU
    }
  },
  7864: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => WU,
      e: () => JU,
      i: () => AU,
      m: () => qU,
      p: () => uU
    });
    var nU = eU(4005),
      FU = eU(474);
    const OU = 1024,
      pU = 1536,
      KU = 2 * nU.l + 1,
      TU = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      wU = 1.5;

    function qU(UU, jU, eU) {
      if ("string" !== typeof UU) return jU;
      try {
        const eU = JSON.parse(UU);
        return eU && "object" === typeof eU ? eU : jU
      } catch (nU) {
        return void 0 !== eU && console.error(`Couldn't parse ${eU}`, nU), jU
      }
    }

    function uU(UU) {
      return qU(UU, null, "a leaderboard's rows")
    }

    function AU(UU, jU) {
      var eU, nU;
      return null !== jU && void 0 !== jU ? jU : {
        status: null !== (eU = UU.status) && void 0 !== eU ? eU : "loading",
        entries: null !== (nU = UU.entries) && void 0 !== nU ? nU : []
      }
    }

    function lU(UU, jU) {
      return "number" === typeof UU && Number.isFinite(UU) && UU > 0 ? UU : jU
    }

    function JU(UU, jU) {
      const eU = lU(UU.size, 1);
      let nU = lU(UU.width, lU(2.5 * eU, 2.5)),
        FU = lU(UU.height, lU(3.75 * eU, 3.75));
      Number.isFinite(OU * FU / nU) && Number.isFinite(pU * nU / FU) || (nU = 2.5, FU = 3.75);
      const KU = FU / nU,
        TU = Math.max(1, Math.min(OU, jU / KU));
      return {
        width: nU,
        height: FU,
        layoutWidth: Math.max(OU, pU / KU),
        layoutHeight: Math.max(pU, OU * KU),
        pixelWidth: Math.round(TU),
        pixelHeight: Math.round(Math.max(1, Math.min(jU, TU * KU)))
      }
    }

    function WU(UU, jU, eU, pU, qU, uU) {
      UU.setTransform(1, 0, 0, 1, 0, 0), UU.fillStyle = FU.B.defaultNameTagBackground, UU.fillRect(0, 0, jU, eU), UU.scale(jU / pU.layoutWidth, eU / pU.layoutHeight), UU.translate((pU.layoutWidth - OU) / 2, 0),
        function(UU, jU, eU, OU) {
          var pU, qU, uU, AU;
          const {
            top: lU,
            around: JU,
            showPlayerText: WU,
            localPlayerDbId: fU
          } = eU, {
            whiteUiText: tU,
            grayUiText: HU,
            yellowUiText: DU
          } = FU.B;
          UU.textBaseline = "middle";
          const RU = function(jU, eU, nU, FU, OU, pU) {
              let KU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              UU.font = `bold ${FU}px 'Jetbrains Mono', monospace`, UU.fillStyle = OU, UU.textAlign = KU;
              let TU = jU.replace(/[\r\n\t]/g, " ");
              if (UU.measureText(TU).width > pU) {
                for (; TU.length > 0 && UU.measureText(`${TU}\u2026`).width > pU;) TU = TU.slice(0, -1);
                TU += "\u2026"
              }
              UU.fillText(TU, eU, nU)
            },
            LU = jU => {
              UU.fillStyle = tU, UU.globalAlpha = .15, UU.fillRect(24, jU, 976, 2), UU.globalAlpha = 1
            },
            SU = null === fU ? null : (0, FU.nc)(fU),
            cU = UU => null !== SU && UU.playerHash === SU,
            NU = aU(lU.entries, nU.m),
            XU = "ready" === lU.status && NU.length > 0,
            oU = null === JU ? [] : aU(JU.entries, KU),
            EU = NU.some(cU),
            BU = null === JU ? null : function(UU) {
              const jU = UU;
              if (!jU || !Number.isFinite(jU.rank) || !Number.isFinite(jU.tied) || !Number.isFinite(jU.total)) return null;
              return jU
            }(JU.standing),
            ZU = oU.find(cU),
            rU = NU.find(cU),
            YU = null === BU || void 0 === ZU ? null : {
              value: ZU.value,
              rank: BU.rank
            },
            IU = zU(NU, void 0 === rU || rU.value === (null === YU || void 0 === YU ? void 0 : YU.value) ? YU : null),
            GU = zU(oU, YU),
            hU = (UU, jU) => {
              const eU = UU.findIndex(cU);
              return eU >= 0 ? jU[eU] : null
            },
            VU = null !== (pU = null !== (qU = null === BU || void 0 === BU ? void 0 : BU.rank) && void 0 !== qU ? qU : hU(oU, GU)) && void 0 !== pU ? pU : hU(NU, IU);
          UU.font = "bold 34px 'Jetbrains Mono', monospace";
          const yU = [...XU ? IU : [], ...EU ? [] : GU],
            iU = Math.min(280, Math.max(0, ...yU.map((jU => UU.measureText(TU.format(jU)).width)))),
            gU = iU <= 80,
            QU = gU ? 80 : 32 + iU,
            CU = gU ? 148 : QU + 28,
            mU = 660 - CU;
          RU(`TOP ${nU.m}  /  ALL TIME`, 24, 52, 28, HU, 976), RU(WU ? String(null !== (uU = jU.title) && void 0 !== uU ? uU : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, tU, 976), RU("RANK", 32, 174, 28, HU, CU - 40), RU("PLAYER", CU, 174, 28, HU, mU), RU(WU ? String(null !== (AU = jU.scoreLabel) && void 0 !== AU ? AU : "Score").slice(0, 24) : "Score", 992, 174, 28, HU, 304, "right"), LU(202);
          const kU = (OU - 232) / (nU.m + wU + KU),
            sU = 208 + nU.m * kU,
            bU = sU + wU * kU,
            MU = (jU, eU, nU, FU) => {
              const OU = cU(jU);
              UU.fillStyle = OU ? DU : tU, UU.globalAlpha = OU ? .15 : FU ? .035 : 0, UU.fillRect(24, nU - kU / 2 + 1, 976, kU - 2), UU.globalAlpha = 1;
              const pU = OU ? DU : tU;
              RU(TU.format(eU), QU, nU, 34, pU, gU ? 80 : iU, gU ? "center" : "right"), RU(WU ? String(jU.name).slice(0, 64) : "Player", CU, nU, 34, pU, mU);
              const KU = TU.format(jU.value);
              RU(UU.measureText(KU).width > 304 ? jU.value.toExponential(6) : KU, 992, nU, 34, pU, 304, "right")
            };
          if (XU)
            for (const [nU, FU] of NU.entries()) MU(FU, IU[nU], 208 + (nU + .5) * kU, nU % 2 === 0);
          else {
            const UU = "error" === lU.status,
              jU = UU ? "Couldn't load leaderboard" : "ready" === lU.status ? "No scores yet" : "Loading leaderboard\u2026",
              eU = UU ? "Trying again shortly" : "ready" === lU.status ? "Be the first on the board!" : "Fetching the top players",
              nU = (208 + sU) / 2;
            RU(jU, 512, nU - 28, 40, UU ? FU.B.redUiText : tU, 960, "center"), RU(eU, 512, nU + 27, 30, HU, 960, "center")
          }
          const xU = sU + wU * kU / 2;
          if (null === VU) LU(xU);
          else {
            const jU = null === BU ? 0 : BU.tied - 1,
              eU = `YOUR RANK #${TU.format(VU)}${null===BU?"":` of ${TU.format(BU.total)}`}`;
            UU.font = "bold 36px 'Jetbrains Mono', monospace";
            const nU = Math.max(20, Math.min(36, Math.floor(34560 / UU.measureText(eU).width)));
            RU(eU, 512, xU - (jU > 0 ? 15 : 0), nU, DU, 960, "center"), jU > 0 && RU(`Tied with ${TU.format(jU)} other${1===jU?"":"s"}`, 512, xU + 24, 24, HU, 960, "center")
          }
          if (null === JU) return;
          const vU = bU + KU * kU / 2;
          if (EU) RU(`You're in the top ${nU.m}!`, 512, vU, 40, DU, 960, "center");
          else if (0 === oU.length) RU("You're not on this board yet", 512, vU, 34, HU, 960, "center");
          else
            for (const [nU, FU] of oU.entries()) MU(FU, GU[nU], bU + (nU + .5) * kU, nU % 2 === 0)
        }(UU, qU, uU, pU.layoutHeight)
    }

    function aU(UU, jU) {
      return Array.isArray(UU) ? UU.slice(0, jU).filter((UU => UU && Number.isFinite(UU.rank) && Number.isFinite(UU.value))) : []
    }

    function zU(UU, jU) {
      const eU = [];
      let nU = !1;
      return UU.forEach(((FU, OU) => {
        if (null !== jU && FU.value === jU.value) return void eU.push(jU.rank);
        const pU = OU > 0 && FU.value === UU[OU - 1].value;
        pU || (nU = 0 === OU && 1 !== FU.rank), eU.push(pU && !nU ? eU[OU - 1] : FU.rank)
      })), eU
    }
  },
  41664: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU
    });
    const nU = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  41670: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => xU,
      e: () => VU,
      i: () => gU
    });
    var nU = eU(41751),
      FU = eU(7861),
      OU = eU(1731),
      pU = eU(41676);
    const KU = 32;

    function TU(UU) {
      return Array.from(UU).length
    }

    function wU(UU) {
      const jU = [""];
      let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        nU = "";
      const FU = () => {
        jU.push(""), eU = 0, nU = ""
      };
      for (const OU of UU.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(OU)) FU();
        else if (/^\s+$/.test(OU)) nU += OU;
      else if (OU.length > 0) {
        const UU = Array.from(OU);
        eU > 0 && eU + nU.length + UU.length > KU && FU(), jU[jU.length - 1] += nU, eU += nU.length, nU = "";
        for (const nU of UU) eU >= KU && FU(), jU[jU.length - 1] += nU, eU++
      }
      return jU[jU.length - 1] += nU, jU
    }
    var qU = eU(41685);

    function uU(UU, jU, eU) {
      const nU = "object" === typeof UU && null !== UU ? UU : {},
        FU = function(UU, jU, eU) {
          if (!Array.isArray(UU) || 0 === UU.length) return [];
          const nU = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const OU of (0, qU.h)(UU, qU.d.DEFAULT_FONT_SIZE, eU)) {
            if ("text" !== OU.kind) {
              nU[nU.length - 1].items.push({
                content: OU,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === OU.text.length) continue;
            const UU = nU[nU.length - 1].items.reduce(((UU, jU) => UU + ("text" === jU.content.kind ? TU(jU.content.text) : jU.chars)), 0);
            wU(OU.text, UU).forEach(((UU, jU) => {
              jU > 0 && nU.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), UU.length > 0 && nU[nU.length - 1].items.push({
                content: {
                  ...OU,
                  text: UU
                },
                chars: UU.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let FU = qU.d.VERTICAL_PADDING / 2;
          for (const OU of nU) {
            if (0 === OU.items.length) continue;
            const {
              width: UU,
              height: nU,
              sizes: pU
            } = (0, qU.f)(OU.items.map((UU => UU.content)), jU, eU);
            OU.items.forEach(((UU, jU) => {
              UU.size = pU[jU]
            })), OU.width = UU, OU.height = nU, OU.y = FU, FU += nU + qU.d.LINE_SPACING
          }
          return nU
        }(nU.content, jU, eU);
      let OU = 0,
        pU = qU.d.VERTICAL_PADDING,
        KU = 0;
      for (const TU of FU) {
        OU = Math.max(OU, TU.width + 2 * qU.d.HORIZONTAL_PADDING), pU += TU.height + qU.d.LINE_SPACING;
        for (const UU of TU.items) KU += UU.chars
      }
      const uU = "string" === typeof nU.backgroundColor ? nU.backgroundColor : "#22283b";
      return {
        width: OU,
        height: pU,
        chars: KU,
        draw: (UU, jU) => {
          const nU = [];
          if (UU.fillStyle = uU, UU.fillRect(0, 0, OU, pU), null === jU)
            for (const OU of FU) OU.items.length > 0 && (0, qU.k)(OU.items.map((UU => UU.content)), 0, OU.y, OU.height, UU, eU, nU);
          else {
            let OU = 0;
            for (const pU of FU)
              for (const FU of pU.items) {
                if (OU >= jU) break;
                const KU = "text" === FU.content.kind ? {
                  ...FU.content,
                  text: FU.content.text.substring(0, jU - OU)
                } : FU.content;
                (0, qU.j)(KU, FU.size.x, pU.y, pU.height, UU, eU, nU, FU.size.width), OU += FU.chars
              }
          }(0, qU.i)(nU, UU)
        }
      }
    }
    var AU = eU(41705),
      lU = eU(448);

    function JU(UU) {
      const jU = /(\d*\.?\d+)px/.exec(UU);
      return jU ? Number(jU[1]) : null
    }

    function WU(UU) {
      return UU.split(/[\s,]+/).pop()
    }
    let aU = !1;
    const zU = {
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
        drawText: function(UU, jU, nU, FU, OU, pU) {
          if (OU <= 0 || pU <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            fontStyle: KU,
            fontVariant: TU,
            fontWeight: wU,
            fontSize: qU,
            font: uU
          } = this, AU = [KU, TU, wU, `${qU}px`, uU].filter(Boolean).join(" "), lU = [
            [wU, `${qU}px`, WU(uU)].filter(Boolean).join(" "), `${qU}px sans-serif`
          ], zU = UU.font, fU = function(UU, jU, eU) {
            for (const nU of jU) {
              UU.font = nU;
              const jU = JU(UU.font),
                FU = WU(nU);
              if (null !== jU && Math.abs(jU - eU) <= .5 && UU.font.toLowerCase().includes(FU.toLowerCase())) return nU
            }
            return null
          }(UU, [AU, ...lU], qU);
          fU !== AU && function(UU, jU, nU) {
            aU || (aU = !0, Promise.resolve().then((() => eU(1686))).then((eU => {
              let {
                rD: FU
              } = eU;
              FU(new Error("A canvas didn't take canvasTxt's font"), {
                font: UU,
                Wu: jU,
                drawnWith: null !== nU && void 0 !== nU ? nU : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(AU, zU, fU);
          const tU = JU(UU.font);
          if (null === fU && null !== tU && tU > 0) {
            const eU = qU / tU;
            UU.save();
            try {
              return UU.scale(eU, eU), {
                height: this.drawLines(UU, jU, nU / eU, FU / eU, OU / eU, pU / eU, tU).height * eU
              }
            } finally {
              UU.restore()
            }
          }
          return this.drawLines(UU, jU, nU, FU, OU, pU, qU)
        },
        drawLines: function(UU, jU, eU, nU, FU, OU, pU) {
          const KU = eU + FU,
            TU = nU + OU;
          let wU, qU = nU + OU / 2 + pU / 2;
          "right" === this.align ? (wU = KU, UU.textAlign = "right") : "left" === this.align ? (wU = eU, UU.textAlign = "left") : (wU = eU + FU / 2, UU.textAlign = "center");
          for (const lU of jU) {
            UU.measureText(lU).width >= FU && (jU = jU.replace(lU, ""))
          }
          jU = (0, lU.L)(jU);
          const uU = [],
            AU = jU.split("\n"),
            JU = this.justify ? UU.measureText("\u200a").width : 0;
          AU.forEach((jU => {
            let eU = UU.measureText(jU).width;
            if (eU <= FU) uU.push(jU);
            else {
              let nU = jU;
              const OU = FU;
              let pU, KU, TU;
              for (eU = UU.measureText(nU).width; eU > OU;) {
                for (pU = 0, KU = 0, TU = ""; KU < OU;) pU++, TU = nU.substr(0, pU), KU = UU.measureText(TU).width;
                pU--, TU = TU.substr(0, pU);
                const jU = pU;
                if (" " !== nU.substr(pU, 1)) {
                  for (;
                    " " !== nU.substr(pU, 1) && 0 !== pU;) pU--;
                  0 === pU && (pU = jU), TU = nU.substr(0, pU)
                }
                TU = this.justify ? this.justifyLine(UU, TU, JU, "\u200a", FU) : TU, nU = nU.substr(pU), eU = UU.measureText(nU).width, uU.push(TU)
              }
              eU > 0 && uU.push(nU)
            }
          }));
          const WU = this.lineHeight ? this.lineHeight : this.getTextHeight(UU, jU),
            aU = WU * (uU.length - 1),
            zU = aU / 2;
          let fU = nU;
          "top" === this.vAlign ? qU = nU + pU : "bottom" === this.vAlign ? (qU = TU - aU, fU = TU) : (fU = nU + OU / 2, qU -= zU), uU.forEach((jU => {
            jU = jU.trim(), UU.fillText(jU, wU, qU), qU += WU
          })), this.debug && (UU.lineWidth = 3, UU.strokeStyle = "#00909e", UU.strokeRect(eU, nU, FU, OU), UU.lineWidth = 2, UU.strokeStyle = "#f6d743", UU.beginPath(), UU.moveTo(wU, nU), UU.lineTo(wU, TU), UU.stroke(), UU.strokeStyle = "#ff6363", UU.beginPath(), UU.moveTo(eU, fU), UU.lineTo(KU, fU), UU.stroke());
          return {
            height: aU + WU
          }
        },
        getTextHeight: function(UU, jU) {
          const eU = UU.textBaseline;
          UU.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: nU
          } = UU.measureText(jU);
          return UU.textBaseline = eU, nU
        },
        justifyLine: function(UU, jU, eU, nU, FU) {
          const OU = jU.trim(),
            pU = UU.measureText(OU).width,
            KU = OU.split(/\s+/).length - 1,
            TU = Math.floor((FU - pU) / eU);
          if (KU <= 0 || TU <= 0) return OU;
          const wU = Math.floor(TU / KU);
          let qU = TU - KU * wU,
            uU = [];
          for (let AU = 0; AU < wU; AU++) uU.push(nU);
          uU = uU.join("");
          return OU.replace(/\s+/g, (UU => {
            const jU = qU > 0 ? uU + nU : uU;
            return qU--, UU + jU
          }))
        }
      },
      fU = 256,
      tU = 1024,
      HU = {
        width: 1,
        height: 7 / 8
      };
    var DU = eU(7864);
    const RU = {
      leaderboard: ""
    };
    var LU = eU(41756),
      SU = eU(41664);
    const cU = 2048,
      NU = 256,
      XU = 10,
      oU = 4,
      EU = 65536,
      BU = new TextDecoder;
    let ZU = LU.t,
      rU = -1;
    const YU = new Map,
      IU = new Map;
    let GU = 0;
    const hU = new TextEncoder;

    function VU(UU, jU) {
      const eU = hU.encode(JSON.stringify(jU)),
        nU = new Uint8Array(eU.length + 1);
      return nU[0] = UU, nU.set(eU, 1), nU
    }
    const yU = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        Xq: null,
        hideNameSeed: null
      },
      iU = [VU(SU.c.Nametag, yU), VU(SU.c.Nametag, {
        ...yU,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), VU(SU.c.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...nU.d.map(((UU, jU) => VU(SU.c.Board, {
        shared: {
          text: "Ag",
          textSize: jU
        },
        w: 0,
        h: 0
      })))];

    function gU(UU) {
      LU.l.load().then((() => {
        if (UU()) return;
        const jU = "undefined" === typeof document ? (0, pU.g)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var eU;
        jU && (eU = jU.canvas, iU.map((UU => xU(UU, eU))))
      }))
    }
    let QU = LU.y;

    function CU() {
      YU.clear(), IU.clear()
    }

    function mU(UU, jU) {
      const eU = UU.get(jU);
      return void 0 !== eU && (UU.delete(jU), UU.set(jU, eU)), eU
    }

    function kU(UU, jU, eU) {
      UU.set(jU, eU), UU.size > NU && UU.delete(UU.keys().next().value)
    }

    function sU(UU, jU, eU) {
      if (UU === SU.c.Nametag) {
        let UU = mU(YU, jU);
        return void 0 === UU && (UU = (0, AU.e)(JSON.parse(jU), eU, ZU), kU(YU, jU, UU)), UU
      }
      if (UU === SU.c.MultilineText) {
        var FU;
        const UU = JSON.parse(jU),
          nU = JSON.stringify(null !== (FU = UU.box) && void 0 !== FU ? FU : null),
          OU = "number" === typeof UU.shown ? UU.shown : null;
        let pU = mU(IU, nU);
        void 0 === pU && (pU = uU(UU.box, eU, ZU), kU(IU, nU, pU));
        const KU = null === OU ? null : Math.min(Math.max(0, Math.floor(OU)), pU.chars),
          TU = pU;
        return {
          width: TU.width,
          height: TU.height,
          draw: UU => {
            TU.draw(UU, KU)
          }
        }
      }
      if (UU === SU.c.Board) return function(UU, jU) {
        var eU;
        if (!jU.canSeePlayerWrittenText) return null;
        const {
          shared: FU,
          w: OU = 0,
          h: pU = 0
        } = UU, KU = !OU;
        let TU;
        if (KU) {
          var wU, qU;
          TU = null !== (wU = null === FU || void 0 === FU || null === (qU = FU.text) || void 0 === qU ? void 0 : qU.toString()) && void 0 !== wU ? wU : ""
        } else {
          if ("string" !== typeof(null === FU || void 0 === FU ? void 0 : FU.text)) return null;
          TU = FU.text
        }
        if ("" === TU.trim()) return null;
        const uU = null !== (eU = null === FU || void 0 === FU ? void 0 : FU.textSize) && void 0 !== eU ? eU : 0,
          AU = nU.d[uU].ingameFontSize;
        let lU = HU,
          JU = fU;
        KU || (TU = (0, nU.s)(TU, uU, OU, pU), lU = (0, nU.B)(OU, pU), JU = Math.min(fU, tU / Math.max(lU.width, lU.height)));
        const WU = Math.round(JU * lU.width),
          aU = Math.round(JU * lU.height),
          DU = JU / fU;
        return {
          width: WU,
          height: aU,
          draw: UU => {
            zU.fontSize = AU * DU, zU.fontWeight = "bold", zU.font = "'Jetbrains Mono', monospace", zU.drawText(UU, TU, 0, (-10 - 7 * uU) * DU, WU, aU)
          }
        }
      }(JSON.parse(jU), ZU);
      if (UU === SU.c.Leaderboard) return function(UU, jU, eU) {
        var nU;
        const FU = (0, DU.m)(UU.opts, RU),
          OU = (0, DU.e)(FU, eU),
          pU = {
            top: (0, DU.i)(FU, (0, DU.p)(UU.top)),
            around: null !== (nU = UU.around) && void 0 !== nU ? nU : null,
            showPlayerText: jU.canSeePlayerWrittenText,
            localPlayerDbId: jU.localPlayerDbId
          };
        return {
          width: OU.pixelWidth,
          height: OU.pixelHeight,
          draw: UU => {
            const {
              a: jU,
              d: eU
            } = UU.getTransform();
            (0, DU.d)(UU, Math.round(OU.pixelWidth * jU), Math.round(OU.pixelHeight * eU), OU, FU, pU)
          }
        }
      }(JSON.parse(jU), ZU, cU);
      throw new Error(`unknown text plane kind ${UU}`)
    }

    function bU(UU, jU) {
      GU < XU && (GU++, console.warn(`[bloxd-wasm-client] ${UU}`, jU))
    }
    const MU = 2 ** Math.floor(Math.log2(cU));

    function xU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (UU.length < 2) return [0, 0];
        const TU = (0, pU.c)(jU);
        if (!TU) return [0, 0];
        const wU = QU();
        wU !== rU && (rU = wU, CU());
        const [qU] = UU, uU = BU.decode(UU.subarray(1));
        qU !== SU.c.Board && qU !== SU.c.Leaderboard || (ZU.boardDrawn(uU, qU === SU.c.Leaderboard), ZU.canSeePlayerWrittenText && ZU.glyphsShown(uU));
        const AU = qU === SU.c.Leaderboard && (0, OU.k)("boards") ? performance.now() : null;
        let lU;
        TU.save();
        try {
          lU = sU(qU, uU, TU)
        } finally {
          TU.restore()
        }
        if (null === lU || !(lU.width > 0 && lU.height > 0)) return [0, 0];
        const JU = Math.min(1, cU / lU.width, cU / lU.height),
          WU = UU => nU ? function(UU) {
            const jU = 2 ** Math.ceil(Math.log2(UU));
            return Math.min(MU, jU - UU > UU - jU / 2 ? jU / 2 : jU)
          }(UU) : Math.min(cU, Math.ceil(UU * JU)),
          [aU, zU] = [WU(lU.width), WU(lU.height)];
        ! function(UU, jU, eU, nU, FU) {
          const OU = Math.max(UU.width, eU),
            pU = Math.max(UU.height, nU),
            KU = FU || OU * pU > Math.max(oU * eU * nU, EU),
            [TU, wU] = KU ? [eU, nU] : [OU, pU];
          TU === UU.width && wU === UU.height ? jU.clearRect(0, 0, TU, wU) : (UU.width = TU, UU.height = wU)
        }(jU, TU, aU, zU, eU), TU.save();
        try {
          const [UU, jU] = nU ? [aU / lU.width, zU / lU.height] : [JU, JU];
          1 === UU && 1 === jU || TU.scale(UU, jU), lU.draw(TU)
        } finally {
          TU.restore()
        }
        if (null !== AU) try {
          (0, FU.m)(uU, aU, zU, performance.now() - AU)
        } catch (KU) {
          bU("could not count a leaderboard raster", KU)
        }
        return [aU, zU]
      } catch (KU) {
        bU("could not raster a text plane", KU);
        try {
          jU.width = 1
        } catch {}
        return [0, 0]
      }
    }
  },
  41751: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => qU,
      D: () => uU,
      H: () => tU,
      L: () => zU,
      P: () => fU,
      Q: () => DU,
      d: () => FU,
      e: () => JU,
      i: () => pU,
      l: () => WU,
      o: () => HU,
      s: () => AU,
      w: () => RU,
      x: () => OU
    });
    var nU = eU(2641);
    const FU = [{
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

    function OU(UU) {
      return (0, nU.k)(UU.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function pU(UU, jU) {
      const {
        numLines: eU,
        charsPerLine: nU
      } = FU[jU];
      return LU(UU, eU, nU, !1)
    }
    const KU = 7 / 8,
      TU = .25,
      wU = 8;

    function qU(UU, jU) {
      return {
        width: Math.min(UU, wU) - 2 * TU,
        height: Math.min(jU, wU) - 2 * TU
      }
    }

    function uU(UU, jU, eU) {
      const nU = qU(UU, jU),
        {
          numLines: OU,
          charsPerLine: pU
        } = FU[eU];
      return {
        numLines: Math.max(1, Math.floor(OU / KU * nU.height)),
        charsPerLine: Math.max(1, Math.floor(pU * nU.width))
      }
    }

    function AU(UU, jU, eU, nU) {
      const {
        numLines: FU,
        charsPerLine: OU
      } = uU(eU, nU, jU);
      return LU(UU, FU, OU, !1)
    }
    const lU = Math.max(...FU.map(((UU, jU) => {
        const {
          numLines: eU,
          charsPerLine: nU
        } = uU(wU, wU, jU);
        return eU * (3 * nU + 1)
      }))),
      JU = (Math.max(17e3, lU + 1e3), 32e3);

    function WU(UU) {
      return UU.slice(0, JU)
    }
    const aU = 512e3,
      zU = 64,
      fU = aU;

    function tU(UU) {
      const jU = Math.max(0, fU - UU);
      return Math.min(aU, jU)
    }

    function HU(UU, jU) {
      return UU.slice(0, tU(jU))
    }
    const DU = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Hp: {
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

    function RU(UU, jU) {
      const {
        numLines: eU,
        charsPerLine: nU
      } = DU[jU];
      return LU(UU, eU, nU, !1)
    }

    function LU(UU, jU, eU, nU, FU) {
      (FU || nU) && (UU = UU.slice(0, null !== FU && void 0 !== FU ? FU : jU * eU));
      const OU = UU.split("\n");
      if (OU.length > jU && OU.splice(jU, OU.length - jU), !nU)
        for (let pU = 0; pU < OU.length; pU++) {
          const UU = OU[pU];
          UU.length > eU && (OU[pU] = UU.substring(0, eU), OU.length < jU && OU.splice(pU + 1, 0, UU.substring(eU)))
        }
      return OU.join("\n")
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);