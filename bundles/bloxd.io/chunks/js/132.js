export const id = 132;
export const ids = [132, 302, 321];
export const modules = {
  41795: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      g: () => pU
    });
    var nU = eU(6434);
    let FU = null,
      OU = null;

    function pU() {
      return OU ??= eU.e(316).then((() => eU(41614))).then((UU => {
        let {
          ITEM_SPRITES: jU,
          ITEM_SPRITES_WITHOUT_FILE: eU,
          ITEM_FILES_WITHOUT_SPRITE: OU
        } = UU;
        FU = function(UU, jU, eU) {
          const FU = new Set,
            OU = (0, nU.r)(jU);
          let pU = 0;
          for (const [nU, KU] of UU.entries()) nU === OU[pU] ? pU++ : FU.add(KU);
          if ("" !== eU)
            for (const KU of eU.split(nU.n)) FU.add(KU);
          return FU
        }(jU.split(nU.n), eU, OU)
      }), (UU => {
        throw OU = null, UU
      })), OU
    }

    function KU(UU) {
      var jU, eU;
      return null !== (jU = null === (eU = FU) || void 0 === eU ? void 0 : eU.has(UU)) && void 0 !== jU && jU
    }
  },
  41710: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => RU,
      f: () => XU,
      j: () => oU,
      n: () => EU
    });
    var nU = eU(41712),
      FU = eU(10743),
      OU = eU(10826),
      pU = eU(41717),
      KU = eU(41719),
      TU = eU(41722),
      wU = eU(11212),
      qU = eU(11331),
      uU = eU(41726),
      AU = eU(11550),
      lU = eU(10607),
      JU = eU(11809),
      WU = eU(41735),
      aU = eU(41743),
      zU = eU(11842),
      fU = eU(41745),
      tU = eU(41747),
      HU = eU(474);
    const DU = {
        redTeam: OU.f,
        blueTeam: aU.f,
        greenTeam: tU.f,
        yellowTeam: zU.h,
        cyanTeam: TU.i,
        whiteTeam: lU.faPlus,
        pinkTeam: qU.f,
        grayTeam: uU.f,
        blackTeam: WU.f,
        orangeTeam: fU.h,
        lilacTeam: pU.e,
        purpleTeam: AU.h,
        magentaTeam: KU.f,
        brownTeam: nU.g,
        limeTeam: FU.faBolt,
        lightGrayTeam: wU.f,
        lightBlueTeam: JU.e
      },
      RU = Object.fromEntries(Object.values(DU).map((UU => [LU(UU), UU])));

    function LU(UU) {
      return `team-${UU.iconName}`
    }
    const SU = new Map;
    for (const [BU, ZU] of Object.entries(DU)) {
      const UU = LU(ZU),
        jU = HU.B[BU];
      jU && SU.set(jU.toLowerCase(), {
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
    let cU = !1;
    const NU = new Set;

    function XU(UU) {
      if (UU !== cU) {
        cU = UU;
        for (const UU of NU) UU()
      }
    }

    function oU(UU) {
      var jU;
      return "string" === typeof UU && cU && null !== (jU = SU.get(UU.toLowerCase())) && void 0 !== jU ? jU : null
    }

    function EU(UU) {
      return NU.add(UU), () => {
        NU.delete(UU)
      }
    }
  },
  41688: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      e: () => wU,
      h: () => AU,
      l: () => uU,
      o: () => lU
    });
    var nU = eU(11936),
      FU = eU(9931),
      OU = eU(41697),
      pU = eU(1906);

    function KU(UU) {
      const [jU, eU, , , nU] = UU.icon;
      return {
        width: jU,
        height: eU,
        path: "string" === typeof nU ? nU : nU.join(" ")
      }
    }
    const TU = new Map([
      ["trophy", KU(nU.h)]
    ]);

    function wU(UU) {
      var jU;
      return null !== (jU = TU.get(UU)) && void 0 !== jU ? jU : null
    }
    const qU = new Set(FU.c.filter((UU => UU !== OU.e)));

    function uU(UU, jU) {
      return qU.has(UU) && !jU(UU)
    }

    function AU() {
      return void 0 !== (0, pU.i)("brands") && void 0 !== (0, pU.i)("solid")
    }

    function lU(UU) {
      const jU = (0, pU.e)(UU, (0, pU.j)(UU));
      return jU ? KU(jU) : null
    }
  },
  41762: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => qU,
      h: () => TU,
      j: () => KU,
      n: () => wU
    });
    var nU = eU(2700);
    let FU = null,
      OU = 0;
    const pU = new Set;

    function KU() {
      return FU
    }

    function TU() {
      return OU
    }

    function wU(UU) {
      FU = UU, OU++, (0, nU.e)();
      for (const jU of pU) jU()
    }

    function qU(UU) {
      pU.add(UU)
    }
  },
  41789: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      g: () => KU
    });
    var nU = eU(41795);
    let FU = null,
      OU = null;

    function pU() {
      return FU ??= eU.e(89).then((() => eU(46054))).catch((UU => {
        throw FU = null, UU
      })), FU
    }

    function KU() {
      return OU ??= Promise.all([pU(), (0, nU.g)()]).then((UU => {
        let [jU] = UU;
        return jU
      }), (UU => {
        throw OU = null, UU
      })), OU
    }
  },
  41705: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => cU
    });
    var nU = eU(8010),
      FU = eU(1609),
      OU = eU(763),
      pU = eU(2888),
      KU = eU(2884);
    const TU = "#22283b",
      wU = "#1a1e2d",
      qU = 10,
      uU = 3,
      AU = 3;
    var lU = eU(2754),
      JU = eU(41710),
      WU = eU(41685);
    const aU = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      zU = 64,
      fU = 69;

    function tU(UU) {
      return "object" !== typeof UU || null === UU || Array.isArray(UU) ? void 0 : UU
    }
    const HU = new Set(nU.c);

    function DU(UU, jU) {
      return "string" === typeof UU ? (0, WU.l)(UU, jU) : jU
    }

    function RU(UU) {
      return DU(UU.width, uU)
    }

    function LU(UU, jU) {
      var eU;
      const nU = null !== (eU = UU.applyTo) && void 0 !== eU ? eU : "both";
      return "both" === nU || nU === jU
    }

    function SU(UU) {
      const jU = RU(UU);
      return "glow" === UU.style ? jU * AU : Math.ceil(jU / 2) + 1
    }

    function cU(UU, jU, eU) {
      var nU, uU;
      const cU = null !== (nU = tU(UU.info)) && void 0 !== nU ? nU : {},
        NU = "string" === typeof UU.name ? UU.name : "",
        XU = cU.subtitle;
      if (Array.isArray(cU.content) && 0 === cU.content.length && !(Array.isArray(XU) && XU.length > 0)) return null;
      const oU = "number" === typeof UU.hideNameSeed ? UU.hideNameSeed : null,
        EU = "" === NU || !0 === UU.mesh ? NU : (0, FU.d)(NU, !eU.canSeeRealPlayerNames, oU);
      if (!EU && !cU.content) return null;
      const BU = "string" === typeof UU.colour ? UU.colour : "default",
        ZU = Object.hasOwn(OU.y, BU) ? OU.y[BU] : void 0,
        rU = cU.content ? (0, WU.h)(cU.content, WU.d.DEFAULT_FONT_SIZE, eU, ZU) : [{
          kind: "text",
          text: EU,
          size: WU.d.DEFAULT_FONT_SIZE,
          colour: ZU
        }],
        YU = [],
        IU = "boolean" === typeof UU.player ? UU.player : Array.isArray(UU.ranks),
        GU = IU ? (0, JU.j)(cU.backgroundColor) : null;
      GU && YU.push({
        kind: "rank",
        rank: GU
      });
      for (const FU of Array.isArray(UU.ranks) ? UU.ranks : []) {
        const UU = (0, WU.m)(FU);
        null !== UU && void 0 !== UU && UU.nameTag && UU.visible && YU.push({
          kind: "rank",
          rank: UU
        })
      }
      YU.push(...rU);
      const hU = IU && "" !== NU ? eU.socialBadge(NU) : null;
      null !== hU && YU.push({
        kind: "rank",
        rank: lU.g[hU]
      }), "number" === typeof UU.Xq && YU.push({
        kind: "text",
        text: ` ${UU.Xq}m`,
        size: WU.d.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const VU = XU ? (0, WU.h)(XU, WU.d.DEFAULT_SUBTITLE_FONT_SIZE, eU) : null,
        yU = tU(cU.healthbar),
        iU = tU(cU.border),
        gU = Array.isArray(UU.effects) ? UU.effects.filter((UU => "string" === typeof UU && HU.has(UU))) : [],
        QU = "number" === typeof UU.health ? Math.max(0, Math.min(1, UU.health)) : null,
        CU = (0, WU.f)(YU, jU, eU),
        mU = (0, WU.f)(null !== VU && void 0 !== VU ? VU : [], jU, eU),
        kU = {
          width: WU.d.EFFECT_ICON_SIZE * gU.length,
          height: gU.length > 0 ? WU.d.EFFECT_ICON_SIZE : 0
        },
        sU = iU && LU(iU, "nametag") ? SU(iU) : 0,
        bU = DU(null === yU || void 0 === yU ? void 0 : yU.height, qU),
        MU = iU && LU(iU, "healthbar") ? SU(iU) : 0,
        xU = "never" === (null !== (uU = null === yU || void 0 === yU ? void 0 : yU.display) && void 0 !== uU ? uU : "onDamage") ? 0 : bU + MU,
        vU = Math.max(kU.height, sU),
        PU = Math.max(WU.d.VERTICAL_PADDING, xU, sU);
      let dU = Math.max(CU.width, mU.width, kU.width);
      if (iU) {
        const UU = SU(iU) + WU.d.HORIZONTAL_PADDING / 2;
        dU = Math.max(dU, Math.max(CU.width, mU.width) + WU.d.HORIZONTAL_PADDING + 2 * UU)
      }
      const Uj = CU.height + mU.height + vU + PU,
        jj = CU.width + WU.d.HORIZONTAL_PADDING,
        ej = mU.width + WU.d.HORIZONTAL_PADDING,
        nj = Math.max(jj, ej),
        Fj = (dU - nj) / 2,
        Oj = Math.max(kU.height, sU);
      return {
        width: dU,
        height: Uj,
        draw: UU => {
          const jU = [],
            nU = {
              x: Fj,
              y: Oj,
              width: nj,
              height: CU.height
            };
          if ((0, KU.v)(UU, cU.backgroundColor, nU, TU), (0, WU.k)(YU, (dU - jj) / 2 + WU.d.HORIZONTAL_PADDING / 2, Oj, CU.height, UU, eU, jU), VU) {
            const nU = Oj + CU.height,
              FU = {
                x: Fj,
                y: nU,
                width: nj,
                height: mU.height
              };
            (0, KU.v)(UU, cU.subtitleBackgroundColor, FU, wU), (0, WU.k)(VU, (dU - ej) / 2 + WU.d.HORIZONTAL_PADDING / 2, nU, mU.height, UU, eU, jU)
          }
          let FU = null;
          if (null !== QU) {
            const jU = Uj - bU - MU;
            null !== yU && void 0 !== yU && yU.backgroundColour && (UU.fillStyle = yU.backgroundColour, UU.fillRect(Fj, jU, nj, bU)), UU.fillStyle = function(UU, jU) {
              const eU = null === UU || void 0 === UU ? void 0 : UU.foregroundColour;
              if ("string" === typeof eU) return eU;
              const nU = [...Array.isArray(eU) && eU.length > 0 ? eU : aU].sort(((UU, jU) => UU.healthFraction - jU.healthFraction)),
                FU = nU.find((UU => jU <= UU.healthFraction));
              return (null !== FU && void 0 !== FU ? FU : nU[nU.length - 1]).colour
            }(yU, QU), UU.fillRect(Fj, jU, Math.round(nj * QU), bU), FU = {
              x: Fj,
              y: jU,
              width: nj,
              height: bU
            }
          }
          if (iU) {
            const jU = [];
            LU(iU, "nametag") && jU.push({
              x: Fj,
              y: Oj,
              width: nj,
              height: CU.height + (VU ? mU.height : 0)
            }), FU && LU(iU, "healthbar") && jU.push(FU), jU.length > 0 && function(UU, jU, eU) {
              const nU = RU(jU),
                FU = nU / 2,
                OU = UU => UU.width > 0 && UU.height > 0,
                TU = eU.map((UU => ({
                  x: UU.x + FU,
                  y: UU.y + FU,
                  width: UU.width - nU,
                  height: UU.height - nU
                }))).filter(OU);
              if (0 === TU.length) return;
              const wU = jU => {
                const eU = jU.filter(OU);
                if (0 !== eU.length) {
                  UU.beginPath();
                  for (const jU of eU) UU.rect(jU.x, jU.y, jU.width, jU.height);
                  UU.stroke()
                }
              };
              if (UU.save(), (0, KU.A)(UU, "strokeStyle", (0, KU.l)(UU, jU.colour, (0, KU.e)(TU), "black"), "black"), UU.lineWidth = nU, UU.lineJoin = "round", "glow" === jU.style) {
                var qU;
                (0, KU.A)(UU, "shadowColor", null !== (qU = (0, pU.g)(jU.colour)) && void 0 !== qU ? qU : "black", "black"), UU.shadowBlur = nU * AU, wU(TU), wU(TU)
              } else if ("double" === jU.style) {
                wU(TU);
                const UU = nU + 2;
                wU(TU.map((jU => ({
                  x: jU.x + UU,
                  y: jU.y + UU,
                  width: jU.width - 2 * UU,
                  height: jU.height - 2 * UU
                }))))
              } else wU(TU);
              UU.restore()
            }(UU, iU, jU)
          }(0, WU.i)(jU, UU);
          for (let OU = 0; OU < gU.length; OU++) {
            const jU = eU.effectImage(gU[OU]);
            jU && (UU.imageSmoothingEnabled = !1, UU.drawImage(jU, 5 + fU * OU, 5, zU, zU))
          }
        }
      }
    }
  },
  41685: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU,
      f: () => DU,
      h: () => aU,
      i: () => SU,
      j: () => LU,
      k: () => RU,
      l: () => AU,
      m: () => JU
    });
    var nU = eU(763),
      FU = eU(460),
      OU = eU(2884),
      pU = eU(2876),
      KU = eU(41688);
    const TU = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      wU = 41;

    function qU(UU) {
      return (0, OU.p)(UU.size, UU.face)
    }

    function uU(UU) {
      return "object" === typeof UU && null !== UU
    }

    function AU(UU, jU) {
      const eU = "number" === typeof UU ? UU : "string" === typeof UU ? Number(UU.replace("px", "")) : NaN;
      return Number.isFinite(eU) && eU > 0 ? eU : jU
    }

    function lU(UU) {
      return uU(UU) ? UU : void 0
    }

    function JU(UU) {
      const jU = "number" === typeof UU ? nU.B[UU] : UU;
      return "string" === typeof jU && Object.hasOwn(nU.k, jU) ? nU.k[jU] : void 0
    }

    function WU(UU, jU) {
      return "string" === typeof UU ? UU : uU(UU) ? "string" === typeof UU.translationKey ? jU.translate(UU.translationKey, UU.params).map((UU => "string" === typeof UU ? UU : UU.icon)).join("") : "string" === typeof UU.entityName ? jU.shownPlayerName(UU.entityName) : "" : void 0 === UU || null === UU ? "" : String(UU)
    }

    function aU(UU, jU, eU, nU) {
      if (!Array.isArray(UU)) return [];
      const pU = [];
      for (const zU of UU) {
        var KU, wU, qU, JU, aU;
        if (uU(zU) && "chatTag" in zU) {
          pU.push({
            kind: "rank",
            rank: zU
          });
          continue
        }
        if (uU(zU) && "icon" in zU && !("mainRGB" in zU)) {
          const UU = lU(zU.style);
          pU.push({
            kind: "icon",
            icon: String(zU.icon),
            size: AU(null === UU || void 0 === UU ? void 0 : UU.fontSize, TU.DEFAULT_FONT_SIZE),
            colour: (0, FU.kc)(UU),
            opacity: (0, OU.h)(null === UU || void 0 === UU ? void 0 : UU.opacity)
          });
          continue
        }
        if (uU(zU) && (0, FU.Eb)(zU)) {
          const UU = zU;
          pU.push({
            kind: "bar",
            bar: UU,
            ...(0, OU.y)(UU, jU)
          });
          continue
        }
        let UU, fU;
        uU(zU) && (0, FU.Bb)(zU) ? (UU = eU.keyBindingText(String(zU.action)), fU = lU(zU.style)) : uU(zU) && "str" in zU ? (UU = zU.str, fU = lU(zU.style)) : (UU = zU, fU = uU(zU) && "entityName" in zU ? {
          color: (0, FU.kc)(lU(zU.style))
        } : void 0);
        const tU = AU(null === (KU = fU) || void 0 === KU ? void 0 : KU.fontSize, jU),
          HU = null !== (wU = (0, FU.kc)(fU)) && void 0 !== wU ? wU : nU,
          DU = {
            fontWeight: null === (qU = fU) || void 0 === qU ? void 0 : qU.fontWeight,
            fontStyle: null === (JU = fU) || void 0 === JU ? void 0 : JU.fontStyle
          },
          RU = (0, OU.h)(null === (aU = fU) || void 0 === aU ? void 0 : aU.opacity);
        if (uU(UU) && "string" === typeof UU.translationKey) {
          const jU = eU.translate(UU.translationKey, UU.params);
          if (jU.some((UU => "string" !== typeof UU))) {
            for (const UU of jU) pU.push("string" === typeof UU ? {
              kind: "text",
              text: UU,
              size: tU,
              colour: HU,
              face: DU,
              opacity: RU
            } : {
              kind: "icon",
              icon: UU.icon,
              size: tU,
              opacity: RU
            });
            continue
          }
        }
        pU.push({
          kind: "text",
          text: WU(UU, eU),
          size: tU,
          colour: HU,
          face: DU,
          opacity: RU
        })
      }
      return pU
    }

    function zU(UU) {
      return void 0 !== UU && "rank" !== UU.kind
    }

    function fU(UU, jU) {
      const eU = zU(UU),
        nU = zU(jU);
      return void 0 === UU && !nU || !eU && void 0 === jU ? 0 : eU !== nU ? .5 * TU.HORIZONTAL_PADDING : 0
    }

    function tU(UU) {
      return "bar" === UU.kind ? UU.height : "rank" === UU.kind ? TU.DEFAULT_FONT_SIZE : UU.size
    }

    function HU(UU, jU, eU) {
      return "icon" === UU.kind ? UU.size : "bar" === UU.kind ? UU.width : "rank" === UU.kind ? UU.rank.icon === nU.o ? pU.b + TU.HORIZONTAL_PADDING : function(UU, jU) {
        const eU = jU.rankIcon(UU.rank.icon);
        return eU ? wU * (eU.width / eU.height) : wU
      }(UU, eU) + TU.HORIZONTAL_PADDING : (eU.glyphsShown(UU.text), jU.font = qU(UU), jU.measureText(UU.text).width)
    }

    function DU(UU, jU, eU) {
      if (0 === UU.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let nU = 0;
      for (const pU of UU) nU = Math.max(nU, tU(pU));
      const FU = [];
      let OU = fU(void 0, UU[0]);
      for (let pU = 0; pU < UU.length; pU++) {
        const nU = OU;
        OU += HU(UU[pU], jU, eU), OU += fU(UU[pU], UU[pU + 1]), FU.push({
          x: nU,
          width: OU - nU
        })
      }
      return {
        width: OU,
        height: nU + TU.VERTICAL_PADDING,
        sizes: FU
      }
    }

    function RU(UU, jU, eU, nU, FU, OU, pU) {
      jU += fU(void 0, UU[0]);
      for (let KU = 0; KU < UU.length; KU++) {
        const TU = LU(UU[KU], jU, eU, nU, FU, OU, pU);
        jU += 0 === TU ? 0 : TU + fU(UU[KU], UU[KU + 1])
      }
    }

    function LU(UU, jU, eU, FU, uU, AU, lU, JU) {
      var WU;
      if ("icon" === UU.kind) {
        var aU;
        const nU = eU + TU.VERTICAL_PADDING / 2,
          FU = null !== (aU = UU.opacity) && void 0 !== aU ? aU : 1,
          OU = (0, KU.e)(UU.icon);
        var zU;
        if (OU) return cU(OU, jU, nU, UU.size, null !== (zU = UU.colour) && void 0 !== zU ? zU : "white", FU, uU), UU.size;
        if ((0, KU.l)(UU.icon, AU.isItemName)) {
          const eU = AU.rankIcon(UU.icon);
          var fU;
          if (eU) cU(eU, jU, nU, UU.size, null !== (fU = UU.colour) && void 0 !== fU ? fU : "white", FU, uU);
          return UU.size
        }
        const pU = AU.iconImage(UU.icon);
        return pU && lU.push({
          image: pU,
          x: jU,
          y: nU,
          size: UU.size,
          opacity: FU
        }), UU.size
      }
      if ("bar" === UU.kind) return (0, OU.r)(uU, UU.bar, {
        x: jU,
        y: eU + (FU - UU.height) / 2,
        width: UU.width,
        height: UU.height
      }), UU.width;
      if ("rank" === UU.kind) {
        const OU = null !== JU && void 0 !== JU ? JU : HU(UU, uU, AU);
        return function(UU, jU, eU, FU, OU, KU, TU) {
          var qU, uU;
          const {
            rank: AU
          } = UU;
          if (AU.icon === nU.o) return void(0, pU.e)(KU, jU, eU, FU, OU, ((UU, jU, eU, nU, FU, OU) => {
            NU(KU, UU, jU, eU, nU, FU, OU)
          }));
          KU.fillStyle = AU.mainRGB, KU.fillRect(jU, eU, FU, OU);
          const lU = TU.rankIcon(AU.icon);
          if (!lU) return;
          const JU = wU / lU.height,
            WU = jU + (FU - lU.width * JU) / 2,
            aU = eU + (OU - wU) / 2;
          NU(KU, new Path2D(lU.path), WU, aU, JU, (null === (qU = AU.nameTag) || void 0 === qU ? void 0 : qU.iconRGB) || "white", (null === (uU = AU.nameTag) || void 0 === uU ? void 0 : uU.iconShadowRGB) || "black")
        }(UU, jU, eU, OU, FU, uU, AU), OU
      }
      if (0 === UU.text.length) return 0;
      const tU = qU(UU);
      uU.font = tU;
      const DU = null !== JU && void 0 !== JU ? JU : uU.measureText(UU.text).width;
      return (0, OU.C)(uU, null !== (WU = UU.opacity) && void 0 !== WU ? WU : 1, (() => {
        var nU;
        ! function(UU, jU, eU, nU, FU, OU) {
          const pU = TU.TEXT_SHADOW_WIDTH;
          OU.font = nU, OU.fillStyle = "black";
          for (const KU of [-1, 1])
            for (const nU of [-1, 1]) OU.fillText(UU, jU + pU * KU, eU + pU * nU);
          OU.fillStyle = FU, OU.fillText(UU, jU, eU)
        }(UU.text, jU, eU + FU - TU.VERTICAL_PADDING + 5, tU, null !== (nU = UU.colour) && void 0 !== nU ? nU : "white", uU)
      })), DU
    }

    function SU(UU, jU) {
      for (const {
          image: eU,
          x: nU,
          y: FU,
          size: pU,
          opacity: KU
        }
        of UU) jU.imageSmoothingEnabled = !1, (0, OU.C)(jU, KU, (() => {
        jU.drawImage(eU, nU, FU, pU, pU)
      }))
    }

    function cU(UU, jU, eU, nU, FU, pU, KU) {
      const TU = nU / Math.max(UU.width, UU.height);
      (0, OU.C)(KU, pU, (() => {
        NU(KU, new Path2D(UU.path), jU + (nU - UU.width * TU) / 2, eU + (nU - UU.height * TU) / 2, TU, FU, "black")
      }))
    }

    function NU(UU, jU, eU, nU, FU, OU, pU) {
      const KU = TU.TEXT_SHADOW_WIDTH;
      for (const TU of [-1, 1])
        for (const OU of [-1, 1]) XU(UU, jU, eU + KU * TU, nU + KU * OU, FU, pU);
      XU(UU, jU, eU, nU, FU, OU)
    }

    function XU(UU, jU, eU, nU, FU, OU) {
      UU.save(), UU.translate(eU, nU), UU.scale(FU, FU), UU.fillStyle = OU, UU.fill(jU), UU.restore()
    }
  },
  41756: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => jj,
      g: () => Kj,
      h: () => xU,
      l: () => PU,
      p: () => dU,
      r: () => Uj,
      t: () => qj,
      v: () => vU,
      y: () => bU
    });
    var nU = eU(8010),
      FU = eU(9933),
      OU = eU(39407),
      pU = eU(6426),
      KU = eU(6417),
      TU = eU(1906),
      wU = eU(41676),
      qU = eU(113),
      uU = eU(1600),
      AU = eU(41710),
      lU = eU(41762),
      JU = eU(474),
      WU = eU(41764);
    const aU = "Jetbrains Mono",
      zU = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      fU = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function tU(UU) {
      return UU.split(",").map((UU => {
        const [jU, eU = jU] = UU.slice(2).split("-");
        return [parseInt(jU, 16), parseInt(eU, 16)]
      }))
    }
    const HU = {
        latin: tU(zU),
        rest: tU(fU)
      },
      DU = new RegExp(`[${HU.rest.map((UU=>{let[jU,eU]=UU;return`\\u{${jU.toString(16)}}-\\u{${eU.toString(16)}}`})).join("")}]`, "u");

    function RU(UU) {
      return jU => {
        console.warn(`[bloxd-wasm-client] the text font's ${UU} file did not load`, jU)
      }
    }
    const LU = ["latin", "rest"];
    const SU = new Set,
      cU = new Set;
    let NU = !1;
    var XU = eU(41789),
      oU = eU(12250),
      EU = eU(11647),
      BU = eU(11822),
      ZU = eU(11958),
      rU = eU(12099),
      YU = eU(12112),
      IU = eU(12125),
      GU = eU(41688);
    const hU = {
        youtube: oU.f,
        "person-military-pointing": EU.f,
        sparkle: BU.e,
        user: ZU.e,
        wifi: rU.faWifi,
        wrench: YU.f,
        zap: IU.h,
        ...AU.c
      },
      VU = new Map(Object.entries(hU).map((UU => {
        let [jU, eU] = UU;
        return [jU, (0, GU.d)(eU)]
      })));
    let yU = !1;
    const iU = new Set;
    const gU = 397,
      QU = 1,
      CU = {
        translate: UU => [UU],
        keyBindingText: UU => UU,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let mU = null,
      kU = 0,
      sU = "none";

    function bU() {
      return kU
    }
    const MU = new Set;

    function xU(UU) {
      return MU.add(UU), () => {
        MU.delete(UU)
      }
    }

    function vU() {
      kU++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (SU.clear(), cU.clear(), NU = !1, sU = "all") : "none" === sU && (sU = "notBoards");
      for (const UU of MU) UU()
    }(0, AU.n)((() => {
      vU(!1)
    })), (0, TU.r)((() => {
      (function() {
        const UU = yU;
        return yU = !1, UU
      })() && vU(!1)
    }));
    const PU = new class {
      constructor(UU) {
        this.loaded = UU, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(aU, `url(${(0,WU.e)()}) format("woff2")`, {
            unicodeRange: zU
          }).load().then((UU => {
            document.fonts.add(UU), this.land("latin")
          }), RU("Latin"));
          const UU = new FontFace(aU, `url(${(0,WU.f)()}) format("woff2")`, {
            unicodeRange: fU,
            display: "swap"
          });
          document.fonts.add(UU), UU.loaded.then((() => {
            this.land("rest")
          }), RU("rest")), this.rest = UU, this.restWanted && UU.load()
        }
        return this.latin
      }
      land(UU) {
        this.landed.add(UU), this.loaded(UU)
      }
      drawsWithout(UU, jU) {
        return !this.landed.has(UU) && ("latin" === UU || DU.test(jU) || jU.includes("\\u"))
      }
      loadRest() {
        var UU;
        this.restWanted || (this.restWanted = !0, null === (UU = this.rest) || void 0 === UU || UU.load())
      }
      async untilLoadedFor(UU) {
        await this.load(), this.loadFor(UU), await document.fonts.load(`16px '${aU}'`, UU).catch((jU => {
          console.warn("[bloxd-wasm-client] the text font did not load for", UU, jU)
        }))
      }
      loadFor(UU) {
        !this.restWanted && DU.test(UU) && this.loadRest()
      }
    }((UU => {
      vU(function(UU) {
        return SU.has(UU)
      }(UU))
    }));

    function dU(UU) {
      Object.assign(CU, UU), CU.loadsFontRest && PU.loadRest(), vU(!1)
    }

    function Uj(UU) {
      if (UU === mU) return;
      const jU = mU;
      mU = UU,
        function(UU) {
          if (NU) return !0;
          const jU = UU.flatMap((UU => null === UU ? [] : [(0, JU.nc)(UU)]));
          for (const eU of cU)
            for (const UU of jU)
              if (eU.includes(UU)) return !0;
          return !1
        }([jU, UU]) && vU()
    }

    function jj(UU) {
      if ("none" === sU || null === UU) return;
      UU(gU, "all" === sU ? 0 : QU, new Uint8Array(0)) && (sU = "none")
    }
    const ej = new Map,
      nj = new Map;

    function Fj(UU, jU, eU) {
      var nU;
      const FU = eU ? `${UU}#${eU.join(",")}` : UU,
        OU = ej.get(FU);
      if (OU) return OU.image;
      const pU = {
        image: null !== (nU = nj.get(FU)) && void 0 !== nU ? nU : null
      };
      return ej.set(FU, pU), jU().then((async UU => {
        if (null === UU) return null;
        const jU = new Image;
        jU.crossOrigin = "anonymous", jU.src = UU, await jU.decode();
        const nU = await createImageBitmap(jU);
        if (!eU) return nU;
        try {
          return function(UU, jU) {
            let [eU, nU, FU] = jU;
            const OU = (0, wU.g)(UU.width, UU.height),
              {
                canvas: pU
              } = OU;
            return OU.drawImage(UU, 0, 0), OU.globalCompositeOperation = "multiply", OU.fillStyle = `rgb(${eU}, ${nU}, ${FU})`, OU.fillRect(0, 0, pU.width, pU.height), OU.globalCompositeOperation = "destination-in", OU.drawImage(UU, 0, 0), pU
          }(nU, eU)
        } finally {
          nU.close()
        }
      })).then((UU => {
        ej.get(FU) === pU && nj.delete(FU), UU !== pU.image && (pU.image = UU, vU(!1))
      }), (jU => {
        console.warn(`[bloxd-wasm-client] text icon ${UU} did not load`, jU), ej.get(FU) === pU && (ej.delete(FU), nj.delete(FU), null !== pU.image && vU(!1))
      })), pU.image
    }(0, lU.e)((() => {
      nj.clear();
      for (const [UU, {
          image: jU
        }] of ej) null !== jU && nj.set(UU, jU);
      ej.clear(), vU(!1)
    }));
    const Oj = new Set(nU.c),
      pj = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function Kj() {
      (0, XU.g)().catch((() => {}))
    }

    function Tj(UU) {
      return Oj.has(UU) ? Fj(`icon:${UU}`, (async () => {
        var jU, eU;
        return null !== (jU = null === (eU = (0, lU.j)()) || void 0 === eU ? void 0 : eU.textureUrl(UU)) && void 0 !== jU ? jU : (await (0, XU.e)()).ingameIconUrl(UU)
      })) : null
    }
    let wj = "unasked";
    const qj = {
      get canSeeRealPlayerNames() {
        return qU.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return qU.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return mU
      },
      shownPlayerName: UU => (0, uU.d)(UU, CU.hiddenNames),
      translate: (UU, jU) => {
        const eU = "object" === typeof jU && null !== jU ? jU : void 0;
        return CU.translate(UU, (0, uU.f)(eU, CU.hiddenNames))
      },
      keyBindingText: UU => CU.keyBindingText(UU),
      socialBadge: UU => CU.socialBadge(UU, CU.hiddenNames),
      iconImage: function(UU) {
        if (Oj.has(UU)) return Tj(UU);
        if ("unasked" === wj && (wj = "loading", (0, KU.e)().then((() => {
            wj = "in", vU(!1)
          }), (UU => {
            wj = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", UU)
          }))), "in" !== wj) return null;
        const jU = (0, pU.d)(UU),
          eU = void 0 === jU ? void 0 : (0, OU.itemTypeNameOf)(jU);
        if ("Gun" === eU) return null;
        const nU = (0, KU.b)(UU),
          TU = void 0 !== eU && pj.has(eU);
        if (TU && void 0 === nU) return null;
        const wU = void 0 !== jU && "GrayscaleArmour" === (0, OU.itemTypeOf)(jU) || Object.hasOwn(FU.d, UU),
          qU = null !== nU && void 0 !== nU ? nU : UU;
        return Fj(TU ? `block:${qU}` : `item:${qU}`, (async () => {
          var UU, jU;
          const eU = (0, lU.j)(),
            nU = await (0, XU.g)();
          return null !== (UU = null !== (jU = null === eU || void 0 === eU ? void 0 : eU.textureUrl(qU)) && void 0 !== jU ? jU : nU.itemSpriteUrl(qU)) && void 0 !== UU ? UU : TU ? null : nU.notFoundUrl()
        }), wU ? (0, FU.e)(UU) : void 0)
      },
      effectImage: Tj,
      rankIcon: function(UU) {
        const jU = VU.get(UU);
        if (jU) return jU;
        const eU = (0, GU.o)(UU);
        return eU ? (VU.set(UU, eU), eU) : ((0, GU.h)() ? iU.has(UU) || (iU.add(UU), console.warn(`[bloxd-wasm-client] unknown rank icon "${UU}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : yU = !0, null)
      },
      isItemName: UU => void 0 !== (0, pU.d)(UU),
      glyphsShown: UU => {
        PU.loadFor(UU)
      },
      boardDrawn: (UU, jU) => {
        ! function(UU, jU, eU) {
          for (const nU of LU) eU.drawsWithout(nU, UU) && SU.add(nU);
          !jU || NU || cU.has(UU) || (cU.add(UU), cU.size > 64 && (cU.clear(), NU = !0))
        }(UU, jU, PU)
      }
    }
  },
  41764: (UU, jU, eU) => {
    function nU() {
      return eU(41773)
    }

    function FU() {
      return eU(41780)
    }

    function OU(UU) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(UU)
    }
    eU.d(jU, {
      d: () => OU,
      e: () => nU,
      f: () => FU
    })
  },
  9933: (UU, jU, eU) => {
    function nU(UU) {
      let jU = OU[UU];
      const eU = UU.split(" ");
      if (eU.splice(eU.length - 2, 2), eU.length > 0) {
        const UU = eU.join(" "),
          nU = FU[UU];
        nU && (jU = nU)
      }
      return jU
    }
    eU.d(jU, {
      d: () => OU,
      e: () => nU
    });
    const FU = {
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
      OU = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41697: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      e: () => WU,
      i: () => JU,
      j: () => uU
    });
    var nU = eU(39538);
    const FU = !1,
      OU = 12e3,
      pU = 101,
      KU = nU.d,
      TU = (() => {
        const UU = (OU / 1e3) ** (1 / (pU - 2)),
          jU = 1e3 / KU,
          eU = [0, 0];
        for (let nU = 2; nU <= pU; nU++) eU.push(eU[nU - 1] + Math.round(jU * UU ** (nU - 2)) * KU);
        return eU
      })();

    function wU(UU) {
      return UU < pU ? TU[UU + 1] - TU[UU] : OU
    }

    function qU(UU) {
      return UU <= pU ? TU[Math.max(UU, 1)] : TU[pU] + (UU - pU) * OU
    }

    function uU(UU) {
      let jU;
      if (UU >= TU[pU]) jU = pU + Math.floor((UU - TU[pU]) / OU);
      else
        for (jU = 1; TU[jU + 1] <= UU;) jU++;
      return {
        level: jU,
        xpIntoLevel: UU - qU(jU),
        xpForNextLevel: wU(jU)
      }
    }
    const AU = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      lU = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function JU(UU) {
      return lU[function(UU) {
        var jU;
        return (null !== (jU = AU.findLast((jU => {
          let [, eU] = jU;
          return UU >= eU
        }))) && void 0 !== jU ? jU : AU[0])[0]
      }(UU)]
    }
    const WU = "trophy"
  },
  9931: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      e: () => FU
    });
    const nU = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      FU = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wifi", "wrench", "x", "xmark"]
  },
  39538: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU
    });
    const nU = 10
  },
  8010: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU
    });
    const nU = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  41773: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41780: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);