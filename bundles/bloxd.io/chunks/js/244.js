export const id = 244;
export const ids = [244];
export const modules = {
  37775: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      i: () => WJ
    });
    var eJ = cJ(4593);
    let sJ = null,
      nJ = null;

    function WJ() {
      return nJ ??= cJ.e(242).then((() => cJ(37633))).then((JJ => {
        let {
          ITEM_SPRITES: ZJ,
          ITEM_SPRITES_WITHOUT_FILE: cJ,
          ITEM_FILES_WITHOUT_SPRITE: nJ
        } = JJ;
        sJ = function(JJ, ZJ, cJ) {
          const sJ = new Set,
            nJ = (0, eJ.r)(ZJ);
          let WJ = 0;
          for (const [eJ, PJ] of JJ.entries()) eJ === nJ[WJ] ? WJ++ : sJ.add(PJ);
          if ("" !== cJ)
            for (const PJ of cJ.split(eJ.n)) sJ.add(PJ);
          return sJ
        }(ZJ.split(eJ.n), cJ, nJ)
      }), (JJ => {
        throw nJ = null, JJ
      })), nJ
    }

    function PJ(JJ) {
      var ZJ, cJ;
      return null !== (ZJ = null === (cJ = sJ) || void 0 === cJ ? void 0 : cJ.has(JJ)) && void 0 !== ZJ && ZJ
    }
  },
  37761: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => iJ,
      e: () => xJ,
      i: () => PJ,
      l: () => FJ
    });
    var eJ = cJ(2094);
    let sJ = null,
      nJ = 0;
    const WJ = new Set;

    function PJ() {
      return sJ
    }

    function xJ() {
      return nJ
    }

    function FJ(JJ) {
      sJ = JJ, nJ++, (0, eJ.d)();
      for (const ZJ of WJ) ZJ()
    }

    function iJ(JJ) {
      WJ.add(JJ)
    }
  },
  37768: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ,
      g: () => PJ
    });
    var eJ = cJ(37775);
    let sJ = null,
      nJ = null;

    function WJ() {
      return sJ ??= cJ.e(74).then((() => cJ(43176))).catch((JJ => {
        throw sJ = null, JJ
      })), sJ
    }

    function PJ() {
      return nJ ??= Promise.all([WJ(), (0, eJ.i)()]).then((JJ => {
        let [ZJ] = JJ;
        return ZJ
      }), (JJ => {
        throw nJ = null, JJ
      })), nJ
    }
  },
  37679: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => LJ
    });
    var eJ = cJ(5274),
      sJ = cJ(1297),
      nJ = cJ(631),
      WJ = cJ(2202),
      PJ = cJ(37688),
      xJ = cJ(37675);
    const FJ = 10,
      iJ = 3,
      hJ = 3,
      SJ = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      RJ = 64,
      CJ = 69,
      tJ = {
        icon: WJ.c,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function gJ(JJ) {
      return "object" !== typeof JJ || null === JJ || Array.isArray(JJ) ? void 0 : JJ
    }
    const pJ = new Set(eJ.c);

    function qJ(JJ, ZJ) {
      return "string" === typeof JJ ? (0, xJ.s)(JJ, ZJ) : ZJ
    }

    function jJ(JJ) {
      return qJ(JJ.width, iJ)
    }

    function IJ(JJ, ZJ) {
      var cJ;
      const eJ = null !== (cJ = JJ.applyTo) && void 0 !== cJ ? cJ : "both";
      return "both" === eJ || eJ === ZJ
    }

    function wJ(JJ) {
      const ZJ = jJ(JJ);
      return "glow" === JJ.style ? ZJ * hJ : Math.ceil(ZJ / 2) + 1
    }

    function LJ(JJ, ZJ, cJ) {
      var eJ, WJ;
      const iJ = null !== (eJ = gJ(JJ.info)) && void 0 !== eJ ? eJ : {},
        LJ = "string" === typeof JJ.name ? JJ.name : "",
        AJ = iJ.subtitle;
      if (Array.isArray(iJ.content) && 0 === iJ.content.length && !(Array.isArray(AJ) && AJ.length > 0)) return null;
      const bJ = "number" === typeof JJ.hideNameSeed ? JJ.hideNameSeed : null,
        EJ = "" === LJ || !0 === JJ.mesh ? LJ : (0, sJ.e)(LJ, !cJ.canSeeRealPlayerNames, bJ);
      if (!EJ && !iJ.content) return null;
      const HJ = "string" === typeof JJ.colour ? JJ.colour : "default",
        aJ = Object.hasOwn(nJ.x, HJ) ? nJ.x[HJ] : void 0,
        vJ = iJ.content ? (0, xJ.h)(iJ.content, xJ.e.DEFAULT_FONT_SIZE, cJ, aJ) : [{
          kind: "text",
          text: EJ,
          size: xJ.e.DEFAULT_FONT_SIZE,
          colour: aJ
        }],
        zJ = [],
        QJ = "boolean" === typeof JJ.player ? JJ.player : Array.isArray(JJ.ranks),
        VJ = QJ ? (0, PJ.g)(iJ.backgroundColor) : null;
      VJ && zJ.push({
        kind: "rank",
        rank: VJ
      });
      for (const sJ of Array.isArray(JJ.ranks) ? JJ.ranks : []) {
        const JJ = (0, xJ.u)(sJ);
        null !== JJ && void 0 !== JJ && JJ.nameTag && JJ.visible && zJ.push({
          kind: "rank",
          rank: JJ
        })
      }
      zJ.push(...vJ), QJ && "" !== LJ && cJ.isFriend(LJ) && zJ.push({
        kind: "rank",
        rank: tJ
      }), "number" === typeof JJ.NW && zJ.push({
        kind: "text",
        text: ` ${JJ.NW}m`,
        size: xJ.e.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const GJ = AJ ? (0, xJ.h)(AJ, xJ.e.DEFAULT_SUBTITLE_FONT_SIZE, cJ) : null,
        kJ = "string" === typeof iJ.backgroundColor ? iJ.backgroundColor : "#22283b",
        dJ = "string" === typeof iJ.subtitleBackgroundColor ? iJ.subtitleBackgroundColor : "#1a1e2d",
        MJ = gJ(iJ.healthbar),
        YJ = gJ(iJ.border),
        uJ = Array.isArray(JJ.effects) ? JJ.effects.filter((JJ => "string" === typeof JJ && pJ.has(JJ))) : [],
        OJ = "number" === typeof JJ.health ? Math.max(0, Math.min(1, JJ.health)) : null,
        KJ = (0, xJ.f)(zJ, ZJ, cJ),
        lJ = (0, xJ.f)(null !== GJ && void 0 !== GJ ? GJ : [], ZJ, cJ),
        NJ = {
          width: xJ.e.EFFECT_ICON_SIZE * uJ.length,
          height: uJ.length > 0 ? xJ.e.EFFECT_ICON_SIZE : 0
        },
        yJ = YJ && IJ(YJ, "nametag") ? wJ(YJ) : 0,
        DJ = qJ(null === MJ || void 0 === MJ ? void 0 : MJ.height, FJ),
        BJ = YJ && IJ(YJ, "healthbar") ? wJ(YJ) : 0,
        rJ = "never" === (null !== (WJ = null === MJ || void 0 === MJ ? void 0 : MJ.display) && void 0 !== WJ ? WJ : "onDamage") ? 0 : DJ + BJ,
        mJ = Math.max(NJ.height, yJ),
        fJ = Math.max(xJ.e.VERTICAL_PADDING, rJ, yJ);
      let XJ = Math.max(KJ.width, lJ.width, NJ.width);
      if (YJ) {
        const JJ = wJ(YJ) + xJ.e.HORIZONTAL_PADDING / 2;
        XJ = Math.max(XJ, Math.max(KJ.width, lJ.width) + xJ.e.HORIZONTAL_PADDING + 2 * JJ)
      }
      const UJ = KJ.height + lJ.height + mJ + fJ,
        TJ = KJ.width + xJ.e.HORIZONTAL_PADDING,
        oJ = lJ.width + xJ.e.HORIZONTAL_PADDING,
        JZ = Math.max(TJ, oJ),
        ZZ = (XJ - JZ) / 2,
        cZ = Math.max(NJ.height, yJ);
      return {
        width: XJ,
        height: UJ,
        draw: JJ => {
          const ZJ = [];
          if (JJ.fillStyle = kJ, JJ.fillRect(ZZ, cZ, JZ, KJ.height), (0, xJ.o)(zJ, (XJ - TJ) / 2 + xJ.e.HORIZONTAL_PADDING / 2, cZ, KJ.height, JJ, cJ, ZJ), GJ) {
            const eJ = cZ + KJ.height;
            JJ.fillStyle = dJ, JJ.fillRect(ZZ, eJ, JZ, lJ.height), (0, xJ.o)(GJ, (XJ - oJ) / 2 + xJ.e.HORIZONTAL_PADDING / 2, eJ, lJ.height, JJ, cJ, ZJ)
          }
          let eJ = null;
          if (null !== OJ) {
            const ZJ = UJ - DJ - BJ;
            null !== MJ && void 0 !== MJ && MJ.backgroundColour && (JJ.fillStyle = MJ.backgroundColour, JJ.fillRect(ZZ, ZJ, JZ, DJ)), JJ.fillStyle = function(JJ, ZJ) {
              const cJ = null === JJ || void 0 === JJ ? void 0 : JJ.foregroundColour;
              if ("string" === typeof cJ) return cJ;
              const eJ = [...Array.isArray(cJ) && cJ.length > 0 ? cJ : SJ].sort(((JJ, ZJ) => JJ.healthFraction - ZJ.healthFraction)),
                sJ = eJ.find((JJ => ZJ <= JJ.healthFraction));
              return (null !== sJ && void 0 !== sJ ? sJ : eJ[eJ.length - 1]).colour
            }(MJ, OJ), JJ.fillRect(ZZ, ZJ, Math.round(JZ * OJ), DJ), eJ = {
              x: ZZ,
              y: ZJ,
              width: JZ,
              height: DJ
            }
          }
          if (YJ) {
            const ZJ = [];
            IJ(YJ, "nametag") && ZJ.push({
              x: ZZ,
              y: cZ,
              width: JZ,
              height: KJ.height + (GJ ? lJ.height : 0)
            }), eJ && IJ(YJ, "healthbar") && ZJ.push(eJ), ZJ.length > 0 && function(JJ, ZJ, cJ) {
              const eJ = jJ(ZJ),
                sJ = eJ / 2,
                nJ = JJ => JJ.width > 0 && JJ.height > 0,
                WJ = cJ.map((JJ => ({
                  x: JJ.x + sJ,
                  y: JJ.y + sJ,
                  width: JJ.width - eJ,
                  height: JJ.height - eJ
                }))).filter(nJ);
              if (0 === WJ.length) return;
              const PJ = ZJ => {
                const cJ = ZJ.filter(nJ);
                if (0 !== cJ.length) {
                  JJ.beginPath();
                  for (const ZJ of cJ) JJ.rect(ZJ.x, ZJ.y, ZJ.width, ZJ.height);
                  JJ.stroke()
                }
              };
              if (JJ.save(), JJ.strokeStyle = ZJ.colour, JJ.lineWidth = eJ, JJ.lineJoin = "round", "glow" === ZJ.style) JJ.shadowColor = ZJ.colour, JJ.shadowBlur = eJ * hJ, PJ(WJ), PJ(WJ);
              else if ("double" === ZJ.style) {
                PJ(WJ);
                const JJ = eJ + 2;
                PJ(WJ.map((ZJ => ({
                  x: ZJ.x + JJ,
                  y: ZJ.y + JJ,
                  width: ZJ.width - 2 * JJ,
                  height: ZJ.height - 2 * JJ
                }))))
              } else PJ(WJ);
              JJ.restore()
            }(JJ, YJ, ZJ)
          }(0, xJ.i)(ZJ, JJ);
          for (let sJ = 0; sJ < uJ.length; sJ++) {
            const ZJ = cJ.effectImage(uJ[sJ]);
            ZJ && (JJ.imageSmoothingEnabled = !1, JJ.drawImage(ZJ, 5 + CJ * sJ, 5, RJ, RJ))
          }
        }
      }
    }
  },
  37675: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => qJ,
      h: () => RJ,
      i: () => wJ,
      m: () => IJ,
      o: () => jJ,
      s: () => FJ,
      u: () => hJ
    });
    var eJ = cJ(631),
      sJ = cJ(365);
    const nJ = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      WJ = 41;

    function PJ(JJ) {
      return `bolder ${JJ}px 'Jetbrains Mono'`
    }

    function xJ(JJ) {
      return "object" === typeof JJ && null !== JJ
    }

    function FJ(JJ, ZJ) {
      const cJ = "number" === typeof JJ ? JJ : "string" === typeof JJ ? Number(JJ.replace("px", "")) : NaN;
      return Number.isFinite(cJ) && cJ > 0 ? cJ : ZJ
    }

    function iJ(JJ) {
      return xJ(JJ) ? JJ : void 0
    }

    function hJ(JJ) {
      const ZJ = "number" === typeof JJ ? eJ.z[JJ] : JJ;
      return "string" === typeof ZJ && Object.hasOwn(eJ.l, ZJ) ? eJ.l[ZJ] : void 0
    }

    function SJ(JJ, ZJ) {
      return "string" === typeof JJ ? JJ : xJ(JJ) ? "string" === typeof JJ.translationKey ? ZJ.translate(JJ.translationKey, JJ.params).map((JJ => "string" === typeof JJ ? JJ : JJ.icon)).join("") : "string" === typeof JJ.entityName ? ZJ.shownPlayerName(JJ.entityName) : "" : void 0 === JJ || null === JJ ? "" : String(JJ)
    }

    function RJ(JJ, ZJ, cJ, eJ) {
      if (!Array.isArray(JJ)) return [];
      const WJ = [];
      for (const CJ of JJ) {
        var PJ, hJ;
        if (xJ(CJ) && "chatTag" in CJ) {
          WJ.push({
            kind: "rank",
            rank: CJ
          });
          continue
        }
        if (xJ(CJ) && "icon" in CJ && !("mainRGB" in CJ)) {
          var RJ;
          WJ.push({
            kind: "icon",
            icon: String(CJ.icon),
            size: FJ(null === (RJ = iJ(CJ.style)) || void 0 === RJ ? void 0 : RJ.fontSize, nJ.DEFAULT_FONT_SIZE)
          });
          continue
        }
        if (xJ(CJ) && (0, sJ.xb)(CJ)) {
          WJ.push({
            kind: "text",
            text: "",
            size: ZJ,
            colour: eJ
          });
          continue
        }
        let JJ, tJ;
        xJ(CJ) && (0, sJ.vb)(CJ) ? (JJ = cJ.keyBindingText(String(CJ.action)), tJ = iJ(CJ.style)) : xJ(CJ) && "str" in CJ ? (JJ = CJ.str, tJ = iJ(CJ.style)) : JJ = CJ;
        const gJ = FJ(null === (PJ = tJ) || void 0 === PJ ? void 0 : PJ.fontSize, ZJ),
          pJ = null !== (hJ = (0, sJ.$b)(tJ)) && void 0 !== hJ ? hJ : eJ;
        if (xJ(JJ) && "string" === typeof JJ.translationKey) {
          const ZJ = cJ.translate(JJ.translationKey, JJ.params);
          if (ZJ.some((JJ => "string" !== typeof JJ))) {
            for (const JJ of ZJ) WJ.push("string" === typeof JJ ? {
              kind: "text",
              text: JJ,
              size: gJ,
              colour: pJ
            } : {
              kind: "icon",
              icon: JJ.icon,
              size: gJ
            });
            continue
          }
        }
        WJ.push({
          kind: "text",
          text: SJ(JJ, cJ),
          size: gJ,
          colour: pJ
        })
      }
      return WJ
    }

    function CJ(JJ) {
      return void 0 !== JJ && "rank" !== JJ.kind
    }

    function tJ(JJ, ZJ) {
      const cJ = CJ(JJ),
        eJ = CJ(ZJ);
      return void 0 === JJ && !eJ || !cJ && void 0 === ZJ ? 0 : cJ !== eJ ? .5 * nJ.HORIZONTAL_PADDING : 0
    }

    function gJ(JJ) {
      return "rank" === JJ.kind ? nJ.DEFAULT_FONT_SIZE : JJ.size
    }

    function pJ(JJ, ZJ, cJ) {
      return "icon" === JJ.kind ? JJ.size : "rank" === JJ.kind ? function(JJ, ZJ) {
        const cJ = ZJ.rankIcon(JJ.rank.icon);
        return cJ ? WJ * (cJ.width / cJ.height) : WJ
      }(JJ, cJ) + nJ.HORIZONTAL_PADDING : (cJ.glyphsShown(JJ.text), ZJ.font = PJ(JJ.size), ZJ.measureText(JJ.text).width)
    }

    function qJ(JJ, ZJ, cJ) {
      if (0 === JJ.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let eJ = 0;
      for (const nJ of JJ) eJ = Math.max(eJ, gJ(nJ));
      const sJ = [];
      let WJ = tJ(void 0, JJ[0]);
      for (let nJ = 0; nJ < JJ.length; nJ++) {
        const eJ = WJ;
        WJ += pJ(JJ[nJ], ZJ, cJ), WJ += tJ(JJ[nJ], JJ[nJ + 1]), sJ.push({
          x: eJ,
          width: WJ - eJ
        })
      }
      return {
        width: WJ,
        height: eJ + nJ.VERTICAL_PADDING,
        sizes: sJ
      }
    }

    function jJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      ZJ += tJ(void 0, JJ[0]);
      for (let PJ = 0; PJ < JJ.length; PJ++) {
        const xJ = IJ(JJ[PJ], ZJ, cJ, eJ, sJ, nJ, WJ);
        ZJ += 0 === xJ ? 0 : xJ + tJ(JJ[PJ], JJ[PJ + 1])
      }
    }

    function IJ(JJ, ZJ, cJ, eJ, sJ, xJ, FJ, iJ) {
      var hJ;
      if ("icon" === JJ.kind) {
        const eJ = xJ.iconImage(JJ.icon);
        return eJ && FJ.push({
          image: eJ,
          x: ZJ,
          y: cJ + nJ.VERTICAL_PADDING / 2,
          size: JJ.size
        }), JJ.size
      }
      if ("rank" === JJ.kind) {
        const PJ = null !== iJ && void 0 !== iJ ? iJ : pJ(JJ, sJ, xJ);
        return function(JJ, ZJ, cJ, eJ, sJ, PJ, xJ) {
          var FJ, iJ;
          const {
            rank: hJ
          } = JJ;
          PJ.fillStyle = hJ.mainRGB, PJ.fillRect(ZJ, cJ, eJ, sJ);
          const SJ = xJ.rankIcon(hJ.icon);
          if (!SJ) return;
          const RJ = WJ / SJ.height,
            CJ = ZJ + (eJ - SJ.width * RJ) / 2,
            tJ = cJ + (sJ - WJ) / 2,
            gJ = new Path2D(SJ.path),
            pJ = nJ.TEXT_SHADOW_WIDTH,
            qJ = (null === (FJ = hJ.nameTag) || void 0 === FJ ? void 0 : FJ.iconShadowRGB) || "black";
          for (const nJ of [-1, 1])
            for (const JJ of [-1, 1]) LJ(PJ, gJ, CJ + pJ * nJ, tJ + pJ * JJ, RJ, qJ);
          LJ(PJ, gJ, CJ, tJ, RJ, (null === (iJ = hJ.nameTag) || void 0 === iJ ? void 0 : iJ.iconRGB) || "white")
        }(JJ, ZJ, cJ, PJ, eJ, sJ, xJ), PJ
      }
      if (0 === JJ.text.length) return 0;
      const SJ = PJ(JJ.size);
      sJ.font = SJ;
      const RJ = null !== iJ && void 0 !== iJ ? iJ : sJ.measureText(JJ.text).width;
      return function(JJ, ZJ, cJ, eJ, sJ, WJ) {
        const PJ = nJ.TEXT_SHADOW_WIDTH;
        WJ.font = eJ, WJ.fillStyle = "black";
        for (const nJ of [-1, 1])
          for (const eJ of [-1, 1]) WJ.fillText(JJ, ZJ + PJ * nJ, cJ + PJ * eJ);
        WJ.fillStyle = sJ, WJ.fillText(JJ, ZJ, cJ)
      }(JJ.text, ZJ, cJ + eJ - nJ.VERTICAL_PADDING + 5, SJ, null !== (hJ = JJ.colour) && void 0 !== hJ ? hJ : "white", sJ), RJ
    }

    function wJ(JJ, ZJ) {
      for (const {
          image: cJ,
          x: eJ,
          y: sJ,
          size: nJ
        }
        of JJ) ZJ.imageSmoothingEnabled = !1, ZJ.drawImage(cJ, eJ, sJ, nJ, nJ)
    }

    function LJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      JJ.save(), JJ.translate(cJ, eJ), JJ.scale(sJ, sJ), JJ.fillStyle = nJ, JJ.fill(ZJ), JJ.restore()
    }
  },
  37758: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => fJ,
      e: () => ZZ,
      f: () => yJ,
      i: () => BJ,
      j: () => rJ,
      m: () => mJ,
      n: () => sZ,
      q: () => DJ,
      s: () => lJ
    });
    var eJ = cJ(5274),
      sJ = cJ(5298),
      nJ = cJ(35483),
      WJ = cJ(4588),
      PJ = cJ(4582),
      xJ = cJ(1416),
      FJ = cJ(37665),
      iJ = cJ(80),
      hJ = cJ(1294),
      SJ = cJ(37688),
      RJ = cJ(37761),
      CJ = cJ(37768),
      tJ = cJ(9455),
      gJ = cJ(8886),
      pJ = cJ(9061),
      qJ = cJ(9191),
      jJ = cJ(9330),
      IJ = cJ(9342);
    const wJ = {
      youtube: tJ.h,
      "person-military-pointing": gJ.e,
      sparkle: pJ.f,
      user: qJ.g,
      wrench: jJ.f,
      zap: IJ.f,
      ...SJ.c
    };

    function LJ(JJ) {
      const [ZJ, cJ, , , eJ] = JJ.icon;
      return {
        width: ZJ,
        height: cJ,
        path: "string" === typeof eJ ? eJ : eJ.join(" ")
      }
    }
    const AJ = new Map(Object.entries(wJ).map((JJ => {
      let [ZJ, cJ] = JJ;
      return [ZJ, LJ(cJ)]
    })));
    let bJ = !1;
    const EJ = new Set;
    var HJ = cJ(37780);
    const aJ = "Jetbrains Mono",
      vJ = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      zJ = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function QJ(JJ) {
      return JJ.split(",").map((JJ => {
        const [ZJ, cJ = ZJ] = JJ.slice(2).split("-");
        return [parseInt(ZJ, 16), parseInt(cJ, 16)]
      }))
    }
    const VJ = {
        latin: QJ(vJ),
        rest: QJ(zJ)
      },
      GJ = new RegExp(`[${VJ.rest.map((JJ=>{let[ZJ,cJ]=JJ;return`\\u{${ZJ.toString(16)}}-\\u{${cJ.toString(16)}}`})).join("")}]`, "u");

    function kJ(JJ) {
      return ZJ => {
        console.warn(`[bloxd-wasm-client] the text font's ${JJ} file did not load`, ZJ)
      }
    }
    const dJ = 397,
      MJ = 1,
      YJ = {
        translate: JJ => [JJ],
        keyBindingText: JJ => JJ,
        isFriend: () => !1,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let uJ = null,
      OJ = 0,
      KJ = "none";

    function lJ() {
      return OJ
    }
    const NJ = new Set;

    function yJ(JJ) {
      return NJ.add(JJ), () => {
        NJ.delete(JJ)
      }
    }

    function DJ() {
      OJ++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? KJ = "all" : "none" === KJ && (KJ = "notBoards");
      for (const JJ of NJ) JJ()
    }(0, SJ.j)((() => {
      DJ(!1)
    })), (0, xJ.u)((() => {
      (function() {
        const JJ = bJ;
        return bJ = !1, JJ
      })() && DJ(!1)
    }));
    const BJ = new class {
      constructor(JJ) {
        this.loaded = JJ, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(aJ, `url(${(0,HJ.c)()}) format("woff2")`, {
            unicodeRange: vJ
          }).load().then((JJ => {
            document.fonts.add(JJ), this.loaded()
          }), kJ("Latin"));
          const JJ = new FontFace(aJ, `url(${(0,HJ.e)()}) format("woff2")`, {
            unicodeRange: zJ,
            display: "swap"
          });
          document.fonts.add(JJ), JJ.loaded.then((() => {
            this.loaded()
          }), kJ("rest")), this.rest = JJ, this.restWanted && JJ.load()
        }
        return this.latin
      }
      loadRest() {
        var JJ;
        this.restWanted || (this.restWanted = !0, null === (JJ = this.rest) || void 0 === JJ || JJ.load())
      }
      async untilLoadedFor(JJ) {
        await this.load(), this.loadFor(JJ), await document.fonts.load(`16px '${aJ}'`, JJ).catch((ZJ => {
          console.warn("[bloxd-wasm-client] the text font did not load for", JJ, ZJ)
        }))
      }
      loadFor(JJ) {
        !this.restWanted && GJ.test(JJ) && this.loadRest()
      }
    }(DJ);

    function rJ(JJ) {
      Object.assign(YJ, JJ), YJ.loadsFontRest && BJ.loadRest(), DJ(!1)
    }

    function mJ(JJ) {
      JJ !== uJ && (uJ = JJ, DJ())
    }

    function fJ(JJ) {
      if ("none" === KJ || null === JJ) return;
      JJ(dJ, "all" === KJ ? 0 : MJ, new Uint8Array(0)) && (KJ = "none")
    }
    const XJ = new Map,
      UJ = new Map;

    function TJ(JJ, ZJ, cJ) {
      var eJ;
      const sJ = cJ ? `${JJ}#${cJ.join(",")}` : JJ,
        nJ = XJ.get(sJ);
      if (nJ) return nJ.image;
      const WJ = {
        image: null !== (eJ = UJ.get(sJ)) && void 0 !== eJ ? eJ : null
      };
      return XJ.set(sJ, WJ), ZJ().then((async JJ => {
        if (null === JJ) return null;
        const ZJ = new Image;
        ZJ.crossOrigin = "anonymous", ZJ.src = JJ, await ZJ.decode();
        const eJ = await createImageBitmap(ZJ);
        if (!cJ) return eJ;
        try {
          return function(JJ, ZJ) {
            let [cJ, eJ, sJ] = ZJ;
            const nJ = (0, FJ.c)(JJ.width, JJ.height),
              {
                canvas: WJ
              } = nJ;
            return nJ.drawImage(JJ, 0, 0), nJ.globalCompositeOperation = "multiply", nJ.fillStyle = `rgb(${cJ}, ${eJ}, ${sJ})`, nJ.fillRect(0, 0, WJ.width, WJ.height), nJ.globalCompositeOperation = "destination-in", nJ.drawImage(JJ, 0, 0), WJ
          }(eJ, cJ)
        } finally {
          eJ.close()
        }
      })).then((JJ => {
        XJ.get(sJ) === WJ && UJ.delete(sJ), JJ !== WJ.image && (WJ.image = JJ, DJ(!1))
      }), (ZJ => {
        console.warn(`[bloxd-wasm-client] text icon ${JJ} did not load`, ZJ), XJ.get(sJ) === WJ && (XJ.delete(sJ), UJ.delete(sJ), null !== WJ.image && DJ(!1))
      })), WJ.image
    }(0, RJ.c)((() => {
      UJ.clear();
      for (const [JJ, {
          image: ZJ
        }] of XJ) null !== ZJ && UJ.set(JJ, ZJ);
      XJ.clear(), DJ(!1)
    }));
    const oJ = new Set(eJ.c),
      JZ = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function ZZ() {
      (0, CJ.g)().catch((() => {}))
    }

    function cZ(JJ) {
      return oJ.has(JJ) ? TJ(`icon:${JJ}`, (async () => {
        var ZJ, cJ;
        return null !== (ZJ = null === (cJ = (0, RJ.i)()) || void 0 === cJ ? void 0 : cJ.textureUrl(JJ)) && void 0 !== ZJ ? ZJ : (await (0, CJ.e)()).ingameIconUrl(JJ)
      })) : null
    }
    let eZ = "unasked";
    const sZ = {
      get canSeeRealPlayerNames() {
        return iJ.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return iJ.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return uJ
      },
      shownPlayerName: JJ => (0, hJ.f)(JJ, YJ.hiddenNames),
      translate: (JJ, ZJ) => {
        const cJ = "object" === typeof ZJ && null !== ZJ ? ZJ : void 0;
        return YJ.translate(JJ, (0, hJ.h)(cJ, YJ.hiddenNames))
      },
      keyBindingText: JJ => YJ.keyBindingText(JJ),
      isFriend: JJ => YJ.isFriend(JJ, YJ.hiddenNames),
      iconImage: function(JJ) {
        if (oJ.has(JJ)) return cZ(JJ);
        if ("unasked" === eZ && (eZ = "loading", (0, PJ.e)().then((() => {
            eZ = "in", DJ(!1)
          }), (JJ => {
            eZ = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", JJ)
          }))), "in" !== eZ) return null;
        const ZJ = (0, WJ.d)(JJ),
          cJ = void 0 === ZJ ? void 0 : (0, nJ.itemTypeNameOf)(ZJ);
        if ("Gun" === cJ) return null;
        const eJ = (0, PJ.d)(JJ),
          xJ = void 0 !== cJ && JZ.has(cJ);
        if (xJ && void 0 === eJ) return null;
        const FJ = void 0 !== ZJ && "GrayscaleArmour" === (0, nJ.itemTypeOf)(ZJ) || Object.hasOwn(sJ.c, JJ),
          iJ = null !== eJ && void 0 !== eJ ? eJ : JJ;
        return TJ(xJ ? `block:${iJ}` : `item:${iJ}`, (async () => {
          var JJ, ZJ;
          const cJ = (0, RJ.i)(),
            eJ = await (0, CJ.g)();
          return null !== (JJ = null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.textureUrl(iJ)) && void 0 !== ZJ ? ZJ : eJ.itemSpriteUrl(iJ)) && void 0 !== JJ ? JJ : xJ ? null : eJ.notFoundUrl()
        }), FJ ? (0, sJ.d)(JJ) : void 0)
      },
      effectImage: cZ,
      rankIcon: function(JJ) {
        const ZJ = AJ.get(JJ);
        if (ZJ) return ZJ;
        const cJ = (0, xJ.e)(JJ, (0, xJ.k)(JJ));
        if (!cJ) return (0, xJ.h)("brands") && (0, xJ.h)("solid") ? EJ.has(JJ) || (EJ.add(JJ), console.warn(`[bloxd-wasm-client] unknown rank icon "${JJ}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : bJ = !0, null;
        const eJ = LJ(cJ);
        return AJ.set(JJ, eJ), eJ
      },
      glyphsShown: JJ => {
        BJ.loadFor(JJ)
      }
    }
  },
  37656: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => gJ,
      i: () => KJ,
      l: () => zJ,
      n: () => GJ
    });
    var eJ = cJ(37753),
      sJ = cJ(37665),
      nJ = cJ(37672),
      WJ = cJ(37675);

    function PJ(JJ, ZJ, cJ) {
      const eJ = "object" === typeof JJ && null !== JJ ? JJ : {},
        sJ = function(JJ, ZJ, cJ) {
          if (!Array.isArray(JJ) || 0 === JJ.length) return [];
          const eJ = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const PJ of (0, WJ.h)(JJ, WJ.e.DEFAULT_FONT_SIZE, cJ)) {
            if ("text" !== PJ.kind) {
              eJ[eJ.length - 1].items.push({
                content: PJ,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === PJ.text.length) continue;
            const JJ = eJ[eJ.length - 1].items.reduce(((JJ, ZJ) => JJ + ("text" === ZJ.content.kind ? (0, nJ.c)(ZJ.content.text) : ZJ.chars)), 0);
            (0, nJ.e)(PJ.text, JJ).forEach(((JJ, ZJ) => {
              ZJ > 0 && eJ.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), JJ.length > 0 && eJ[eJ.length - 1].items.push({
                content: {
                  ...PJ,
                  text: JJ
                },
                chars: JJ.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let sJ = WJ.e.VERTICAL_PADDING / 2;
          for (const nJ of eJ) {
            if (0 === nJ.items.length) continue;
            const {
              width: JJ,
              height: eJ,
              sizes: PJ
            } = (0, WJ.f)(nJ.items.map((JJ => JJ.content)), ZJ, cJ);
            nJ.items.forEach(((JJ, ZJ) => {
              JJ.size = PJ[ZJ]
            })), nJ.width = JJ, nJ.height = eJ, nJ.y = sJ, sJ += eJ + WJ.e.LINE_SPACING
          }
          return eJ
        }(eJ.content, ZJ, cJ);
      let PJ = 0,
        xJ = WJ.e.VERTICAL_PADDING,
        FJ = 0;
      for (const nJ of sJ) {
        PJ = Math.max(PJ, nJ.width + 2 * WJ.e.HORIZONTAL_PADDING), xJ += nJ.height + WJ.e.LINE_SPACING;
        for (const JJ of nJ.items) FJ += JJ.chars
      }
      const iJ = "string" === typeof eJ.backgroundColor ? eJ.backgroundColor : "#22283b";
      return {
        width: PJ,
        height: xJ,
        chars: FJ,
        draw: (JJ, ZJ) => {
          const eJ = [];
          if (JJ.fillStyle = iJ, JJ.fillRect(0, 0, PJ, xJ), null === ZJ)
            for (const nJ of sJ) nJ.items.length > 0 && (0, WJ.o)(nJ.items.map((JJ => JJ.content)), 0, nJ.y, nJ.height, JJ, cJ, eJ);
          else {
            let nJ = 0;
            for (const PJ of sJ)
              for (const sJ of PJ.items) {
                if (nJ >= ZJ) break;
                const xJ = "text" === sJ.content.kind ? {
                  ...sJ.content,
                  text: sJ.content.text.substring(0, ZJ - nJ)
                } : sJ.content;
                (0, WJ.m)(xJ, sJ.size.x, PJ.y, PJ.height, JJ, cJ, eJ, sJ.size.width), nJ += sJ.chars
              }
          }(0, WJ.i)(eJ, JJ)
        }
      }
    }
    var xJ = cJ(37679),
      FJ = cJ(37750);
    const iJ = 256,
      hJ = 1024,
      SJ = {
        width: 1,
        height: 7 / 8
      };
    var RJ = cJ(37756);
    const CJ = {
      leaderboard: ""
    };
    var tJ = cJ(37758);
    const gJ = {
        Nametag: 1,
        MultilineText: 2,
        Board: 3,
        Leaderboard: 4
      },
      pJ = 2048,
      qJ = 256,
      jJ = 10,
      IJ = 4,
      wJ = 65536,
      LJ = new TextDecoder;
    let AJ = tJ.n,
      bJ = -1;
    const EJ = new Map,
      HJ = new Map;
    let aJ = 0;
    const vJ = new TextEncoder;

    function zJ(JJ, ZJ) {
      const cJ = vJ.encode(JSON.stringify(ZJ)),
        eJ = new Uint8Array(cJ.length + 1);
      return eJ[0] = JJ, eJ.set(cJ, 1), eJ
    }
    const QJ = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        NW: null,
        hideNameSeed: null
      },
      VJ = [zJ(gJ.Nametag, QJ), zJ(gJ.Nametag, {
        ...QJ,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), zJ(gJ.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...eJ.b.map(((JJ, ZJ) => zJ(gJ.Board, {
        shared: {
          text: "Ag",
          textSize: ZJ
        },
        w: 0,
        h: 0
      })))];

    function GJ(JJ) {
      tJ.i.load().then((() => {
        if (JJ()) return;
        const ZJ = (0, sJ.c)(1, 1, {
          willReadFrequently: !0
        });
        var cJ;
        ZJ && (cJ = ZJ.canvas, VJ.map((JJ => KJ(JJ, cJ))))
      }))
    }
    let kJ = tJ.s;

    function dJ() {
      EJ.clear(), HJ.clear()
    }

    function MJ(JJ, ZJ) {
      const cJ = JJ.get(ZJ);
      return void 0 !== cJ && (JJ.delete(ZJ), JJ.set(ZJ, cJ)), cJ
    }

    function YJ(JJ, ZJ, cJ) {
      JJ.set(ZJ, cJ), JJ.size > qJ && JJ.delete(JJ.keys().next().value)
    }

    function uJ(JJ, ZJ, cJ) {
      if (JJ === gJ.Nametag) {
        let JJ = MJ(EJ, ZJ);
        return void 0 === JJ && (JJ = (0, xJ.c)(JSON.parse(ZJ), cJ, AJ), YJ(EJ, ZJ, JJ)), JJ
      }
      if (JJ === gJ.MultilineText) {
        var sJ;
        const JJ = JSON.parse(ZJ),
          eJ = JSON.stringify(null !== (sJ = JJ.box) && void 0 !== sJ ? sJ : null),
          nJ = "number" === typeof JJ.shown ? JJ.shown : null;
        let WJ = MJ(HJ, eJ);
        void 0 === WJ && (WJ = PJ(JJ.box, cJ, AJ), YJ(HJ, eJ, WJ));
        const xJ = null === nJ ? null : Math.min(Math.max(0, Math.floor(nJ)), WJ.chars),
          FJ = WJ;
        return {
          width: FJ.width,
          height: FJ.height,
          draw: JJ => {
            FJ.draw(JJ, xJ)
          }
        }
      }
      if (JJ === gJ.Board) return function(JJ, ZJ) {
        var cJ;
        if (!ZJ.canSeePlayerWrittenText) return null;
        const {
          shared: sJ,
          w: nJ = 0,
          h: WJ = 0
        } = JJ, PJ = !nJ;
        let xJ;
        if (PJ) {
          var RJ, CJ;
          xJ = null !== (RJ = null === sJ || void 0 === sJ || null === (CJ = sJ.text) || void 0 === CJ ? void 0 : CJ.toString()) && void 0 !== RJ ? RJ : ""
        } else {
          if ("string" !== typeof(null === sJ || void 0 === sJ ? void 0 : sJ.text)) return null;
          xJ = sJ.text
        }
        if ("" === xJ.trim()) return null;
        const tJ = null !== (cJ = null === sJ || void 0 === sJ ? void 0 : sJ.textSize) && void 0 !== cJ ? cJ : 0,
          gJ = eJ.b[tJ].ingameFontSize;
        let pJ = SJ,
          qJ = iJ;
        PJ || (xJ = (0, eJ.m)(xJ, tJ, nJ, WJ), pJ = (0, eJ.v)(nJ, WJ), qJ = Math.min(iJ, hJ / Math.max(pJ.width, pJ.height)));
        const jJ = Math.round(qJ * pJ.width),
          IJ = Math.round(qJ * pJ.height),
          wJ = qJ / iJ;
        return {
          width: jJ,
          height: IJ,
          draw: JJ => {
            FJ.b.fontSize = gJ * wJ, FJ.b.fontWeight = "bold", FJ.b.font = "'Jetbrains Mono', monospace", FJ.b.drawText(JJ, xJ, 0, (-10 - 7 * tJ) * wJ, jJ, IJ)
          }
        }
      }(JSON.parse(ZJ), AJ);
      if (JJ === gJ.Leaderboard) return function(JJ, ZJ, cJ) {
        var eJ;
        const sJ = (0, RJ.i)(JJ.opts, CJ),
          nJ = (0, RJ.d)(sJ, cJ),
          WJ = {
            top: (0, RJ.g)(sJ, (0, RJ.k)(JJ.top)),
            around: null !== (eJ = JJ.around) && void 0 !== eJ ? eJ : null,
            showPlayerText: ZJ.canSeePlayerWrittenText,
            localPlayerDbId: ZJ.localPlayerDbId
          };
        return {
          width: nJ.pixelWidth,
          height: nJ.pixelHeight,
          draw: JJ => {
            const {
              a: ZJ,
              d: cJ
            } = JJ.getTransform();
            (0, RJ.c)(JJ, Math.round(nJ.pixelWidth * ZJ), Math.round(nJ.pixelHeight * cJ), nJ, sJ, WJ)
          }
        }
      }(JSON.parse(ZJ), AJ, pJ);
      throw new Error(`unknown text plane kind ${JJ}`)
    }
    const OJ = 2 ** Math.floor(Math.log2(pJ));

    function KJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (JJ.length < 2) return [0, 0];
        const nJ = (0, sJ.b)(ZJ);
        if (!nJ) return [0, 0];
        const WJ = kJ();
        WJ !== bJ && (bJ = WJ, dJ());
        const [PJ] = JJ, xJ = LJ.decode(JJ.subarray(1));
        let FJ;
        PJ !== gJ.Board && PJ !== gJ.Leaderboard || !AJ.canSeePlayerWrittenText || AJ.glyphsShown(xJ), nJ.save();
        try {
          FJ = uJ(PJ, xJ, nJ)
        } finally {
          nJ.restore()
        }
        if (null === FJ || !(FJ.width > 0 && FJ.height > 0)) return [0, 0];
        const iJ = Math.min(1, pJ / FJ.width, pJ / FJ.height),
          hJ = JJ => eJ ? function(JJ) {
            const ZJ = 2 ** Math.ceil(Math.log2(JJ));
            return Math.min(OJ, ZJ - JJ > JJ - ZJ / 2 ? ZJ / 2 : ZJ)
          }(JJ) : Math.min(pJ, Math.ceil(JJ * iJ)),
          [SJ, RJ] = [hJ(FJ.width), hJ(FJ.height)];
        ! function(JJ, ZJ, cJ, eJ, sJ) {
          const nJ = Math.max(JJ.width, cJ),
            WJ = Math.max(JJ.height, eJ),
            PJ = sJ || nJ * WJ > Math.max(IJ * cJ * eJ, wJ),
            [xJ, FJ] = PJ ? [cJ, eJ] : [nJ, WJ];
          xJ === JJ.width && FJ === JJ.height ? ZJ.clearRect(0, 0, xJ, FJ) : (JJ.width = xJ, JJ.height = FJ)
        }(ZJ, nJ, SJ, RJ, cJ), nJ.save();
        try {
          const [JJ, ZJ] = eJ ? [SJ / FJ.width, RJ / FJ.height] : [iJ, iJ];
          1 === JJ && 1 === ZJ || nJ.scale(JJ, ZJ), FJ.draw(nJ)
        } finally {
          nJ.restore()
        }
        return [SJ, RJ]
      } catch (nJ) {
        ! function(JJ, ZJ) {
          aJ < jJ && (aJ++, console.warn(`[bloxd-wasm-client] ${JJ}`, ZJ))
        }("could not raster a text plane", nJ);
        try {
          ZJ.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);