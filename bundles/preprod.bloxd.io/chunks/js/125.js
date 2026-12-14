export const id = 125;
export const ids = [125, 290];
export const modules = {
  39731: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      i: () => xT
    });
    var dT = NT(5833);
    let yT = null,
      rT = null;

    function xT() {
      return rT ??= NT.e(286).then((() => NT(39569))).then((TT => {
        let {
          ITEM_SPRITES: wT,
          ITEM_SPRITES_WITHOUT_FILE: NT,
          ITEM_FILES_WITHOUT_SPRITE: rT
        } = TT;
        yT = function(TT, wT, NT) {
          const yT = new Set,
            rT = (0, dT.s)(wT);
          let xT = 0;
          for (const [dT, YT] of TT.entries()) dT === rT[xT] ? xT++ : yT.add(YT);
          if ("" !== NT)
            for (const YT of NT.split(dT.n)) yT.add(YT);
          return yT
        }(wT.split(dT.n), NT, rT)
      }), (TT => {
        throw rT = null, TT
      })), rT
    }

    function YT(TT) {
      var wT, NT;
      return null !== (wT = null === (NT = yT) || void 0 === NT ? void 0 : NT.has(TT)) && void 0 !== wT && wT
    }
  },
  39641: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => fT,
      c: () => bT,
      g: () => gT,
      k: () => eT
    });
    var dT = NT(39643),
      yT = NT(9410),
      rT = NT(9492),
      xT = NT(39651),
      YT = NT(39655),
      GT = NT(39657),
      oT = NT(9825),
      VT = NT(9952),
      hT = NT(39663),
      mT = NT(10158),
      WT = NT(9250),
      BT = NT(10431),
      FT = NT(39665),
      RT = NT(39668),
      ST = NT(10453),
      AT = NT(39675),
      DT = NT(39680),
      MT = NT(433);
    const uT = {
        redTeam: rT.e,
        blueTeam: RT.h,
        greenTeam: DT.g,
        yellowTeam: ST.h,
        cyanTeam: GT.e,
        whiteTeam: WT.faPlus,
        pinkTeam: VT.e,
        grayTeam: hT.f,
        blackTeam: FT.f,
        orangeTeam: AT.d,
        lilacTeam: xT.e,
        purpleTeam: mT.i,
        magentaTeam: YT.f,
        brownTeam: dT.h,
        limeTeam: yT.faBolt,
        lightGrayTeam: oT.c,
        lightBlueTeam: BT.d
      },
      fT = Object.fromEntries(Object.values(uT).map((TT => [kT(TT), TT])));

    function kT(TT) {
      return `team-${TT.iconName}`
    }
    const XT = new Map;
    for (const [LT, ET] of Object.entries(uT)) {
      const TT = kT(ET),
        wT = MT.y[LT];
      wT && XT.set(wT.toLowerCase(), {
        icon: TT,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let UT = !1;
    const lT = new Set;

    function bT(TT) {
      if (TT !== UT) {
        UT = TT;
        for (const TT of lT) TT()
      }
    }

    function gT(TT) {
      var wT;
      return "string" === typeof TT && UT && null !== (wT = XT.get(TT.toLowerCase())) && void 0 !== wT ? wT : null
    }

    function eT(TT) {
      return lT.add(TT), () => {
        lT.delete(TT)
      }
    }
  },
  39635: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT,
      i: () => xT
    });
    var dT = NT(10541);

    function yT(TT) {
      const [wT, NT, , , dT] = TT.icon;
      return {
        width: wT,
        height: NT,
        path: "string" === typeof dT ? dT : dT.join(" ")
      }
    }
    const rT = new Map([
      ["trophy", yT(dT.d)]
    ]);

    function xT(TT) {
      var wT;
      return null !== (wT = rT.get(TT)) && void 0 !== wT ? wT : null
    }
  },
  39702: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => VT,
      g: () => GT,
      j: () => YT,
      n: () => oT
    });
    var dT = NT(2502);
    let yT = null,
      rT = 0;
    const xT = new Set;

    function YT() {
      return yT
    }

    function GT() {
      return rT
    }

    function oT(TT) {
      yT = TT, rT++, (0, dT.e)();
      for (const wT of xT) wT()
    }

    function VT(TT) {
      xT.add(TT)
    }
  },
  39726: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      g: () => YT
    });
    var dT = NT(39731);
    let yT = null,
      rT = null;

    function xT() {
      return yT ??= NT.e(84).then((() => NT(43360))).catch((TT => {
        throw yT = null, TT
      })), yT
    }

    function YT() {
      return rT ??= Promise.all([xT(), (0, dT.i)()]).then((TT => {
        let [wT] = TT;
        return wT
      }), (TT => {
        throw rT = null, TT
      })), rT
    }
  },
  39638: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => uT
    });
    var dT = NT(7281),
      yT = NT(1492),
      rT = NT(706),
      xT = NT(2555),
      YT = NT(39641),
      GT = NT(39632);
    const oT = 10,
      VT = 3,
      hT = 3,
      mT = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      WT = 64,
      BT = 69;

    function FT(TT) {
      return "object" !== typeof TT || null === TT || Array.isArray(TT) ? void 0 : TT
    }
    const RT = new Set(dT.c);

    function ST(TT, wT) {
      return "string" === typeof TT ? (0, GT.s)(TT, wT) : wT
    }

    function AT(TT) {
      return ST(TT.width, VT)
    }

    function DT(TT, wT) {
      var NT;
      const dT = null !== (NT = TT.applyTo) && void 0 !== NT ? NT : "both";
      return "both" === dT || dT === wT
    }

    function MT(TT) {
      const wT = AT(TT);
      return "glow" === TT.style ? wT * hT : Math.ceil(wT / 2) + 1
    }

    function uT(TT, wT, NT) {
      var dT, VT;
      const uT = null !== (dT = FT(TT.info)) && void 0 !== dT ? dT : {},
        fT = "string" === typeof TT.name ? TT.name : "",
        kT = uT.subtitle;
      if (Array.isArray(uT.content) && 0 === uT.content.length && !(Array.isArray(kT) && kT.length > 0)) return null;
      const XT = "number" === typeof TT.hideNameSeed ? TT.hideNameSeed : null,
        UT = "" === fT || !0 === TT.mesh ? fT : (0, yT.e)(fT, !NT.canSeeRealPlayerNames, XT);
      if (!UT && !uT.content) return null;
      const lT = "string" === typeof TT.colour ? TT.colour : "default",
        bT = Object.hasOwn(rT.A, lT) ? rT.A[lT] : void 0,
        gT = uT.content ? (0, GT.i)(uT.content, GT.d.DEFAULT_FONT_SIZE, NT, bT) : [{
          kind: "text",
          text: UT,
          size: GT.d.DEFAULT_FONT_SIZE,
          colour: bT
        }],
        eT = [],
        LT = "boolean" === typeof TT.player ? TT.player : Array.isArray(TT.ranks),
        ET = LT ? (0, YT.g)(uT.backgroundColor) : null;
      ET && eT.push({
        kind: "rank",
        rank: ET
      });
      for (const yT of Array.isArray(TT.ranks) ? TT.ranks : []) {
        const TT = (0, GT.t)(yT);
        null !== TT && void 0 !== TT && TT.nameTag && TT.visible && eT.push({
          kind: "rank",
          rank: TT
        })
      }
      eT.push(...gT);
      const iT = LT && "" !== fT ? NT.socialBadge(fT) : null;
      null !== iT && eT.push({
        kind: "rank",
        rank: xT.j[iT]
      }), "number" === typeof TT.gx && eT.push({
        kind: "text",
        text: ` ${TT.gx}m`,
        size: GT.d.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const cT = kT ? (0, GT.i)(kT, GT.d.DEFAULT_SUBTITLE_FONT_SIZE, NT) : null,
        KT = "string" === typeof uT.backgroundColor ? uT.backgroundColor : "#22283b",
        jT = "string" === typeof uT.subtitleBackgroundColor ? uT.subtitleBackgroundColor : "#1a1e2d",
        PT = FT(uT.healthbar),
        qT = FT(uT.border),
        zT = Array.isArray(TT.effects) ? TT.effects.filter((TT => "string" === typeof TT && RT.has(TT))) : [],
        sT = "number" === typeof TT.health ? Math.max(0, Math.min(1, TT.health)) : null,
        aT = (0, GT.e)(eT, wT, NT),
        pT = (0, GT.e)(null !== cT && void 0 !== cT ? cT : [], wT, NT),
        nT = {
          width: GT.d.EFFECT_ICON_SIZE * zT.length,
          height: zT.length > 0 ? GT.d.EFFECT_ICON_SIZE : 0
        },
        vT = qT && DT(qT, "nametag") ? MT(qT) : 0,
        JT = ST(null === PT || void 0 === PT ? void 0 : PT.height, oT),
        OT = qT && DT(qT, "healthbar") ? MT(qT) : 0,
        CT = "never" === (null !== (VT = null === PT || void 0 === PT ? void 0 : PT.display) && void 0 !== VT ? VT : "onDamage") ? 0 : JT + OT,
        ZT = Math.max(nT.height, vT),
        IT = Math.max(GT.d.VERTICAL_PADDING, CT, vT);
      let tT = Math.max(aT.width, pT.width, nT.width);
      if (qT) {
        const TT = MT(qT) + GT.d.HORIZONTAL_PADDING / 2;
        tT = Math.max(tT, Math.max(aT.width, pT.width) + GT.d.HORIZONTAL_PADDING + 2 * TT)
      }
      const QT = aT.height + pT.height + ZT + IT,
        HT = aT.width + GT.d.HORIZONTAL_PADDING,
        Tw = pT.width + GT.d.HORIZONTAL_PADDING,
        ww = Math.max(HT, Tw),
        Nw = (tT - ww) / 2,
        dw = Math.max(nT.height, vT);
      return {
        width: tT,
        height: QT,
        draw: TT => {
          const wT = [];
          if (TT.fillStyle = KT, TT.fillRect(Nw, dw, ww, aT.height), (0, GT.r)(eT, (tT - HT) / 2 + GT.d.HORIZONTAL_PADDING / 2, dw, aT.height, TT, NT, wT), cT) {
            const dT = dw + aT.height;
            TT.fillStyle = jT, TT.fillRect(Nw, dT, ww, pT.height), (0, GT.r)(cT, (tT - Tw) / 2 + GT.d.HORIZONTAL_PADDING / 2, dT, pT.height, TT, NT, wT)
          }
          let dT = null;
          if (null !== sT) {
            const wT = QT - JT - OT;
            null !== PT && void 0 !== PT && PT.backgroundColour && (TT.fillStyle = PT.backgroundColour, TT.fillRect(Nw, wT, ww, JT)), TT.fillStyle = function(TT, wT) {
              const NT = null === TT || void 0 === TT ? void 0 : TT.foregroundColour;
              if ("string" === typeof NT) return NT;
              const dT = [...Array.isArray(NT) && NT.length > 0 ? NT : mT].sort(((TT, wT) => TT.healthFraction - wT.healthFraction)),
                yT = dT.find((TT => wT <= TT.healthFraction));
              return (null !== yT && void 0 !== yT ? yT : dT[dT.length - 1]).colour
            }(PT, sT), TT.fillRect(Nw, wT, Math.round(ww * sT), JT), dT = {
              x: Nw,
              y: wT,
              width: ww,
              height: JT
            }
          }
          if (qT) {
            const wT = [];
            DT(qT, "nametag") && wT.push({
              x: Nw,
              y: dw,
              width: ww,
              height: aT.height + (cT ? pT.height : 0)
            }), dT && DT(qT, "healthbar") && wT.push(dT), wT.length > 0 && function(TT, wT, NT) {
              const dT = AT(wT),
                yT = dT / 2,
                rT = TT => TT.width > 0 && TT.height > 0,
                xT = NT.map((TT => ({
                  x: TT.x + yT,
                  y: TT.y + yT,
                  width: TT.width - dT,
                  height: TT.height - dT
                }))).filter(rT);
              if (0 === xT.length) return;
              const YT = wT => {
                const NT = wT.filter(rT);
                if (0 !== NT.length) {
                  TT.beginPath();
                  for (const wT of NT) TT.rect(wT.x, wT.y, wT.width, wT.height);
                  TT.stroke()
                }
              };
              if (TT.save(), TT.strokeStyle = wT.colour, TT.lineWidth = dT, TT.lineJoin = "round", "glow" === wT.style) TT.shadowColor = wT.colour, TT.shadowBlur = dT * hT, YT(xT), YT(xT);
              else if ("double" === wT.style) {
                YT(xT);
                const TT = dT + 2;
                YT(xT.map((wT => ({
                  x: wT.x + TT,
                  y: wT.y + TT,
                  width: wT.width - 2 * TT,
                  height: wT.height - 2 * TT
                }))))
              } else YT(xT);
              TT.restore()
            }(TT, qT, wT)
          }(0, GT.l)(wT, TT);
          for (let yT = 0; yT < zT.length; yT++) {
            const wT = NT.effectImage(zT[yT]);
            wT && (TT.imageSmoothingEnabled = !1, TT.drawImage(wT, 5 + BT * yT, 5, WT, WT))
          }
        }
      }
    }
  },
  39632: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      e: () => MT,
      i: () => FT,
      l: () => kT,
      o: () => fT,
      r: () => uT,
      s: () => hT,
      t: () => WT
    });
    var dT = NT(706),
      yT = NT(425),
      rT = NT(2653),
      xT = NT(39635);
    const YT = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      GT = 41;

    function oT(TT) {
      return `bolder ${TT}px 'Jetbrains Mono'`
    }

    function VT(TT) {
      return "object" === typeof TT && null !== TT
    }

    function hT(TT, wT) {
      const NT = "number" === typeof TT ? TT : "string" === typeof TT ? Number(TT.replace("px", "")) : NaN;
      return Number.isFinite(NT) && NT > 0 ? NT : wT
    }

    function mT(TT) {
      return VT(TT) ? TT : void 0
    }

    function WT(TT) {
      const wT = "number" === typeof TT ? dT.E[TT] : TT;
      return "string" === typeof wT && Object.hasOwn(dT.n, wT) ? dT.n[wT] : void 0
    }

    function BT(TT, wT) {
      return "string" === typeof TT ? TT : VT(TT) ? "string" === typeof TT.translationKey ? wT.translate(TT.translationKey, TT.params).map((TT => "string" === typeof TT ? TT : TT.icon)).join("") : "string" === typeof TT.entityName ? wT.shownPlayerName(TT.entityName) : "" : void 0 === TT || null === TT ? "" : String(TT)
    }

    function FT(TT, wT, NT, dT) {
      if (!Array.isArray(TT)) return [];
      const rT = [];
      for (const oT of TT) {
        var xT, GT;
        if (VT(oT) && "chatTag" in oT) {
          rT.push({
            kind: "rank",
            rank: oT
          });
          continue
        }
        if (VT(oT) && "icon" in oT && !("mainRGB" in oT)) {
          const TT = mT(oT.style);
          rT.push({
            kind: "icon",
            icon: String(oT.icon),
            size: hT(null === TT || void 0 === TT ? void 0 : TT.fontSize, YT.DEFAULT_FONT_SIZE),
            colour: (0, yT.Xb)(TT)
          });
          continue
        }
        if (VT(oT) && (0, yT.qb)(oT)) {
          rT.push({
            kind: "text",
            text: "",
            size: wT,
            colour: dT
          });
          continue
        }
        let TT, WT;
        VT(oT) && (0, yT.mb)(oT) ? (TT = NT.keyBindingText(String(oT.action)), WT = mT(oT.style)) : VT(oT) && "str" in oT ? (TT = oT.str, WT = mT(oT.style)) : TT = oT;
        const FT = hT(null === (xT = WT) || void 0 === xT ? void 0 : xT.fontSize, wT),
          RT = null !== (GT = (0, yT.Xb)(WT)) && void 0 !== GT ? GT : dT;
        if (VT(TT) && "string" === typeof TT.translationKey) {
          const wT = NT.translate(TT.translationKey, TT.params);
          if (wT.some((TT => "string" !== typeof TT))) {
            for (const TT of wT) rT.push("string" === typeof TT ? {
              kind: "text",
              text: TT,
              size: FT,
              colour: RT
            } : {
              kind: "icon",
              icon: TT.icon,
              size: FT
            });
            continue
          }
        }
        rT.push({
          kind: "text",
          text: BT(TT, NT),
          size: FT,
          colour: RT
        })
      }
      return rT
    }

    function RT(TT) {
      return void 0 !== TT && "rank" !== TT.kind
    }

    function ST(TT, wT) {
      const NT = RT(TT),
        dT = RT(wT);
      return void 0 === TT && !dT || !NT && void 0 === wT ? 0 : NT !== dT ? .5 * YT.HORIZONTAL_PADDING : 0
    }

    function AT(TT) {
      return "rank" === TT.kind ? YT.DEFAULT_FONT_SIZE : TT.size
    }

    function DT(TT, wT, NT) {
      return "icon" === TT.kind ? TT.size : "rank" === TT.kind ? TT.rank.icon === dT.r ? rT.d + YT.HORIZONTAL_PADDING : function(TT, wT) {
        const NT = wT.rankIcon(TT.rank.icon);
        return NT ? GT * (NT.width / NT.height) : GT
      }(TT, NT) + YT.HORIZONTAL_PADDING : (NT.glyphsShown(TT.text), wT.font = oT(TT.size), wT.measureText(TT.text).width)
    }

    function MT(TT, wT, NT) {
      if (0 === TT.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let dT = 0;
      for (const xT of TT) dT = Math.max(dT, AT(xT));
      const yT = [];
      let rT = ST(void 0, TT[0]);
      for (let xT = 0; xT < TT.length; xT++) {
        const dT = rT;
        rT += DT(TT[xT], wT, NT), rT += ST(TT[xT], TT[xT + 1]), yT.push({
          x: dT,
          width: rT - dT
        })
      }
      return {
        width: rT,
        height: dT + YT.VERTICAL_PADDING,
        sizes: yT
      }
    }

    function uT(TT, wT, NT, dT, yT, rT, xT) {
      wT += ST(void 0, TT[0]);
      for (let YT = 0; YT < TT.length; YT++) {
        const GT = fT(TT[YT], wT, NT, dT, yT, rT, xT);
        wT += 0 === GT ? 0 : GT + ST(TT[YT], TT[YT + 1])
      }
    }

    function fT(TT, wT, NT, yT, VT, hT, mT, WT) {
      var BT;
      if ("icon" === TT.kind) {
        const dT = (0, xT.i)(TT.icon);
        var FT;
        if (dT) return function(TT, wT, NT, dT, yT, rT) {
          const xT = dT / Math.max(TT.width, TT.height);
          XT(rT, new Path2D(TT.path), wT + (dT - TT.width * xT) / 2, NT + (dT - TT.height * xT) / 2, xT, yT, "black")
        }(dT, wT, NT + YT.VERTICAL_PADDING / 2, TT.size, null !== (FT = TT.colour) && void 0 !== FT ? FT : "white", VT), TT.size;
        const yT = hT.iconImage(TT.icon);
        return yT && mT.push({
          image: yT,
          x: wT,
          y: NT + YT.VERTICAL_PADDING / 2,
          size: TT.size
        }), TT.size
      }
      if ("rank" === TT.kind) {
        const xT = null !== WT && void 0 !== WT ? WT : DT(TT, VT, hT);
        return function(TT, wT, NT, yT, xT, YT, oT) {
          var VT, hT;
          const {
            rank: mT
          } = TT;
          if (mT.icon === dT.r) return void(0, rT.h)(YT, wT, NT, yT, xT, ((TT, wT, NT, dT, yT, rT) => {
            XT(YT, TT, wT, NT, dT, yT, rT)
          }));
          YT.fillStyle = mT.mainRGB, YT.fillRect(wT, NT, yT, xT);
          const WT = oT.rankIcon(mT.icon);
          if (!WT) return;
          const BT = GT / WT.height,
            FT = wT + (yT - WT.width * BT) / 2,
            RT = NT + (xT - GT) / 2;
          XT(YT, new Path2D(WT.path), FT, RT, BT, (null === (VT = mT.nameTag) || void 0 === VT ? void 0 : VT.iconRGB) || "white", (null === (hT = mT.nameTag) || void 0 === hT ? void 0 : hT.iconShadowRGB) || "black")
        }(TT, wT, NT, xT, yT, VT, hT), xT
      }
      if (0 === TT.text.length) return 0;
      const RT = oT(TT.size);
      VT.font = RT;
      const ST = null !== WT && void 0 !== WT ? WT : VT.measureText(TT.text).width;
      return function(TT, wT, NT, dT, yT, rT) {
        const xT = YT.TEXT_SHADOW_WIDTH;
        rT.font = dT, rT.fillStyle = "black";
        for (const YT of [-1, 1])
          for (const dT of [-1, 1]) rT.fillText(TT, wT + xT * YT, NT + xT * dT);
        rT.fillStyle = yT, rT.fillText(TT, wT, NT)
      }(TT.text, wT, NT + yT - YT.VERTICAL_PADDING + 5, RT, null !== (BT = TT.colour) && void 0 !== BT ? BT : "white", VT), ST
    }

    function kT(TT, wT) {
      for (const {
          image: NT,
          x: dT,
          y: yT,
          size: rT
        }
        of TT) wT.imageSmoothingEnabled = !1, wT.drawImage(NT, dT, yT, rT, rT)
    }

    function XT(TT, wT, NT, dT, yT, rT, xT) {
      const GT = YT.TEXT_SHADOW_WIDTH;
      for (const YT of [-1, 1])
        for (const rT of [-1, 1]) UT(TT, wT, NT + GT * YT, dT + GT * rT, yT, xT);
      UT(TT, wT, NT, dT, yT, rT)
    }

    function UT(TT, wT, NT, dT, yT, rT) {
      TT.save(), TT.translate(NT, dT), TT.scale(yT, yT), TT.fillStyle = rT, TT.fill(wT), TT.restore()
    }
  },
  39695: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => ww,
      d: () => Yw,
      g: () => IT,
      i: () => QT,
      k: () => HT,
      m: () => Tw,
      p: () => Vw,
      r: () => tT,
      s: () => CT
    });
    var dT = NT(7281),
      yT = NT(39735),
      rT = NT(37370),
      xT = NT(5825),
      YT = NT(5819),
      GT = NT(1773),
      oT = NT(39625),
      VT = NT(120),
      hT = NT(1487),
      mT = NT(39641),
      WT = NT(39702),
      BT = NT(433),
      FT = NT(39708);
    const RT = "Jetbrains Mono",
      ST = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      AT = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function DT(TT) {
      return TT.split(",").map((TT => {
        const [wT, NT = wT] = TT.slice(2).split("-");
        return [parseInt(wT, 16), parseInt(NT, 16)]
      }))
    }
    const MT = {
        latin: DT(ST),
        rest: DT(AT)
      },
      uT = new RegExp(`[${MT.rest.map((TT=>{let[wT,NT]=TT;return`\\u{${wT.toString(16)}}-\\u{${NT.toString(16)}}`})).join("")}]`, "u");

    function fT(TT) {
      return wT => {
        console.warn(`[bloxd-wasm-client] the text font's ${TT} file did not load`, wT)
      }
    }
    const kT = ["latin", "rest"];
    const XT = new Set,
      UT = new Set;
    let lT = !1;
    var bT = NT(39726),
      gT = NT(10818),
      eT = NT(10244),
      LT = NT(10441),
      ET = NT(10564),
      iT = NT(10675),
      cT = NT(10688),
      KT = NT(10701),
      jT = NT(39635);
    const PT = {
        youtube: gT.f,
        "person-military-pointing": eT.d,
        sparkle: LT.d,
        user: ET.h,
        wifi: iT.faWifi,
        wrench: cT.d,
        zap: KT.g,
        ...mT.b
      },
      qT = new Map(Object.entries(PT).map((TT => {
        let [wT, NT] = TT;
        return [wT, (0, jT.e)(NT)]
      })));
    let zT = !1;
    const sT = new Set;
    const aT = 397,
      pT = 1,
      nT = {
        translate: TT => [TT],
        keyBindingText: TT => TT,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let vT = null,
      JT = 0,
      OT = "none";

    function CT() {
      return JT
    }
    const ZT = new Set;

    function IT(TT) {
      return ZT.add(TT), () => {
        ZT.delete(TT)
      }
    }

    function tT() {
      JT++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (XT.clear(), UT.clear(), lT = !1, OT = "all") : "none" === OT && (OT = "notBoards");
      for (const TT of ZT) TT()
    }(0, mT.k)((() => {
      tT(!1)
    })), (0, GT.u)((() => {
      (function() {
        const TT = zT;
        return zT = !1, TT
      })() && tT(!1)
    }));
    const QT = new class {
      constructor(TT) {
        this.loaded = TT, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(RT, `url(${(0,FT.e)()}) format("woff2")`, {
            unicodeRange: ST
          }).load().then((TT => {
            document.fonts.add(TT), this.land("latin")
          }), fT("Latin"));
          const TT = new FontFace(RT, `url(${(0,FT.h)()}) format("woff2")`, {
            unicodeRange: AT,
            display: "swap"
          });
          document.fonts.add(TT), TT.loaded.then((() => {
            this.land("rest")
          }), fT("rest")), this.rest = TT, this.restWanted && TT.load()
        }
        return this.latin
      }
      land(TT) {
        this.landed.add(TT), this.loaded(TT)
      }
      drawsWithout(TT, wT) {
        return !this.landed.has(TT) && ("latin" === TT || uT.test(wT) || wT.includes("\\u"))
      }
      loadRest() {
        var TT;
        this.restWanted || (this.restWanted = !0, null === (TT = this.rest) || void 0 === TT || TT.load())
      }
      async untilLoadedFor(TT) {
        await this.load(), this.loadFor(TT), await document.fonts.load(`16px '${RT}'`, TT).catch((wT => {
          console.warn("[bloxd-wasm-client] the text font did not load for", TT, wT)
        }))
      }
      loadFor(TT) {
        !this.restWanted && uT.test(TT) && this.loadRest()
      }
    }((TT => {
      tT(function(TT) {
        return XT.has(TT)
      }(TT))
    }));

    function HT(TT) {
      Object.assign(nT, TT), nT.loadsFontRest && QT.loadRest(), tT(!1)
    }

    function Tw(TT) {
      if (TT === vT) return;
      const wT = vT;
      vT = TT,
        function(TT) {
          if (lT) return !0;
          const wT = TT.flatMap((TT => null === TT ? [] : [(0, BT.tc)(TT)]));
          for (const NT of UT)
            for (const TT of wT)
              if (NT.includes(TT)) return !0;
          return !1
        }([wT, TT]) && tT()
    }

    function ww(TT) {
      if ("none" === OT || null === TT) return;
      TT(aT, "all" === OT ? 0 : pT, new Uint8Array(0)) && (OT = "none")
    }
    const Nw = new Map,
      dw = new Map;

    function yw(TT, wT, NT) {
      var dT;
      const yT = NT ? `${TT}#${NT.join(",")}` : TT,
        rT = Nw.get(yT);
      if (rT) return rT.image;
      const xT = {
        image: null !== (dT = dw.get(yT)) && void 0 !== dT ? dT : null
      };
      return Nw.set(yT, xT), wT().then((async TT => {
        if (null === TT) return null;
        const wT = new Image;
        wT.crossOrigin = "anonymous", wT.src = TT, await wT.decode();
        const dT = await createImageBitmap(wT);
        if (!NT) return dT;
        try {
          return function(TT, wT) {
            let [NT, dT, yT] = wT;
            const rT = (0, oT.c)(TT.width, TT.height),
              {
                canvas: xT
              } = rT;
            return rT.drawImage(TT, 0, 0), rT.globalCompositeOperation = "multiply", rT.fillStyle = `rgb(${NT}, ${dT}, ${yT})`, rT.fillRect(0, 0, xT.width, xT.height), rT.globalCompositeOperation = "destination-in", rT.drawImage(TT, 0, 0), xT
          }(dT, NT)
        } finally {
          dT.close()
        }
      })).then((TT => {
        Nw.get(yT) === xT && dw.delete(yT), TT !== xT.image && (xT.image = TT, tT(!1))
      }), (wT => {
        console.warn(`[bloxd-wasm-client] text icon ${TT} did not load`, wT), Nw.get(yT) === xT && (Nw.delete(yT), dw.delete(yT), null !== xT.image && tT(!1))
      })), xT.image
    }(0, WT.c)((() => {
      dw.clear();
      for (const [TT, {
          image: wT
        }] of Nw) null !== wT && dw.set(TT, wT);
      Nw.clear(), tT(!1)
    }));
    const rw = new Set(dT.c),
      xw = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function Yw() {
      (0, bT.g)().catch((() => {}))
    }

    function Gw(TT) {
      return rw.has(TT) ? yw(`icon:${TT}`, (async () => {
        var wT, NT;
        return null !== (wT = null === (NT = (0, WT.j)()) || void 0 === NT ? void 0 : NT.textureUrl(TT)) && void 0 !== wT ? wT : (await (0, bT.d)()).ingameIconUrl(TT)
      })) : null
    }
    let ow = "unasked";
    const Vw = {
      get canSeeRealPlayerNames() {
        return VT.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return VT.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return vT
      },
      shownPlayerName: TT => (0, hT.f)(TT, nT.hiddenNames),
      translate: (TT, wT) => {
        const NT = "object" === typeof wT && null !== wT ? wT : void 0;
        return nT.translate(TT, (0, hT.h)(NT, nT.hiddenNames))
      },
      keyBindingText: TT => nT.keyBindingText(TT),
      socialBadge: TT => nT.socialBadge(TT, nT.hiddenNames),
      iconImage: function(TT) {
        if (rw.has(TT)) return Gw(TT);
        if ("unasked" === ow && (ow = "loading", (0, YT.f)().then((() => {
            ow = "in", tT(!1)
          }), (TT => {
            ow = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", TT)
          }))), "in" !== ow) return null;
        const wT = (0, xT.d)(TT),
          NT = void 0 === wT ? void 0 : (0, rT.itemTypeNameOf)(wT);
        if ("Gun" === NT) return null;
        const dT = (0, YT.c)(TT),
          GT = void 0 !== NT && xw.has(NT);
        if (GT && void 0 === dT) return null;
        const oT = void 0 !== wT && "GrayscaleArmour" === (0, rT.itemTypeOf)(wT) || Object.hasOwn(yT.d, TT),
          VT = null !== dT && void 0 !== dT ? dT : TT;
        return yw(GT ? `block:${VT}` : `item:${VT}`, (async () => {
          var TT, wT;
          const NT = (0, WT.j)(),
            dT = await (0, bT.g)();
          return null !== (TT = null !== (wT = null === NT || void 0 === NT ? void 0 : NT.textureUrl(VT)) && void 0 !== wT ? wT : dT.itemSpriteUrl(VT)) && void 0 !== TT ? TT : GT ? null : dT.notFoundUrl()
        }), oT ? (0, yT.f)(TT) : void 0)
      },
      effectImage: Gw,
      rankIcon: function(TT) {
        const wT = qT.get(TT);
        if (wT) return wT;
        const NT = (0, GT.f)(TT, (0, GT.k)(TT));
        if (!NT) return (0, GT.j)("brands") && (0, GT.j)("solid") ? sT.has(TT) || (sT.add(TT), console.warn(`[bloxd-wasm-client] unknown rank icon "${TT}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : zT = !0, null;
        const dT = (0, jT.e)(NT);
        return qT.set(TT, dT), dT
      },
      glyphsShown: TT => {
        QT.loadFor(TT)
      },
      boardDrawn: (TT, wT) => {
        ! function(TT, wT, NT) {
          for (const dT of kT) NT.drawsWithout(dT, TT) && XT.add(dT);
          !wT || lT || UT.has(TT) || (UT.add(TT), UT.size > 64 && (UT.clear(), lT = !0))
        }(TT, wT, QT)
      }
    }
  },
  39708: (TT, wT, NT) => {
    function dT() {
      return NT(39711)
    }

    function yT() {
      return NT(39719)
    }

    function rT(TT) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(TT)
    }
    NT.d(wT, {
      c: () => rT,
      e: () => dT,
      h: () => yT
    })
  },
  39735: (TT, wT, NT) => {
    function dT(TT) {
      let wT = rT[TT];
      const NT = TT.split(" ");
      if (NT.splice(NT.length - 2, 2), NT.length > 0) {
        const TT = NT.join(" "),
          dT = yT[TT];
        dT && (wT = dT)
      }
      return wT
    }
    NT.d(wT, {
      d: () => rT,
      f: () => dT
    });
    const yT = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      rT = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  7281: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT
    });
    const dT = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  39711: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39719: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);