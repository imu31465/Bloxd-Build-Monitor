export const id = 280;
export const ids = [280];
export const modules = {
  39918: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      e: () => uN
    });
    var tN = eN(5759);
    let ON = null,
      VN = null;

    function uN() {
      return VN ??= eN.e(276).then((() => eN(39711))).then((NN => {
        let {
          ITEM_SPRITES: nN,
          ITEM_SPRITES_WITHOUT_FILE: eN,
          ITEM_FILES_WITHOUT_SPRITE: VN
        } = NN;
        ON = function(NN, nN, eN) {
          const ON = new Set,
            VN = (0, tN.A)(nN);
          let uN = 0;
          for (const [tN, KN] of NN.entries()) tN === VN[uN] ? uN++ : ON.add(KN);
          if ("" !== eN)
            for (const KN of eN.split(tN.w)) ON.add(KN);
          return ON
        }(nN.split(tN.w), eN, VN)
      }), (NN => {
        throw VN = null, NN
      })), VN
    }

    function KN(NN) {
      var nN, eN;
      return null !== (nN = null === (eN = ON) || void 0 === eN ? void 0 : eN.has(NN)) && void 0 !== nN && nN
    }
  },
  39777: (NN, nN, eN) => {
    function tN(NN, nN, eN) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(NN, nN).getContext("2d", eN);
      const tN = document.createElement("canvas");
      return tN.width = NN, tN.height = nN, tN.getContext("2d", eN)
    }

    function ON(NN, nN) {
      return NN.getContext("2d", nN)
    }
    eN.d(nN, {
      b: () => ON,
      c: () => tN
    })
  },
  39802: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => JN,
      d: () => GN,
      g: () => sN,
      k: () => cN
    });
    var tN = eN(39808),
      ON = eN(9409),
      VN = eN(9500),
      uN = eN(39813),
      KN = eN(39821),
      HN = eN(39828),
      FN = eN(9821),
      fN = eN(9946),
      rN = eN(39834),
      dN = eN(10173),
      LN = eN(9259),
      BN = eN(10466),
      jN = eN(39836),
      TN = eN(39845),
      hN = eN(10498),
      RN = eN(39854),
      XN = eN(39863),
      YN = eN(448);
    const gN = {
        redTeam: VN.f,
        blueTeam: TN.h,
        greenTeam: XN.f,
        yellowTeam: hN.f,
        cyanTeam: HN.f,
        whiteTeam: LN.faPlus,
        pinkTeam: fN.e,
        grayTeam: rN.h,
        blackTeam: jN.f,
        orangeTeam: RN.d,
        lilacTeam: uN.h,
        purpleTeam: dN.f,
        magentaTeam: KN.h,
        brownTeam: tN.g,
        limeTeam: ON.faBolt,
        lightGrayTeam: FN.g,
        lightBlueTeam: BN.d
      },
      JN = Object.fromEntries(Object.values(gN).map((NN => [iN(NN), NN])));

    function iN(NN) {
      return `team-${NN.iconName}`
    }
    const wN = new Map;
    for (const [oN, yN] of Object.entries(gN)) {
      const NN = iN(yN),
        nN = YN.S[oN];
      nN && wN.set(nN.toLowerCase(), {
        icon: NN,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let ZN = !1;
    const bN = new Set;

    function GN(NN) {
      if (NN !== ZN) {
        ZN = NN;
        for (const NN of bN) NN()
      }
    }

    function sN(NN) {
      var nN;
      return "string" === typeof NN && ZN && null !== (nN = wN.get(NN.toLowerCase())) && void 0 !== nN ? nN : null
    }

    function cN(NN) {
      return bN.add(NN), () => {
        bN.delete(NN)
      }
    }
  },
  39795: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      f: () => uN
    });
    var tN = eN(10596);

    function ON(NN) {
      const [nN, eN, , , tN] = NN.icon;
      return {
        width: nN,
        height: eN,
        path: "string" === typeof tN ? tN : tN.join(" ")
      }
    }
    const VN = new Map([
      ["trophy", ON(tN.i)]
    ]);

    function uN(NN) {
      var nN;
      return null !== (nN = VN.get(NN)) && void 0 !== nN ? nN : null
    }
  },
  39889: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => fN,
      h: () => HN,
      j: () => KN,
      m: () => FN
    });
    var tN = eN(2442);
    let ON = null,
      VN = 0;
    const uN = new Set;

    function KN() {
      return ON
    }

    function HN() {
      return VN
    }

    function FN(NN) {
      ON = NN, VN++, (0, tN.e)();
      for (const nN of uN) nN()
    }

    function fN(NN) {
      uN.add(NN)
    }
  },
  39911: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => KN
    });
    var tN = eN(39918);
    let ON = null,
      VN = null;

    function uN() {
      return ON ??= eN.e(83).then((() => eN(45918))).catch((NN => {
        throw ON = null, NN
      })), ON
    }

    function KN() {
      return VN ??= Promise.all([uN(), (0, tN.e)()]).then((NN => {
        let [nN] = NN;
        return nN
      }), (NN => {
        throw VN = null, NN
      })), VN
    }
  },
  39799: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => gN
    });
    var tN = eN(6430),
      ON = eN(1496),
      VN = eN(728),
      uN = eN(2514),
      KN = eN(39802),
      HN = eN(39788);
    const FN = 10,
      fN = 3,
      rN = 3,
      dN = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      LN = 64,
      BN = 69;

    function jN(NN) {
      return "object" !== typeof NN || null === NN || Array.isArray(NN) ? void 0 : NN
    }
    const TN = new Set(tN.b);

    function hN(NN, nN) {
      return "string" === typeof NN ? (0, HN.s)(NN, nN) : nN
    }

    function RN(NN) {
      return hN(NN.width, fN)
    }

    function XN(NN, nN) {
      var eN;
      const tN = null !== (eN = NN.applyTo) && void 0 !== eN ? eN : "both";
      return "both" === tN || tN === nN
    }

    function YN(NN) {
      const nN = RN(NN);
      return "glow" === NN.style ? nN * rN : Math.ceil(nN / 2) + 1
    }

    function gN(NN, nN, eN) {
      var tN, fN;
      const gN = null !== (tN = jN(NN.info)) && void 0 !== tN ? tN : {},
        JN = "string" === typeof NN.name ? NN.name : "",
        iN = gN.subtitle;
      if (Array.isArray(gN.content) && 0 === gN.content.length && !(Array.isArray(iN) && iN.length > 0)) return null;
      const wN = "number" === typeof NN.hideNameSeed ? NN.hideNameSeed : null,
        ZN = "" === JN || !0 === NN.mesh ? JN : (0, ON.b)(JN, !eN.canSeeRealPlayerNames, wN);
      if (!ZN && !gN.content) return null;
      const bN = "string" === typeof NN.colour ? NN.colour : "default",
        GN = Object.hasOwn(VN.x, bN) ? VN.x[bN] : void 0,
        sN = gN.content ? (0, HN.h)(gN.content, HN.c.DEFAULT_FONT_SIZE, eN, GN) : [{
          kind: "text",
          text: ZN,
          size: HN.c.DEFAULT_FONT_SIZE,
          colour: GN
        }],
        cN = [],
        oN = "boolean" === typeof NN.player ? NN.player : Array.isArray(NN.ranks),
        yN = oN ? (0, KN.g)(gN.backgroundColor) : null;
      yN && cN.push({
        kind: "rank",
        rank: yN
      });
      for (const ON of Array.isArray(NN.ranks) ? NN.ranks : []) {
        const NN = (0, HN.w)(ON);
        null !== NN && void 0 !== NN && NN.nameTag && NN.visible && cN.push({
          kind: "rank",
          rank: NN
        })
      }
      cN.push(...sN);
      const CN = oN && "" !== JN ? eN.socialBadge(JN) : null;
      null !== CN && cN.push({
        kind: "rank",
        rank: uN.j[CN]
      }), "number" === typeof NN.Uu && cN.push({
        kind: "text",
        text: ` ${NN.Uu}m`,
        size: HN.c.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const MN = iN ? (0, HN.h)(iN, HN.c.DEFAULT_SUBTITLE_FONT_SIZE, eN) : null,
        DN = "string" === typeof gN.backgroundColor ? gN.backgroundColor : "#22283b",
        pN = "string" === typeof gN.subtitleBackgroundColor ? gN.subtitleBackgroundColor : "#1a1e2d",
        vN = jN(gN.healthbar),
        IN = jN(gN.border),
        SN = Array.isArray(NN.effects) ? NN.effects.filter((NN => "string" === typeof NN && TN.has(NN))) : [],
        kN = "number" === typeof NN.health ? Math.max(0, Math.min(1, NN.health)) : null,
        UN = (0, HN.f)(cN, nN, eN),
        QN = (0, HN.f)(null !== MN && void 0 !== MN ? MN : [], nN, eN),
        lN = {
          width: HN.c.EFFECT_ICON_SIZE * SN.length,
          height: SN.length > 0 ? HN.c.EFFECT_ICON_SIZE : 0
        },
        xN = IN && XN(IN, "nametag") ? YN(IN) : 0,
        aN = hN(null === vN || void 0 === vN ? void 0 : vN.height, FN),
        PN = IN && XN(IN, "healthbar") ? YN(IN) : 0,
        EN = "never" === (null !== (fN = null === vN || void 0 === vN ? void 0 : vN.display) && void 0 !== fN ? fN : "onDamage") ? 0 : aN + PN,
        mN = Math.max(lN.height, xN),
        WN = Math.max(HN.c.VERTICAL_PADDING, EN, xN);
      let zN = Math.max(UN.width, QN.width, lN.width);
      if (IN) {
        const NN = YN(IN) + HN.c.HORIZONTAL_PADDING / 2;
        zN = Math.max(zN, Math.max(UN.width, QN.width) + HN.c.HORIZONTAL_PADDING + 2 * NN)
      }
      const qN = UN.height + QN.height + mN + WN,
        AN = UN.width + HN.c.HORIZONTAL_PADDING,
        Nn = QN.width + HN.c.HORIZONTAL_PADDING,
        nn = Math.max(AN, Nn),
        en = (zN - nn) / 2,
        tn = Math.max(lN.height, xN);
      return {
        width: zN,
        height: qN,
        draw: NN => {
          const nN = [];
          if (NN.fillStyle = DN, NN.fillRect(en, tn, nn, UN.height), (0, HN.p)(cN, (zN - AN) / 2 + HN.c.HORIZONTAL_PADDING / 2, tn, UN.height, NN, eN, nN), MN) {
            const tN = tn + UN.height;
            NN.fillStyle = pN, NN.fillRect(en, tN, nn, QN.height), (0, HN.p)(MN, (zN - Nn) / 2 + HN.c.HORIZONTAL_PADDING / 2, tN, QN.height, NN, eN, nN)
          }
          let tN = null;
          if (null !== kN) {
            const nN = qN - aN - PN;
            null !== vN && void 0 !== vN && vN.backgroundColour && (NN.fillStyle = vN.backgroundColour, NN.fillRect(en, nN, nn, aN)), NN.fillStyle = function(NN, nN) {
              const eN = null === NN || void 0 === NN ? void 0 : NN.foregroundColour;
              if ("string" === typeof eN) return eN;
              const tN = [...Array.isArray(eN) && eN.length > 0 ? eN : dN].sort(((NN, nN) => NN.healthFraction - nN.healthFraction)),
                ON = tN.find((NN => nN <= NN.healthFraction));
              return (null !== ON && void 0 !== ON ? ON : tN[tN.length - 1]).colour
            }(vN, kN), NN.fillRect(en, nN, Math.round(nn * kN), aN), tN = {
              x: en,
              y: nN,
              width: nn,
              height: aN
            }
          }
          if (IN) {
            const nN = [];
            XN(IN, "nametag") && nN.push({
              x: en,
              y: tn,
              width: nn,
              height: UN.height + (MN ? QN.height : 0)
            }), tN && XN(IN, "healthbar") && nN.push(tN), nN.length > 0 && function(NN, nN, eN) {
              const tN = RN(nN),
                ON = tN / 2,
                VN = NN => NN.width > 0 && NN.height > 0,
                uN = eN.map((NN => ({
                  x: NN.x + ON,
                  y: NN.y + ON,
                  width: NN.width - tN,
                  height: NN.height - tN
                }))).filter(VN);
              if (0 === uN.length) return;
              const KN = nN => {
                const eN = nN.filter(VN);
                if (0 !== eN.length) {
                  NN.beginPath();
                  for (const nN of eN) NN.rect(nN.x, nN.y, nN.width, nN.height);
                  NN.stroke()
                }
              };
              if (NN.save(), NN.strokeStyle = nN.colour, NN.lineWidth = tN, NN.lineJoin = "round", "glow" === nN.style) NN.shadowColor = nN.colour, NN.shadowBlur = tN * rN, KN(uN), KN(uN);
              else if ("double" === nN.style) {
                KN(uN);
                const NN = tN + 2;
                KN(uN.map((nN => ({
                  x: nN.x + NN,
                  y: nN.y + NN,
                  width: nN.width - 2 * NN,
                  height: nN.height - 2 * NN
                }))))
              } else KN(uN);
              NN.restore()
            }(NN, IN, nN)
          }(0, HN.j)(nN, NN);
          for (let ON = 0; ON < SN.length; ON++) {
            const nN = eN.effectImage(SN[ON]);
            nN && (NN.imageSmoothingEnabled = !1, NN.drawImage(nN, 5 + BN * ON, 5, LN, LN))
          }
        }
      }
    }
  },
  39788: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      f: () => YN,
      h: () => jN,
      j: () => iN,
      m: () => JN,
      p: () => gN,
      s: () => rN,
      w: () => LN
    });
    var tN = eN(728),
      ON = eN(435),
      VN = eN(2598),
      uN = eN(39795);
    const KN = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      HN = 41;

    function FN(NN) {
      return `bolder ${NN}px 'Jetbrains Mono'`
    }

    function fN(NN) {
      return "object" === typeof NN && null !== NN
    }

    function rN(NN, nN) {
      const eN = "number" === typeof NN ? NN : "string" === typeof NN ? Number(NN.replace("px", "")) : NaN;
      return Number.isFinite(eN) && eN > 0 ? eN : nN
    }

    function dN(NN) {
      return fN(NN) ? NN : void 0
    }

    function LN(NN) {
      const nN = "number" === typeof NN ? tN.y[NN] : NN;
      return "string" === typeof nN && Object.hasOwn(tN.i, nN) ? tN.i[nN] : void 0
    }

    function BN(NN, nN) {
      return "string" === typeof NN ? NN : fN(NN) ? "string" === typeof NN.translationKey ? nN.translate(NN.translationKey, NN.params).map((NN => "string" === typeof NN ? NN : NN.icon)).join("") : "string" === typeof NN.entityName ? nN.shownPlayerName(NN.entityName) : "" : void 0 === NN || null === NN ? "" : String(NN)
    }

    function jN(NN, nN, eN, tN) {
      if (!Array.isArray(NN)) return [];
      const VN = [];
      for (const FN of NN) {
        var uN, HN;
        if (fN(FN) && "chatTag" in FN) {
          VN.push({
            kind: "rank",
            rank: FN
          });
          continue
        }
        if (fN(FN) && "icon" in FN && !("mainRGB" in FN)) {
          const NN = dN(FN.style);
          VN.push({
            kind: "icon",
            icon: String(FN.icon),
            size: rN(null === NN || void 0 === NN ? void 0 : NN.fontSize, KN.DEFAULT_FONT_SIZE),
            colour: (0, ON.ac)(NN)
          });
          continue
        }
        if (fN(FN) && (0, ON.Cb)(FN)) {
          VN.push({
            kind: "text",
            text: "",
            size: nN,
            colour: tN
          });
          continue
        }
        let NN, LN;
        fN(FN) && (0, ON.Bb)(FN) ? (NN = eN.keyBindingText(String(FN.action)), LN = dN(FN.style)) : fN(FN) && "str" in FN ? (NN = FN.str, LN = dN(FN.style)) : NN = FN;
        const jN = rN(null === (uN = LN) || void 0 === uN ? void 0 : uN.fontSize, nN),
          TN = null !== (HN = (0, ON.ac)(LN)) && void 0 !== HN ? HN : tN;
        if (fN(NN) && "string" === typeof NN.translationKey) {
          const nN = eN.translate(NN.translationKey, NN.params);
          if (nN.some((NN => "string" !== typeof NN))) {
            for (const NN of nN) VN.push("string" === typeof NN ? {
              kind: "text",
              text: NN,
              size: jN,
              colour: TN
            } : {
              kind: "icon",
              icon: NN.icon,
              size: jN
            });
            continue
          }
        }
        VN.push({
          kind: "text",
          text: BN(NN, eN),
          size: jN,
          colour: TN
        })
      }
      return VN
    }

    function TN(NN) {
      return void 0 !== NN && "rank" !== NN.kind
    }

    function hN(NN, nN) {
      const eN = TN(NN),
        tN = TN(nN);
      return void 0 === NN && !tN || !eN && void 0 === nN ? 0 : eN !== tN ? .5 * KN.HORIZONTAL_PADDING : 0
    }

    function RN(NN) {
      return "rank" === NN.kind ? KN.DEFAULT_FONT_SIZE : NN.size
    }

    function XN(NN, nN, eN) {
      return "icon" === NN.kind ? NN.size : "rank" === NN.kind ? NN.rank.icon === tN.q ? VN.d + KN.HORIZONTAL_PADDING : function(NN, nN) {
        const eN = nN.rankIcon(NN.rank.icon);
        return eN ? HN * (eN.width / eN.height) : HN
      }(NN, eN) + KN.HORIZONTAL_PADDING : (eN.glyphsShown(NN.text), nN.font = FN(NN.size), nN.measureText(NN.text).width)
    }

    function YN(NN, nN, eN) {
      if (0 === NN.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let tN = 0;
      for (const uN of NN) tN = Math.max(tN, RN(uN));
      const ON = [];
      let VN = hN(void 0, NN[0]);
      for (let uN = 0; uN < NN.length; uN++) {
        const tN = VN;
        VN += XN(NN[uN], nN, eN), VN += hN(NN[uN], NN[uN + 1]), ON.push({
          x: tN,
          width: VN - tN
        })
      }
      return {
        width: VN,
        height: tN + KN.VERTICAL_PADDING,
        sizes: ON
      }
    }

    function gN(NN, nN, eN, tN, ON, VN, uN) {
      nN += hN(void 0, NN[0]);
      for (let KN = 0; KN < NN.length; KN++) {
        const HN = JN(NN[KN], nN, eN, tN, ON, VN, uN);
        nN += 0 === HN ? 0 : HN + hN(NN[KN], NN[KN + 1])
      }
    }

    function JN(NN, nN, eN, ON, fN, rN, dN, LN) {
      var BN;
      if ("icon" === NN.kind) {
        const tN = (0, uN.f)(NN.icon);
        var jN;
        if (tN) return function(NN, nN, eN, tN, ON, VN) {
          const uN = tN / Math.max(NN.width, NN.height);
          wN(VN, new Path2D(NN.path), nN + (tN - NN.width * uN) / 2, eN + (tN - NN.height * uN) / 2, uN, ON, "black")
        }(tN, nN, eN + KN.VERTICAL_PADDING / 2, NN.size, null !== (jN = NN.colour) && void 0 !== jN ? jN : "white", fN), NN.size;
        const ON = rN.iconImage(NN.icon);
        return ON && dN.push({
          image: ON,
          x: nN,
          y: eN + KN.VERTICAL_PADDING / 2,
          size: NN.size
        }), NN.size
      }
      if ("rank" === NN.kind) {
        const uN = null !== LN && void 0 !== LN ? LN : XN(NN, fN, rN);
        return function(NN, nN, eN, ON, uN, KN, FN) {
          var fN, rN;
          const {
            rank: dN
          } = NN;
          if (dN.icon === tN.q) return void(0, VN.k)(KN, nN, eN, ON, uN, ((NN, nN, eN, tN, ON, VN) => {
            wN(KN, NN, nN, eN, tN, ON, VN)
          }));
          KN.fillStyle = dN.mainRGB, KN.fillRect(nN, eN, ON, uN);
          const LN = FN.rankIcon(dN.icon);
          if (!LN) return;
          const BN = HN / LN.height,
            jN = nN + (ON - LN.width * BN) / 2,
            TN = eN + (uN - HN) / 2;
          wN(KN, new Path2D(LN.path), jN, TN, BN, (null === (fN = dN.nameTag) || void 0 === fN ? void 0 : fN.iconRGB) || "white", (null === (rN = dN.nameTag) || void 0 === rN ? void 0 : rN.iconShadowRGB) || "black")
        }(NN, nN, eN, uN, ON, fN, rN), uN
      }
      if (0 === NN.text.length) return 0;
      const TN = FN(NN.size);
      fN.font = TN;
      const hN = null !== LN && void 0 !== LN ? LN : fN.measureText(NN.text).width;
      return function(NN, nN, eN, tN, ON, VN) {
        const uN = KN.TEXT_SHADOW_WIDTH;
        VN.font = tN, VN.fillStyle = "black";
        for (const KN of [-1, 1])
          for (const tN of [-1, 1]) VN.fillText(NN, nN + uN * KN, eN + uN * tN);
        VN.fillStyle = ON, VN.fillText(NN, nN, eN)
      }(NN.text, nN, eN + ON - KN.VERTICAL_PADDING + 5, TN, null !== (BN = NN.colour) && void 0 !== BN ? BN : "white", fN), hN
    }

    function iN(NN, nN) {
      for (const {
          image: eN,
          x: tN,
          y: ON,
          size: VN
        }
        of NN) nN.imageSmoothingEnabled = !1, nN.drawImage(eN, tN, ON, VN, VN)
    }

    function wN(NN, nN, eN, tN, ON, VN, uN) {
      const HN = KN.TEXT_SHADOW_WIDTH;
      for (const KN of [-1, 1])
        for (const VN of [-1, 1]) ZN(NN, nN, eN + HN * KN, tN + HN * VN, ON, uN);
      ZN(NN, nN, eN, tN, ON, VN)
    }

    function ZN(NN, nN, eN, tN, ON, VN) {
      NN.save(), NN.translate(eN, tN), NN.scale(ON, ON), NN.fillStyle = VN, NN.fill(nN), NN.restore()
    }
  },
  39880: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => nn,
      i: () => Kn,
      j: () => WN,
      m: () => qN,
      p: () => AN,
      q: () => Nn,
      r: () => fn,
      t: () => zN,
      v: () => EN
    });
    var tN = eN(6430),
      ON = eN(6452),
      VN = eN(37438),
      uN = eN(5750),
      KN = eN(5746),
      HN = eN(1721),
      FN = eN(39777),
      fN = eN(125),
      rN = eN(1492),
      dN = eN(39802),
      LN = eN(39889),
      BN = eN(448),
      jN = eN(39894);
    const TN = "Jetbrains Mono",
      hN = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      RN = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function XN(NN) {
      return NN.split(",").map((NN => {
        const [nN, eN = nN] = NN.slice(2).split("-");
        return [parseInt(nN, 16), parseInt(eN, 16)]
      }))
    }
    const YN = {
        latin: XN(hN),
        rest: XN(RN)
      },
      gN = new RegExp(`[${YN.rest.map((NN=>{let[nN,eN]=NN;return`\\u{${nN.toString(16)}}-\\u{${eN.toString(16)}}`})).join("")}]`, "u");

    function JN(NN) {
      return nN => {
        console.warn(`[bloxd-wasm-client] the text font's ${NN} file did not load`, nN)
      }
    }
    const iN = ["latin", "rest"];
    const wN = new Set,
      ZN = new Set;
    let bN = !1;
    var GN = eN(39911),
      sN = eN(10905),
      cN = eN(10268),
      oN = eN(10477),
      yN = eN(10623),
      CN = eN(10750),
      MN = eN(10773),
      DN = eN(10785),
      pN = eN(39795);
    const vN = {
        youtube: sN.h,
        "person-military-pointing": cN.d,
        sparkle: oN.e,
        user: yN.f,
        wifi: CN.faWifi,
        wrench: MN.f,
        zap: DN.g,
        ...dN.c
      },
      IN = new Map(Object.entries(vN).map((NN => {
        let [nN, eN] = NN;
        return [nN, (0, pN.d)(eN)]
      })));
    let SN = !1;
    const kN = new Set;
    const UN = 397,
      QN = 1,
      lN = {
        translate: NN => [NN],
        keyBindingText: NN => NN,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let xN = null,
      aN = 0,
      PN = "none";

    function EN() {
      return aN
    }
    const mN = new Set;

    function WN(NN) {
      return mN.add(NN), () => {
        mN.delete(NN)
      }
    }

    function zN() {
      aN++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (wN.clear(), ZN.clear(), bN = !1, PN = "all") : "none" === PN && (PN = "notBoards");
      for (const NN of mN) NN()
    }(0, dN.k)((() => {
      zN(!1)
    })), (0, HN.r)((() => {
      (function() {
        const NN = SN;
        return SN = !1, NN
      })() && zN(!1)
    }));
    const qN = new class {
      constructor(NN) {
        this.loaded = NN, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(TN, `url(${(0,jN.f)()}) format("woff2")`, {
            unicodeRange: hN
          }).load().then((NN => {
            document.fonts.add(NN), this.land("latin")
          }), JN("Latin"));
          const NN = new FontFace(TN, `url(${(0,jN.j)()}) format("woff2")`, {
            unicodeRange: RN,
            display: "swap"
          });
          document.fonts.add(NN), NN.loaded.then((() => {
            this.land("rest")
          }), JN("rest")), this.rest = NN, this.restWanted && NN.load()
        }
        return this.latin
      }
      land(NN) {
        this.landed.add(NN), this.loaded(NN)
      }
      drawsWithout(NN, nN) {
        return !this.landed.has(NN) && ("latin" === NN || gN.test(nN) || nN.includes("\\u"))
      }
      loadRest() {
        var NN;
        this.restWanted || (this.restWanted = !0, null === (NN = this.rest) || void 0 === NN || NN.load())
      }
      async untilLoadedFor(NN) {
        await this.load(), this.loadFor(NN), await document.fonts.load(`16px '${TN}'`, NN).catch((nN => {
          console.warn("[bloxd-wasm-client] the text font did not load for", NN, nN)
        }))
      }
      loadFor(NN) {
        !this.restWanted && gN.test(NN) && this.loadRest()
      }
    }((NN => {
      zN(function(NN) {
        return wN.has(NN)
      }(NN))
    }));

    function AN(NN) {
      Object.assign(lN, NN), lN.loadsFontRest && qN.loadRest(), zN(!1)
    }

    function Nn(NN) {
      if (NN === xN) return;
      const nN = xN;
      xN = NN,
        function(NN) {
          if (bN) return !0;
          const nN = NN.flatMap((NN => null === NN ? [] : [(0, BN.Tc)(NN)]));
          for (const eN of ZN)
            for (const NN of nN)
              if (eN.includes(NN)) return !0;
          return !1
        }([nN, NN]) && zN()
    }

    function nn(NN) {
      if ("none" === PN || null === NN) return;
      NN(UN, "all" === PN ? 0 : QN, new Uint8Array(0)) && (PN = "none")
    }
    const en = new Map,
      tn = new Map;

    function On(NN, nN, eN) {
      var tN;
      const ON = eN ? `${NN}#${eN.join(",")}` : NN,
        VN = en.get(ON);
      if (VN) return VN.image;
      const uN = {
        image: null !== (tN = tn.get(ON)) && void 0 !== tN ? tN : null
      };
      return en.set(ON, uN), nN().then((async NN => {
        if (null === NN) return null;
        const nN = new Image;
        nN.crossOrigin = "anonymous", nN.src = NN, await nN.decode();
        const tN = await createImageBitmap(nN);
        if (!eN) return tN;
        try {
          return function(NN, nN) {
            let [eN, tN, ON] = nN;
            const VN = (0, FN.c)(NN.width, NN.height),
              {
                canvas: uN
              } = VN;
            return VN.drawImage(NN, 0, 0), VN.globalCompositeOperation = "multiply", VN.fillStyle = `rgb(${eN}, ${tN}, ${ON})`, VN.fillRect(0, 0, uN.width, uN.height), VN.globalCompositeOperation = "destination-in", VN.drawImage(NN, 0, 0), uN
          }(tN, eN)
        } finally {
          tN.close()
        }
      })).then((NN => {
        en.get(ON) === uN && tn.delete(ON), NN !== uN.image && (uN.image = NN, zN(!1))
      }), (nN => {
        console.warn(`[bloxd-wasm-client] text icon ${NN} did not load`, nN), en.get(ON) === uN && (en.delete(ON), tn.delete(ON), null !== uN.image && zN(!1))
      })), uN.image
    }(0, LN.e)((() => {
      tn.clear();
      for (const [NN, {
          image: nN
        }] of en) null !== nN && tn.set(NN, nN);
      en.clear(), zN(!1)
    }));
    const Vn = new Set(tN.b),
      un = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function Kn() {
      (0, GN.g)().catch((() => {}))
    }

    function Hn(NN) {
      return Vn.has(NN) ? On(`icon:${NN}`, (async () => {
        var nN, eN;
        return null !== (nN = null === (eN = (0, LN.j)()) || void 0 === eN ? void 0 : eN.textureUrl(NN)) && void 0 !== nN ? nN : (await (0, GN.e)()).ingameIconUrl(NN)
      })) : null
    }
    let Fn = "unasked";
    const fn = {
      get canSeeRealPlayerNames() {
        return fN.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return fN.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return xN
      },
      shownPlayerName: NN => (0, rN.f)(NN, lN.hiddenNames),
      translate: (NN, nN) => {
        const eN = "object" === typeof nN && null !== nN ? nN : void 0;
        return lN.translate(NN, (0, rN.h)(eN, lN.hiddenNames))
      },
      keyBindingText: NN => lN.keyBindingText(NN),
      socialBadge: NN => lN.socialBadge(NN, lN.hiddenNames),
      iconImage: function(NN) {
        if (Vn.has(NN)) return Hn(NN);
        if ("unasked" === Fn && (Fn = "loading", (0, KN.e)().then((() => {
            Fn = "in", zN(!1)
          }), (NN => {
            Fn = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", NN)
          }))), "in" !== Fn) return null;
        const nN = (0, uN.d)(NN),
          eN = void 0 === nN ? void 0 : (0, VN.itemTypeNameOf)(nN);
        if ("Gun" === eN) return null;
        const tN = (0, KN.c)(NN),
          HN = void 0 !== eN && un.has(eN);
        if (HN && void 0 === tN) return null;
        const FN = void 0 !== nN && "GrayscaleArmour" === (0, VN.itemTypeOf)(nN) || Object.hasOwn(ON.d, NN),
          fN = null !== tN && void 0 !== tN ? tN : NN;
        return On(HN ? `block:${fN}` : `item:${fN}`, (async () => {
          var NN, nN;
          const eN = (0, LN.j)(),
            tN = await (0, GN.g)();
          return null !== (NN = null !== (nN = null === eN || void 0 === eN ? void 0 : eN.textureUrl(fN)) && void 0 !== nN ? nN : tN.itemSpriteUrl(fN)) && void 0 !== NN ? NN : HN ? null : tN.notFoundUrl()
        }), FN ? (0, ON.h)(NN) : void 0)
      },
      effectImage: Hn,
      rankIcon: function(NN) {
        const nN = IN.get(NN);
        if (nN) return nN;
        const eN = (0, HN.c)(NN, (0, HN.k)(NN));
        if (!eN) return (0, HN.g)("brands") && (0, HN.g)("solid") ? kN.has(NN) || (kN.add(NN), console.warn(`[bloxd-wasm-client] unknown rank icon "${NN}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : SN = !0, null;
        const tN = (0, pN.d)(eN);
        return IN.set(NN, tN), tN
      },
      glyphsShown: NN => {
        qN.loadFor(NN)
      },
      boardDrawn: (NN, nN) => {
        ! function(NN, nN, eN) {
          for (const tN of iN) eN.drawsWithout(tN, NN) && wN.add(tN);
          !nN || bN || ZN.has(NN) || (ZN.add(NN), ZN.size > 64 && (ZN.clear(), bN = !0))
        }(NN, nN, qN)
      }
    }
  },
  39894: (NN, nN, eN) => {
    function tN() {
      return eN(39896)
    }

    function ON() {
      return eN(39905)
    }

    function VN(NN) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(NN)
    }
    eN.d(nN, {
      b: () => VN,
      f: () => tN,
      j: () => ON
    })
  },
  39896: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39905: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);