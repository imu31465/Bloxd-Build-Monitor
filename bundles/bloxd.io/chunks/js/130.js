export const id = 130;
export const ids = [130, 298, 316];
export const modules = {
  41769: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      i: () => EI
    });
    var pI = iI(6337);
    let rI = null,
      mI = null;

    function EI() {
      return mI ??= iI.e(311).then((() => iI(41596))).then((II => {
        let {
          ITEM_SPRITES: JI,
          ITEM_SPRITES_WITHOUT_FILE: iI,
          ITEM_FILES_WITHOUT_SPRITE: mI
        } = II;
        rI = function(II, JI, iI) {
          const rI = new Set,
            mI = (0, pI.u)(JI);
          let EI = 0;
          for (const [pI, gI] of II.entries()) pI === mI[EI] ? EI++ : rI.add(gI);
          if ("" !== iI)
            for (const gI of iI.split(pI.r)) rI.add(gI);
          return rI
        }(JI.split(pI.r), iI, mI)
      }), (II => {
        throw mI = null, II
      })), mI
    }

    function gI(II) {
      var JI, iI;
      return null !== (JI = null === (iI = rI) || void 0 === iI ? void 0 : iI.has(II)) && void 0 !== JI && JI
    }
  },
  41669: (II, JI, iI) => {
    iI.d(JI, {
      d: () => KI,
      f: () => FI,
      g: () => NI,
      h: () => AI
    });
    var pI = iI(41673),
      rI = iI(10254),
      mI = iI(10335),
      EI = iI(41677),
      gI = iI(41681),
      wI = iI(41690),
      MI = iI(10689),
      uI = iI(10803),
      xI = iI(41693),
      kI = iI(11008),
      eI = iI(10089),
      PI = iI(11270),
      DI = iI(41696),
      LI = iI(41705),
      XI = iI(11308),
      HI = iI(41713),
      qI = iI(41722),
      hI = iI(468);
    const ZI = {
        redTeam: mI.h,
        blueTeam: LI.e,
        greenTeam: qI.c,
        yellowTeam: XI.h,
        cyanTeam: wI.f,
        whiteTeam: eI.faPlus,
        pinkTeam: uI.e,
        grayTeam: xI.d,
        blackTeam: DI.f,
        orangeTeam: HI.f,
        lilacTeam: EI.g,
        purpleTeam: kI.c,
        magentaTeam: gI.g,
        brownTeam: pI.f,
        limeTeam: rI.faBolt,
        lightGrayTeam: MI.f,
        lightBlueTeam: PI.e
      },
      KI = Object.fromEntries(Object.values(ZI).map((II => [yI(II), II])));

    function yI(II) {
      return `team-${II.iconName}`
    }
    const cI = new Map;
    for (const [VI, bI] of Object.entries(ZI)) {
      const II = yI(bI),
        JI = hI.D[VI];
      JI && cI.set(JI.toLowerCase(), {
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
    let nI = !1;
    const CI = new Set;

    function FI(II) {
      if (II !== nI) {
        nI = II;
        for (const II of CI) II()
      }
    }

    function NI(II) {
      var JI;
      return "string" === typeof II && nI && null !== (JI = cI.get(II.toLowerCase())) && void 0 !== JI ? JI : null
    }

    function AI(II) {
      return CI.add(II), () => {
        CI.delete(II)
      }
    }
  },
  41658: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI,
      h: () => wI,
      l: () => xI,
      p: () => uI,
      t: () => kI
    });
    var pI = iI(11396);
    var rI = iI(41661),
      mI = iI(1923);

    function EI(II) {
      const [JI, iI, , , pI] = II.icon;
      return {
        width: JI,
        height: iI,
        path: "string" === typeof pI ? pI : pI.join(" ")
      }
    }
    const gI = new Map([
      ["trophy", EI(pI.h)]
    ]);

    function wI(II) {
      var JI;
      return null !== (JI = gI.get(II)) && void 0 !== JI ? JI : null
    }
    const MI = new Set(["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"].filter((II => II !== rI.c)));

    function uI(II, JI) {
      return MI.has(II) && !JI(II)
    }

    function xI() {
      return void 0 !== (0, mI.i)("brands") && void 0 !== (0, mI.i)("solid")
    }

    function kI(II) {
      const JI = (0, mI.f)(II, (0, mI.l)(II));
      return JI ? EI(JI) : null
    }
  },
  41741: (II, JI, iI) => {
    iI.d(JI, {
      e: () => uI,
      f: () => wI,
      j: () => gI,
      n: () => MI
    });
    var pI = iI(2692);
    let rI = null,
      mI = 0;
    const EI = new Set;

    function gI() {
      return rI
    }

    function wI() {
      return mI
    }

    function MI(II) {
      rI = II, mI++, (0, pI.e)();
      for (const JI of EI) JI()
    }

    function uI(II) {
      EI.add(II)
    }
  },
  41764: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      d: () => gI
    });
    var pI = iI(41769);
    let rI = null,
      mI = null;

    function EI() {
      return rI ??= iI.e(89).then((() => iI(46280))).catch((II => {
        throw rI = null, II
      })), rI
    }

    function gI() {
      return mI ??= Promise.all([EI(), (0, pI.i)()]).then((II => {
        let [JI] = II;
        return JI
      }), (II => {
        throw mI = null, II
      })), mI
    }
  },
  41664: (II, JI, iI) => {
    iI.d(JI, {
      b: () => nI
    });
    var pI = iI(7895),
      rI = iI(1630),
      mI = iI(756),
      EI = iI(2860),
      gI = iI(2858);
    const wI = "#22283b",
      MI = "#1a1e2d",
      uI = 10,
      xI = 3,
      kI = 3;
    var eI = iI(2748),
      PI = iI(41669),
      DI = iI(41649);
    const LI = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      XI = 64,
      HI = 69;

    function qI(II) {
      return "object" !== typeof II || null === II || Array.isArray(II) ? void 0 : II
    }
    const hI = new Set(pI.e);

    function ZI(II, JI) {
      return "string" === typeof II ? (0, DI.n)(II, JI) : JI
    }

    function KI(II) {
      return ZI(II.width, xI)
    }

    function yI(II, JI) {
      var iI;
      const pI = null !== (iI = II.applyTo) && void 0 !== iI ? iI : "both";
      return "both" === pI || pI === JI
    }

    function cI(II) {
      const JI = KI(II);
      return "glow" === II.style ? JI * kI : Math.ceil(JI / 2) + 1
    }

    function nI(II, JI, iI) {
      var pI, xI;
      const nI = null !== (pI = qI(II.info)) && void 0 !== pI ? pI : {},
        CI = "string" === typeof II.name ? II.name : "",
        FI = nI.subtitle;
      if (Array.isArray(nI.content) && 0 === nI.content.length && !(Array.isArray(FI) && FI.length > 0)) return null;
      const NI = "number" === typeof II.hideNameSeed ? II.hideNameSeed : null,
        AI = "" === CI || !0 === II.mesh ? CI : (0, rI.e)(CI, !iI.canSeeRealPlayerNames, NI);
      if (!AI && !nI.content) return null;
      const VI = "string" === typeof II.colour ? II.colour : "default",
        bI = Object.hasOwn(mI.v, VI) ? mI.v[VI] : void 0,
        WI = nI.content ? (0, DI.e)(nI.content, DI.b.DEFAULT_FONT_SIZE, iI, bI) : [{
          kind: "text",
          text: AI,
          size: DI.b.DEFAULT_FONT_SIZE,
          colour: bI
        }],
        GI = [],
        jI = "boolean" === typeof II.player ? II.player : Array.isArray(II.ranks),
        oI = jI ? (0, PI.g)(nI.backgroundColor) : null;
      oI && GI.push({
        kind: "rank",
        rank: oI
      });
      for (const rI of Array.isArray(II.ranks) ? II.ranks : []) {
        const II = (0, DI.o)(rI);
        null !== II && void 0 !== II && II.nameTag && II.visible && GI.push({
          kind: "rank",
          rank: II
        })
      }
      GI.push(...WI);
      const fI = jI && "" !== CI ? iI.socialBadge(CI) : null;
      null !== fI && GI.push({
        kind: "rank",
        rank: eI.k[fI]
      }), "number" === typeof II.Ru && GI.push({
        kind: "text",
        text: ` ${II.Ru}m`,
        size: DI.b.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const sI = FI ? (0, DI.e)(FI, DI.b.DEFAULT_SUBTITLE_FONT_SIZE, iI) : null,
        tI = qI(nI.healthbar),
        SI = qI(nI.border),
        TI = Array.isArray(II.effects) ? II.effects.filter((II => "string" === typeof II && hI.has(II))) : [],
        dI = "number" === typeof II.health ? Math.max(0, Math.min(1, II.health)) : null,
        aI = (0, DI.d)(GI, JI, iI),
        OI = (0, DI.d)(null !== sI && void 0 !== sI ? sI : [], JI, iI),
        YI = {
          width: DI.b.EFFECT_ICON_SIZE * TI.length,
          height: TI.length > 0 ? DI.b.EFFECT_ICON_SIZE : 0
        },
        RI = SI && yI(SI, "nametag") ? cI(SI) : 0,
        QI = ZI(null === tI || void 0 === tI ? void 0 : tI.height, uI),
        UI = SI && yI(SI, "healthbar") ? cI(SI) : 0,
        lI = "never" === (null !== (xI = null === tI || void 0 === tI ? void 0 : tI.display) && void 0 !== xI ? xI : "onDamage") ? 0 : QI + UI,
        vI = Math.max(YI.height, RI),
        zI = Math.max(DI.b.VERTICAL_PADDING, lI, RI);
      let BI = Math.max(aI.width, OI.width, YI.width);
      if (SI) {
        const II = cI(SI) + DI.b.HORIZONTAL_PADDING / 2;
        BI = Math.max(BI, Math.max(aI.width, OI.width) + DI.b.HORIZONTAL_PADDING + 2 * II)
      }
      const IJ = aI.height + OI.height + vI + zI,
        JJ = aI.width + DI.b.HORIZONTAL_PADDING,
        iJ = OI.width + DI.b.HORIZONTAL_PADDING,
        pJ = Math.max(JJ, iJ),
        rJ = (BI - pJ) / 2,
        mJ = Math.max(YI.height, RI);
      return {
        width: BI,
        height: IJ,
        draw: II => {
          const JI = [],
            pI = {
              x: rJ,
              y: mJ,
              width: pJ,
              height: aI.height
            };
          if ((0, gI.y)(II, nI.backgroundColor, pI, wI), (0, DI.l)(GI, (BI - JJ) / 2 + DI.b.HORIZONTAL_PADDING / 2, mJ, aI.height, II, iI, JI), sI) {
            const pI = mJ + aI.height,
              rI = {
                x: rJ,
                y: pI,
                width: pJ,
                height: OI.height
              };
            (0, gI.y)(II, nI.subtitleBackgroundColor, rI, MI), (0, DI.l)(sI, (BI - iJ) / 2 + DI.b.HORIZONTAL_PADDING / 2, pI, OI.height, II, iI, JI)
          }
          let rI = null;
          if (null !== dI) {
            const JI = IJ - QI - UI;
            null !== tI && void 0 !== tI && tI.backgroundColour && (II.fillStyle = tI.backgroundColour, II.fillRect(rJ, JI, pJ, QI)), II.fillStyle = function(II, JI) {
              const iI = null === II || void 0 === II ? void 0 : II.foregroundColour;
              if ("string" === typeof iI) return iI;
              const pI = [...Array.isArray(iI) && iI.length > 0 ? iI : LI].sort(((II, JI) => II.healthFraction - JI.healthFraction)),
                rI = pI.find((II => JI <= II.healthFraction));
              return (null !== rI && void 0 !== rI ? rI : pI[pI.length - 1]).colour
            }(tI, dI), II.fillRect(rJ, JI, Math.round(pJ * dI), QI), rI = {
              x: rJ,
              y: JI,
              width: pJ,
              height: QI
            }
          }
          if (SI) {
            const JI = [];
            yI(SI, "nametag") && JI.push({
              x: rJ,
              y: mJ,
              width: pJ,
              height: aI.height + (sI ? OI.height : 0)
            }), rI && yI(SI, "healthbar") && JI.push(rI), JI.length > 0 && function(II, JI, iI) {
              const pI = KI(JI),
                rI = pI / 2,
                mI = II => II.width > 0 && II.height > 0,
                wI = iI.map((II => ({
                  x: II.x + rI,
                  y: II.y + rI,
                  width: II.width - pI,
                  height: II.height - pI
                }))).filter(mI);
              if (0 === wI.length) return;
              const MI = JI => {
                const iI = JI.filter(mI);
                if (0 !== iI.length) {
                  II.beginPath();
                  for (const JI of iI) II.rect(JI.x, JI.y, JI.width, JI.height);
                  II.stroke()
                }
              };
              if (II.save(), (0, gI.E)(II, "strokeStyle", (0, gI.n)(II, JI.colour, (0, gI.g)(wI), "black"), "black"), II.lineWidth = pI, II.lineJoin = "round", "glow" === JI.style) {
                var uI;
                (0, gI.E)(II, "shadowColor", null !== (uI = (0, EI.c)(JI.colour)) && void 0 !== uI ? uI : "black", "black"), II.shadowBlur = pI * kI, MI(wI), MI(wI)
              } else if ("double" === JI.style) {
                MI(wI);
                const II = pI + 2;
                MI(wI.map((JI => ({
                  x: JI.x + II,
                  y: JI.y + II,
                  width: JI.width - 2 * II,
                  height: JI.height - 2 * II
                }))))
              } else MI(wI);
              II.restore()
            }(II, SI, JI)
          }(0, DI.g)(JI, II);
          for (let mI = 0; mI < TI.length; mI++) {
            const JI = iI.effectImage(TI[mI]);
            JI && (II.imageSmoothingEnabled = !1, II.drawImage(JI, 5 + HI * mI, 5, XI, XI))
          }
        }
      }
    }
  },
  41649: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI,
      d: () => ZI,
      e: () => LI,
      g: () => cI,
      h: () => yI,
      l: () => KI,
      n: () => kI,
      o: () => PI
    });
    var pI = iI(756),
      rI = iI(453),
      mI = iI(2858),
      EI = iI(2849),
      gI = iI(41658);
    const wI = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      MI = 41;

    function uI(II) {
      return (0, mI.r)(II.size, II.face)
    }

    function xI(II) {
      return "object" === typeof II && null !== II
    }

    function kI(II, JI) {
      const iI = "number" === typeof II ? II : "string" === typeof II ? Number(II.replace("px", "")) : NaN;
      return Number.isFinite(iI) && iI > 0 ? iI : JI
    }

    function eI(II) {
      return xI(II) ? II : void 0
    }

    function PI(II) {
      const JI = "number" === typeof II ? pI.x[II] : II;
      return "string" === typeof JI && Object.hasOwn(pI.l, JI) ? pI.l[JI] : void 0
    }

    function DI(II, JI) {
      return "string" === typeof II ? II : xI(II) ? "string" === typeof II.translationKey ? JI.translate(II.translationKey, II.params).map((II => "string" === typeof II ? II : II.icon)).join("") : "string" === typeof II.entityName ? JI.shownPlayerName(II.entityName) : "" : void 0 === II || null === II ? "" : String(II)
    }

    function LI(II, JI, iI, pI) {
      if (!Array.isArray(II)) return [];
      const EI = [];
      for (const XI of II) {
        var gI, MI, uI, PI, LI;
        if (xI(XI) && "chatTag" in XI) {
          EI.push({
            kind: "rank",
            rank: XI
          });
          continue
        }
        if (xI(XI) && "icon" in XI && !("mainRGB" in XI)) {
          const II = eI(XI.style);
          EI.push({
            kind: "icon",
            icon: String(XI.icon),
            size: kI(null === II || void 0 === II ? void 0 : II.fontSize, wI.DEFAULT_FONT_SIZE),
            colour: (0, rI.Dc)(II),
            opacity: (0, mI.j)(null === II || void 0 === II ? void 0 : II.opacity)
          });
          continue
        }
        if (xI(XI) && (0, rI.Rb)(XI)) {
          const II = XI;
          EI.push({
            kind: "bar",
            bar: II,
            ...(0, mI.B)(II, JI)
          });
          continue
        }
        let II, HI;
        xI(XI) && (0, rI.Nb)(XI) ? (II = iI.keyBindingText(String(XI.action)), HI = eI(XI.style)) : xI(XI) && "str" in XI ? (II = XI.str, HI = eI(XI.style)) : (II = XI, HI = xI(XI) && "entityName" in XI ? {
          color: (0, rI.Dc)(eI(XI.style))
        } : void 0);
        const qI = kI(null === (gI = HI) || void 0 === gI ? void 0 : gI.fontSize, JI),
          hI = null !== (MI = (0, rI.Dc)(HI)) && void 0 !== MI ? MI : pI,
          ZI = {
            fontWeight: null === (uI = HI) || void 0 === uI ? void 0 : uI.fontWeight,
            fontStyle: null === (PI = HI) || void 0 === PI ? void 0 : PI.fontStyle
          },
          KI = (0, mI.j)(null === (LI = HI) || void 0 === LI ? void 0 : LI.opacity);
        if (xI(II) && "string" === typeof II.translationKey) {
          const JI = iI.translate(II.translationKey, II.params);
          if (JI.some((II => "string" !== typeof II))) {
            for (const II of JI) EI.push("string" === typeof II ? {
              kind: "text",
              text: II,
              size: qI,
              colour: hI,
              face: ZI,
              opacity: KI
            } : {
              kind: "icon",
              icon: II.icon,
              size: qI,
              opacity: KI
            });
            continue
          }
        }
        EI.push({
          kind: "text",
          text: DI(II, iI),
          size: qI,
          colour: hI,
          face: ZI,
          opacity: KI
        })
      }
      return EI
    }

    function XI(II) {
      return void 0 !== II && "rank" !== II.kind
    }

    function HI(II, JI) {
      const iI = XI(II),
        pI = XI(JI);
      return void 0 === II && !pI || !iI && void 0 === JI ? 0 : iI !== pI ? .5 * wI.HORIZONTAL_PADDING : 0
    }

    function qI(II) {
      return "bar" === II.kind ? II.height : "rank" === II.kind ? wI.DEFAULT_FONT_SIZE : II.size
    }

    function hI(II, JI, iI) {
      return "icon" === II.kind ? II.size : "bar" === II.kind ? II.width : "rank" === II.kind ? II.rank.icon === pI.p ? EI.b + wI.HORIZONTAL_PADDING : function(II, JI) {
        const iI = JI.rankIcon(II.rank.icon);
        return iI ? MI * (iI.width / iI.height) : MI
      }(II, iI) + wI.HORIZONTAL_PADDING : (iI.glyphsShown(II.text), JI.font = uI(II), JI.measureText(II.text).width)
    }

    function ZI(II, JI, iI) {
      if (0 === II.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let pI = 0;
      for (const EI of II) pI = Math.max(pI, qI(EI));
      const rI = [];
      let mI = HI(void 0, II[0]);
      for (let EI = 0; EI < II.length; EI++) {
        const pI = mI;
        mI += hI(II[EI], JI, iI), mI += HI(II[EI], II[EI + 1]), rI.push({
          x: pI,
          width: mI - pI
        })
      }
      return {
        width: mI,
        height: pI + wI.VERTICAL_PADDING,
        sizes: rI
      }
    }

    function KI(II, JI, iI, pI, rI, mI, EI) {
      JI += HI(void 0, II[0]);
      for (let gI = 0; gI < II.length; gI++) {
        const wI = yI(II[gI], JI, iI, pI, rI, mI, EI);
        JI += 0 === wI ? 0 : wI + HI(II[gI], II[gI + 1])
      }
    }

    function yI(II, JI, iI, rI, xI, kI, eI, PI) {
      var DI;
      if ("icon" === II.kind) {
        var LI;
        const pI = iI + wI.VERTICAL_PADDING / 2,
          rI = null !== (LI = II.opacity) && void 0 !== LI ? LI : 1,
          mI = (0, gI.h)(II.icon);
        var XI;
        if (mI) return nI(mI, JI, pI, II.size, null !== (XI = II.colour) && void 0 !== XI ? XI : "white", rI, xI), II.size;
        if ((0, gI.p)(II.icon, kI.isItemName)) {
          const iI = kI.rankIcon(II.icon);
          var HI;
          if (iI) nI(iI, JI, pI, II.size, null !== (HI = II.colour) && void 0 !== HI ? HI : "white", rI, xI);
          return II.size
        }
        const EI = kI.iconImage(II.icon);
        return EI && eI.push({
          image: EI,
          x: JI,
          y: pI,
          size: II.size,
          opacity: rI
        }), II.size
      }
      if ("bar" === II.kind) return (0, mI.u)(xI, II.bar, {
        x: JI,
        y: iI + (rI - II.height) / 2,
        width: II.width,
        height: II.height
      }), II.width;
      if ("rank" === II.kind) {
        const mI = null !== PI && void 0 !== PI ? PI : hI(II, xI, kI);
        return function(II, JI, iI, rI, mI, gI, wI) {
          var uI, xI;
          const {
            rank: kI
          } = II;
          if (kI.icon === pI.p) return void(0, EI.f)(gI, JI, iI, rI, mI, ((II, JI, iI, pI, rI, mI) => {
            CI(gI, II, JI, iI, pI, rI, mI)
          }));
          gI.fillStyle = kI.mainRGB, gI.fillRect(JI, iI, rI, mI);
          const eI = wI.rankIcon(kI.icon);
          if (!eI) return;
          const PI = MI / eI.height,
            DI = JI + (rI - eI.width * PI) / 2,
            LI = iI + (mI - MI) / 2;
          CI(gI, new Path2D(eI.path), DI, LI, PI, (null === (uI = kI.nameTag) || void 0 === uI ? void 0 : uI.iconRGB) || "white", (null === (xI = kI.nameTag) || void 0 === xI ? void 0 : xI.iconShadowRGB) || "black")
        }(II, JI, iI, mI, rI, xI, kI), mI
      }
      if (0 === II.text.length) return 0;
      const qI = uI(II);
      xI.font = qI;
      const ZI = null !== PI && void 0 !== PI ? PI : xI.measureText(II.text).width;
      return (0, mI.I)(xI, null !== (DI = II.opacity) && void 0 !== DI ? DI : 1, (() => {
        var pI;
        ! function(II, JI, iI, pI, rI, mI) {
          const EI = wI.TEXT_SHADOW_WIDTH;
          mI.font = pI, mI.fillStyle = "black";
          for (const gI of [-1, 1])
            for (const pI of [-1, 1]) mI.fillText(II, JI + EI * gI, iI + EI * pI);
          mI.fillStyle = rI, mI.fillText(II, JI, iI)
        }(II.text, JI, iI + rI - wI.VERTICAL_PADDING + 5, qI, null !== (pI = II.colour) && void 0 !== pI ? pI : "white", xI)
      })), ZI
    }

    function cI(II, JI) {
      for (const {
          image: iI,
          x: pI,
          y: rI,
          size: EI,
          opacity: gI
        }
        of II) JI.imageSmoothingEnabled = !1, (0, mI.I)(JI, gI, (() => {
        JI.drawImage(iI, pI, rI, EI, EI)
      }))
    }

    function nI(II, JI, iI, pI, rI, EI, gI) {
      const wI = pI / Math.max(II.width, II.height);
      (0, mI.I)(gI, EI, (() => {
        CI(gI, new Path2D(II.path), JI + (pI - II.width * wI) / 2, iI + (pI - II.height * wI) / 2, wI, rI, "black")
      }))
    }

    function CI(II, JI, iI, pI, rI, mI, EI) {
      const gI = wI.TEXT_SHADOW_WIDTH;
      for (const wI of [-1, 1])
        for (const mI of [-1, 1]) FI(II, JI, iI + gI * wI, pI + gI * mI, rI, EI);
      FI(II, JI, iI, pI, rI, mI)
    }

    function FI(II, JI, iI, pI, rI, mI) {
      II.save(), II.translate(iI, pI), II.scale(rI, rI), II.fillStyle = mI, II.fill(JI), II.restore()
    }
  },
  41732: (II, JI, iI) => {
    iI.d(JI, {
      c: () => JJ,
      g: () => gJ,
      h: () => lI,
      l: () => zI,
      p: () => BI,
      q: () => IJ,
      s: () => uJ,
      w: () => vI,
      x: () => QI
    });
    var pI = iI(7895),
      rI = iI(41777),
      mI = iI(39084),
      EI = iI(6334),
      gI = iI(6327),
      wI = iI(1923),
      MI = iI(41645),
      uI = iI(114),
      xI = iI(1622),
      kI = iI(41669),
      eI = iI(41741),
      PI = iI(468),
      DI = iI(41748);
    const LI = "Jetbrains Mono",
      XI = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      HI = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function qI(II) {
      return II.split(",").map((II => {
        const [JI, iI = JI] = II.slice(2).split("-");
        return [parseInt(JI, 16), parseInt(iI, 16)]
      }))
    }
    const hI = {
        latin: qI(XI),
        rest: qI(HI)
      },
      ZI = new RegExp(`[${hI.rest.map((II=>{let[JI,iI]=II;return`\\u{${JI.toString(16)}}-\\u{${iI.toString(16)}}`})).join("")}]`, "u");

    function KI(II) {
      return JI => {
        console.warn(`[bloxd-wasm-client] the text font's ${II} file did not load`, JI)
      }
    }
    const yI = ["latin", "rest"];
    const cI = new Set,
      nI = new Set;
    let CI = !1;
    var FI = iI(41764),
      NI = iI(11681),
      AI = iI(11095),
      VI = iI(11287),
      bI = iI(11408),
      WI = iI(11520),
      GI = iI(11542),
      jI = iI(11557),
      oI = iI(41658);
    const fI = {
        youtube: NI.d,
        "person-military-pointing": AI.c,
        sparkle: VI.d,
        user: bI.d,
        wifi: WI.faWifi,
        wrench: GI.g,
        zap: jI.e,
        ...kI.d
      },
      sI = new Map(Object.entries(fI).map((II => {
        let [JI, iI] = II;
        return [JI, (0, oI.e)(iI)]
      })));
    let tI = !1;
    const SI = new Set;
    const TI = 397,
      dI = 1,
      aI = {
        translate: II => [II],
        keyBindingText: II => II,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let OI = null,
      YI = 0,
      RI = "none";

    function QI() {
      return YI
    }
    const UI = new Set;

    function lI(II) {
      return UI.add(II), () => {
        UI.delete(II)
      }
    }

    function vI() {
      YI++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (cI.clear(), nI.clear(), CI = !1, RI = "all") : "none" === RI && (RI = "notBoards");
      for (const II of UI) II()
    }(0, kI.h)((() => {
      vI(!1)
    })), (0, wI.u)((() => {
      (function() {
        const II = tI;
        return tI = !1, II
      })() && vI(!1)
    }));
    const zI = new class {
      constructor(II) {
        this.loaded = II, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(LI, `url(${(0,DI.h)()}) format("woff2")`, {
            unicodeRange: XI
          }).load().then((II => {
            document.fonts.add(II), this.land("latin")
          }), KI("Latin"));
          const II = new FontFace(LI, `url(${(0,DI.j)()}) format("woff2")`, {
            unicodeRange: HI,
            display: "swap"
          });
          document.fonts.add(II), II.loaded.then((() => {
            this.land("rest")
          }), KI("rest")), this.rest = II, this.restWanted && II.load()
        }
        return this.latin
      }
      land(II) {
        this.landed.add(II), this.loaded(II)
      }
      drawsWithout(II, JI) {
        return !this.landed.has(II) && ("latin" === II || ZI.test(JI) || JI.includes("\\u"))
      }
      loadRest() {
        var II;
        this.restWanted || (this.restWanted = !0, null === (II = this.rest) || void 0 === II || II.load())
      }
      async untilLoadedFor(II) {
        await this.load(), this.loadFor(II), await document.fonts.load(`16px '${LI}'`, II).catch((JI => {
          console.warn("[bloxd-wasm-client] the text font did not load for", II, JI)
        }))
      }
      loadFor(II) {
        !this.restWanted && ZI.test(II) && this.loadRest()
      }
    }((II => {
      vI(function(II) {
        return cI.has(II)
      }(II))
    }));

    function BI(II) {
      Object.assign(aI, II), aI.loadsFontRest && zI.loadRest(), vI(!1)
    }

    function IJ(II) {
      if (II === OI) return;
      const JI = OI;
      OI = II,
        function(II) {
          if (CI) return !0;
          const JI = II.flatMap((II => null === II ? [] : [(0, PI.zc)(II)]));
          for (const iI of nI)
            for (const II of JI)
              if (iI.includes(II)) return !0;
          return !1
        }([JI, II]) && vI()
    }

    function JJ(II) {
      if ("none" === RI || null === II) return;
      II(TI, "all" === RI ? 0 : dI, new Uint8Array(0)) && (RI = "none")
    }
    const iJ = new Map,
      pJ = new Map;

    function rJ(II, JI, iI) {
      var pI;
      const rI = iI ? `${II}#${iI.join(",")}` : II,
        mI = iJ.get(rI);
      if (mI) return mI.image;
      const EI = {
        image: null !== (pI = pJ.get(rI)) && void 0 !== pI ? pI : null
      };
      return iJ.set(rI, EI), JI().then((async II => {
        if (null === II) return null;
        const JI = new Image;
        JI.crossOrigin = "anonymous", JI.src = II, await JI.decode();
        const pI = await createImageBitmap(JI);
        if (!iI) return pI;
        try {
          return function(II, JI) {
            let [iI, pI, rI] = JI;
            const mI = (0, MI.g)(II.width, II.height),
              {
                canvas: EI
              } = mI;
            return mI.drawImage(II, 0, 0), mI.globalCompositeOperation = "multiply", mI.fillStyle = `rgb(${iI}, ${pI}, ${rI})`, mI.fillRect(0, 0, EI.width, EI.height), mI.globalCompositeOperation = "destination-in", mI.drawImage(II, 0, 0), EI
          }(pI, iI)
        } finally {
          pI.close()
        }
      })).then((II => {
        iJ.get(rI) === EI && pJ.delete(rI), II !== EI.image && (EI.image = II, vI(!1))
      }), (JI => {
        console.warn(`[bloxd-wasm-client] text icon ${II} did not load`, JI), iJ.get(rI) === EI && (iJ.delete(rI), pJ.delete(rI), null !== EI.image && vI(!1))
      })), EI.image
    }(0, eI.e)((() => {
      pJ.clear();
      for (const [II, {
          image: JI
        }] of iJ) null !== JI && pJ.set(II, JI);
      iJ.clear(), vI(!1)
    }));
    const mJ = new Set(pI.e),
      EJ = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function gJ() {
      (0, FI.d)().catch((() => {}))
    }

    function wJ(II) {
      return mJ.has(II) ? rJ(`icon:${II}`, (async () => {
        var JI, iI;
        return null !== (JI = null === (iI = (0, eI.j)()) || void 0 === iI ? void 0 : iI.textureUrl(II)) && void 0 !== JI ? JI : (await (0, FI.c)()).ingameIconUrl(II)
      })) : null
    }
    let MJ = "unasked";
    const uJ = {
      get canSeeRealPlayerNames() {
        return uI.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return uI.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return OI
      },
      shownPlayerName: II => (0, xI.d)(II, aI.hiddenNames),
      translate: (II, JI) => {
        const iI = "object" === typeof JI && null !== JI ? JI : void 0;
        return aI.translate(II, (0, xI.g)(iI, aI.hiddenNames))
      },
      keyBindingText: II => aI.keyBindingText(II),
      socialBadge: II => aI.socialBadge(II, aI.hiddenNames),
      iconImage: function(II) {
        if (mJ.has(II)) return wJ(II);
        if ("unasked" === MJ && (MJ = "loading", (0, gI.g)().then((() => {
            MJ = "in", vI(!1)
          }), (II => {
            MJ = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", II)
          }))), "in" !== MJ) return null;
        const JI = (0, EI.e)(II),
          iI = void 0 === JI ? void 0 : (0, mI.itemTypeNameOf)(JI);
        if ("Gun" === iI) return null;
        const pI = (0, gI.e)(II),
          wI = void 0 !== iI && EJ.has(iI);
        if (wI && void 0 === pI) return null;
        const MI = void 0 !== JI && "GrayscaleArmour" === (0, mI.itemTypeOf)(JI) || Object.hasOwn(rI.c, II),
          uI = null !== pI && void 0 !== pI ? pI : II;
        return rJ(wI ? `block:${uI}` : `item:${uI}`, (async () => {
          var II, JI;
          const iI = (0, eI.j)(),
            pI = await (0, FI.d)();
          return null !== (II = null !== (JI = null === iI || void 0 === iI ? void 0 : iI.textureUrl(uI)) && void 0 !== JI ? JI : pI.itemSpriteUrl(uI)) && void 0 !== II ? II : wI ? null : pI.notFoundUrl()
        }), MI ? (0, rI.e)(II) : void 0)
      },
      effectImage: wJ,
      rankIcon: function(II) {
        const JI = sI.get(II);
        if (JI) return JI;
        const iI = (0, oI.t)(II);
        return iI ? (sI.set(II, iI), iI) : ((0, oI.l)() ? SI.has(II) || (SI.add(II), console.warn(`[bloxd-wasm-client] unknown rank icon "${II}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : tI = !0, null)
      },
      isItemName: II => void 0 !== (0, EI.e)(II),
      glyphsShown: II => {
        zI.loadFor(II)
      },
      boardDrawn: (II, JI) => {
        ! function(II, JI, iI) {
          for (const pI of yI) iI.drawsWithout(pI, II) && cI.add(pI);
          !JI || CI || nI.has(II) || (nI.add(II), nI.size > 64 && (nI.clear(), CI = !0))
        }(II, JI, zI)
      }
    }
  },
  41748: (II, JI, iI) => {
    function pI() {
      return iI(41755)
    }

    function rI() {
      return iI(41758)
    }

    function mI(II) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(II)
    }
    iI.d(JI, {
      d: () => mI,
      h: () => pI,
      j: () => rI
    })
  },
  41777: (II, JI, iI) => {
    function pI(II) {
      let JI = mI[II];
      const iI = II.split(" ");
      if (iI.splice(iI.length - 2, 2), iI.length > 0) {
        const II = iI.join(" "),
          pI = rI[II];
        pI && (JI = pI)
      }
      return JI
    }
    iI.d(JI, {
      c: () => mI,
      e: () => pI
    });
    const rI = {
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
      mI = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41661: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI,
      c: () => DI,
      d: () => PI,
      g: () => xI
    });
    var pI = iI(39331);
    const rI = !1,
      mI = 12e3,
      EI = 101,
      gI = pI.d,
      wI = (() => {
        const II = (mI / 1e3) ** (1 / (EI - 2)),
          JI = 1e3 / gI,
          iI = [0, 0];
        for (let pI = 2; pI <= EI; pI++) iI.push(iI[pI - 1] + Math.round(JI * II ** (pI - 2)) * gI);
        return iI
      })();

    function MI(II) {
      return II < EI ? wI[II + 1] - wI[II] : mI
    }

    function uI(II) {
      return II <= EI ? wI[Math.max(II, 1)] : wI[EI] + (II - EI) * mI
    }

    function xI(II) {
      let JI;
      if (II >= wI[EI]) JI = EI + Math.floor((II - wI[EI]) / mI);
      else
        for (JI = 1; wI[JI + 1] <= II;) JI++;
      return {
        level: JI,
        xpIntoLevel: II - uI(JI),
        xpForNextLevel: MI(JI)
      }
    }
    const kI = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      eI = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function PI(II) {
      return eI[function(II) {
        var JI;
        return (null !== (JI = kI.findLast((JI => {
          let [, iI] = JI;
          return II >= iI
        }))) && void 0 !== JI ? JI : kI[0])[0]
      }(II)]
    }
    const DI = "trophy"
  },
  39331: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = 10
  },
  7895: (II, JI, iI) => {
    iI.d(JI, {
      e: () => pI
    });
    const pI = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  41755: (II, JI, iI) => {
    II.exports = iI.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41758: (II, JI, iI) => {
    II.exports = iI.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);