export const id = 269;
export const ids = [269];
export const modules = {
  39103: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      g: () => eI
    });
    var WI = sI(5221);
    let QI = null,
      TI = null;

    function eI() {
      return TI ??= sI.e(267).then((() => sI(38946))).then((II => {
        let {
          ITEM_SPRITES: RI,
          ITEM_SPRITES_WITHOUT_FILE: sI,
          ITEM_FILES_WITHOUT_SPRITE: TI
        } = II;
        QI = function(II, RI, sI) {
          const QI = new Set,
            TI = (0, WI.A)(RI);
          let eI = 0;
          for (const [WI, gI] of II.entries()) WI === TI[eI] ? eI++ : QI.add(gI);
          if ("" !== sI)
            for (const gI of sI.split(WI.w)) QI.add(gI);
          return QI
        }(RI.split(WI.w), sI, TI)
      }), (II => {
        throw TI = null, II
      })), TI
    }

    function gI(II) {
      var RI, sI;
      return null !== (RI = null === (sI = QI) || void 0 === sI ? void 0 : sI.has(II)) && void 0 !== RI && RI
    }
  },
  39004: (II, RI, sI) => {
    sI.d(RI, {
      b: () => SI,
      e: () => rI,
      f: () => dI,
      j: () => jI
    });
    var WI = sI(39009),
      QI = sI(8729),
      TI = sI(8824),
      eI = sI(39012),
      gI = sI(39016),
      MI = sI(39024),
      OI = sI(9130),
      lI = sI(9259),
      AI = sI(39029),
      cI = sI(9457),
      zI = sI(8566),
      JI = sI(9723),
      qI = sI(39037),
      XI = sI(39041),
      wI = sI(9751),
      EI = sI(39048),
      kI = sI(39055),
      bI = sI(421);
    const xI = {
        redTeam: TI.f,
        blueTeam: XI.g,
        greenTeam: kI.h,
        yellowTeam: wI.i,
        cyanTeam: MI.f,
        whiteTeam: zI.faPlus,
        pinkTeam: lI.i,
        grayTeam: AI.d,
        blackTeam: qI.f,
        orangeTeam: EI.e,
        lilacTeam: eI.c,
        purpleTeam: cI.c,
        magentaTeam: gI.f,
        brownTeam: WI.g,
        limeTeam: QI.faBolt,
        lightGrayTeam: OI.g,
        lightBlueTeam: JI.e
      },
      SI = Object.fromEntries(Object.values(xI).map((II => [HI(II), II])));

    function HI(II) {
      return `team-${II.iconName}`
    }
    const pI = new Map;
    for (const [nI, ZI] of Object.entries(xI)) {
      const II = HI(ZI),
        RI = bI.L[nI];
      RI && pI.set(RI.toLowerCase(), {
        icon: II,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let vI = !1;
    const KI = new Set;

    function rI(II) {
      if (II !== vI) {
        vI = II;
        for (const II of KI) II()
      }
    }

    function dI(II) {
      var RI;
      return "string" === typeof II && vI && null !== (RI = pI.get(II.toLowerCase())) && void 0 !== RI ? RI : null
    }

    function jI(II) {
      return KI.add(II), () => {
        KI.delete(II)
      }
    }
  },
  38999: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI,
      c: () => eI
    });
    var WI = sI(9838);

    function QI(II) {
      const [RI, sI, , , WI] = II.icon;
      return {
        width: RI,
        height: sI,
        path: "string" === typeof WI ? WI : WI.join(" ")
      }
    }
    const TI = new Map([
      ["trophy", QI(WI.f)]
    ]);

    function eI(II) {
      var RI;
      return null !== (RI = TI.get(II)) && void 0 !== RI ? RI : null
    }
  },
  39083: (II, RI, sI) => {
    sI.d(RI, {
      b: () => lI,
      f: () => MI,
      i: () => gI,
      m: () => OI
    });
    var WI = sI(2461);
    let QI = null,
      TI = 0;
    const eI = new Set;

    function gI() {
      return QI
    }

    function MI() {
      return TI
    }

    function OI(II) {
      QI = II, TI++, (0, WI.e)();
      for (const RI of eI) RI()
    }

    function lI(II) {
      eI.add(II)
    }
  },
  39101: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      d: () => gI
    });
    var WI = sI(39103);
    let QI = null,
      TI = null;

    function eI() {
      return QI ??= sI.e(81).then((() => sI(44809))).catch((II => {
        throw QI = null, II
      })), QI
    }

    function gI() {
      return TI ??= Promise.all([eI(), (0, WI.g)()]).then((II => {
        let [RI] = II;
        return RI
      }), (II => {
        throw TI = null, II
      })), TI
    }
  },
  39001: (II, RI, sI) => {
    sI.d(RI, {
      b: () => xI
    });
    var WI = sI(5978),
      QI = sI(1541),
      TI = sI(724),
      eI = sI(2506),
      gI = sI(39004),
      MI = sI(38997);
    const OI = 10,
      lI = 3,
      AI = 3,
      cI = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      zI = 64,
      JI = 69;

    function qI(II) {
      return "object" !== typeof II || null === II || Array.isArray(II) ? void 0 : II
    }
    const XI = new Set(WI.d);

    function wI(II, RI) {
      return "string" === typeof II ? (0, MI.o)(II, RI) : RI
    }

    function EI(II) {
      return wI(II.width, lI)
    }

    function kI(II, RI) {
      var sI;
      const WI = null !== (sI = II.applyTo) && void 0 !== sI ? sI : "both";
      return "both" === WI || WI === RI
    }

    function bI(II) {
      const RI = EI(II);
      return "glow" === II.style ? RI * AI : Math.ceil(RI / 2) + 1
    }

    function xI(II, RI, sI) {
      var WI, lI;
      const xI = null !== (WI = qI(II.info)) && void 0 !== WI ? WI : {},
        SI = "string" === typeof II.name ? II.name : "",
        HI = xI.subtitle;
      if (Array.isArray(xI.content) && 0 === xI.content.length && !(Array.isArray(HI) && HI.length > 0)) return null;
      const pI = "number" === typeof II.hideNameSeed ? II.hideNameSeed : null,
        vI = "" === SI || !0 === II.mesh ? SI : (0, QI.b)(SI, !sI.canSeeRealPlayerNames, pI);
      if (!vI && !xI.content) return null;
      const KI = "string" === typeof II.colour ? II.colour : "default",
        rI = Object.hasOwn(TI.u, KI) ? TI.u[KI] : void 0,
        dI = xI.content ? (0, MI.i)(xI.content, MI.c.DEFAULT_FONT_SIZE, sI, rI) : [{
          kind: "text",
          text: vI,
          size: MI.c.DEFAULT_FONT_SIZE,
          colour: rI
        }],
        jI = [],
        nI = "boolean" === typeof II.player ? II.player : Array.isArray(II.ranks),
        ZI = nI ? (0, gI.f)(xI.backgroundColor) : null;
      ZI && jI.push({
        kind: "rank",
        rank: ZI
      });
      for (const QI of Array.isArray(II.ranks) ? II.ranks : []) {
        const II = (0, MI.r)(QI);
        null !== II && void 0 !== II && II.nameTag && II.visible && jI.push({
          kind: "rank",
          rank: II
        })
      }
      jI.push(...dI);
      const LI = nI && "" !== SI ? sI.socialBadge(SI) : null;
      null !== LI && jI.push({
        kind: "rank",
        rank: eI.g[LI]
      }), "number" === typeof II.Ge && jI.push({
        kind: "text",
        text: ` ${II.Ge}m`,
        size: MI.c.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const CI = HI ? (0, MI.i)(HI, MI.c.DEFAULT_SUBTITLE_FONT_SIZE, sI) : null,
        FI = "string" === typeof xI.backgroundColor ? xI.backgroundColor : "#22283b",
        iI = "string" === typeof xI.subtitleBackgroundColor ? xI.subtitleBackgroundColor : "#1a1e2d",
        mI = qI(xI.healthbar),
        VI = qI(xI.border),
        DI = Array.isArray(II.effects) ? II.effects.filter((II => "string" === typeof II && XI.has(II))) : [],
        BI = "number" === typeof II.health ? Math.max(0, Math.min(1, II.health)) : null,
        tI = (0, MI.f)(jI, RI, sI),
        fI = (0, MI.f)(null !== CI && void 0 !== CI ? CI : [], RI, sI),
        YI = {
          width: MI.c.EFFECT_ICON_SIZE * DI.length,
          height: DI.length > 0 ? MI.c.EFFECT_ICON_SIZE : 0
        },
        UI = VI && kI(VI, "nametag") ? bI(VI) : 0,
        GI = wI(null === mI || void 0 === mI ? void 0 : mI.height, OI),
        uI = VI && kI(VI, "healthbar") ? bI(VI) : 0,
        NI = "never" === (null !== (lI = null === mI || void 0 === mI ? void 0 : mI.display) && void 0 !== lI ? lI : "onDamage") ? 0 : GI + uI,
        aI = Math.max(YI.height, UI),
        oI = Math.max(MI.c.VERTICAL_PADDING, NI, UI);
      let PI = Math.max(tI.width, fI.width, YI.width);
      if (VI) {
        const II = bI(VI) + MI.c.HORIZONTAL_PADDING / 2;
        PI = Math.max(PI, Math.max(tI.width, fI.width) + MI.c.HORIZONTAL_PADDING + 2 * II)
      }
      const yI = tI.height + fI.height + aI + oI,
        hI = tI.width + MI.c.HORIZONTAL_PADDING,
        IR = fI.width + MI.c.HORIZONTAL_PADDING,
        RR = Math.max(hI, IR),
        sR = (PI - RR) / 2,
        WR = Math.max(YI.height, UI);
      return {
        width: PI,
        height: yI,
        draw: II => {
          const RI = [];
          if (II.fillStyle = FI, II.fillRect(sR, WR, RR, tI.height), (0, MI.n)(jI, (PI - hI) / 2 + MI.c.HORIZONTAL_PADDING / 2, WR, tI.height, II, sI, RI), CI) {
            const WI = WR + tI.height;
            II.fillStyle = iI, II.fillRect(sR, WI, RR, fI.height), (0, MI.n)(CI, (PI - IR) / 2 + MI.c.HORIZONTAL_PADDING / 2, WI, fI.height, II, sI, RI)
          }
          let WI = null;
          if (null !== BI) {
            const RI = yI - GI - uI;
            null !== mI && void 0 !== mI && mI.backgroundColour && (II.fillStyle = mI.backgroundColour, II.fillRect(sR, RI, RR, GI)), II.fillStyle = function(II, RI) {
              const sI = null === II || void 0 === II ? void 0 : II.foregroundColour;
              if ("string" === typeof sI) return sI;
              const WI = [...Array.isArray(sI) && sI.length > 0 ? sI : cI].sort(((II, RI) => II.healthFraction - RI.healthFraction)),
                QI = WI.find((II => RI <= II.healthFraction));
              return (null !== QI && void 0 !== QI ? QI : WI[WI.length - 1]).colour
            }(mI, BI), II.fillRect(sR, RI, Math.round(RR * BI), GI), WI = {
              x: sR,
              y: RI,
              width: RR,
              height: GI
            }
          }
          if (VI) {
            const RI = [];
            kI(VI, "nametag") && RI.push({
              x: sR,
              y: WR,
              width: RR,
              height: tI.height + (CI ? fI.height : 0)
            }), WI && kI(VI, "healthbar") && RI.push(WI), RI.length > 0 && function(II, RI, sI) {
              const WI = EI(RI),
                QI = WI / 2,
                TI = II => II.width > 0 && II.height > 0,
                eI = sI.map((II => ({
                  x: II.x + QI,
                  y: II.y + QI,
                  width: II.width - WI,
                  height: II.height - WI
                }))).filter(TI);
              if (0 === eI.length) return;
              const gI = RI => {
                const sI = RI.filter(TI);
                if (0 !== sI.length) {
                  II.beginPath();
                  for (const RI of sI) II.rect(RI.x, RI.y, RI.width, RI.height);
                  II.stroke()
                }
              };
              if (II.save(), II.strokeStyle = RI.colour, II.lineWidth = WI, II.lineJoin = "round", "glow" === RI.style) II.shadowColor = RI.colour, II.shadowBlur = WI * AI, gI(eI), gI(eI);
              else if ("double" === RI.style) {
                gI(eI);
                const II = WI + 2;
                gI(eI.map((RI => ({
                  x: RI.x + II,
                  y: RI.y + II,
                  width: RI.width - 2 * II,
                  height: RI.height - 2 * II
                }))))
              } else gI(eI);
              II.restore()
            }(II, VI, RI)
          }(0, MI.j)(RI, II);
          for (let QI = 0; QI < DI.length; QI++) {
            const RI = sI.effectImage(DI[QI]);
            RI && (II.imageSmoothingEnabled = !1, II.drawImage(RI, 5 + JI * QI, 5, zI, zI))
          }
        }
      }
    }
  },
  38997: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      f: () => bI,
      i: () => qI,
      j: () => HI,
      k: () => SI,
      n: () => xI,
      o: () => AI,
      r: () => zI
    });
    var WI = sI(724),
      QI = sI(406),
      TI = sI(2598),
      eI = sI(38999);
    const gI = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      MI = 41;

    function OI(II) {
      return `bolder ${II}px 'Jetbrains Mono'`
    }

    function lI(II) {
      return "object" === typeof II && null !== II
    }

    function AI(II, RI) {
      const sI = "number" === typeof II ? II : "string" === typeof II ? Number(II.replace("px", "")) : NaN;
      return Number.isFinite(sI) && sI > 0 ? sI : RI
    }

    function cI(II) {
      return lI(II) ? II : void 0
    }

    function zI(II) {
      const RI = "number" === typeof II ? WI.y[II] : II;
      return "string" === typeof RI && Object.hasOwn(WI.h, RI) ? WI.h[RI] : void 0
    }

    function JI(II, RI) {
      return "string" === typeof II ? II : lI(II) ? "string" === typeof II.translationKey ? RI.translate(II.translationKey, II.params).map((II => "string" === typeof II ? II : II.icon)).join("") : "string" === typeof II.entityName ? RI.shownPlayerName(II.entityName) : "" : void 0 === II || null === II ? "" : String(II)
    }

    function qI(II, RI, sI, WI) {
      if (!Array.isArray(II)) return [];
      const TI = [];
      for (const OI of II) {
        var eI, MI;
        if (lI(OI) && "chatTag" in OI) {
          TI.push({
            kind: "rank",
            rank: OI
          });
          continue
        }
        if (lI(OI) && "icon" in OI && !("mainRGB" in OI)) {
          const II = cI(OI.style);
          TI.push({
            kind: "icon",
            icon: String(OI.icon),
            size: AI(null === II || void 0 === II ? void 0 : II.fontSize, gI.DEFAULT_FONT_SIZE),
            colour: (0, QI.qc)(II)
          });
          continue
        }
        if (lI(OI) && (0, QI.Mb)(OI)) {
          TI.push({
            kind: "text",
            text: "",
            size: RI,
            colour: WI
          });
          continue
        }
        let II, zI;
        lI(OI) && (0, QI.Jb)(OI) ? (II = sI.keyBindingText(String(OI.action)), zI = cI(OI.style)) : lI(OI) && "str" in OI ? (II = OI.str, zI = cI(OI.style)) : II = OI;
        const qI = AI(null === (eI = zI) || void 0 === eI ? void 0 : eI.fontSize, RI),
          XI = null !== (MI = (0, QI.qc)(zI)) && void 0 !== MI ? MI : WI;
        if (lI(II) && "string" === typeof II.translationKey) {
          const RI = sI.translate(II.translationKey, II.params);
          if (RI.some((II => "string" !== typeof II))) {
            for (const II of RI) TI.push("string" === typeof II ? {
              kind: "text",
              text: II,
              size: qI,
              colour: XI
            } : {
              kind: "icon",
              icon: II.icon,
              size: qI
            });
            continue
          }
        }
        TI.push({
          kind: "text",
          text: JI(II, sI),
          size: qI,
          colour: XI
        })
      }
      return TI
    }

    function XI(II) {
      return void 0 !== II && "rank" !== II.kind
    }

    function wI(II, RI) {
      const sI = XI(II),
        WI = XI(RI);
      return void 0 === II && !WI || !sI && void 0 === RI ? 0 : sI !== WI ? .5 * gI.HORIZONTAL_PADDING : 0
    }

    function EI(II) {
      return "rank" === II.kind ? gI.DEFAULT_FONT_SIZE : II.size
    }

    function kI(II, RI, sI) {
      return "icon" === II.kind ? II.size : "rank" === II.kind ? II.rank.icon === WI.n ? TI.b + gI.HORIZONTAL_PADDING : function(II, RI) {
        const sI = RI.rankIcon(II.rank.icon);
        return sI ? MI * (sI.width / sI.height) : MI
      }(II, sI) + gI.HORIZONTAL_PADDING : (sI.glyphsShown(II.text), RI.font = OI(II.size), RI.measureText(II.text).width)
    }

    function bI(II, RI, sI) {
      if (0 === II.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let WI = 0;
      for (const eI of II) WI = Math.max(WI, EI(eI));
      const QI = [];
      let TI = wI(void 0, II[0]);
      for (let eI = 0; eI < II.length; eI++) {
        const WI = TI;
        TI += kI(II[eI], RI, sI), TI += wI(II[eI], II[eI + 1]), QI.push({
          x: WI,
          width: TI - WI
        })
      }
      return {
        width: TI,
        height: WI + gI.VERTICAL_PADDING,
        sizes: QI
      }
    }

    function xI(II, RI, sI, WI, QI, TI, eI) {
      RI += wI(void 0, II[0]);
      for (let gI = 0; gI < II.length; gI++) {
        const MI = SI(II[gI], RI, sI, WI, QI, TI, eI);
        RI += 0 === MI ? 0 : MI + wI(II[gI], II[gI + 1])
      }
    }

    function SI(II, RI, sI, QI, lI, AI, cI, zI) {
      var JI;
      if ("icon" === II.kind) {
        const WI = (0, eI.c)(II.icon);
        var qI;
        if (WI) return function(II, RI, sI, WI, QI, TI) {
          const eI = WI / Math.max(II.width, II.height);
          pI(TI, new Path2D(II.path), RI + (WI - II.width * eI) / 2, sI + (WI - II.height * eI) / 2, eI, QI, "black")
        }(WI, RI, sI + gI.VERTICAL_PADDING / 2, II.size, null !== (qI = II.colour) && void 0 !== qI ? qI : "white", lI), II.size;
        const QI = AI.iconImage(II.icon);
        return QI && cI.push({
          image: QI,
          x: RI,
          y: sI + gI.VERTICAL_PADDING / 2,
          size: II.size
        }), II.size
      }
      if ("rank" === II.kind) {
        const eI = null !== zI && void 0 !== zI ? zI : kI(II, lI, AI);
        return function(II, RI, sI, QI, eI, gI, OI) {
          var lI, AI;
          const {
            rank: cI
          } = II;
          if (cI.icon === WI.n) return void(0, TI.e)(gI, RI, sI, QI, eI, ((II, RI, sI, WI, QI, TI) => {
            pI(gI, II, RI, sI, WI, QI, TI)
          }));
          gI.fillStyle = cI.mainRGB, gI.fillRect(RI, sI, QI, eI);
          const zI = OI.rankIcon(cI.icon);
          if (!zI) return;
          const JI = MI / zI.height,
            qI = RI + (QI - zI.width * JI) / 2,
            XI = sI + (eI - MI) / 2;
          pI(gI, new Path2D(zI.path), qI, XI, JI, (null === (lI = cI.nameTag) || void 0 === lI ? void 0 : lI.iconRGB) || "white", (null === (AI = cI.nameTag) || void 0 === AI ? void 0 : AI.iconShadowRGB) || "black")
        }(II, RI, sI, eI, QI, lI, AI), eI
      }
      if (0 === II.text.length) return 0;
      const XI = OI(II.size);
      lI.font = XI;
      const wI = null !== zI && void 0 !== zI ? zI : lI.measureText(II.text).width;
      return function(II, RI, sI, WI, QI, TI) {
        const eI = gI.TEXT_SHADOW_WIDTH;
        TI.font = WI, TI.fillStyle = "black";
        for (const gI of [-1, 1])
          for (const WI of [-1, 1]) TI.fillText(II, RI + eI * gI, sI + eI * WI);
        TI.fillStyle = QI, TI.fillText(II, RI, sI)
      }(II.text, RI, sI + QI - gI.VERTICAL_PADDING + 5, XI, null !== (JI = II.colour) && void 0 !== JI ? JI : "white", lI), wI
    }

    function HI(II, RI) {
      for (const {
          image: sI,
          x: WI,
          y: QI,
          size: TI
        }
        of II) RI.imageSmoothingEnabled = !1, RI.drawImage(sI, WI, QI, TI, TI)
    }

    function pI(II, RI, sI, WI, QI, TI, eI) {
      const MI = gI.TEXT_SHADOW_WIDTH;
      for (const gI of [-1, 1])
        for (const TI of [-1, 1]) vI(II, RI, sI + MI * gI, WI + MI * TI, QI, eI);
      vI(II, RI, sI, WI, QI, TI)
    }

    function vI(II, RI, sI, WI, QI, TI) {
      II.save(), II.translate(sI, WI), II.scale(QI, QI), II.fillStyle = TI, II.fill(RI), II.restore()
    }
  },
  39074: (II, RI, sI) => {
    sI.d(RI, {
      e: () => RR,
      i: () => gR,
      j: () => oI,
      k: () => yI,
      n: () => hI,
      r: () => IR,
      s: () => lR,
      t: () => PI,
      u: () => NI
    });
    var WI = sI(5978),
      QI = sI(5996),
      TI = sI(36625),
      eI = sI(5214),
      gI = sI(5211),
      MI = sI(1759),
      OI = sI(38984),
      lI = sI(117),
      AI = sI(1535),
      cI = sI(39004),
      zI = sI(39083),
      JI = sI(421),
      qI = sI(39086);
    const XI = "Jetbrains Mono",
      wI = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      EI = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function kI(II) {
      return II.split(",").map((II => {
        const [RI, sI = RI] = II.slice(2).split("-");
        return [parseInt(RI, 16), parseInt(sI, 16)]
      }))
    }
    const bI = {
        latin: kI(wI),
        rest: kI(EI)
      },
      xI = new RegExp(`[${bI.rest.map((II=>{let[RI,sI]=II;return`\\u{${RI.toString(16)}}-\\u{${sI.toString(16)}}`})).join("")}]`, "u");

    function SI(II) {
      return RI => {
        console.warn(`[bloxd-wasm-client] the text font's ${II} file did not load`, RI)
      }
    }
    const HI = ["latin", "rest"];
    const pI = new Set,
      vI = new Set;
    let KI = !1;
    var rI = sI(39101),
      dI = sI(10154),
      jI = sI(9553),
      nI = sI(9733),
      ZI = sI(9865),
      LI = sI(10001),
      CI = sI(10015),
      FI = sI(10028),
      iI = sI(38999);
    const mI = {
        youtube: dI.g,
        "person-military-pointing": jI.e,
        sparkle: nI.h,
        user: ZI.f,
        wifi: LI.faWifi,
        wrench: CI.h,
        zap: FI.c,
        ...cI.b
      },
      VI = new Map(Object.entries(mI).map((II => {
        let [RI, sI] = II;
        return [RI, (0, iI.b)(sI)]
      })));
    let DI = !1;
    const BI = new Set;
    const tI = 397,
      fI = 1,
      YI = {
        translate: II => [II],
        keyBindingText: II => II,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let UI = null,
      GI = 0,
      uI = "none";

    function NI() {
      return GI
    }
    const aI = new Set;

    function oI(II) {
      return aI.add(II), () => {
        aI.delete(II)
      }
    }

    function PI() {
      GI++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (pI.clear(), vI.clear(), KI = !1, uI = "all") : "none" === uI && (uI = "notBoards");
      for (const II of aI) II()
    }(0, cI.j)((() => {
      PI(!1)
    })), (0, MI.w)((() => {
      (function() {
        const II = DI;
        return DI = !1, II
      })() && PI(!1)
    }));
    const yI = new class {
      constructor(II) {
        this.loaded = II, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(XI, `url(${(0,qI.f)()}) format("woff2")`, {
            unicodeRange: wI
          }).load().then((II => {
            document.fonts.add(II), this.land("latin")
          }), SI("Latin"));
          const II = new FontFace(XI, `url(${(0,qI.i)()}) format("woff2")`, {
            unicodeRange: EI,
            display: "swap"
          });
          document.fonts.add(II), II.loaded.then((() => {
            this.land("rest")
          }), SI("rest")), this.rest = II, this.restWanted && II.load()
        }
        return this.latin
      }
      land(II) {
        this.landed.add(II), this.loaded(II)
      }
      drawsWithout(II, RI) {
        return !this.landed.has(II) && ("latin" === II || xI.test(RI) || RI.includes("\\u"))
      }
      loadRest() {
        var II;
        this.restWanted || (this.restWanted = !0, null === (II = this.rest) || void 0 === II || II.load())
      }
      async untilLoadedFor(II) {
        await this.load(), this.loadFor(II), await document.fonts.load(`16px '${XI}'`, II).catch((RI => {
          console.warn("[bloxd-wasm-client] the text font did not load for", II, RI)
        }))
      }
      loadFor(II) {
        !this.restWanted && xI.test(II) && this.loadRest()
      }
    }((II => {
      PI(function(II) {
        return pI.has(II)
      }(II))
    }));

    function hI(II) {
      Object.assign(YI, II), YI.loadsFontRest && yI.loadRest(), PI(!1)
    }

    function IR(II) {
      if (II === UI) return;
      const RI = UI;
      UI = II,
        function(II) {
          if (KI) return !0;
          const RI = II.flatMap((II => null === II ? [] : [(0, JI.Kc)(II)]));
          for (const sI of vI)
            for (const II of RI)
              if (sI.includes(II)) return !0;
          return !1
        }([RI, II]) && PI()
    }

    function RR(II) {
      if ("none" === uI || null === II) return;
      II(tI, "all" === uI ? 0 : fI, new Uint8Array(0)) && (uI = "none")
    }
    const sR = new Map,
      WR = new Map;

    function QR(II, RI, sI) {
      var WI;
      const QI = sI ? `${II}#${sI.join(",")}` : II,
        TI = sR.get(QI);
      if (TI) return TI.image;
      const eI = {
        image: null !== (WI = WR.get(QI)) && void 0 !== WI ? WI : null
      };
      return sR.set(QI, eI), RI().then((async II => {
        if (null === II) return null;
        const RI = new Image;
        RI.crossOrigin = "anonymous", RI.src = II, await RI.decode();
        const WI = await createImageBitmap(RI);
        if (!sI) return WI;
        try {
          return function(II, RI) {
            let [sI, WI, QI] = RI;
            const TI = (0, OI.f)(II.width, II.height),
              {
                canvas: eI
              } = TI;
            return TI.drawImage(II, 0, 0), TI.globalCompositeOperation = "multiply", TI.fillStyle = `rgb(${sI}, ${WI}, ${QI})`, TI.fillRect(0, 0, eI.width, eI.height), TI.globalCompositeOperation = "destination-in", TI.drawImage(II, 0, 0), eI
          }(WI, sI)
        } finally {
          WI.close()
        }
      })).then((II => {
        sR.get(QI) === eI && WR.delete(QI), II !== eI.image && (eI.image = II, PI(!1))
      }), (RI => {
        console.warn(`[bloxd-wasm-client] text icon ${II} did not load`, RI), sR.get(QI) === eI && (sR.delete(QI), WR.delete(QI), null !== eI.image && PI(!1))
      })), eI.image
    }(0, zI.b)((() => {
      WR.clear();
      for (const [II, {
          image: RI
        }] of sR) null !== RI && WR.set(II, RI);
      sR.clear(), PI(!1)
    }));
    const TR = new Set(WI.d),
      eR = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function gR() {
      (0, rI.d)().catch((() => {}))
    }

    function MR(II) {
      return TR.has(II) ? QR(`icon:${II}`, (async () => {
        var RI, sI;
        return null !== (RI = null === (sI = (0, zI.i)()) || void 0 === sI ? void 0 : sI.textureUrl(II)) && void 0 !== RI ? RI : (await (0, rI.c)()).ingameIconUrl(II)
      })) : null
    }
    let OR = "unasked";
    const lR = {
      get canSeeRealPlayerNames() {
        return lI.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return lI.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return UI
      },
      shownPlayerName: II => (0, AI.e)(II, YI.hiddenNames),
      translate: (II, RI) => {
        const sI = "object" === typeof RI && null !== RI ? RI : void 0;
        return YI.translate(II, (0, AI.f)(sI, YI.hiddenNames))
      },
      keyBindingText: II => YI.keyBindingText(II),
      socialBadge: II => YI.socialBadge(II, YI.hiddenNames),
      iconImage: function(II) {
        if (TR.has(II)) return MR(II);
        if ("unasked" === OR && (OR = "loading", (0, gI.f)().then((() => {
            OR = "in", PI(!1)
          }), (II => {
            OR = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", II)
          }))), "in" !== OR) return null;
        const RI = (0, eI.d)(II),
          sI = void 0 === RI ? void 0 : (0, TI.itemTypeNameOf)(RI);
        if ("Gun" === sI) return null;
        const WI = (0, gI.b)(II),
          MI = void 0 !== sI && eR.has(sI);
        if (MI && void 0 === WI) return null;
        const OI = void 0 !== RI && "GrayscaleArmour" === (0, TI.itemTypeOf)(RI) || Object.hasOwn(QI.e, II),
          lI = null !== WI && void 0 !== WI ? WI : II;
        return QR(MI ? `block:${lI}` : `item:${lI}`, (async () => {
          var II, RI;
          const sI = (0, zI.i)(),
            WI = await (0, rI.d)();
          return null !== (II = null !== (RI = null === sI || void 0 === sI ? void 0 : sI.textureUrl(lI)) && void 0 !== RI ? RI : WI.itemSpriteUrl(lI)) && void 0 !== II ? II : MI ? null : WI.notFoundUrl()
        }), OI ? (0, QI.h)(II) : void 0)
      },
      effectImage: MR,
      rankIcon: function(II) {
        const RI = VI.get(II);
        if (RI) return RI;
        const sI = (0, MI.e)(II, (0, MI.m)(II));
        if (!sI) return (0, MI.i)("brands") && (0, MI.i)("solid") ? BI.has(II) || (BI.add(II), console.warn(`[bloxd-wasm-client] unknown rank icon "${II}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : DI = !0, null;
        const WI = (0, iI.b)(sI);
        return VI.set(II, WI), WI
      },
      glyphsShown: II => {
        yI.loadFor(II)
      },
      boardDrawn: (II, RI) => {
        ! function(II, RI, sI) {
          for (const WI of HI) sI.drawsWithout(WI, II) && pI.add(WI);
          !RI || KI || vI.has(II) || (vI.add(II), vI.size > 64 && (vI.clear(), KI = !0))
        }(II, RI, yI)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);