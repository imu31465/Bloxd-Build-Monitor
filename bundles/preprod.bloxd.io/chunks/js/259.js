export const id = 259;
export const ids = [259];
export const modules = {
  38915: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV,
      e: () => IV
    });
    var tV = PV(5104);
    let pV = null,
      fV = null;

    function IV() {
      return fV ??= PV.e(257).then((() => PV(38760))).then((VV => {
        let {
          ITEM_SPRITES: XV,
          ITEM_SPRITES_WITHOUT_FILE: PV,
          ITEM_FILES_WITHOUT_SPRITE: fV
        } = VV;
        pV = function(VV, XV, PV) {
          const pV = new Set,
            fV = (0, tV.x)(XV);
          let IV = 0;
          for (const [tV, SV] of VV.entries()) tV === fV[IV] ? IV++ : pV.add(SV);
          if ("" !== PV)
            for (const SV of PV.split(tV.r)) pV.add(SV);
          return pV
        }(XV.split(tV.r), PV, fV)
      }), (VV => {
        throw fV = null, VV
      })), fV
    }

    function SV(VV) {
      var XV, PV;
      return null !== (XV = null === (PV = pV) || void 0 === PV ? void 0 : PV.has(VV)) && void 0 !== XV && XV
    }
  },
  38824: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => CV,
      c: () => KV,
      d: () => rV,
      f: () => WV
    });
    var tV = PV(38827),
      pV = PV(8429),
      fV = PV(8513),
      IV = PV(38830),
      SV = PV(38834),
      gV = PV(38840),
      jV = PV(8864),
      ZV = PV(9009),
      cV = PV(38843),
      bV = PV(9217),
      kV = PV(8264),
      LV = PV(9446),
      TV = PV(38849),
      wV = PV(38857),
      nV = PV(9465),
      eV = PV(38859),
      sV = PV(38865),
      YV = PV(411);
    const UV = {
        redTeam: fV.i,
        blueTeam: wV.e,
        greenTeam: sV.d,
        yellowTeam: nV.h,
        cyanTeam: gV.g,
        whiteTeam: kV.faPlus,
        pinkTeam: ZV.e,
        grayTeam: cV.d,
        blackTeam: TV.c,
        orangeTeam: eV.f,
        lilacTeam: IV.f,
        purpleTeam: bV.f,
        magentaTeam: SV.g,
        brownTeam: tV.g,
        limeTeam: pV.faBolt,
        lightGrayTeam: jV.g,
        lightBlueTeam: LV.h
      },
      CV = Object.fromEntries(Object.values(UV).map((VV => [lV(VV), VV])));

    function lV(VV) {
      return `team-${VV.iconName}`
    }
    const EV = new Map;
    for (const [dV, aV] of Object.entries(UV)) {
      const VV = lV(aV),
        XV = YV.L[dV];
      XV && EV.set(XV.toLowerCase(), {
        icon: VV,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let OV = !1;
    const FV = new Set;

    function KV(VV) {
      if (VV !== OV) {
        OV = VV;
        for (const VV of FV) VV()
      }
    }

    function rV(VV) {
      var XV;
      return "string" === typeof VV && OV && null !== (XV = EV.get(VV.toLowerCase())) && void 0 !== XV ? XV : null
    }

    function WV(VV) {
      return FV.add(VV), () => {
        FV.delete(VV)
      }
    }
  },
  38806: (VV, XV, PV) => {
    function tV(VV) {
      const [XV, PV, , , tV] = VV.icon;
      return {
        width: XV,
        height: PV,
        path: "string" === typeof tV ? tV : tV.join(" ")
      }
    }
    PV.d(XV, {
      c: () => tV,
      f: () => fV
    });
    const pV = new Map([]);

    function fV(VV) {
      var XV;
      return null !== (XV = pV.get(VV)) && void 0 !== XV ? XV : null
    }
  },
  38892: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => ZV,
      g: () => gV,
      i: () => SV,
      m: () => jV
    });
    var tV = PV(2312);
    let pV = null,
      fV = 0;
    const IV = new Set;

    function SV() {
      return pV
    }

    function gV() {
      return fV
    }

    function jV(VV) {
      pV = VV, fV++, (0, tV.d)();
      for (const XV of IV) XV()
    }

    function ZV(VV) {
      IV.add(VV)
    }
  },
  38913: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      d: () => SV
    });
    var tV = PV(38915);
    let pV = null,
      fV = null;

    function IV() {
      return pV ??= PV.e(78).then((() => PV(44289))).catch((VV => {
        throw pV = null, VV
      })), pV
    }

    function SV() {
      return fV ??= Promise.all([IV(), (0, tV.e)()]).then((VV => {
        let [XV] = VV;
        return XV
      }), (VV => {
        throw fV = null, VV
      })), fV
    }
  },
  38815: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => UV
    });
    var tV = PV(5781),
      pV = PV(1427),
      fV = PV(663),
      IV = PV(2410),
      SV = PV(38824),
      gV = PV(38804);
    const jV = 10,
      ZV = 3,
      cV = 3,
      bV = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      kV = 64,
      LV = 69;

    function TV(VV) {
      return "object" !== typeof VV || null === VV || Array.isArray(VV) ? void 0 : VV
    }
    const wV = new Set(tV.b);

    function nV(VV, XV) {
      return "string" === typeof VV ? (0, gV.v)(VV, XV) : XV
    }

    function eV(VV) {
      return nV(VV.width, ZV)
    }

    function sV(VV, XV) {
      var PV;
      const tV = null !== (PV = VV.applyTo) && void 0 !== PV ? PV : "both";
      return "both" === tV || tV === XV
    }

    function YV(VV) {
      const XV = eV(VV);
      return "glow" === VV.style ? XV * cV : Math.ceil(XV / 2) + 1
    }

    function UV(VV, XV, PV) {
      var tV, ZV;
      const UV = null !== (tV = TV(VV.info)) && void 0 !== tV ? tV : {},
        CV = "string" === typeof VV.name ? VV.name : "",
        lV = UV.subtitle;
      if (Array.isArray(UV.content) && 0 === UV.content.length && !(Array.isArray(lV) && lV.length > 0)) return null;
      const EV = "number" === typeof VV.hideNameSeed ? VV.hideNameSeed : null,
        OV = "" === CV || !0 === VV.mesh ? CV : (0, pV.c)(CV, !PV.canSeeRealPlayerNames, EV);
      if (!OV && !UV.content) return null;
      const FV = "string" === typeof VV.colour ? VV.colour : "default",
        KV = Object.hasOwn(fV.y, FV) ? fV.y[FV] : void 0,
        rV = UV.content ? (0, gV.h)(UV.content, gV.b.DEFAULT_FONT_SIZE, PV, KV) : [{
          kind: "text",
          text: OV,
          size: gV.b.DEFAULT_FONT_SIZE,
          colour: KV
        }],
        WV = [],
        dV = "boolean" === typeof VV.player ? VV.player : Array.isArray(VV.ranks),
        aV = dV ? (0, SV.d)(UV.backgroundColor) : null;
      aV && WV.push({
        kind: "rank",
        rank: aV
      });
      for (const pV of Array.isArray(VV.ranks) ? VV.ranks : []) {
        const VV = (0, gV.x)(pV);
        null !== VV && void 0 !== VV && VV.nameTag && VV.visible && WV.push({
          kind: "rank",
          rank: VV
        })
      }
      WV.push(...rV);
      const iV = dV && "" !== CV ? PV.socialBadge(CV) : null;
      null !== iV && WV.push({
        kind: "rank",
        rank: IV.h[iV]
      }), "number" === typeof VV.FI && WV.push({
        kind: "text",
        text: ` ${VV.FI}m`,
        size: gV.b.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const zV = lV ? (0, gV.h)(lV, gV.b.DEFAULT_SUBTITLE_FONT_SIZE, PV) : null,
        uV = "string" === typeof UV.backgroundColor ? UV.backgroundColor : "#22283b",
        vV = "string" === typeof UV.subtitleBackgroundColor ? UV.subtitleBackgroundColor : "#1a1e2d",
        DV = TV(UV.healthbar),
        BV = TV(UV.border),
        QV = Array.isArray(VV.effects) ? VV.effects.filter((VV => "string" === typeof VV && wV.has(VV))) : [],
        oV = "number" === typeof VV.health ? Math.max(0, Math.min(1, VV.health)) : null,
        hV = (0, gV.f)(WV, XV, PV),
        qV = (0, gV.f)(null !== zV && void 0 !== zV ? zV : [], XV, PV),
        GV = {
          width: gV.b.EFFECT_ICON_SIZE * QV.length,
          height: QV.length > 0 ? gV.b.EFFECT_ICON_SIZE : 0
        },
        JV = BV && sV(BV, "nametag") ? YV(BV) : 0,
        NV = nV(null === DV || void 0 === DV ? void 0 : DV.height, jV),
        RV = BV && sV(BV, "healthbar") ? YV(BV) : 0,
        MV = "never" === (null !== (ZV = null === DV || void 0 === DV ? void 0 : DV.display) && void 0 !== ZV ? ZV : "onDamage") ? 0 : NV + RV,
        AV = Math.max(GV.height, JV),
        yV = Math.max(gV.b.VERTICAL_PADDING, MV, JV);
      let xV = Math.max(hV.width, qV.width, GV.width);
      if (BV) {
        const VV = YV(BV) + gV.b.HORIZONTAL_PADDING / 2;
        xV = Math.max(xV, Math.max(hV.width, qV.width) + gV.b.HORIZONTAL_PADDING + 2 * VV)
      }
      const HV = hV.height + qV.height + AV + yV,
        mV = hV.width + gV.b.HORIZONTAL_PADDING,
        VX = qV.width + gV.b.HORIZONTAL_PADDING,
        XX = Math.max(mV, VX),
        PX = (xV - XX) / 2,
        tX = Math.max(GV.height, JV);
      return {
        width: xV,
        height: HV,
        draw: VV => {
          const XV = [];
          if (VV.fillStyle = uV, VV.fillRect(PX, tX, XX, hV.height), (0, gV.r)(WV, (xV - mV) / 2 + gV.b.HORIZONTAL_PADDING / 2, tX, hV.height, VV, PV, XV), zV) {
            const tV = tX + hV.height;
            VV.fillStyle = vV, VV.fillRect(PX, tV, XX, qV.height), (0, gV.r)(zV, (xV - VX) / 2 + gV.b.HORIZONTAL_PADDING / 2, tV, qV.height, VV, PV, XV)
          }
          let tV = null;
          if (null !== oV) {
            const XV = HV - NV - RV;
            null !== DV && void 0 !== DV && DV.backgroundColour && (VV.fillStyle = DV.backgroundColour, VV.fillRect(PX, XV, XX, NV)), VV.fillStyle = function(VV, XV) {
              const PV = null === VV || void 0 === VV ? void 0 : VV.foregroundColour;
              if ("string" === typeof PV) return PV;
              const tV = [...Array.isArray(PV) && PV.length > 0 ? PV : bV].sort(((VV, XV) => VV.healthFraction - XV.healthFraction)),
                pV = tV.find((VV => XV <= VV.healthFraction));
              return (null !== pV && void 0 !== pV ? pV : tV[tV.length - 1]).colour
            }(DV, oV), VV.fillRect(PX, XV, Math.round(XX * oV), NV), tV = {
              x: PX,
              y: XV,
              width: XX,
              height: NV
            }
          }
          if (BV) {
            const XV = [];
            sV(BV, "nametag") && XV.push({
              x: PX,
              y: tX,
              width: XX,
              height: hV.height + (zV ? qV.height : 0)
            }), tV && sV(BV, "healthbar") && XV.push(tV), XV.length > 0 && function(VV, XV, PV) {
              const tV = eV(XV),
                pV = tV / 2,
                fV = VV => VV.width > 0 && VV.height > 0,
                IV = PV.map((VV => ({
                  x: VV.x + pV,
                  y: VV.y + pV,
                  width: VV.width - tV,
                  height: VV.height - tV
                }))).filter(fV);
              if (0 === IV.length) return;
              const SV = XV => {
                const PV = XV.filter(fV);
                if (0 !== PV.length) {
                  VV.beginPath();
                  for (const XV of PV) VV.rect(XV.x, XV.y, XV.width, XV.height);
                  VV.stroke()
                }
              };
              if (VV.save(), VV.strokeStyle = XV.colour, VV.lineWidth = tV, VV.lineJoin = "round", "glow" === XV.style) VV.shadowColor = XV.colour, VV.shadowBlur = tV * cV, SV(IV), SV(IV);
              else if ("double" === XV.style) {
                SV(IV);
                const VV = tV + 2;
                SV(IV.map((XV => ({
                  x: XV.x + VV,
                  y: XV.y + VV,
                  width: XV.width - 2 * VV,
                  height: XV.height - 2 * VV
                }))))
              } else SV(IV);
              VV.restore()
            }(VV, BV, XV)
          }(0, gV.l)(XV, VV);
          for (let pV = 0; pV < QV.length; pV++) {
            const XV = PV.effectImage(QV[pV]);
            XV && (VV.imageSmoothingEnabled = !1, VV.drawImage(XV, 5 + LV * pV, 5, kV, kV))
          }
        }
      }
    }
  },
  38804: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      f: () => YV,
      h: () => TV,
      l: () => lV,
      n: () => CV,
      r: () => UV,
      v: () => cV,
      x: () => kV
    });
    var tV = PV(663),
      pV = PV(396),
      fV = PV(2452),
      IV = PV(38806);
    const SV = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      gV = 41;

    function jV(VV) {
      return `bolder ${VV}px 'Jetbrains Mono'`
    }

    function ZV(VV) {
      return "object" === typeof VV && null !== VV
    }

    function cV(VV, XV) {
      const PV = "number" === typeof VV ? VV : "string" === typeof VV ? Number(VV.replace("px", "")) : NaN;
      return Number.isFinite(PV) && PV > 0 ? PV : XV
    }

    function bV(VV) {
      return ZV(VV) ? VV : void 0
    }

    function kV(VV) {
      const XV = "number" === typeof VV ? tV.z[VV] : VV;
      return "string" === typeof XV && Object.hasOwn(tV.l, XV) ? tV.l[XV] : void 0
    }

    function LV(VV, XV) {
      return "string" === typeof VV ? VV : ZV(VV) ? "string" === typeof VV.translationKey ? XV.translate(VV.translationKey, VV.params).map((VV => "string" === typeof VV ? VV : VV.icon)).join("") : "string" === typeof VV.entityName ? XV.shownPlayerName(VV.entityName) : "" : void 0 === VV || null === VV ? "" : String(VV)
    }

    function TV(VV, XV, PV, tV) {
      if (!Array.isArray(VV)) return [];
      const fV = [];
      for (const jV of VV) {
        var IV, gV;
        if (ZV(jV) && "chatTag" in jV) {
          fV.push({
            kind: "rank",
            rank: jV
          });
          continue
        }
        if (ZV(jV) && "icon" in jV && !("mainRGB" in jV)) {
          const VV = bV(jV.style);
          fV.push({
            kind: "icon",
            icon: String(jV.icon),
            size: cV(null === VV || void 0 === VV ? void 0 : VV.fontSize, SV.DEFAULT_FONT_SIZE),
            colour: (0, pV.Yb)(VV)
          });
          continue
        }
        if (ZV(jV) && (0, pV.vb)(jV)) {
          fV.push({
            kind: "text",
            text: "",
            size: XV,
            colour: tV
          });
          continue
        }
        let VV, kV;
        ZV(jV) && (0, pV.tb)(jV) ? (VV = PV.keyBindingText(String(jV.action)), kV = bV(jV.style)) : ZV(jV) && "str" in jV ? (VV = jV.str, kV = bV(jV.style)) : VV = jV;
        const TV = cV(null === (IV = kV) || void 0 === IV ? void 0 : IV.fontSize, XV),
          wV = null !== (gV = (0, pV.Yb)(kV)) && void 0 !== gV ? gV : tV;
        if (ZV(VV) && "string" === typeof VV.translationKey) {
          const XV = PV.translate(VV.translationKey, VV.params);
          if (XV.some((VV => "string" !== typeof VV))) {
            for (const VV of XV) fV.push("string" === typeof VV ? {
              kind: "text",
              text: VV,
              size: TV,
              colour: wV
            } : {
              kind: "icon",
              icon: VV.icon,
              size: TV
            });
            continue
          }
        }
        fV.push({
          kind: "text",
          text: LV(VV, PV),
          size: TV,
          colour: wV
        })
      }
      return fV
    }

    function wV(VV) {
      return void 0 !== VV && "rank" !== VV.kind
    }

    function nV(VV, XV) {
      const PV = wV(VV),
        tV = wV(XV);
      return void 0 === VV && !tV || !PV && void 0 === XV ? 0 : PV !== tV ? .5 * SV.HORIZONTAL_PADDING : 0
    }

    function eV(VV) {
      return "rank" === VV.kind ? SV.DEFAULT_FONT_SIZE : VV.size
    }

    function sV(VV, XV, PV) {
      return "icon" === VV.kind ? VV.size : "rank" === VV.kind ? VV.rank.icon === tV.q ? fV.d + SV.HORIZONTAL_PADDING : function(VV, XV) {
        const PV = XV.rankIcon(VV.rank.icon);
        return PV ? gV * (PV.width / PV.height) : gV
      }(VV, PV) + SV.HORIZONTAL_PADDING : (PV.glyphsShown(VV.text), XV.font = jV(VV.size), XV.measureText(VV.text).width)
    }

    function YV(VV, XV, PV) {
      if (0 === VV.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let tV = 0;
      for (const IV of VV) tV = Math.max(tV, eV(IV));
      const pV = [];
      let fV = nV(void 0, VV[0]);
      for (let IV = 0; IV < VV.length; IV++) {
        const tV = fV;
        fV += sV(VV[IV], XV, PV), fV += nV(VV[IV], VV[IV + 1]), pV.push({
          x: tV,
          width: fV - tV
        })
      }
      return {
        width: fV,
        height: tV + SV.VERTICAL_PADDING,
        sizes: pV
      }
    }

    function UV(VV, XV, PV, tV, pV, fV, IV) {
      XV += nV(void 0, VV[0]);
      for (let SV = 0; SV < VV.length; SV++) {
        const gV = CV(VV[SV], XV, PV, tV, pV, fV, IV);
        XV += 0 === gV ? 0 : gV + nV(VV[SV], VV[SV + 1])
      }
    }

    function CV(VV, XV, PV, pV, ZV, cV, bV, kV) {
      var LV;
      if ("icon" === VV.kind) {
        const tV = (0, IV.f)(VV.icon);
        var TV;
        if (tV) return function(VV, XV, PV, tV, pV, fV) {
          const IV = tV / Math.max(VV.width, VV.height);
          EV(fV, new Path2D(VV.path), XV + (tV - VV.width * IV) / 2, PV + (tV - VV.height * IV) / 2, IV, pV, "black")
        }(tV, XV, PV + SV.VERTICAL_PADDING / 2, VV.size, null !== (TV = VV.colour) && void 0 !== TV ? TV : "white", ZV), VV.size;
        const pV = cV.iconImage(VV.icon);
        return pV && bV.push({
          image: pV,
          x: XV,
          y: PV + SV.VERTICAL_PADDING / 2,
          size: VV.size
        }), VV.size
      }
      if ("rank" === VV.kind) {
        const IV = null !== kV && void 0 !== kV ? kV : sV(VV, ZV, cV);
        return function(VV, XV, PV, pV, IV, SV, jV) {
          var ZV, cV;
          const {
            rank: bV
          } = VV;
          if (bV.icon === tV.q) return void(0, fV.i)(SV, XV, PV, pV, IV, ((VV, XV, PV, tV, pV, fV) => {
            EV(SV, VV, XV, PV, tV, pV, fV)
          }));
          SV.fillStyle = bV.mainRGB, SV.fillRect(XV, PV, pV, IV);
          const kV = jV.rankIcon(bV.icon);
          if (!kV) return;
          const LV = gV / kV.height,
            TV = XV + (pV - kV.width * LV) / 2,
            wV = PV + (IV - gV) / 2;
          EV(SV, new Path2D(kV.path), TV, wV, LV, (null === (ZV = bV.nameTag) || void 0 === ZV ? void 0 : ZV.iconRGB) || "white", (null === (cV = bV.nameTag) || void 0 === cV ? void 0 : cV.iconShadowRGB) || "black")
        }(VV, XV, PV, IV, pV, ZV, cV), IV
      }
      if (0 === VV.text.length) return 0;
      const wV = jV(VV.size);
      ZV.font = wV;
      const nV = null !== kV && void 0 !== kV ? kV : ZV.measureText(VV.text).width;
      return function(VV, XV, PV, tV, pV, fV) {
        const IV = SV.TEXT_SHADOW_WIDTH;
        fV.font = tV, fV.fillStyle = "black";
        for (const SV of [-1, 1])
          for (const tV of [-1, 1]) fV.fillText(VV, XV + IV * SV, PV + IV * tV);
        fV.fillStyle = pV, fV.fillText(VV, XV, PV)
      }(VV.text, XV, PV + pV - SV.VERTICAL_PADDING + 5, wV, null !== (LV = VV.colour) && void 0 !== LV ? LV : "white", ZV), nV
    }

    function lV(VV, XV) {
      for (const {
          image: PV,
          x: tV,
          y: pV,
          size: fV
        }
        of VV) XV.imageSmoothingEnabled = !1, XV.drawImage(PV, tV, pV, fV, fV)
    }

    function EV(VV, XV, PV, tV, pV, fV, IV) {
      const gV = SV.TEXT_SHADOW_WIDTH;
      for (const SV of [-1, 1])
        for (const fV of [-1, 1]) OV(VV, XV, PV + gV * SV, tV + gV * fV, pV, IV);
      OV(VV, XV, PV, tV, pV, fV)
    }

    function OV(VV, XV, PV, tV, pV, fV) {
      VV.save(), VV.translate(PV, tV), VV.scale(pV, pV), VV.fillStyle = fV, VV.fill(XV), VV.restore()
    }
  },
  38888: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => XX,
      e: () => SX,
      i: () => yV,
      l: () => HV,
      o: () => mV,
      p: () => VX,
      s: () => ZX,
      v: () => xV,
      w: () => MV
    });
    var tV = PV(5781),
      pV = PV(5803),
      fV = PV(36454),
      IV = PV(5095),
      SV = PV(5088),
      gV = PV(1616),
      jV = PV(38789),
      ZV = PV(112),
      cV = PV(1422),
      bV = PV(38824),
      kV = PV(38892),
      LV = PV(411),
      TV = PV(38898);
    const wV = "Jetbrains Mono",
      nV = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      eV = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function sV(VV) {
      return VV.split(",").map((VV => {
        const [XV, PV = XV] = VV.slice(2).split("-");
        return [parseInt(XV, 16), parseInt(PV, 16)]
      }))
    }
    const YV = {
        latin: sV(nV),
        rest: sV(eV)
      },
      UV = new RegExp(`[${YV.rest.map((VV=>{let[XV,PV]=VV;return`\\u{${XV.toString(16)}}-\\u{${PV.toString(16)}}`})).join("")}]`, "u");

    function CV(VV) {
      return XV => {
        console.warn(`[bloxd-wasm-client] the text font's ${VV} file did not load`, XV)
      }
    }
    const lV = ["latin", "rest"];
    const EV = new Set,
      OV = new Set;
    let FV = !1;
    var KV = PV(38913),
      rV = PV(9879),
      WV = PV(9311),
      dV = PV(9454),
      aV = PV(9586),
      iV = PV(9718),
      zV = PV(9735),
      uV = PV(9758),
      vV = PV(38806);
    const DV = {
        youtube: rV.e,
        "person-military-pointing": WV.h,
        sparkle: dV.d,
        user: aV.f,
        wifi: iV.faWifi,
        wrench: zV.h,
        zap: uV.f,
        ...bV.b
      },
      BV = new Map(Object.entries(DV).map((VV => {
        let [XV, PV] = VV;
        return [XV, (0, vV.c)(PV)]
      })));
    let QV = !1;
    const oV = new Set;
    const hV = 397,
      qV = 1,
      GV = {
        translate: VV => [VV],
        keyBindingText: VV => VV,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let JV = null,
      NV = 0,
      RV = "none";

    function MV() {
      return NV
    }
    const AV = new Set;

    function yV(VV) {
      return AV.add(VV), () => {
        AV.delete(VV)
      }
    }

    function xV() {
      NV++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (EV.clear(), OV.clear(), FV = !1, RV = "all") : "none" === RV && (RV = "notBoards");
      for (const VV of AV) VV()
    }(0, bV.f)((() => {
      xV(!1)
    })), (0, gV.s)((() => {
      (function() {
        const VV = QV;
        return QV = !1, VV
      })() && xV(!1)
    }));
    const HV = new class {
      constructor(VV) {
        this.loaded = VV, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(wV, `url(${(0,TV.e)()}) format("woff2")`, {
            unicodeRange: nV
          }).load().then((VV => {
            document.fonts.add(VV), this.land("latin")
          }), CV("Latin"));
          const VV = new FontFace(wV, `url(${(0,TV.g)()}) format("woff2")`, {
            unicodeRange: eV,
            display: "swap"
          });
          document.fonts.add(VV), VV.loaded.then((() => {
            this.land("rest")
          }), CV("rest")), this.rest = VV, this.restWanted && VV.load()
        }
        return this.latin
      }
      land(VV) {
        this.landed.add(VV), this.loaded(VV)
      }
      drawsWithout(VV, XV) {
        return !this.landed.has(VV) && ("latin" === VV || UV.test(XV) || XV.includes("\\u"))
      }
      loadRest() {
        var VV;
        this.restWanted || (this.restWanted = !0, null === (VV = this.rest) || void 0 === VV || VV.load())
      }
      async untilLoadedFor(VV) {
        await this.load(), this.loadFor(VV), await document.fonts.load(`16px '${wV}'`, VV).catch((XV => {
          console.warn("[bloxd-wasm-client] the text font did not load for", VV, XV)
        }))
      }
      loadFor(VV) {
        !this.restWanted && UV.test(VV) && this.loadRest()
      }
    }((VV => {
      xV(function(VV) {
        return EV.has(VV)
      }(VV))
    }));

    function mV(VV) {
      Object.assign(GV, VV), GV.loadsFontRest && HV.loadRest(), xV(!1)
    }

    function VX(VV) {
      if (VV === JV) return;
      const XV = JV;
      JV = VV,
        function(VV) {
          if (FV) return !0;
          const XV = VV.flatMap((VV => null === VV ? [] : [(0, LV.Dc)(VV)]));
          for (const PV of OV)
            for (const VV of XV)
              if (PV.includes(VV)) return !0;
          return !1
        }([XV, VV]) && xV()
    }

    function XX(VV) {
      if ("none" === RV || null === VV) return;
      VV(hV, "all" === RV ? 0 : qV, new Uint8Array(0)) && (RV = "none")
    }
    const PX = new Map,
      tX = new Map;

    function pX(VV, XV, PV) {
      var tV;
      const pV = PV ? `${VV}#${PV.join(",")}` : VV,
        fV = PX.get(pV);
      if (fV) return fV.image;
      const IV = {
        image: null !== (tV = tX.get(pV)) && void 0 !== tV ? tV : null
      };
      return PX.set(pV, IV), XV().then((async VV => {
        if (null === VV) return null;
        const XV = new Image;
        XV.crossOrigin = "anonymous", XV.src = VV, await XV.decode();
        const tV = await createImageBitmap(XV);
        if (!PV) return tV;
        try {
          return function(VV, XV) {
            let [PV, tV, pV] = XV;
            const fV = (0, jV.d)(VV.width, VV.height),
              {
                canvas: IV
              } = fV;
            return fV.drawImage(VV, 0, 0), fV.globalCompositeOperation = "multiply", fV.fillStyle = `rgb(${PV}, ${tV}, ${pV})`, fV.fillRect(0, 0, IV.width, IV.height), fV.globalCompositeOperation = "destination-in", fV.drawImage(VV, 0, 0), IV
          }(tV, PV)
        } finally {
          tV.close()
        }
      })).then((VV => {
        PX.get(pV) === IV && tX.delete(pV), VV !== IV.image && (IV.image = VV, xV(!1))
      }), (XV => {
        console.warn(`[bloxd-wasm-client] text icon ${VV} did not load`, XV), PX.get(pV) === IV && (PX.delete(pV), tX.delete(pV), null !== IV.image && xV(!1))
      })), IV.image
    }(0, kV.c)((() => {
      tX.clear();
      for (const [VV, {
          image: XV
        }] of PX) null !== XV && tX.set(VV, XV);
      PX.clear(), xV(!1)
    }));
    const fX = new Set(tV.b),
      IX = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function SX() {
      (0, KV.d)().catch((() => {}))
    }

    function gX(VV) {
      return fX.has(VV) ? pX(`icon:${VV}`, (async () => {
        var XV, PV;
        return null !== (XV = null === (PV = (0, kV.i)()) || void 0 === PV ? void 0 : PV.textureUrl(VV)) && void 0 !== XV ? XV : (await (0, KV.c)()).ingameIconUrl(VV)
      })) : null
    }
    let jX = "unasked";
    const ZX = {
      get canSeeRealPlayerNames() {
        return ZV.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return ZV.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return JV
      },
      shownPlayerName: VV => (0, cV.g)(VV, GV.hiddenNames),
      translate: (VV, XV) => {
        const PV = "object" === typeof XV && null !== XV ? XV : void 0;
        return GV.translate(VV, (0, cV.k)(PV, GV.hiddenNames))
      },
      keyBindingText: VV => GV.keyBindingText(VV),
      socialBadge: VV => GV.socialBadge(VV, GV.hiddenNames),
      iconImage: function(VV) {
        if (fX.has(VV)) return gX(VV);
        if ("unasked" === jX && (jX = "loading", (0, SV.g)().then((() => {
            jX = "in", xV(!1)
          }), (VV => {
            jX = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", VV)
          }))), "in" !== jX) return null;
        const XV = (0, IV.d)(VV),
          PV = void 0 === XV ? void 0 : (0, fV.itemTypeNameOf)(XV);
        if ("Gun" === PV) return null;
        const tV = (0, SV.d)(VV),
          gV = void 0 !== PV && IX.has(PV);
        if (gV && void 0 === tV) return null;
        const jV = void 0 !== XV && "GrayscaleArmour" === (0, fV.itemTypeOf)(XV) || Object.hasOwn(pV.d, VV),
          ZV = null !== tV && void 0 !== tV ? tV : VV;
        return pX(gV ? `block:${ZV}` : `item:${ZV}`, (async () => {
          var VV, XV;
          const PV = (0, kV.i)(),
            tV = await (0, KV.d)();
          return null !== (VV = null !== (XV = null === PV || void 0 === PV ? void 0 : PV.textureUrl(ZV)) && void 0 !== XV ? XV : tV.itemSpriteUrl(ZV)) && void 0 !== VV ? VV : gV ? null : tV.notFoundUrl()
        }), jV ? (0, pV.f)(VV) : void 0)
      },
      effectImage: gX,
      rankIcon: function(VV) {
        const XV = BV.get(VV);
        if (XV) return XV;
        const PV = (0, gV.f)(VV, (0, gV.l)(VV));
        if (!PV) return (0, gV.i)("brands") && (0, gV.i)("solid") ? oV.has(VV) || (oV.add(VV), console.warn(`[bloxd-wasm-client] unknown rank icon "${VV}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : QV = !0, null;
        const tV = (0, vV.c)(PV);
        return BV.set(VV, tV), tV
      },
      glyphsShown: VV => {
        HV.loadFor(VV)
      },
      boardDrawn: (VV, XV) => {
        ! function(VV, XV, PV) {
          for (const tV of lV) PV.drawsWithout(tV, VV) && EV.add(tV);
          !XV || FV || OV.has(VV) || (OV.add(VV), OV.size > 64 && (OV.clear(), FV = !0))
        }(VV, XV, HV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);