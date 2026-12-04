export const id = 269;
export const ids = [269];
export const modules = {
  38941: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      h: () => uF
    });
    var KF = IF(5078);
    let sF = null,
      AF = null;

    function uF() {
      return AF ??= IF.e(267).then((() => IF(38784))).then((FF => {
        let {
          ITEM_SPRITES: cF,
          ITEM_SPRITES_WITHOUT_FILE: IF,
          ITEM_FILES_WITHOUT_SPRITE: AF
        } = FF;
        sF = function(FF, cF, IF) {
          const sF = new Set,
            AF = (0, KF.v)(cF);
          let uF = 0;
          for (const [KF, iF] of FF.entries()) KF === AF[uF] ? uF++ : sF.add(iF);
          if ("" !== IF)
            for (const iF of IF.split(KF.s)) sF.add(iF);
          return sF
        }(cF.split(KF.s), IF, AF)
      }), (FF => {
        throw AF = null, FF
      })), AF
    }

    function iF(FF) {
      var cF, IF;
      return null !== (cF = null === (IF = sF) || void 0 === IF ? void 0 : IF.has(FF)) && void 0 !== cF && cF
    }
  },
  38837: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => pF,
      g: () => LF,
      i: () => CF,
      j: () => xF
    });
    var KF = IF(38846),
      sF = IF(8728),
      AF = IF(8806),
      uF = IF(38851),
      iF = IF(38855),
      bF = IF(38858),
      oF = IF(9134),
      rF = IF(9258),
      GF = IF(38867),
      kF = IF(9453),
      QF = IF(8583),
      YF = IF(9729),
      zF = IF(38876),
      BF = IF(38879),
      JF = IF(9753),
      SF = IF(38884),
      VF = IF(38892),
      tF = IF(450);
    const RF = {
        redTeam: AF.e,
        blueTeam: BF.e,
        greenTeam: VF.g,
        yellowTeam: JF.e,
        cyanTeam: bF.c,
        whiteTeam: QF.faPlus,
        pinkTeam: rF.f,
        grayTeam: GF.e,
        blackTeam: zF.h,
        orangeTeam: SF.i,
        lilacTeam: uF.h,
        purpleTeam: kF.e,
        magentaTeam: iF.e,
        brownTeam: KF.g,
        limeTeam: sF.faBolt,
        lightGrayTeam: oF.e,
        lightBlueTeam: YF.c
      },
      pF = Object.fromEntries(Object.values(RF).map((FF => [fF(FF), FF])));

    function fF(FF) {
      return `team-${FF.iconName}`
    }
    const MF = new Map;
    for (const [aF, qF] of Object.entries(RF)) {
      const FF = fF(qF),
        cF = tF.M[aF];
      cF && MF.set(cF.toLowerCase(), {
        icon: FF,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let eF = !1;
    const DF = new Set;

    function LF(FF) {
      if (FF !== eF) {
        eF = FF;
        for (const FF of DF) FF()
      }
    }

    function CF(FF) {
      var cF;
      return "string" === typeof FF && eF && null !== (cF = MF.get(FF.toLowerCase())) && void 0 !== cF ? cF : null
    }

    function xF(FF) {
      return DF.add(FF), () => {
        DF.delete(FF)
      }
    }
  },
  38825: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF,
      g: () => uF
    });
    var KF = IF(9839);

    function sF(FF) {
      const [cF, IF, , , KF] = FF.icon;
      return {
        width: cF,
        height: IF,
        path: "string" === typeof KF ? KF : KF.join(" ")
      }
    }
    const AF = new Map([
      ["trophy", sF(KF.c)]
    ]);

    function uF(FF) {
      var cF;
      return null !== (cF = AF.get(FF)) && void 0 !== cF ? cF : null
    }
  },
  38913: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => rF,
      h: () => bF,
      i: () => iF,
      j: () => oF
    });
    var KF = IF(2313);
    let sF = null,
      AF = 0;
    const uF = new Set;

    function iF() {
      return sF
    }

    function bF() {
      return AF
    }

    function oF(FF) {
      sF = FF, AF++, (0, KF.b)();
      for (const cF of uF) cF()
    }

    function rF(FF) {
      uF.add(FF)
    }
  },
  38935: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      h: () => iF
    });
    var KF = IF(38941);
    let sF = null,
      AF = null;

    function uF() {
      return sF ??= IF.e(81).then((() => IF(44577))).catch((FF => {
        throw sF = null, FF
      })), sF
    }

    function iF() {
      return AF ??= Promise.all([uF(), (0, KF.h)()]).then((FF => {
        let [cF] = FF;
        return cF
      }), (FF => {
        throw AF = null, FF
      })), AF
    }
  },
  38834: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => RF
    });
    var KF = IF(5798),
      sF = IF(1467),
      AF = IF(718),
      uF = IF(2367),
      iF = IF(38837),
      bF = IF(38820);
    const oF = 10,
      rF = 3,
      GF = 3,
      kF = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      QF = 64,
      YF = 69;

    function zF(FF) {
      return "object" !== typeof FF || null === FF || Array.isArray(FF) ? void 0 : FF
    }
    const BF = new Set(KF.d);

    function JF(FF, cF) {
      return "string" === typeof FF ? (0, bF.x)(FF, cF) : cF
    }

    function SF(FF) {
      return JF(FF.width, rF)
    }

    function VF(FF, cF) {
      var IF;
      const KF = null !== (IF = FF.applyTo) && void 0 !== IF ? IF : "both";
      return "both" === KF || KF === cF
    }

    function tF(FF) {
      const cF = SF(FF);
      return "glow" === FF.style ? cF * GF : Math.ceil(cF / 2) + 1
    }

    function RF(FF, cF, IF) {
      var KF, rF;
      const RF = null !== (KF = zF(FF.info)) && void 0 !== KF ? KF : {},
        pF = "string" === typeof FF.name ? FF.name : "",
        fF = RF.subtitle;
      if (Array.isArray(RF.content) && 0 === RF.content.length && !(Array.isArray(fF) && fF.length > 0)) return null;
      const MF = "number" === typeof FF.hideNameSeed ? FF.hideNameSeed : null,
        eF = "" === pF || !0 === FF.mesh ? pF : (0, sF.d)(pF, !IF.canSeeRealPlayerNames, MF);
      if (!eF && !RF.content) return null;
      const DF = "string" === typeof FF.colour ? FF.colour : "default",
        LF = Object.hasOwn(AF.C, DF) ? AF.C[DF] : void 0,
        CF = RF.content ? (0, bF.i)(RF.content, bF.e.DEFAULT_FONT_SIZE, IF, LF) : [{
          kind: "text",
          text: eF,
          size: bF.e.DEFAULT_FONT_SIZE,
          colour: LF
        }],
        xF = [],
        aF = "boolean" === typeof FF.player ? FF.player : Array.isArray(FF.ranks),
        qF = aF ? (0, iF.i)(RF.backgroundColor) : null;
      qF && xF.push({
        kind: "rank",
        rank: qF
      });
      for (const sF of Array.isArray(FF.ranks) ? FF.ranks : []) {
        const FF = (0, bF.B)(sF);
        null !== FF && void 0 !== FF && FF.nameTag && FF.visible && xF.push({
          kind: "rank",
          rank: FF
        })
      }
      xF.push(...CF);
      const PF = aF && "" !== pF ? IF.socialBadge(pF) : null;
      null !== PF && xF.push({
        kind: "rank",
        rank: uF.h[PF]
      }), "number" === typeof FF.wr && xF.push({
        kind: "text",
        text: ` ${FF.wr}m`,
        size: bF.e.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const TF = fF ? (0, bF.i)(fF, bF.e.DEFAULT_SUBTITLE_FONT_SIZE, IF) : null,
        dF = "string" === typeof RF.backgroundColor ? RF.backgroundColor : "#22283b",
        XF = "string" === typeof RF.subtitleBackgroundColor ? RF.subtitleBackgroundColor : "#1a1e2d",
        yF = zF(RF.healthbar),
        lF = zF(RF.border),
        HF = Array.isArray(FF.effects) ? FF.effects.filter((FF => "string" === typeof FF && BF.has(FF))) : [],
        OF = "number" === typeof FF.health ? Math.max(0, Math.min(1, FF.health)) : null,
        UF = (0, bF.g)(xF, cF, IF),
        hF = (0, bF.g)(null !== TF && void 0 !== TF ? TF : [], cF, IF),
        mF = {
          width: bF.e.EFFECT_ICON_SIZE * HF.length,
          height: HF.length > 0 ? bF.e.EFFECT_ICON_SIZE : 0
        },
        nF = lF && VF(lF, "nametag") ? tF(lF) : 0,
        ZF = JF(null === yF || void 0 === yF ? void 0 : yF.height, oF),
        jF = lF && VF(lF, "healthbar") ? tF(lF) : 0,
        NF = "never" === (null !== (rF = null === yF || void 0 === yF ? void 0 : yF.display) && void 0 !== rF ? rF : "onDamage") ? 0 : ZF + jF,
        wF = Math.max(mF.height, nF),
        EF = Math.max(bF.e.VERTICAL_PADDING, NF, nF);
      let gF = Math.max(UF.width, hF.width, mF.width);
      if (lF) {
        const FF = tF(lF) + bF.e.HORIZONTAL_PADDING / 2;
        gF = Math.max(gF, Math.max(UF.width, hF.width) + bF.e.HORIZONTAL_PADDING + 2 * FF)
      }
      const WF = UF.height + hF.height + wF + EF,
        vF = UF.width + bF.e.HORIZONTAL_PADDING,
        Fc = hF.width + bF.e.HORIZONTAL_PADDING,
        cc = Math.max(vF, Fc),
        Ic = (gF - cc) / 2,
        Kc = Math.max(mF.height, nF);
      return {
        width: gF,
        height: WF,
        draw: FF => {
          const cF = [];
          if (FF.fillStyle = dF, FF.fillRect(Ic, Kc, cc, UF.height), (0, bF.u)(xF, (gF - vF) / 2 + bF.e.HORIZONTAL_PADDING / 2, Kc, UF.height, FF, IF, cF), TF) {
            const KF = Kc + UF.height;
            FF.fillStyle = XF, FF.fillRect(Ic, KF, cc, hF.height), (0, bF.u)(TF, (gF - Fc) / 2 + bF.e.HORIZONTAL_PADDING / 2, KF, hF.height, FF, IF, cF)
          }
          let KF = null;
          if (null !== OF) {
            const cF = WF - ZF - jF;
            null !== yF && void 0 !== yF && yF.backgroundColour && (FF.fillStyle = yF.backgroundColour, FF.fillRect(Ic, cF, cc, ZF)), FF.fillStyle = function(FF, cF) {
              const IF = null === FF || void 0 === FF ? void 0 : FF.foregroundColour;
              if ("string" === typeof IF) return IF;
              const KF = [...Array.isArray(IF) && IF.length > 0 ? IF : kF].sort(((FF, cF) => FF.healthFraction - cF.healthFraction)),
                sF = KF.find((FF => cF <= FF.healthFraction));
              return (null !== sF && void 0 !== sF ? sF : KF[KF.length - 1]).colour
            }(yF, OF), FF.fillRect(Ic, cF, Math.round(cc * OF), ZF), KF = {
              x: Ic,
              y: cF,
              width: cc,
              height: ZF
            }
          }
          if (lF) {
            const cF = [];
            VF(lF, "nametag") && cF.push({
              x: Ic,
              y: Kc,
              width: cc,
              height: UF.height + (TF ? hF.height : 0)
            }), KF && VF(lF, "healthbar") && cF.push(KF), cF.length > 0 && function(FF, cF, IF) {
              const KF = SF(cF),
                sF = KF / 2,
                AF = FF => FF.width > 0 && FF.height > 0,
                uF = IF.map((FF => ({
                  x: FF.x + sF,
                  y: FF.y + sF,
                  width: FF.width - KF,
                  height: FF.height - KF
                }))).filter(AF);
              if (0 === uF.length) return;
              const iF = cF => {
                const IF = cF.filter(AF);
                if (0 !== IF.length) {
                  FF.beginPath();
                  for (const cF of IF) FF.rect(cF.x, cF.y, cF.width, cF.height);
                  FF.stroke()
                }
              };
              if (FF.save(), FF.strokeStyle = cF.colour, FF.lineWidth = KF, FF.lineJoin = "round", "glow" === cF.style) FF.shadowColor = cF.colour, FF.shadowBlur = KF * GF, iF(uF), iF(uF);
              else if ("double" === cF.style) {
                iF(uF);
                const FF = KF + 2;
                iF(uF.map((cF => ({
                  x: cF.x + FF,
                  y: cF.y + FF,
                  width: cF.width - 2 * FF,
                  height: cF.height - 2 * FF
                }))))
              } else iF(uF);
              FF.restore()
            }(FF, lF, cF)
          }(0, bF.m)(cF, FF);
          for (let sF = 0; sF < HF.length; sF++) {
            const cF = IF.effectImage(HF[sF]);
            cF && (FF.imageSmoothingEnabled = !1, FF.drawImage(cF, 5 + YF * sF, 5, QF, QF))
          }
        }
      }
    }
  },
  38820: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => QF,
      e: () => iF,
      g: () => tF,
      i: () => zF,
      m: () => fF,
      q: () => pF,
      u: () => RF,
      x: () => GF
    });
    var KF = IF(718),
      sF = IF(440),
      AF = IF(2464),
      uF = IF(38825);
    const iF = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      bF = 41;

    function oF(FF) {
      return `bolder ${FF}px 'Jetbrains Mono'`
    }

    function rF(FF) {
      return "object" === typeof FF && null !== FF
    }

    function GF(FF, cF) {
      const IF = "number" === typeof FF ? FF : "string" === typeof FF ? Number(FF.replace("px", "")) : NaN;
      return Number.isFinite(IF) && IF > 0 ? IF : cF
    }

    function kF(FF) {
      return rF(FF) ? FF : void 0
    }

    function QF(FF) {
      const cF = "number" === typeof FF ? KF.F[FF] : FF;
      return "string" === typeof cF && Object.hasOwn(KF.n, cF) ? KF.n[cF] : void 0
    }

    function YF(FF, cF) {
      return "string" === typeof FF ? FF : rF(FF) ? "string" === typeof FF.translationKey ? cF.translate(FF.translationKey, FF.params).map((FF => "string" === typeof FF ? FF : FF.icon)).join("") : "string" === typeof FF.entityName ? cF.shownPlayerName(FF.entityName) : "" : void 0 === FF || null === FF ? "" : String(FF)
    }

    function zF(FF, cF, IF, KF) {
      if (!Array.isArray(FF)) return [];
      const AF = [];
      for (const oF of FF) {
        var uF, bF;
        if (rF(oF) && "chatTag" in oF) {
          AF.push({
            kind: "rank",
            rank: oF
          });
          continue
        }
        if (rF(oF) && "icon" in oF && !("mainRGB" in oF)) {
          const FF = kF(oF.style);
          AF.push({
            kind: "icon",
            icon: String(oF.icon),
            size: GF(null === FF || void 0 === FF ? void 0 : FF.fontSize, iF.DEFAULT_FONT_SIZE),
            colour: (0, sF.kc)(FF)
          });
          continue
        }
        if (rF(oF) && (0, sF.Hb)(oF)) {
          AF.push({
            kind: "text",
            text: "",
            size: cF,
            colour: KF
          });
          continue
        }
        let FF, QF;
        rF(oF) && (0, sF.Db)(oF) ? (FF = IF.keyBindingText(String(oF.action)), QF = kF(oF.style)) : rF(oF) && "str" in oF ? (FF = oF.str, QF = kF(oF.style)) : FF = oF;
        const zF = GF(null === (uF = QF) || void 0 === uF ? void 0 : uF.fontSize, cF),
          BF = null !== (bF = (0, sF.kc)(QF)) && void 0 !== bF ? bF : KF;
        if (rF(FF) && "string" === typeof FF.translationKey) {
          const cF = IF.translate(FF.translationKey, FF.params);
          if (cF.some((FF => "string" !== typeof FF))) {
            for (const FF of cF) AF.push("string" === typeof FF ? {
              kind: "text",
              text: FF,
              size: zF,
              colour: BF
            } : {
              kind: "icon",
              icon: FF.icon,
              size: zF
            });
            continue
          }
        }
        AF.push({
          kind: "text",
          text: YF(FF, IF),
          size: zF,
          colour: BF
        })
      }
      return AF
    }

    function BF(FF) {
      return void 0 !== FF && "rank" !== FF.kind
    }

    function JF(FF, cF) {
      const IF = BF(FF),
        KF = BF(cF);
      return void 0 === FF && !KF || !IF && void 0 === cF ? 0 : IF !== KF ? .5 * iF.HORIZONTAL_PADDING : 0
    }

    function SF(FF) {
      return "rank" === FF.kind ? iF.DEFAULT_FONT_SIZE : FF.size
    }

    function VF(FF, cF, IF) {
      return "icon" === FF.kind ? FF.size : "rank" === FF.kind ? FF.rank.icon === KF.r ? AF.e + iF.HORIZONTAL_PADDING : function(FF, cF) {
        const IF = cF.rankIcon(FF.rank.icon);
        return IF ? bF * (IF.width / IF.height) : bF
      }(FF, IF) + iF.HORIZONTAL_PADDING : (IF.glyphsShown(FF.text), cF.font = oF(FF.size), cF.measureText(FF.text).width)
    }

    function tF(FF, cF, IF) {
      if (0 === FF.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let KF = 0;
      for (const uF of FF) KF = Math.max(KF, SF(uF));
      const sF = [];
      let AF = JF(void 0, FF[0]);
      for (let uF = 0; uF < FF.length; uF++) {
        const KF = AF;
        AF += VF(FF[uF], cF, IF), AF += JF(FF[uF], FF[uF + 1]), sF.push({
          x: KF,
          width: AF - KF
        })
      }
      return {
        width: AF,
        height: KF + iF.VERTICAL_PADDING,
        sizes: sF
      }
    }

    function RF(FF, cF, IF, KF, sF, AF, uF) {
      cF += JF(void 0, FF[0]);
      for (let iF = 0; iF < FF.length; iF++) {
        const bF = pF(FF[iF], cF, IF, KF, sF, AF, uF);
        cF += 0 === bF ? 0 : bF + JF(FF[iF], FF[iF + 1])
      }
    }

    function pF(FF, cF, IF, sF, rF, GF, kF, QF) {
      var YF;
      if ("icon" === FF.kind) {
        const KF = (0, uF.g)(FF.icon);
        var zF;
        if (KF) return function(FF, cF, IF, KF, sF, AF) {
          const uF = KF / Math.max(FF.width, FF.height);
          MF(AF, new Path2D(FF.path), cF + (KF - FF.width * uF) / 2, IF + (KF - FF.height * uF) / 2, uF, sF, "black")
        }(KF, cF, IF + iF.VERTICAL_PADDING / 2, FF.size, null !== (zF = FF.colour) && void 0 !== zF ? zF : "white", rF), FF.size;
        const sF = GF.iconImage(FF.icon);
        return sF && kF.push({
          image: sF,
          x: cF,
          y: IF + iF.VERTICAL_PADDING / 2,
          size: FF.size
        }), FF.size
      }
      if ("rank" === FF.kind) {
        const uF = null !== QF && void 0 !== QF ? QF : VF(FF, rF, GF);
        return function(FF, cF, IF, sF, uF, iF, oF) {
          var rF, GF;
          const {
            rank: kF
          } = FF;
          if (kF.icon === KF.r) return void(0, AF.i)(iF, cF, IF, sF, uF, ((FF, cF, IF, KF, sF, AF) => {
            MF(iF, FF, cF, IF, KF, sF, AF)
          }));
          iF.fillStyle = kF.mainRGB, iF.fillRect(cF, IF, sF, uF);
          const QF = oF.rankIcon(kF.icon);
          if (!QF) return;
          const YF = bF / QF.height,
            zF = cF + (sF - QF.width * YF) / 2,
            BF = IF + (uF - bF) / 2;
          MF(iF, new Path2D(QF.path), zF, BF, YF, (null === (rF = kF.nameTag) || void 0 === rF ? void 0 : rF.iconRGB) || "white", (null === (GF = kF.nameTag) || void 0 === GF ? void 0 : GF.iconShadowRGB) || "black")
        }(FF, cF, IF, uF, sF, rF, GF), uF
      }
      if (0 === FF.text.length) return 0;
      const BF = oF(FF.size);
      rF.font = BF;
      const JF = null !== QF && void 0 !== QF ? QF : rF.measureText(FF.text).width;
      return function(FF, cF, IF, KF, sF, AF) {
        const uF = iF.TEXT_SHADOW_WIDTH;
        AF.font = KF, AF.fillStyle = "black";
        for (const iF of [-1, 1])
          for (const KF of [-1, 1]) AF.fillText(FF, cF + uF * iF, IF + uF * KF);
        AF.fillStyle = sF, AF.fillText(FF, cF, IF)
      }(FF.text, cF, IF + sF - iF.VERTICAL_PADDING + 5, BF, null !== (YF = FF.colour) && void 0 !== YF ? YF : "white", rF), JF
    }

    function fF(FF, cF) {
      for (const {
          image: IF,
          x: KF,
          y: sF,
          size: AF
        }
        of FF) cF.imageSmoothingEnabled = !1, cF.drawImage(IF, KF, sF, AF, AF)
    }

    function MF(FF, cF, IF, KF, sF, AF, uF) {
      const bF = iF.TEXT_SHADOW_WIDTH;
      for (const iF of [-1, 1])
        for (const AF of [-1, 1]) eF(FF, cF, IF + bF * iF, KF + bF * AF, sF, uF);
      eF(FF, cF, IF, KF, sF, AF)
    }

    function eF(FF, cF, IF, KF, sF, AF) {
      FF.save(), FF.translate(IF, KF), FF.scale(sF, sF), FF.fillStyle = AF, FF.fill(cF), FF.restore()
    }
  },
  38910: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => cc,
      c: () => ic,
      d: () => EF,
      f: () => WF,
      i: () => vF,
      m: () => Fc,
      o: () => rc,
      s: () => gF,
      u: () => NF
    });
    var KF = IF(5798),
      sF = IF(5818),
      AF = IF(36473),
      uF = IF(5076),
      iF = IF(5067),
      bF = IF(1640),
      oF = IF(38813),
      rF = IF(120),
      GF = IF(1460),
      kF = IF(38837),
      QF = IF(38913),
      YF = IF(450),
      zF = IF(38917);
    const BF = "Jetbrains Mono",
      JF = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      SF = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function VF(FF) {
      return FF.split(",").map((FF => {
        const [cF, IF = cF] = FF.slice(2).split("-");
        return [parseInt(cF, 16), parseInt(IF, 16)]
      }))
    }
    const tF = {
        latin: VF(JF),
        rest: VF(SF)
      },
      RF = new RegExp(`[${tF.rest.map((FF=>{let[cF,IF]=FF;return`\\u{${cF.toString(16)}}-\\u{${IF.toString(16)}}`})).join("")}]`, "u");

    function pF(FF) {
      return cF => {
        console.warn(`[bloxd-wasm-client] the text font's ${FF} file did not load`, cF)
      }
    }
    const fF = ["latin", "rest"];
    const MF = new Set,
      eF = new Set;
    let DF = !1;
    var LF = IF(38935),
      CF = IF(10146),
      xF = IF(9561),
      aF = IF(9743),
      qF = IF(9864),
      PF = IF(9979),
      TF = IF(1e4),
      dF = IF(10021),
      XF = IF(38825);
    const yF = {
        youtube: CF.h,
        "person-military-pointing": xF.f,
        sparkle: aF.f,
        user: qF.e,
        wifi: PF.faWifi,
        wrench: TF.e,
        zap: dF.e,
        ...kF.c
      },
      lF = new Map(Object.entries(yF).map((FF => {
        let [cF, IF] = FF;
        return [cF, (0, XF.c)(IF)]
      })));
    let HF = !1;
    const OF = new Set;
    const UF = 397,
      hF = 1,
      mF = {
        translate: FF => [FF],
        keyBindingText: FF => FF,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let nF = null,
      ZF = 0,
      jF = "none";

    function NF() {
      return ZF
    }
    const wF = new Set;

    function EF(FF) {
      return wF.add(FF), () => {
        wF.delete(FF)
      }
    }

    function gF() {
      ZF++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (MF.clear(), eF.clear(), DF = !1, jF = "all") : "none" === jF && (jF = "notBoards");
      for (const FF of wF) FF()
    }(0, kF.j)((() => {
      gF(!1)
    })), (0, bF.p)((() => {
      (function() {
        const FF = HF;
        return HF = !1, FF
      })() && gF(!1)
    }));
    const WF = new class {
      constructor(FF) {
        this.loaded = FF, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(BF, `url(${(0,zF.c)()}) format("woff2")`, {
            unicodeRange: JF
          }).load().then((FF => {
            document.fonts.add(FF), this.land("latin")
          }), pF("Latin"));
          const FF = new FontFace(BF, `url(${(0,zF.g)()}) format("woff2")`, {
            unicodeRange: SF,
            display: "swap"
          });
          document.fonts.add(FF), FF.loaded.then((() => {
            this.land("rest")
          }), pF("rest")), this.rest = FF, this.restWanted && FF.load()
        }
        return this.latin
      }
      land(FF) {
        this.landed.add(FF), this.loaded(FF)
      }
      drawsWithout(FF, cF) {
        return !this.landed.has(FF) && ("latin" === FF || RF.test(cF) || cF.includes("\\u"))
      }
      loadRest() {
        var FF;
        this.restWanted || (this.restWanted = !0, null === (FF = this.rest) || void 0 === FF || FF.load())
      }
      async untilLoadedFor(FF) {
        await this.load(), this.loadFor(FF), await document.fonts.load(`16px '${BF}'`, FF).catch((cF => {
          console.warn("[bloxd-wasm-client] the text font did not load for", FF, cF)
        }))
      }
      loadFor(FF) {
        !this.restWanted && RF.test(FF) && this.loadRest()
      }
    }((FF => {
      gF(function(FF) {
        return MF.has(FF)
      }(FF))
    }));

    function vF(FF) {
      Object.assign(mF, FF), mF.loadsFontRest && WF.loadRest(), gF(!1)
    }

    function Fc(FF) {
      if (FF === nF) return;
      const cF = nF;
      nF = FF,
        function(FF) {
          if (DF) return !0;
          const cF = FF.flatMap((FF => null === FF ? [] : [(0, YF.Fc)(FF)]));
          for (const IF of eF)
            for (const FF of cF)
              if (IF.includes(FF)) return !0;
          return !1
        }([cF, FF]) && gF()
    }

    function cc(FF) {
      if ("none" === jF || null === FF) return;
      FF(UF, "all" === jF ? 0 : hF, new Uint8Array(0)) && (jF = "none")
    }
    const Ic = new Map,
      Kc = new Map;

    function sc(FF, cF, IF) {
      var KF;
      const sF = IF ? `${FF}#${IF.join(",")}` : FF,
        AF = Ic.get(sF);
      if (AF) return AF.image;
      const uF = {
        image: null !== (KF = Kc.get(sF)) && void 0 !== KF ? KF : null
      };
      return Ic.set(sF, uF), cF().then((async FF => {
        if (null === FF) return null;
        const cF = new Image;
        cF.crossOrigin = "anonymous", cF.src = FF, await cF.decode();
        const KF = await createImageBitmap(cF);
        if (!IF) return KF;
        try {
          return function(FF, cF) {
            let [IF, KF, sF] = cF;
            const AF = (0, oF.g)(FF.width, FF.height),
              {
                canvas: uF
              } = AF;
            return AF.drawImage(FF, 0, 0), AF.globalCompositeOperation = "multiply", AF.fillStyle = `rgb(${IF}, ${KF}, ${sF})`, AF.fillRect(0, 0, uF.width, uF.height), AF.globalCompositeOperation = "destination-in", AF.drawImage(FF, 0, 0), uF
          }(KF, IF)
        } finally {
          KF.close()
        }
      })).then((FF => {
        Ic.get(sF) === uF && Kc.delete(sF), FF !== uF.image && (uF.image = FF, gF(!1))
      }), (cF => {
        console.warn(`[bloxd-wasm-client] text icon ${FF} did not load`, cF), Ic.get(sF) === uF && (Ic.delete(sF), Kc.delete(sF), null !== uF.image && gF(!1))
      })), uF.image
    }(0, QF.d)((() => {
      Kc.clear();
      for (const [FF, {
          image: cF
        }] of Ic) null !== cF && Kc.set(FF, cF);
      Ic.clear(), gF(!1)
    }));
    const Ac = new Set(KF.d),
      uc = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function ic() {
      (0, LF.h)().catch((() => {}))
    }

    function bc(FF) {
      return Ac.has(FF) ? sc(`icon:${FF}`, (async () => {
        var cF, IF;
        return null !== (cF = null === (IF = (0, QF.i)()) || void 0 === IF ? void 0 : IF.textureUrl(FF)) && void 0 !== cF ? cF : (await (0, LF.e)()).ingameIconUrl(FF)
      })) : null
    }
    let oc = "unasked";
    const rc = {
      get canSeeRealPlayerNames() {
        return rF.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return rF.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return nF
      },
      shownPlayerName: FF => (0, GF.g)(FF, mF.hiddenNames),
      translate: (FF, cF) => {
        const IF = "object" === typeof cF && null !== cF ? cF : void 0;
        return mF.translate(FF, (0, GF.h)(IF, mF.hiddenNames))
      },
      keyBindingText: FF => mF.keyBindingText(FF),
      socialBadge: FF => mF.socialBadge(FF, mF.hiddenNames),
      iconImage: function(FF) {
        if (Ac.has(FF)) return bc(FF);
        if ("unasked" === oc && (oc = "loading", (0, iF.h)().then((() => {
            oc = "in", gF(!1)
          }), (FF => {
            oc = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", FF)
          }))), "in" !== oc) return null;
        const cF = (0, uF.e)(FF),
          IF = void 0 === cF ? void 0 : (0, AF.itemTypeNameOf)(cF);
        if ("Gun" === IF) return null;
        const KF = (0, iF.d)(FF),
          bF = void 0 !== IF && uc.has(IF);
        if (bF && void 0 === KF) return null;
        const oF = void 0 !== cF && "GrayscaleArmour" === (0, AF.itemTypeOf)(cF) || Object.hasOwn(sF.e, FF),
          rF = null !== KF && void 0 !== KF ? KF : FF;
        return sc(bF ? `block:${rF}` : `item:${rF}`, (async () => {
          var FF, cF;
          const IF = (0, QF.i)(),
            KF = await (0, LF.h)();
          return null !== (FF = null !== (cF = null === IF || void 0 === IF ? void 0 : IF.textureUrl(rF)) && void 0 !== cF ? cF : KF.itemSpriteUrl(rF)) && void 0 !== FF ? FF : bF ? null : KF.notFoundUrl()
        }), oF ? (0, sF.g)(FF) : void 0)
      },
      effectImage: bc,
      rankIcon: function(FF) {
        const cF = lF.get(FF);
        if (cF) return cF;
        const IF = (0, bF.d)(FF, (0, bF.f)(FF));
        if (!IF) return (0, bF.e)("brands") && (0, bF.e)("solid") ? OF.has(FF) || (OF.add(FF), console.warn(`[bloxd-wasm-client] unknown rank icon "${FF}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : HF = !0, null;
        const KF = (0, XF.c)(IF);
        return lF.set(FF, KF), KF
      },
      glyphsShown: FF => {
        WF.loadFor(FF)
      },
      boardDrawn: (FF, cF) => {
        ! function(FF, cF, IF) {
          for (const KF of fF) IF.drawsWithout(KF, FF) && MF.add(KF);
          !cF || DF || eF.has(FF) || (eF.add(FF), eF.size > 64 && (eF.clear(), DF = !0))
        }(FF, cF, WF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);