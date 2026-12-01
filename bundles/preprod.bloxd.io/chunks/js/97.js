export const id = 97;
export const ids = [97];
export const modules = {
  5963: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF,
      d: () => KF,
      h: () => gF,
      l: () => WF,
      n: () => iF,
      q: () => lF
    });
    var HF = pF(1518),
      oF = pF(5972);
    const vF = "skyblock_hub";

    function WF() {
      var FF;
      const jF = (0, HF.b)();
      return jF.gameNameWithVariation !== vF || null === jF.websocketUrl ? null : `${jF.websocketUrl} ${null!==(FF=jF.lobbyName)&&void 0!==FF?FF:""}`
    }
    const tF = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      KF = "other",
      zF = new Map;
    let CF = null,
      qF = new Map;

    function gF() {
      zF.clear(), CF = null
    }

    function iF(FF, jF, pF, HF) {
      var vF, gF;
      const iF = WF();
      if (null === iF) return;
      iF !== CF && (zF.clear(), CF = iF);
      const lF = (0, oF.k)(FF, {}),
        sF = "string" === typeof lF.opts ? lF.opts : null,
        ZF = "string" === typeof lF.top ? lF.top : null,
        yF = JSON.stringify(null !== (vF = lF.around) && void 0 !== vF ? vF : null),
        JF = function(FF) {
          var jF;
          const pF = null === (jF = (0, oF.k)(FF, null)) || void 0 === jF ? void 0 : jF.leaderboard;
          return "string" === typeof pF ? pF : ""
        }(sF),
        RF = null !== (gF = tF.get(JF)) && void 0 !== gF ? gF : KF;
      let DF = qF.get(RF);
      void 0 === DF && (DF = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, qF.set(RF, DF)), DF.rasters++, DF.pixels += jF * pF, DF.ms += HF;
      const hF = zF.get(JF);
      void 0 === hF ? DF.first++ : hF.text === FF ? DF.same++ : hF.top !== ZF ? DF.top++ : hF.around !== yF ? DF.around++ : DF.opts++, zF.set(JF, {
        text: FF,
        top: ZF,
        around: yF
      })
    }

    function lF() {
      const FF = qF;
      return qF = new Map, FF
    }
  },
  38424: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      g: () => WF
    });
    var HF = pF(4848);
    let oF = null,
      vF = null;

    function WF() {
      return vF ??= pF.e(257).then((() => pF(38299))).then((FF => {
        let {
          ITEM_SPRITES: jF,
          ITEM_SPRITES_WITHOUT_FILE: pF,
          ITEM_FILES_WITHOUT_SPRITE: vF
        } = FF;
        oF = function(FF, jF, pF) {
          const oF = new Set,
            vF = (0, HF.y)(jF);
          let WF = 0;
          for (const [HF, tF] of FF.entries()) HF === vF[WF] ? WF++ : oF.add(tF);
          if ("" !== pF)
            for (const tF of pF.split(HF.s)) oF.add(tF);
          return oF
        }(jF.split(HF.s), pF, vF)
      }), (FF => {
        throw vF = null, FF
      })), vF
    }

    function tF(FF) {
      var jF, pF;
      return null !== (jF = null === (pF = oF) || void 0 === pF ? void 0 : pF.has(FF)) && void 0 !== jF && jF
    }
  },
  38414: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => CF,
      f: () => KF,
      i: () => tF,
      k: () => zF
    });
    var HF = pF(2233);
    let oF = null,
      vF = 0;
    const WF = new Set;

    function tF() {
      return oF
    }

    function KF() {
      return vF
    }

    function zF(FF) {
      oF = FF, vF++, (0, HF.b)();
      for (const jF of WF) jF()
    }

    function CF(FF) {
      WF.add(FF)
    }
  },
  38416: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF,
      h: () => tF
    });
    var HF = pF(38424);
    let oF = null,
      vF = null;

    function WF() {
      return oF ??= pF.e(78).then((() => pF(43801))).catch((FF => {
        throw oF = null, FF
      })), oF
    }

    function tF() {
      return vF ??= Promise.all([WF(), (0, HF.g)()]).then((FF => {
        let [jF] = FF;
        return jF
      }), (FF => {
        throw vF = null, FF
      })), vF
    }
  },
  38327: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => hF
    });
    var HF = pF(5631),
      oF = pF(1404),
      vF = pF(632),
      WF = pF(2299),
      tF = pF(38329),
      KF = pF(38320);
    const zF = 10,
      CF = 3,
      qF = 3,
      gF = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      iF = 64,
      lF = 69;

    function sF(FF) {
      return "object" !== typeof FF || null === FF || Array.isArray(FF) ? void 0 : FF
    }
    const ZF = new Set(HF.c);

    function yF(FF, jF) {
      return "string" === typeof FF ? (0, KF.r)(FF, jF) : jF
    }

    function JF(FF) {
      return yF(FF.width, CF)
    }

    function RF(FF, jF) {
      var pF;
      const HF = null !== (pF = FF.applyTo) && void 0 !== pF ? pF : "both";
      return "both" === HF || HF === jF
    }

    function DF(FF) {
      const jF = JF(FF);
      return "glow" === FF.style ? jF * qF : Math.ceil(jF / 2) + 1
    }

    function hF(FF, jF, pF) {
      var HF, CF;
      const hF = null !== (HF = sF(FF.info)) && void 0 !== HF ? HF : {},
        bF = "string" === typeof FF.name ? FF.name : "",
        OF = hF.subtitle;
      if (Array.isArray(hF.content) && 0 === hF.content.length && !(Array.isArray(OF) && OF.length > 0)) return null;
      const YF = "number" === typeof FF.hideNameSeed ? FF.hideNameSeed : null,
        XF = "" === bF || !0 === FF.mesh ? bF : (0, oF.b)(bF, !pF.canSeeRealPlayerNames, YF);
      if (!XF && !hF.content) return null;
      const QF = "string" === typeof FF.colour ? FF.colour : "default",
        mF = Object.hasOwn(vF.w, QF) ? vF.w[QF] : void 0,
        IF = hF.content ? (0, KF.h)(hF.content, KF.c.DEFAULT_FONT_SIZE, pF, mF) : [{
          kind: "text",
          text: XF,
          size: KF.c.DEFAULT_FONT_SIZE,
          colour: mF
        }],
        MF = [],
        TF = "boolean" === typeof FF.player ? FF.player : Array.isArray(FF.ranks),
        LF = TF ? (0, tF.i)(hF.backgroundColor) : null;
      LF && MF.push({
        kind: "rank",
        rank: LF
      });
      for (const oF of Array.isArray(FF.ranks) ? FF.ranks : []) {
        const FF = (0, KF.s)(oF);
        null !== FF && void 0 !== FF && FF.nameTag && FF.visible && MF.push({
          kind: "rank",
          rank: FF
        })
      }
      MF.push(...IF);
      const xF = TF && "" !== bF ? pF.socialBadge(bF) : null;
      null !== xF && MF.push({
        kind: "rank",
        rank: WF.i[xF]
      }), "number" === typeof FF.gt && MF.push({
        kind: "text",
        text: ` ${FF.gt}m`,
        size: KF.c.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const fF = OF ? (0, KF.h)(OF, KF.c.DEFAULT_SUBTITLE_FONT_SIZE, pF) : null,
        aF = "string" === typeof hF.backgroundColor ? hF.backgroundColor : "#22283b",
        VF = "string" === typeof hF.subtitleBackgroundColor ? hF.subtitleBackgroundColor : "#1a1e2d",
        EF = sF(hF.healthbar),
        dF = sF(hF.border),
        nF = Array.isArray(FF.effects) ? FF.effects.filter((FF => "string" === typeof FF && ZF.has(FF))) : [],
        BF = "number" === typeof FF.health ? Math.max(0, Math.min(1, FF.health)) : null,
        AF = (0, KF.g)(MF, jF, pF),
        UF = (0, KF.g)(null !== fF && void 0 !== fF ? fF : [], jF, pF),
        eF = {
          width: KF.c.EFFECT_ICON_SIZE * nF.length,
          height: nF.length > 0 ? KF.c.EFFECT_ICON_SIZE : 0
        },
        GF = dF && RF(dF, "nametag") ? DF(dF) : 0,
        SF = yF(null === EF || void 0 === EF ? void 0 : EF.height, zF),
        wF = dF && RF(dF, "healthbar") ? DF(dF) : 0,
        cF = "never" === (null !== (CF = null === EF || void 0 === EF ? void 0 : EF.display) && void 0 !== CF ? CF : "onDamage") ? 0 : SF + wF,
        uF = Math.max(eF.height, GF),
        rF = Math.max(KF.c.VERTICAL_PADDING, cF, GF);
      let kF = Math.max(AF.width, UF.width, eF.width);
      if (dF) {
        const FF = DF(dF) + KF.c.HORIZONTAL_PADDING / 2;
        kF = Math.max(kF, Math.max(AF.width, UF.width) + KF.c.HORIZONTAL_PADDING + 2 * FF)
      }
      const PF = AF.height + UF.height + uF + rF,
        NF = AF.width + KF.c.HORIZONTAL_PADDING,
        Fj = UF.width + KF.c.HORIZONTAL_PADDING,
        jj = Math.max(NF, Fj),
        pj = (kF - jj) / 2,
        Hj = Math.max(eF.height, GF);
      return {
        width: kF,
        height: PF,
        draw: FF => {
          const jF = [];
          if (FF.fillStyle = aF, FF.fillRect(pj, Hj, jj, AF.height), (0, KF.q)(MF, (kF - NF) / 2 + KF.c.HORIZONTAL_PADDING / 2, Hj, AF.height, FF, pF, jF), fF) {
            const HF = Hj + AF.height;
            FF.fillStyle = VF, FF.fillRect(pj, HF, jj, UF.height), (0, KF.q)(fF, (kF - Fj) / 2 + KF.c.HORIZONTAL_PADDING / 2, HF, UF.height, FF, pF, jF)
          }
          let HF = null;
          if (null !== BF) {
            const jF = PF - SF - wF;
            null !== EF && void 0 !== EF && EF.backgroundColour && (FF.fillStyle = EF.backgroundColour, FF.fillRect(pj, jF, jj, SF)), FF.fillStyle = function(FF, jF) {
              const pF = null === FF || void 0 === FF ? void 0 : FF.foregroundColour;
              if ("string" === typeof pF) return pF;
              const HF = [...Array.isArray(pF) && pF.length > 0 ? pF : gF].sort(((FF, jF) => FF.healthFraction - jF.healthFraction)),
                oF = HF.find((FF => jF <= FF.healthFraction));
              return (null !== oF && void 0 !== oF ? oF : HF[HF.length - 1]).colour
            }(EF, BF), FF.fillRect(pj, jF, Math.round(jj * BF), SF), HF = {
              x: pj,
              y: jF,
              width: jj,
              height: SF
            }
          }
          if (dF) {
            const jF = [];
            RF(dF, "nametag") && jF.push({
              x: pj,
              y: Hj,
              width: jj,
              height: AF.height + (fF ? UF.height : 0)
            }), HF && RF(dF, "healthbar") && jF.push(HF), jF.length > 0 && function(FF, jF, pF) {
              const HF = JF(jF),
                oF = HF / 2,
                vF = FF => FF.width > 0 && FF.height > 0,
                WF = pF.map((FF => ({
                  x: FF.x + oF,
                  y: FF.y + oF,
                  width: FF.width - HF,
                  height: FF.height - HF
                }))).filter(vF);
              if (0 === WF.length) return;
              const tF = jF => {
                const pF = jF.filter(vF);
                if (0 !== pF.length) {
                  FF.beginPath();
                  for (const jF of pF) FF.rect(jF.x, jF.y, jF.width, jF.height);
                  FF.stroke()
                }
              };
              if (FF.save(), FF.strokeStyle = jF.colour, FF.lineWidth = HF, FF.lineJoin = "round", "glow" === jF.style) FF.shadowColor = jF.colour, FF.shadowBlur = HF * qF, tF(WF), tF(WF);
              else if ("double" === jF.style) {
                tF(WF);
                const FF = HF + 2;
                tF(WF.map((jF => ({
                  x: jF.x + FF,
                  y: jF.y + FF,
                  width: jF.width - 2 * FF,
                  height: jF.height - 2 * FF
                }))))
              } else tF(WF);
              FF.restore()
            }(FF, dF, jF)
          }(0, KF.j)(jF, FF);
          for (let oF = 0; oF < nF.length; oF++) {
            const jF = pF.effectImage(nF[oF]);
            jF && (FF.imageSmoothingEnabled = !1, FF.drawImage(jF, 5 + lF * oF, 5, iF, iF))
          }
        }
      }
    }
  },
  38320: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      g: () => hF,
      h: () => ZF,
      j: () => YF,
      n: () => OF,
      q: () => bF,
      r: () => gF,
      s: () => lF
    });
    var HF = pF(632),
      oF = pF(344),
      vF = pF(2303),
      WF = pF(38323);
    const tF = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      KF = 41,
      zF = tF.DEFAULT_FONT_SIZE + tF.VERTICAL_PADDING / 2;

    function CF(FF) {
      return `bolder ${FF}px 'Jetbrains Mono'`
    }

    function qF(FF) {
      return "object" === typeof FF && null !== FF
    }

    function gF(FF, jF) {
      const pF = "number" === typeof FF ? FF : "string" === typeof FF ? Number(FF.replace("px", "")) : NaN;
      return Number.isFinite(pF) && pF > 0 ? pF : jF
    }

    function iF(FF) {
      return qF(FF) ? FF : void 0
    }

    function lF(FF) {
      const jF = "number" === typeof FF ? HF.x[FF] : FF;
      return "string" === typeof jF && Object.hasOwn(HF.k, jF) ? HF.k[jF] : void 0
    }

    function sF(FF, jF) {
      return "string" === typeof FF ? FF : qF(FF) ? "string" === typeof FF.translationKey ? jF.translate(FF.translationKey, FF.params).map((FF => "string" === typeof FF ? FF : FF.icon)).join("") : "string" === typeof FF.entityName ? jF.shownPlayerName(FF.entityName) : "" : void 0 === FF || null === FF ? "" : String(FF)
    }

    function ZF(FF, jF, pF, HF) {
      if (!Array.isArray(FF)) return [];
      const vF = [];
      for (const zF of FF) {
        var WF, KF;
        if (qF(zF) && "chatTag" in zF) {
          vF.push({
            kind: "rank",
            rank: zF
          });
          continue
        }
        if (qF(zF) && "icon" in zF && !("mainRGB" in zF)) {
          const FF = iF(zF.style);
          vF.push({
            kind: "icon",
            icon: String(zF.icon),
            size: gF(null === FF || void 0 === FF ? void 0 : FF.fontSize, tF.DEFAULT_FONT_SIZE),
            colour: (0, oF.$b)(FF)
          });
          continue
        }
        if (qF(zF) && (0, oF.zb)(zF)) {
          vF.push({
            kind: "text",
            text: "",
            size: jF,
            colour: HF
          });
          continue
        }
        let FF, CF;
        qF(zF) && (0, oF.vb)(zF) ? (FF = pF.keyBindingText(String(zF.action)), CF = iF(zF.style)) : qF(zF) && "str" in zF ? (FF = zF.str, CF = iF(zF.style)) : FF = zF;
        const lF = gF(null === (WF = CF) || void 0 === WF ? void 0 : WF.fontSize, jF),
          ZF = null !== (KF = (0, oF.$b)(CF)) && void 0 !== KF ? KF : HF;
        if (qF(FF) && "string" === typeof FF.translationKey) {
          const jF = pF.translate(FF.translationKey, FF.params);
          if (jF.some((FF => "string" !== typeof FF))) {
            for (const FF of jF) vF.push("string" === typeof FF ? {
              kind: "text",
              text: FF,
              size: lF,
              colour: ZF
            } : {
              kind: "icon",
              icon: FF.icon,
              size: lF
            });
            continue
          }
        }
        vF.push({
          kind: "text",
          text: sF(FF, pF),
          size: lF,
          colour: ZF
        })
      }
      return vF
    }

    function yF(FF) {
      return void 0 !== FF && "rank" !== FF.kind
    }

    function JF(FF, jF) {
      const pF = yF(FF),
        HF = yF(jF);
      return void 0 === FF && !HF || !pF && void 0 === jF ? 0 : pF !== HF ? .5 * tF.HORIZONTAL_PADDING : 0
    }

    function RF(FF) {
      return "rank" === FF.kind ? tF.DEFAULT_FONT_SIZE : FF.size
    }

    function DF(FF, jF, pF) {
      return "icon" === FF.kind ? FF.size : "rank" === FF.kind ? FF.rank.icon === HF.q ? zF * vF.e : function(FF, jF) {
        const pF = jF.rankIcon(FF.rank.icon);
        return pF ? KF * (pF.width / pF.height) : KF
      }(FF, pF) + tF.HORIZONTAL_PADDING : (pF.glyphsShown(FF.text), jF.font = CF(FF.size), jF.measureText(FF.text).width)
    }

    function hF(FF, jF, pF) {
      if (0 === FF.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let HF = 0;
      for (const WF of FF) HF = Math.max(HF, RF(WF));
      const oF = [];
      let vF = JF(void 0, FF[0]);
      for (let WF = 0; WF < FF.length; WF++) {
        const HF = vF;
        vF += DF(FF[WF], jF, pF), vF += JF(FF[WF], FF[WF + 1]), oF.push({
          x: HF,
          width: vF - HF
        })
      }
      return {
        width: vF,
        height: HF + tF.VERTICAL_PADDING,
        sizes: oF
      }
    }

    function bF(FF, jF, pF, HF, oF, vF, WF) {
      jF += JF(void 0, FF[0]);
      for (let tF = 0; tF < FF.length; tF++) {
        const KF = OF(FF[tF], jF, pF, HF, oF, vF, WF);
        jF += 0 === KF ? 0 : KF + JF(FF[tF], FF[tF + 1])
      }
    }

    function OF(FF, jF, pF, oF, qF, gF, iF, lF) {
      var sF;
      if ("icon" === FF.kind) {
        const HF = (0, WF.d)(FF.icon);
        var ZF;
        if (HF) return function(FF, jF, pF, HF, oF, vF) {
          const WF = HF / Math.max(FF.width, FF.height);
          XF(vF, new Path2D(FF.path), jF + (HF - FF.width * WF) / 2, pF + (HF - FF.height * WF) / 2, WF, oF, "black")
        }(HF, jF, pF + tF.VERTICAL_PADDING / 2, FF.size, null !== (ZF = FF.colour) && void 0 !== ZF ? ZF : "white", qF), FF.size;
        const oF = gF.iconImage(FF.icon);
        return oF && iF.push({
          image: oF,
          x: jF,
          y: pF + tF.VERTICAL_PADDING / 2,
          size: FF.size
        }), FF.size
      }
      if ("rank" === FF.kind) {
        const WF = null !== lF && void 0 !== lF ? lF : DF(FF, qF, gF);
        return function(FF, jF, pF, oF, WF, tF, CF) {
          var qF, gF;
          const {
            rank: iF
          } = FF;
          if (iF.icon === HF.q) return void(0, vF.l)(tF, jF, pF + (WF - zF) / 2, zF);
          tF.fillStyle = iF.mainRGB, tF.fillRect(jF, pF, oF, WF);
          const lF = CF.rankIcon(iF.icon);
          if (!lF) return;
          const sF = KF / lF.height,
            ZF = jF + (oF - lF.width * sF) / 2,
            yF = pF + (WF - KF) / 2;
          XF(tF, new Path2D(lF.path), ZF, yF, sF, (null === (qF = iF.nameTag) || void 0 === qF ? void 0 : qF.iconRGB) || "white", (null === (gF = iF.nameTag) || void 0 === gF ? void 0 : gF.iconShadowRGB) || "black")
        }(FF, jF, pF, WF, oF, qF, gF), WF
      }
      if (0 === FF.text.length) return 0;
      const yF = CF(FF.size);
      qF.font = yF;
      const JF = null !== lF && void 0 !== lF ? lF : qF.measureText(FF.text).width;
      return function(FF, jF, pF, HF, oF, vF) {
        const WF = tF.TEXT_SHADOW_WIDTH;
        vF.font = HF, vF.fillStyle = "black";
        for (const tF of [-1, 1])
          for (const HF of [-1, 1]) vF.fillText(FF, jF + WF * tF, pF + WF * HF);
        vF.fillStyle = oF, vF.fillText(FF, jF, pF)
      }(FF.text, jF, pF + oF - tF.VERTICAL_PADDING + 5, yF, null !== (sF = FF.colour) && void 0 !== sF ? sF : "white", qF), JF
    }

    function YF(FF, jF) {
      for (const {
          image: pF,
          x: HF,
          y: oF,
          size: vF
        }
        of FF) jF.imageSmoothingEnabled = !1, jF.drawImage(pF, HF, oF, vF, vF)
    }

    function XF(FF, jF, pF, HF, oF, vF, WF) {
      const KF = tF.TEXT_SHADOW_WIDTH;
      for (const tF of [-1, 1])
        for (const vF of [-1, 1]) QF(FF, jF, pF + KF * tF, HF + KF * vF, oF, WF);
      QF(FF, jF, pF, HF, oF, vF)
    }

    function QF(FF, jF, pF, HF, oF, vF) {
      FF.save(), FF.translate(pF, HF), FF.scale(oF, oF), FF.fillStyle = vF, FF.fill(jF), FF.restore()
    }
  },
  38405: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => rF,
      i: () => pj,
      m: () => GF,
      o: () => wF,
      s: () => cF,
      w: () => uF,
      x: () => vj,
      B: () => SF,
      E: () => UF
    });
    var HF = pF(5631),
      oF = pF(5654),
      vF = pF(36058),
      WF = pF(4842),
      tF = pF(4835),
      KF = pF(1567),
      zF = pF(38316),
      CF = pF(84),
      qF = pF(1396),
      gF = pF(38329),
      iF = pF(38414),
      lF = pF(38416),
      sF = pF(9706),
      ZF = pF(9110),
      yF = pF(9297),
      JF = pF(9415),
      RF = pF(9561),
      DF = pF(9576),
      hF = pF(9588),
      bF = pF(38323);
    const OF = {
        youtube: sF.h,
        "person-military-pointing": ZF.g,
        sparkle: yF.d,
        user: JF.g,
        wifi: RF.faWifi,
        wrench: DF.c,
        zap: hF.f,
        ...gF.c
      },
      YF = new Map(Object.entries(OF).map((FF => {
        let [jF, pF] = FF;
        return [jF, (0, bF.c)(pF)]
      })));
    let XF = !1;
    const QF = new Set;
    var mF = pF(38433);
    const IF = "Jetbrains Mono",
      MF = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      TF = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function LF(FF) {
      return FF.split(",").map((FF => {
        const [jF, pF = jF] = FF.slice(2).split("-");
        return [parseInt(jF, 16), parseInt(pF, 16)]
      }))
    }
    const xF = {
        latin: LF(MF),
        rest: LF(TF)
      },
      fF = new RegExp(`[${xF.rest.map((FF=>{let[jF,pF]=FF;return`\\u{${jF.toString(16)}}-\\u{${pF.toString(16)}}`})).join("")}]`, "u");

    function aF(FF) {
      return jF => {
        console.warn(`[bloxd-wasm-client] the text font's ${FF} file did not load`, jF)
      }
    }
    const VF = 397,
      EF = 1,
      dF = {
        translate: FF => [FF],
        keyBindingText: FF => FF,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let nF = null,
      BF = 0,
      AF = "none";

    function UF() {
      return BF
    }
    const eF = new Set;

    function GF(FF) {
      return eF.add(FF), () => {
        eF.delete(FF)
      }
    }

    function SF() {
      BF++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? AF = "all" : "none" === AF && (AF = "notBoards");
      for (const FF of eF) FF()
    }(0, gF.j)((() => {
      SF(!1)
    })), (0, KF.t)((() => {
      (function() {
        const FF = XF;
        return XF = !1, FF
      })() && SF(!1)
    }));
    const wF = new class {
      constructor(FF) {
        this.loaded = FF, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(IF, `url(${(0,mF.f)()}) format("woff2")`, {
            unicodeRange: MF
          }).load().then((FF => {
            document.fonts.add(FF), this.loaded()
          }), aF("Latin"));
          const FF = new FontFace(IF, `url(${(0,mF.j)()}) format("woff2")`, {
            unicodeRange: TF,
            display: "swap"
          });
          document.fonts.add(FF), FF.loaded.then((() => {
            this.loaded()
          }), aF("rest")), this.rest = FF, this.restWanted && FF.load()
        }
        return this.latin
      }
      loadRest() {
        var FF;
        this.restWanted || (this.restWanted = !0, null === (FF = this.rest) || void 0 === FF || FF.load())
      }
      async untilLoadedFor(FF) {
        await this.load(), this.loadFor(FF), await document.fonts.load(`16px '${IF}'`, FF).catch((jF => {
          console.warn("[bloxd-wasm-client] the text font did not load for", FF, jF)
        }))
      }
      loadFor(FF) {
        !this.restWanted && fF.test(FF) && this.loadRest()
      }
    }(SF);

    function cF(FF) {
      Object.assign(dF, FF), dF.loadsFontRest && wF.loadRest(), SF(!1)
    }

    function uF(FF) {
      FF !== nF && (nF = FF, SF())
    }

    function rF(FF) {
      if ("none" === AF || null === FF) return;
      FF(VF, "all" === AF ? 0 : EF, new Uint8Array(0)) && (AF = "none")
    }
    const kF = new Map,
      PF = new Map;

    function NF(FF, jF, pF) {
      var HF;
      const oF = pF ? `${FF}#${pF.join(",")}` : FF,
        vF = kF.get(oF);
      if (vF) return vF.image;
      const WF = {
        image: null !== (HF = PF.get(oF)) && void 0 !== HF ? HF : null
      };
      return kF.set(oF, WF), jF().then((async FF => {
        if (null === FF) return null;
        const jF = new Image;
        jF.crossOrigin = "anonymous", jF.src = FF, await jF.decode();
        const HF = await createImageBitmap(jF);
        if (!pF) return HF;
        try {
          return function(FF, jF) {
            let [pF, HF, oF] = jF;
            const vF = (0, zF.f)(FF.width, FF.height),
              {
                canvas: WF
              } = vF;
            return vF.drawImage(FF, 0, 0), vF.globalCompositeOperation = "multiply", vF.fillStyle = `rgb(${pF}, ${HF}, ${oF})`, vF.fillRect(0, 0, WF.width, WF.height), vF.globalCompositeOperation = "destination-in", vF.drawImage(FF, 0, 0), WF
          }(HF, pF)
        } finally {
          HF.close()
        }
      })).then((FF => {
        kF.get(oF) === WF && PF.delete(oF), FF !== WF.image && (WF.image = FF, SF(!1))
      }), (jF => {
        console.warn(`[bloxd-wasm-client] text icon ${FF} did not load`, jF), kF.get(oF) === WF && (kF.delete(oF), PF.delete(oF), null !== WF.image && SF(!1))
      })), WF.image
    }(0, iF.e)((() => {
      PF.clear();
      for (const [FF, {
          image: jF
        }] of kF) null !== jF && PF.set(FF, jF);
      kF.clear(), SF(!1)
    }));
    const Fj = new Set(HF.c),
      jj = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function pj() {
      (0, lF.h)().catch((() => {}))
    }

    function Hj(FF) {
      return Fj.has(FF) ? NF(`icon:${FF}`, (async () => {
        var jF, pF;
        return null !== (jF = null === (pF = (0, iF.i)()) || void 0 === pF ? void 0 : pF.textureUrl(FF)) && void 0 !== jF ? jF : (await (0, lF.d)()).ingameIconUrl(FF)
      })) : null
    }
    let oj = "unasked";
    const vj = {
      get canSeeRealPlayerNames() {
        return CF.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return CF.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return nF
      },
      shownPlayerName: FF => (0, qF.e)(FF, dF.hiddenNames),
      translate: (FF, jF) => {
        const pF = "object" === typeof jF && null !== jF ? jF : void 0;
        return dF.translate(FF, (0, qF.g)(pF, dF.hiddenNames))
      },
      keyBindingText: FF => dF.keyBindingText(FF),
      socialBadge: FF => dF.socialBadge(FF, dF.hiddenNames),
      iconImage: function(FF) {
        if (Fj.has(FF)) return Hj(FF);
        if ("unasked" === oj && (oj = "loading", (0, tF.e)().then((() => {
            oj = "in", SF(!1)
          }), (FF => {
            oj = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", FF)
          }))), "in" !== oj) return null;
        const jF = (0, WF.e)(FF),
          pF = void 0 === jF ? void 0 : (0, vF.itemTypeNameOf)(jF);
        if ("Gun" === pF) return null;
        const HF = (0, tF.c)(FF),
          KF = void 0 !== pF && jj.has(pF);
        if (KF && void 0 === HF) return null;
        const zF = void 0 !== jF && "GrayscaleArmour" === (0, vF.itemTypeOf)(jF) || Object.hasOwn(oF.c, FF),
          CF = null !== HF && void 0 !== HF ? HF : FF;
        return NF(KF ? `block:${CF}` : `item:${CF}`, (async () => {
          var FF, jF;
          const pF = (0, iF.i)(),
            HF = await (0, lF.h)();
          return null !== (FF = null !== (jF = null === pF || void 0 === pF ? void 0 : pF.textureUrl(CF)) && void 0 !== jF ? jF : HF.itemSpriteUrl(CF)) && void 0 !== FF ? FF : KF ? null : HF.notFoundUrl()
        }), zF ? (0, oF.d)(FF) : void 0)
      },
      effectImage: Hj,
      rankIcon: function(FF) {
        const jF = YF.get(FF);
        if (jF) return jF;
        const pF = (0, KF.h)(FF, (0, KF.n)(FF));
        if (!pF) return (0, KF.l)("brands") && (0, KF.l)("solid") ? QF.has(FF) || (QF.add(FF), console.warn(`[bloxd-wasm-client] unknown rank icon "${FF}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : XF = !0, null;
        const HF = (0, bF.c)(pF);
        return YF.set(FF, HF), HF
      },
      glyphsShown: FF => {
        wF.loadFor(FF)
      }
    }
  },
  38309: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => JF,
      d: () => eF,
      g: () => LF,
      k: () => aF
    });
    var HF = pF(38399),
      oF = pF(5963),
      vF = pF(4155),
      WF = pF(38316),
      tF = pF(38318),
      KF = pF(38320);

    function zF(FF, jF, pF) {
      const HF = "object" === typeof FF && null !== FF ? FF : {},
        oF = function(FF, jF, pF) {
          if (!Array.isArray(FF) || 0 === FF.length) return [];
          const HF = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const vF of (0, KF.h)(FF, KF.c.DEFAULT_FONT_SIZE, pF)) {
            if ("text" !== vF.kind) {
              HF[HF.length - 1].items.push({
                content: vF,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === vF.text.length) continue;
            const FF = HF[HF.length - 1].items.reduce(((FF, jF) => FF + ("text" === jF.content.kind ? (0, tF.e)(jF.content.text) : jF.chars)), 0);
            (0, tF.f)(vF.text, FF).forEach(((FF, jF) => {
              jF > 0 && HF.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), FF.length > 0 && HF[HF.length - 1].items.push({
                content: {
                  ...vF,
                  text: FF
                },
                chars: FF.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let oF = KF.c.VERTICAL_PADDING / 2;
          for (const vF of HF) {
            if (0 === vF.items.length) continue;
            const {
              width: FF,
              height: HF,
              sizes: WF
            } = (0, KF.g)(vF.items.map((FF => FF.content)), jF, pF);
            vF.items.forEach(((FF, jF) => {
              FF.size = WF[jF]
            })), vF.width = FF, vF.height = HF, vF.y = oF, oF += HF + KF.c.LINE_SPACING
          }
          return HF
        }(HF.content, jF, pF);
      let vF = 0,
        WF = KF.c.VERTICAL_PADDING,
        zF = 0;
      for (const tF of oF) {
        vF = Math.max(vF, tF.width + 2 * KF.c.HORIZONTAL_PADDING), WF += tF.height + KF.c.LINE_SPACING;
        for (const FF of tF.items) zF += FF.chars
      }
      const CF = "string" === typeof HF.backgroundColor ? HF.backgroundColor : "#22283b";
      return {
        width: vF,
        height: WF,
        chars: zF,
        draw: (FF, jF) => {
          const HF = [];
          if (FF.fillStyle = CF, FF.fillRect(0, 0, vF, WF), null === jF)
            for (const vF of oF) vF.items.length > 0 && (0, KF.q)(vF.items.map((FF => FF.content)), 0, vF.y, vF.height, FF, pF, HF);
          else {
            let vF = 0;
            for (const WF of oF)
              for (const oF of WF.items) {
                if (vF >= jF) break;
                const tF = "text" === oF.content.kind ? {
                  ...oF.content,
                  text: oF.content.text.substring(0, jF - vF)
                } : oF.content;
                (0, KF.n)(tF, oF.size.x, WF.y, WF.height, FF, pF, HF, oF.size.width), vF += oF.chars
              }
          }(0, KF.j)(HF, FF)
        }
      }
    }
    var CF = pF(38327),
      qF = pF(38391);
    const gF = 256,
      iF = 1024,
      lF = {
        width: 1,
        height: 7 / 8
      };
    var sF = pF(5972);
    const ZF = {
      leaderboard: ""
    };
    var yF = pF(38405);
    const JF = {
        Nametag: 1,
        MultilineText: 2,
        Board: 3,
        Leaderboard: 4
      },
      RF = 2048,
      DF = 256,
      hF = 10,
      bF = 4,
      OF = 65536,
      YF = new TextDecoder;
    let XF = yF.x,
      QF = -1;
    const mF = new Map,
      IF = new Map;
    let MF = 0;
    const TF = new TextEncoder;

    function LF(FF, jF) {
      const pF = TF.encode(JSON.stringify(jF)),
        HF = new Uint8Array(pF.length + 1);
      return HF[0] = FF, HF.set(pF, 1), HF
    }
    const xF = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        gt: null,
        hideNameSeed: null
      },
      fF = [LF(JF.Nametag, xF), LF(JF.Nametag, {
        ...xF,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), LF(JF.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...HF.c.map(((FF, jF) => LF(JF.Board, {
        shared: {
          text: "Ag",
          textSize: jF
        },
        w: 0,
        h: 0
      })))];

    function aF(FF) {
      yF.o.load().then((() => {
        if (FF()) return;
        const jF = (0, WF.f)(1, 1, {
          willReadFrequently: !0
        });
        var pF;
        jF && (pF = jF.canvas, fF.map((FF => eF(FF, pF))))
      }))
    }
    let VF = yF.E;

    function EF() {
      mF.clear(), IF.clear()
    }

    function dF(FF, jF) {
      const pF = FF.get(jF);
      return void 0 !== pF && (FF.delete(jF), FF.set(jF, pF)), pF
    }

    function nF(FF, jF, pF) {
      FF.set(jF, pF), FF.size > DF && FF.delete(FF.keys().next().value)
    }

    function BF(FF, jF, pF) {
      if (FF === JF.Nametag) {
        let FF = dF(mF, jF);
        return void 0 === FF && (FF = (0, CF.b)(JSON.parse(jF), pF, XF), nF(mF, jF, FF)), FF
      }
      if (FF === JF.MultilineText) {
        var oF;
        const FF = JSON.parse(jF),
          HF = JSON.stringify(null !== (oF = FF.box) && void 0 !== oF ? oF : null),
          vF = "number" === typeof FF.shown ? FF.shown : null;
        let WF = dF(IF, HF);
        void 0 === WF && (WF = zF(FF.box, pF, XF), nF(IF, HF, WF));
        const tF = null === vF ? null : Math.min(Math.max(0, Math.floor(vF)), WF.chars),
          KF = WF;
        return {
          width: KF.width,
          height: KF.height,
          draw: FF => {
            KF.draw(FF, tF)
          }
        }
      }
      if (FF === JF.Board) return function(FF, jF) {
        var pF;
        if (!jF.canSeePlayerWrittenText) return null;
        const {
          shared: oF,
          w: vF = 0,
          h: WF = 0
        } = FF, tF = !vF;
        let KF;
        if (tF) {
          var zF, CF;
          KF = null !== (zF = null === oF || void 0 === oF || null === (CF = oF.text) || void 0 === CF ? void 0 : CF.toString()) && void 0 !== zF ? zF : ""
        } else {
          if ("string" !== typeof(null === oF || void 0 === oF ? void 0 : oF.text)) return null;
          KF = oF.text
        }
        if ("" === KF.trim()) return null;
        const sF = null !== (pF = null === oF || void 0 === oF ? void 0 : oF.textSize) && void 0 !== pF ? pF : 0,
          ZF = HF.c[sF].ingameFontSize;
        let yF = lF,
          JF = gF;
        tF || (KF = (0, HF.s)(KF, sF, vF, WF), yF = (0, HF.B)(vF, WF), JF = Math.min(gF, iF / Math.max(yF.width, yF.height)));
        const RF = Math.round(JF * yF.width),
          DF = Math.round(JF * yF.height),
          hF = JF / gF;
        return {
          width: RF,
          height: DF,
          draw: FF => {
            qF.d.fontSize = ZF * hF, qF.d.fontWeight = "bold", qF.d.font = "'Jetbrains Mono', monospace", qF.d.drawText(FF, KF, 0, (-10 - 7 * sF) * hF, RF, DF)
          }
        }
      }(JSON.parse(jF), XF);
      if (FF === JF.Leaderboard) return function(FF, jF, pF) {
        var HF;
        const oF = (0, sF.k)(FF.opts, ZF),
          vF = (0, sF.d)(oF, pF),
          WF = {
            top: (0, sF.h)(oF, (0, sF.n)(FF.top)),
            around: null !== (HF = FF.around) && void 0 !== HF ? HF : null,
            showPlayerText: jF.canSeePlayerWrittenText,
            localPlayerDbId: jF.localPlayerDbId
          };
        return {
          width: vF.pixelWidth,
          height: vF.pixelHeight,
          draw: FF => {
            const {
              a: jF,
              d: pF
            } = FF.getTransform();
            (0, sF.b)(FF, Math.round(vF.pixelWidth * jF), Math.round(vF.pixelHeight * pF), vF, oF, WF)
          }
        }
      }(JSON.parse(jF), XF, RF);
      throw new Error(`unknown text plane kind ${FF}`)
    }

    function AF(FF, jF) {
      MF < hF && (MF++, console.warn(`[bloxd-wasm-client] ${FF}`, jF))
    }
    const UF = 2 ** Math.floor(Math.log2(RF));

    function eF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (FF.length < 2) return [0, 0];
        const KF = (0, WF.e)(jF);
        if (!KF) return [0, 0];
        const zF = VF();
        zF !== QF && (QF = zF, EF());
        const [CF] = FF, qF = YF.decode(FF.subarray(1));
        CF !== JF.Board && CF !== JF.Leaderboard || !XF.canSeePlayerWrittenText || XF.glyphsShown(qF);
        const gF = CF === JF.Leaderboard && (0, vF.r)("boards") ? performance.now() : null;
        let iF;
        KF.save();
        try {
          iF = BF(CF, qF, KF)
        } finally {
          KF.restore()
        }
        if (null === iF || !(iF.width > 0 && iF.height > 0)) return [0, 0];
        const lF = Math.min(1, RF / iF.width, RF / iF.height),
          sF = FF => HF ? function(FF) {
            const jF = 2 ** Math.ceil(Math.log2(FF));
            return Math.min(UF, jF - FF > FF - jF / 2 ? jF / 2 : jF)
          }(FF) : Math.min(RF, Math.ceil(FF * lF)),
          [ZF, yF] = [sF(iF.width), sF(iF.height)];
        ! function(FF, jF, pF, HF, oF) {
          const vF = Math.max(FF.width, pF),
            WF = Math.max(FF.height, HF),
            tF = oF || vF * WF > Math.max(bF * pF * HF, OF),
            [KF, zF] = tF ? [pF, HF] : [vF, WF];
          KF === FF.width && zF === FF.height ? jF.clearRect(0, 0, KF, zF) : (FF.width = KF, FF.height = zF)
        }(jF, KF, ZF, yF, pF), KF.save();
        try {
          const [FF, jF] = HF ? [ZF / iF.width, yF / iF.height] : [lF, lF];
          1 === FF && 1 === jF || KF.scale(FF, jF), iF.draw(KF)
        } finally {
          KF.restore()
        }
        if (null !== gF) try {
          (0, oF.n)(qF, ZF, yF, performance.now() - gF)
        } catch (tF) {
          AF("could not count a leaderboard raster", tF)
        }
        return [ZF, yF]
      } catch (tF) {
        AF("could not raster a text plane", tF);
        try {
          jF.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);