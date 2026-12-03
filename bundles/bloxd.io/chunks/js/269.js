export const id = 269;
export const ids = [269];
export const modules = {
  39240: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      e: () => pU
    });
    var tU = FU(5300);
    let aU = null,
      gU = null;

    function pU() {
      return gU ??= FU.e(267).then((() => FU(39086))).then((UU => {
        let {
          ITEM_SPRITES: uU,
          ITEM_SPRITES_WITHOUT_FILE: FU,
          ITEM_FILES_WITHOUT_SPRITE: gU
        } = UU;
        aU = function(UU, uU, FU) {
          const aU = new Set,
            gU = (0, tU.y)(uU);
          let pU = 0;
          for (const [tU, nU] of UU.entries()) tU === gU[pU] ? pU++ : aU.add(nU);
          if ("" !== FU)
            for (const nU of FU.split(tU.s)) aU.add(nU);
          return aU
        }(uU.split(tU.s), FU, gU)
      }), (UU => {
        throw gU = null, UU
      })), gU
    }

    function nU(UU) {
      var uU, FU;
      return null !== (uU = null === (FU = aU) || void 0 === FU ? void 0 : FU.has(UU)) && void 0 !== uU && uU
    }
  },
  39141: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => sU,
      h: () => yU,
      l: () => cU,
      p: () => zU
    });
    var tU = FU(39144),
      aU = FU(8594),
      gU = FU(8696),
      pU = FU(39150),
      nU = FU(39152),
      NU = FU(39159),
      dU = FU(9042),
      AU = FU(9179),
      oU = FU(39165),
      WU = FU(9396),
      KU = FU(8449),
      xU = FU(9646),
      LU = FU(39170),
      eU = FU(39177),
      bU = FU(9675),
      qU = FU(39179),
      CU = FU(39187),
      vU = FU(384);
    const iU = {
        redTeam: gU.g,
        blueTeam: eU.h,
        greenTeam: CU.i,
        yellowTeam: bU.e,
        cyanTeam: NU.f,
        whiteTeam: KU.faPlus,
        pinkTeam: AU.g,
        grayTeam: oU.g,
        blackTeam: LU.h,
        orangeTeam: qU.f,
        lilacTeam: pU.g,
        purpleTeam: WU.d,
        magentaTeam: nU.h,
        brownTeam: tU.g,
        limeTeam: aU.faBolt,
        lightGrayTeam: dU.e,
        lightBlueTeam: xU.f
      },
      sU = Object.fromEntries(Object.values(iU).map((UU => [GU(UU), UU])));

    function GU(UU) {
      return `team-${UU.iconName}`
    }
    const PU = new Map;
    for (const [JU, SU] of Object.entries(iU)) {
      const UU = GU(SU),
        uU = vU.I[JU];
      uU && PU.set(uU.toLowerCase(), {
        icon: UU,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let hU = !1;
    const EU = new Set;

    function yU(UU) {
      if (UU !== hU) {
        hU = UU;
        for (const UU of EU) UU()
      }
    }

    function cU(UU) {
      var uU;
      return "string" === typeof UU && hU && null !== (uU = PU.get(UU.toLowerCase())) && void 0 !== uU ? uU : null
    }

    function zU(UU) {
      return EU.add(UU), () => {
        EU.delete(UU)
      }
    }
  },
  39134: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      f: () => pU
    });
    var tU = FU(9759);

    function aU(UU) {
      const [uU, FU, , , tU] = UU.icon;
      return {
        width: uU,
        height: FU,
        path: "string" === typeof tU ? tU : tU.join(" ")
      }
    }
    const gU = new Map([
      ["trophy", aU(tU.g)]
    ]);

    function pU(UU) {
      var uU;
      return null !== (uU = gU.get(UU)) && void 0 !== uU ? uU : null
    }
  },
  39209: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => AU,
      e: () => NU,
      i: () => nU,
      l: () => dU
    });
    var tU = FU(2408);
    let aU = null,
      gU = 0;
    const pU = new Set;

    function nU() {
      return aU
    }

    function NU() {
      return gU
    }

    function dU(UU) {
      aU = UU, gU++, (0, tU.e)();
      for (const uU of pU) uU()
    }

    function AU(UU) {
      pU.add(UU)
    }
  },
  39233: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      e: () => nU
    });
    var tU = FU(39240);
    let aU = null,
      gU = null;

    function pU() {
      return aU ??= FU.e(81).then((() => FU(44946))).catch((UU => {
        throw aU = null, UU
      })), aU
    }

    function nU() {
      return gU ??= Promise.all([pU(), (0, tU.e)()]).then((UU => {
        let [uU] = UU;
        return uU
      }), (UU => {
        throw gU = null, UU
      })), gU
    }
  },
  39137: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => iU
    });
    var tU = FU(5989),
      aU = FU(1518),
      gU = FU(703),
      pU = FU(2467),
      nU = FU(39141),
      NU = FU(39129);
    const dU = 10,
      AU = 3,
      oU = 3,
      WU = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      KU = 64,
      xU = 69;

    function LU(UU) {
      return "object" !== typeof UU || null === UU || Array.isArray(UU) ? void 0 : UU
    }
    const eU = new Set(tU.c);

    function bU(UU, uU) {
      return "string" === typeof UU ? (0, NU.t)(UU, uU) : uU
    }

    function qU(UU) {
      return bU(UU.width, AU)
    }

    function CU(UU, uU) {
      var FU;
      const tU = null !== (FU = UU.applyTo) && void 0 !== FU ? FU : "both";
      return "both" === tU || tU === uU
    }

    function vU(UU) {
      const uU = qU(UU);
      return "glow" === UU.style ? uU * oU : Math.ceil(uU / 2) + 1
    }

    function iU(UU, uU, FU) {
      var tU, AU;
      const iU = null !== (tU = LU(UU.info)) && void 0 !== tU ? tU : {},
        sU = "string" === typeof UU.name ? UU.name : "",
        GU = iU.subtitle;
      if (Array.isArray(iU.content) && 0 === iU.content.length && !(Array.isArray(GU) && GU.length > 0)) return null;
      const PU = "number" === typeof UU.hideNameSeed ? UU.hideNameSeed : null,
        hU = "" === sU || !0 === UU.mesh ? sU : (0, aU.b)(sU, !FU.canSeeRealPlayerNames, PU);
      if (!hU && !iU.content) return null;
      const EU = "string" === typeof UU.colour ? UU.colour : "default",
        yU = Object.hasOwn(gU.A, EU) ? gU.A[EU] : void 0,
        cU = iU.content ? (0, NU.h)(iU.content, NU.b.DEFAULT_FONT_SIZE, FU, yU) : [{
          kind: "text",
          text: hU,
          size: NU.b.DEFAULT_FONT_SIZE,
          colour: yU
        }],
        zU = [],
        JU = "boolean" === typeof UU.player ? UU.player : Array.isArray(UU.ranks),
        SU = JU ? (0, nU.l)(iU.backgroundColor) : null;
      SU && zU.push({
        kind: "rank",
        rank: SU
      });
      for (const aU of Array.isArray(UU.ranks) ? UU.ranks : []) {
        const UU = (0, NU.u)(aU);
        null !== UU && void 0 !== UU && UU.nameTag && UU.visible && zU.push({
          kind: "rank",
          rank: UU
        })
      }
      zU.push(...cU);
      const ZU = JU && "" !== sU ? FU.socialBadge(sU) : null;
      null !== ZU && zU.push({
        kind: "rank",
        rank: pU.j[ZU]
      }), "number" === typeof UU.Zp && zU.push({
        kind: "text",
        text: ` ${UU.Zp}m`,
        size: NU.b.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const jU = GU ? (0, NU.h)(GU, NU.b.DEFAULT_SUBTITLE_FONT_SIZE, FU) : null,
        QU = "string" === typeof iU.backgroundColor ? iU.backgroundColor : "#22283b",
        rU = "string" === typeof iU.subtitleBackgroundColor ? iU.subtitleBackgroundColor : "#1a1e2d",
        IU = LU(iU.healthbar),
        kU = LU(iU.border),
        BU = Array.isArray(UU.effects) ? UU.effects.filter((UU => "string" === typeof UU && eU.has(UU))) : [],
        MU = "number" === typeof UU.health ? Math.max(0, Math.min(1, UU.health)) : null,
        XU = (0, NU.e)(zU, uU, FU),
        RU = (0, NU.e)(null !== jU && void 0 !== jU ? jU : [], uU, FU),
        fU = {
          width: NU.b.EFFECT_ICON_SIZE * BU.length,
          height: BU.length > 0 ? NU.b.EFFECT_ICON_SIZE : 0
        },
        lU = kU && CU(kU, "nametag") ? vU(kU) : 0,
        OU = bU(null === IU || void 0 === IU ? void 0 : IU.height, dU),
        TU = kU && CU(kU, "healthbar") ? vU(kU) : 0,
        HU = "never" === (null !== (AU = null === IU || void 0 === IU ? void 0 : IU.display) && void 0 !== AU ? AU : "onDamage") ? 0 : OU + TU,
        mU = Math.max(fU.height, lU),
        wU = Math.max(NU.b.VERTICAL_PADDING, HU, lU);
      let YU = Math.max(XU.width, RU.width, fU.width);
      if (kU) {
        const UU = vU(kU) + NU.b.HORIZONTAL_PADDING / 2;
        YU = Math.max(YU, Math.max(XU.width, RU.width) + NU.b.HORIZONTAL_PADDING + 2 * UU)
      }
      const VU = XU.height + RU.height + mU + wU,
        DU = XU.width + NU.b.HORIZONTAL_PADDING,
        Uu = RU.width + NU.b.HORIZONTAL_PADDING,
        uu = Math.max(DU, Uu),
        Fu = (YU - uu) / 2,
        tu = Math.max(fU.height, lU);
      return {
        width: YU,
        height: VU,
        draw: UU => {
          const uU = [];
          if (UU.fillStyle = QU, UU.fillRect(Fu, tu, uu, XU.height), (0, NU.p)(zU, (YU - DU) / 2 + NU.b.HORIZONTAL_PADDING / 2, tu, XU.height, UU, FU, uU), jU) {
            const tU = tu + XU.height;
            UU.fillStyle = rU, UU.fillRect(Fu, tU, uu, RU.height), (0, NU.p)(jU, (YU - Uu) / 2 + NU.b.HORIZONTAL_PADDING / 2, tU, RU.height, UU, FU, uU)
          }
          let tU = null;
          if (null !== MU) {
            const uU = VU - OU - TU;
            null !== IU && void 0 !== IU && IU.backgroundColour && (UU.fillStyle = IU.backgroundColour, UU.fillRect(Fu, uU, uu, OU)), UU.fillStyle = function(UU, uU) {
              const FU = null === UU || void 0 === UU ? void 0 : UU.foregroundColour;
              if ("string" === typeof FU) return FU;
              const tU = [...Array.isArray(FU) && FU.length > 0 ? FU : WU].sort(((UU, uU) => UU.healthFraction - uU.healthFraction)),
                aU = tU.find((UU => uU <= UU.healthFraction));
              return (null !== aU && void 0 !== aU ? aU : tU[tU.length - 1]).colour
            }(IU, MU), UU.fillRect(Fu, uU, Math.round(uu * MU), OU), tU = {
              x: Fu,
              y: uU,
              width: uu,
              height: OU
            }
          }
          if (kU) {
            const uU = [];
            CU(kU, "nametag") && uU.push({
              x: Fu,
              y: tu,
              width: uu,
              height: XU.height + (jU ? RU.height : 0)
            }), tU && CU(kU, "healthbar") && uU.push(tU), uU.length > 0 && function(UU, uU, FU) {
              const tU = qU(uU),
                aU = tU / 2,
                gU = UU => UU.width > 0 && UU.height > 0,
                pU = FU.map((UU => ({
                  x: UU.x + aU,
                  y: UU.y + aU,
                  width: UU.width - tU,
                  height: UU.height - tU
                }))).filter(gU);
              if (0 === pU.length) return;
              const nU = uU => {
                const FU = uU.filter(gU);
                if (0 !== FU.length) {
                  UU.beginPath();
                  for (const uU of FU) UU.rect(uU.x, uU.y, uU.width, uU.height);
                  UU.stroke()
                }
              };
              if (UU.save(), UU.strokeStyle = uU.colour, UU.lineWidth = tU, UU.lineJoin = "round", "glow" === uU.style) UU.shadowColor = uU.colour, UU.shadowBlur = tU * oU, nU(pU), nU(pU);
              else if ("double" === uU.style) {
                nU(pU);
                const UU = tU + 2;
                nU(pU.map((uU => ({
                  x: uU.x + UU,
                  y: uU.y + UU,
                  width: uU.width - 2 * UU,
                  height: uU.height - 2 * UU
                }))))
              } else nU(pU);
              UU.restore()
            }(UU, kU, uU)
          }(0, NU.j)(uU, UU);
          for (let aU = 0; aU < BU.length; aU++) {
            const uU = FU.effectImage(BU[aU]);
            uU && (UU.imageSmoothingEnabled = !1, UU.drawImage(uU, 5 + xU * aU, 5, KU, KU))
          }
        }
      }
    }
  },
  39129: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      e: () => vU,
      h: () => LU,
      j: () => GU,
      l: () => sU,
      p: () => iU,
      t: () => oU,
      u: () => KU
    });
    var tU = FU(703),
      aU = FU(371),
      gU = FU(2565),
      pU = FU(39134);
    const nU = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      NU = 41;

    function dU(UU) {
      return `bolder ${UU}px 'Jetbrains Mono'`
    }

    function AU(UU) {
      return "object" === typeof UU && null !== UU
    }

    function oU(UU, uU) {
      const FU = "number" === typeof UU ? UU : "string" === typeof UU ? Number(UU.replace("px", "")) : NaN;
      return Number.isFinite(FU) && FU > 0 ? FU : uU
    }

    function WU(UU) {
      return AU(UU) ? UU : void 0
    }

    function KU(UU) {
      const uU = "number" === typeof UU ? tU.E[UU] : UU;
      return "string" === typeof uU && Object.hasOwn(tU.k, uU) ? tU.k[uU] : void 0
    }

    function xU(UU, uU) {
      return "string" === typeof UU ? UU : AU(UU) ? "string" === typeof UU.translationKey ? uU.translate(UU.translationKey, UU.params).map((UU => "string" === typeof UU ? UU : UU.icon)).join("") : "string" === typeof UU.entityName ? uU.shownPlayerName(UU.entityName) : "" : void 0 === UU || null === UU ? "" : String(UU)
    }

    function LU(UU, uU, FU, tU) {
      if (!Array.isArray(UU)) return [];
      const gU = [];
      for (const dU of UU) {
        var pU, NU;
        if (AU(dU) && "chatTag" in dU) {
          gU.push({
            kind: "rank",
            rank: dU
          });
          continue
        }
        if (AU(dU) && "icon" in dU && !("mainRGB" in dU)) {
          const UU = WU(dU.style);
          gU.push({
            kind: "icon",
            icon: String(dU.icon),
            size: oU(null === UU || void 0 === UU ? void 0 : UU.fontSize, nU.DEFAULT_FONT_SIZE),
            colour: (0, aU.jc)(UU)
          });
          continue
        }
        if (AU(dU) && (0, aU.Jb)(dU)) {
          gU.push({
            kind: "text",
            text: "",
            size: uU,
            colour: tU
          });
          continue
        }
        let UU, KU;
        AU(dU) && (0, aU.Hb)(dU) ? (UU = FU.keyBindingText(String(dU.action)), KU = WU(dU.style)) : AU(dU) && "str" in dU ? (UU = dU.str, KU = WU(dU.style)) : UU = dU;
        const LU = oU(null === (pU = KU) || void 0 === pU ? void 0 : pU.fontSize, uU),
          eU = null !== (NU = (0, aU.jc)(KU)) && void 0 !== NU ? NU : tU;
        if (AU(UU) && "string" === typeof UU.translationKey) {
          const uU = FU.translate(UU.translationKey, UU.params);
          if (uU.some((UU => "string" !== typeof UU))) {
            for (const UU of uU) gU.push("string" === typeof UU ? {
              kind: "text",
              text: UU,
              size: LU,
              colour: eU
            } : {
              kind: "icon",
              icon: UU.icon,
              size: LU
            });
            continue
          }
        }
        gU.push({
          kind: "text",
          text: xU(UU, FU),
          size: LU,
          colour: eU
        })
      }
      return gU
    }

    function eU(UU) {
      return void 0 !== UU && "rank" !== UU.kind
    }

    function bU(UU, uU) {
      const FU = eU(UU),
        tU = eU(uU);
      return void 0 === UU && !tU || !FU && void 0 === uU ? 0 : FU !== tU ? .5 * nU.HORIZONTAL_PADDING : 0
    }

    function qU(UU) {
      return "rank" === UU.kind ? nU.DEFAULT_FONT_SIZE : UU.size
    }

    function CU(UU, uU, FU) {
      return "icon" === UU.kind ? UU.size : "rank" === UU.kind ? UU.rank.icon === tU.r ? gU.c + nU.HORIZONTAL_PADDING : function(UU, uU) {
        const FU = uU.rankIcon(UU.rank.icon);
        return FU ? NU * (FU.width / FU.height) : NU
      }(UU, FU) + nU.HORIZONTAL_PADDING : (FU.glyphsShown(UU.text), uU.font = dU(UU.size), uU.measureText(UU.text).width)
    }

    function vU(UU, uU, FU) {
      if (0 === UU.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let tU = 0;
      for (const pU of UU) tU = Math.max(tU, qU(pU));
      const aU = [];
      let gU = bU(void 0, UU[0]);
      for (let pU = 0; pU < UU.length; pU++) {
        const tU = gU;
        gU += CU(UU[pU], uU, FU), gU += bU(UU[pU], UU[pU + 1]), aU.push({
          x: tU,
          width: gU - tU
        })
      }
      return {
        width: gU,
        height: tU + nU.VERTICAL_PADDING,
        sizes: aU
      }
    }

    function iU(UU, uU, FU, tU, aU, gU, pU) {
      uU += bU(void 0, UU[0]);
      for (let nU = 0; nU < UU.length; nU++) {
        const NU = sU(UU[nU], uU, FU, tU, aU, gU, pU);
        uU += 0 === NU ? 0 : NU + bU(UU[nU], UU[nU + 1])
      }
    }

    function sU(UU, uU, FU, aU, AU, oU, WU, KU) {
      var xU;
      if ("icon" === UU.kind) {
        const tU = (0, pU.f)(UU.icon);
        var LU;
        if (tU) return function(UU, uU, FU, tU, aU, gU) {
          const pU = tU / Math.max(UU.width, UU.height);
          PU(gU, new Path2D(UU.path), uU + (tU - UU.width * pU) / 2, FU + (tU - UU.height * pU) / 2, pU, aU, "black")
        }(tU, uU, FU + nU.VERTICAL_PADDING / 2, UU.size, null !== (LU = UU.colour) && void 0 !== LU ? LU : "white", AU), UU.size;
        const aU = oU.iconImage(UU.icon);
        return aU && WU.push({
          image: aU,
          x: uU,
          y: FU + nU.VERTICAL_PADDING / 2,
          size: UU.size
        }), UU.size
      }
      if ("rank" === UU.kind) {
        const pU = null !== KU && void 0 !== KU ? KU : CU(UU, AU, oU);
        return function(UU, uU, FU, aU, pU, nU, dU) {
          var AU, oU;
          const {
            rank: WU
          } = UU;
          if (WU.icon === tU.r) return void(0, gU.h)(nU, uU, FU, aU, pU, ((UU, uU, FU, tU, aU, gU) => {
            PU(nU, UU, uU, FU, tU, aU, gU)
          }));
          nU.fillStyle = WU.mainRGB, nU.fillRect(uU, FU, aU, pU);
          const KU = dU.rankIcon(WU.icon);
          if (!KU) return;
          const xU = NU / KU.height,
            LU = uU + (aU - KU.width * xU) / 2,
            eU = FU + (pU - NU) / 2;
          PU(nU, new Path2D(KU.path), LU, eU, xU, (null === (AU = WU.nameTag) || void 0 === AU ? void 0 : AU.iconRGB) || "white", (null === (oU = WU.nameTag) || void 0 === oU ? void 0 : oU.iconShadowRGB) || "black")
        }(UU, uU, FU, pU, aU, AU, oU), pU
      }
      if (0 === UU.text.length) return 0;
      const eU = dU(UU.size);
      AU.font = eU;
      const bU = null !== KU && void 0 !== KU ? KU : AU.measureText(UU.text).width;
      return function(UU, uU, FU, tU, aU, gU) {
        const pU = nU.TEXT_SHADOW_WIDTH;
        gU.font = tU, gU.fillStyle = "black";
        for (const nU of [-1, 1])
          for (const tU of [-1, 1]) gU.fillText(UU, uU + pU * nU, FU + pU * tU);
        gU.fillStyle = aU, gU.fillText(UU, uU, FU)
      }(UU.text, uU, FU + aU - nU.VERTICAL_PADDING + 5, eU, null !== (xU = UU.colour) && void 0 !== xU ? xU : "white", AU), bU
    }

    function GU(UU, uU) {
      for (const {
          image: FU,
          x: tU,
          y: aU,
          size: gU
        }
        of UU) uU.imageSmoothingEnabled = !1, uU.drawImage(FU, tU, aU, gU, gU)
    }

    function PU(UU, uU, FU, tU, aU, gU, pU) {
      const NU = nU.TEXT_SHADOW_WIDTH;
      for (const nU of [-1, 1])
        for (const gU of [-1, 1]) hU(UU, uU, FU + NU * nU, tU + NU * gU, aU, pU);
      hU(UU, uU, FU, tU, aU, gU)
    }

    function hU(UU, uU, FU, tU, aU, gU) {
      UU.save(), UU.translate(FU, tU), UU.scale(aU, aU), UU.fillStyle = gU, UU.fill(uU), UU.restore()
    }
  },
  39200: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => uu,
      d: () => nu,
      f: () => wU,
      j: () => VU,
      k: () => DU,
      m: () => Uu,
      p: () => Au,
      t: () => YU,
      x: () => HU
    });
    var tU = FU(5989),
      aU = FU(6011),
      gU = FU(36762),
      pU = FU(5294),
      nU = FU(5285),
      NU = FU(1721),
      dU = FU(39118),
      AU = FU(101),
      oU = FU(1512),
      WU = FU(39141),
      KU = FU(39209),
      xU = FU(384),
      LU = FU(39217);
    const eU = "Jetbrains Mono",
      bU = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      qU = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function CU(UU) {
      return UU.split(",").map((UU => {
        const [uU, FU = uU] = UU.slice(2).split("-");
        return [parseInt(uU, 16), parseInt(FU, 16)]
      }))
    }
    const vU = {
        latin: CU(bU),
        rest: CU(qU)
      },
      iU = new RegExp(`[${vU.rest.map((UU=>{let[uU,FU]=UU;return`\\u{${uU.toString(16)}}-\\u{${FU.toString(16)}}`})).join("")}]`, "u");

    function sU(UU) {
      return uU => {
        console.warn(`[bloxd-wasm-client] the text font's ${UU} file did not load`, uU)
      }
    }
    const GU = ["latin", "rest"];
    const PU = new Set,
      hU = new Set;
    let EU = !1;
    var yU = FU(39233),
      cU = FU(10104),
      zU = FU(9484),
      JU = FU(9655),
      SU = FU(9784),
      ZU = FU(9922),
      jU = FU(9936),
      QU = FU(9948),
      rU = FU(39134);
    const IU = {
        youtube: cU.f,
        "person-military-pointing": zU.f,
        sparkle: JU.i,
        user: SU.g,
        wifi: ZU.faWifi,
        wrench: jU.e,
        zap: QU.d,
        ...WU.e
      },
      kU = new Map(Object.entries(IU).map((UU => {
        let [uU, FU] = UU;
        return [uU, (0, rU.c)(FU)]
      })));
    let BU = !1;
    const MU = new Set;
    const XU = 397,
      RU = 1,
      fU = {
        translate: UU => [UU],
        keyBindingText: UU => UU,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let lU = null,
      OU = 0,
      TU = "none";

    function HU() {
      return OU
    }
    const mU = new Set;

    function wU(UU) {
      return mU.add(UU), () => {
        mU.delete(UU)
      }
    }

    function YU() {
      OU++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (PU.clear(), hU.clear(), EU = !1, TU = "all") : "none" === TU && (TU = "notBoards");
      for (const UU of mU) UU()
    }(0, WU.p)((() => {
      YU(!1)
    })), (0, NU.r)((() => {
      (function() {
        const UU = BU;
        return BU = !1, UU
      })() && YU(!1)
    }));
    const VU = new class {
      constructor(UU) {
        this.loaded = UU, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(eU, `url(${(0,LU.f)()}) format("woff2")`, {
            unicodeRange: bU
          }).load().then((UU => {
            document.fonts.add(UU), this.land("latin")
          }), sU("Latin"));
          const UU = new FontFace(eU, `url(${(0,LU.g)()}) format("woff2")`, {
            unicodeRange: qU,
            display: "swap"
          });
          document.fonts.add(UU), UU.loaded.then((() => {
            this.land("rest")
          }), sU("rest")), this.rest = UU, this.restWanted && UU.load()
        }
        return this.latin
      }
      land(UU) {
        this.landed.add(UU), this.loaded(UU)
      }
      drawsWithout(UU, uU) {
        return !this.landed.has(UU) && ("latin" === UU || iU.test(uU) || uU.includes("\\u"))
      }
      loadRest() {
        var UU;
        this.restWanted || (this.restWanted = !0, null === (UU = this.rest) || void 0 === UU || UU.load())
      }
      async untilLoadedFor(UU) {
        await this.load(), this.loadFor(UU), await document.fonts.load(`16px '${eU}'`, UU).catch((uU => {
          console.warn("[bloxd-wasm-client] the text font did not load for", UU, uU)
        }))
      }
      loadFor(UU) {
        !this.restWanted && iU.test(UU) && this.loadRest()
      }
    }((UU => {
      YU(function(UU) {
        return PU.has(UU)
      }(UU))
    }));

    function DU(UU) {
      Object.assign(fU, UU), fU.loadsFontRest && VU.loadRest(), YU(!1)
    }

    function Uu(UU) {
      if (UU === lU) return;
      const uU = lU;
      lU = UU,
        function(UU) {
          if (EU) return !0;
          const uU = UU.flatMap((UU => null === UU ? [] : [(0, xU.yc)(UU)]));
          for (const FU of hU)
            for (const UU of uU)
              if (FU.includes(UU)) return !0;
          return !1
        }([uU, UU]) && YU()
    }

    function uu(UU) {
      if ("none" === TU || null === UU) return;
      UU(XU, "all" === TU ? 0 : RU, new Uint8Array(0)) && (TU = "none")
    }
    const Fu = new Map,
      tu = new Map;

    function au(UU, uU, FU) {
      var tU;
      const aU = FU ? `${UU}#${FU.join(",")}` : UU,
        gU = Fu.get(aU);
      if (gU) return gU.image;
      const pU = {
        image: null !== (tU = tu.get(aU)) && void 0 !== tU ? tU : null
      };
      return Fu.set(aU, pU), uU().then((async UU => {
        if (null === UU) return null;
        const uU = new Image;
        uU.crossOrigin = "anonymous", uU.src = UU, await uU.decode();
        const tU = await createImageBitmap(uU);
        if (!FU) return tU;
        try {
          return function(UU, uU) {
            let [FU, tU, aU] = uU;
            const gU = (0, dU.d)(UU.width, UU.height),
              {
                canvas: pU
              } = gU;
            return gU.drawImage(UU, 0, 0), gU.globalCompositeOperation = "multiply", gU.fillStyle = `rgb(${FU}, ${tU}, ${aU})`, gU.fillRect(0, 0, pU.width, pU.height), gU.globalCompositeOperation = "destination-in", gU.drawImage(UU, 0, 0), pU
          }(tU, FU)
        } finally {
          tU.close()
        }
      })).then((UU => {
        Fu.get(aU) === pU && tu.delete(aU), UU !== pU.image && (pU.image = UU, YU(!1))
      }), (uU => {
        console.warn(`[bloxd-wasm-client] text icon ${UU} did not load`, uU), Fu.get(aU) === pU && (Fu.delete(aU), tu.delete(aU), null !== pU.image && YU(!1))
      })), pU.image
    }(0, KU.b)((() => {
      tu.clear();
      for (const [UU, {
          image: uU
        }] of Fu) null !== uU && tu.set(UU, uU);
      Fu.clear(), YU(!1)
    }));
    const gu = new Set(tU.c),
      pu = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function nu() {
      (0, yU.e)().catch((() => {}))
    }

    function Nu(UU) {
      return gu.has(UU) ? au(`icon:${UU}`, (async () => {
        var uU, FU;
        return null !== (uU = null === (FU = (0, KU.i)()) || void 0 === FU ? void 0 : FU.textureUrl(UU)) && void 0 !== uU ? uU : (await (0, yU.d)()).ingameIconUrl(UU)
      })) : null
    }
    let du = "unasked";
    const Au = {
      get canSeeRealPlayerNames() {
        return AU.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return AU.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return lU
      },
      shownPlayerName: UU => (0, oU.g)(UU, fU.hiddenNames),
      translate: (UU, uU) => {
        const FU = "object" === typeof uU && null !== uU ? uU : void 0;
        return fU.translate(UU, (0, oU.j)(FU, fU.hiddenNames))
      },
      keyBindingText: UU => fU.keyBindingText(UU),
      socialBadge: UU => fU.socialBadge(UU, fU.hiddenNames),
      iconImage: function(UU) {
        if (gu.has(UU)) return Nu(UU);
        if ("unasked" === du && (du = "loading", (0, nU.g)().then((() => {
            du = "in", YU(!1)
          }), (UU => {
            du = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", UU)
          }))), "in" !== du) return null;
        const uU = (0, pU.c)(UU),
          FU = void 0 === uU ? void 0 : (0, gU.itemTypeNameOf)(uU);
        if ("Gun" === FU) return null;
        const tU = (0, nU.d)(UU),
          NU = void 0 !== FU && pu.has(FU);
        if (NU && void 0 === tU) return null;
        const dU = void 0 !== uU && "GrayscaleArmour" === (0, gU.itemTypeOf)(uU) || Object.hasOwn(aU.b, UU),
          AU = null !== tU && void 0 !== tU ? tU : UU;
        return au(NU ? `block:${AU}` : `item:${AU}`, (async () => {
          var UU, uU;
          const FU = (0, KU.i)(),
            tU = await (0, yU.e)();
          return null !== (UU = null !== (uU = null === FU || void 0 === FU ? void 0 : FU.textureUrl(AU)) && void 0 !== uU ? uU : tU.itemSpriteUrl(AU)) && void 0 !== UU ? UU : NU ? null : tU.notFoundUrl()
        }), dU ? (0, aU.e)(UU) : void 0)
      },
      effectImage: Nu,
      rankIcon: function(UU) {
        const uU = kU.get(UU);
        if (uU) return uU;
        const FU = (0, NU.d)(UU, (0, NU.i)(UU));
        if (!FU) return (0, NU.h)("brands") && (0, NU.h)("solid") ? MU.has(UU) || (MU.add(UU), console.warn(`[bloxd-wasm-client] unknown rank icon "${UU}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : BU = !0, null;
        const tU = (0, rU.c)(FU);
        return kU.set(UU, tU), tU
      },
      glyphsShown: UU => {
        VU.loadFor(UU)
      },
      boardDrawn: (UU, uU) => {
        ! function(UU, uU, FU) {
          for (const tU of GU) FU.drawsWithout(tU, UU) && PU.add(tU);
          !uU || EU || hU.has(UU) || (hU.add(UU), hU.size > 64 && (hU.clear(), EU = !0))
        }(UU, uU, VU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);