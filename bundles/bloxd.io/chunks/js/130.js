export const id = 130;
export const ids = [130, 298, 316];
export const modules = {
  41283: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      g: () => jw
    });
    var Fw = Uw(6190);
    let Dw = null,
      uw = null;

    function jw() {
      return uw ??= Uw.e(311).then((() => Uw(41131))).then((ww => {
        let {
          ITEM_SPRITES: Pw,
          ITEM_SPRITES_WITHOUT_FILE: Uw,
          ITEM_FILES_WITHOUT_SPRITE: uw
        } = ww;
        Dw = function(ww, Pw, Uw) {
          const Dw = new Set,
            uw = (0, Fw.A)(Pw);
          let jw = 0;
          for (const [Fw, pw] of ww.entries()) Fw === uw[jw] ? jw++ : Dw.add(pw);
          if ("" !== Uw)
            for (const pw of Uw.split(Fw.y)) Dw.add(pw);
          return Dw
        }(Pw.split(Fw.y), Uw, uw)
      }), (ww => {
        throw uw = null, ww
      })), uw
    }

    function pw(ww) {
      var Pw, Uw;
      return null !== (Pw = null === (Uw = Dw) || void 0 === Uw ? void 0 : Uw.has(ww)) && void 0 !== Pw && Pw
    }
  },
  41202: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Aw,
      h: () => Mw,
      j: () => mw,
      n: () => fw
    });
    var Fw = Uw(41208),
      Dw = Uw(9984),
      uw = Uw(10082),
      jw = Uw(41213),
      pw = Uw(41218),
      ow = Uw(41224),
      Lw = Uw(10409),
      Kw = Uw(10531),
      tw = Uw(41228),
      ew = Uw(10757),
      Qw = Uw(9843),
      hw = Uw(11032),
      Ew = Uw(41233),
      Zw = Uw(41235),
      gw = Uw(11063),
      Ww = Uw(41239),
      nw = Uw(41242),
      sw = Uw(472);
    const aw = {
        redTeam: uw.i,
        blueTeam: Zw.g,
        greenTeam: nw.h,
        yellowTeam: gw.d,
        cyanTeam: ow.e,
        whiteTeam: Qw.faPlus,
        pinkTeam: Kw.f,
        grayTeam: tw.e,
        blackTeam: Ew.h,
        orangeTeam: Ww.e,
        lilacTeam: jw.f,
        purpleTeam: ew.e,
        magentaTeam: pw.c,
        brownTeam: Fw.h,
        limeTeam: Dw.faBolt,
        lightGrayTeam: Lw.c,
        lightBlueTeam: hw.f
      },
      Aw = Object.fromEntries(Object.values(aw).map((ww => [lw(ww), ww])));

    function lw(ww) {
      return `team-${ww.iconName}`
    }
    const dw = new Map;
    for (const [Bw, zw] of Object.entries(aw)) {
      const ww = lw(zw),
        Pw = sw.z[Bw];
      Pw && dw.set(Pw.toLowerCase(), {
        icon: ww,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let Hw = !1;
    const qw = new Set;

    function Mw(ww) {
      if (ww !== Hw) {
        Hw = ww;
        for (const ww of qw) ww()
      }
    }

    function mw(ww) {
      var Pw;
      return "string" === typeof ww && Hw && null !== (Pw = dw.get(ww.toLowerCase())) && void 0 !== Pw ? Pw : null
    }

    function fw(ww) {
      return qw.add(ww), () => {
        qw.delete(ww)
      }
    }
  },
  41185: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      c: () => ow,
      d: () => tw,
      g: () => Kw,
      h: () => ew
    });
    var Fw = Uw(11162);
    var Dw = Uw(41190),
      uw = Uw(1866);

    function jw(ww) {
      const [Pw, Uw, , , Fw] = ww.icon;
      return {
        width: Pw,
        height: Uw,
        path: "string" === typeof Fw ? Fw : Fw.join(" ")
      }
    }
    const pw = new Map([
      ["trophy", jw(Fw.e)]
    ]);

    function ow(ww) {
      var Pw;
      return null !== (Pw = pw.get(ww)) && void 0 !== Pw ? Pw : null
    }
    const Lw = new Set(["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"].filter((ww => ww !== Dw.e)));

    function Kw(ww, Pw) {
      return Lw.has(ww) && !Pw(ww)
    }

    function tw() {
      return void 0 !== (0, uw.k)("brands") && void 0 !== (0, uw.k)("solid")
    }

    function ew(ww) {
      const Pw = (0, uw.g)(ww, (0, uw.n)(ww));
      return Pw ? jw(Pw) : null
    }
  },
  41258: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Kw,
      c: () => ow,
      d: () => pw,
      g: () => Lw
    });
    var Fw = Uw(2640);
    let Dw = null,
      uw = 0;
    const jw = new Set;

    function pw() {
      return Dw
    }

    function ow() {
      return uw
    }

    function Lw(ww) {
      Dw = ww, uw++, (0, Fw.c)();
      for (const Pw of jw) Pw()
    }

    function Kw(ww) {
      jw.add(ww)
    }
  },
  41278: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      d: () => pw
    });
    var Fw = Uw(41283);
    let Dw = null,
      uw = null;

    function jw() {
      return Dw ??= Uw.e(89).then((() => Uw(45728))).catch((ww => {
        throw Dw = null, ww
      })), Dw
    }

    function pw() {
      return uw ??= Promise.all([jw(), (0, Fw.g)()]).then((ww => {
        let [Pw] = ww;
        return Pw
      }), (ww => {
        throw uw = null, ww
      })), uw
    }
  },
  41199: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Hw
    });
    var Fw = Uw(7818),
      Dw = Uw(1591),
      uw = Uw(769),
      jw = Uw(2826),
      pw = Uw(2820);
    const ow = "#22283b",
      Lw = "#1a1e2d",
      Kw = 10,
      tw = 3,
      ew = 3;
    var Qw = Uw(2695),
      hw = Uw(41202),
      Ew = Uw(41181);
    const Zw = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      gw = 64,
      Ww = 69;

    function nw(ww) {
      return "object" !== typeof ww || null === ww || Array.isArray(ww) ? void 0 : ww
    }
    const sw = new Set(Fw.e);

    function aw(ww, Pw) {
      return "string" === typeof ww ? (0, Ew.r)(ww, Pw) : Pw
    }

    function Aw(ww) {
      return aw(ww.width, tw)
    }

    function lw(ww, Pw) {
      var Uw;
      const Fw = null !== (Uw = ww.applyTo) && void 0 !== Uw ? Uw : "both";
      return "both" === Fw || Fw === Pw
    }

    function dw(ww) {
      const Pw = Aw(ww);
      return "glow" === ww.style ? Pw * ew : Math.ceil(Pw / 2) + 1
    }

    function Hw(ww, Pw, Uw) {
      var Fw, tw;
      const Hw = null !== (Fw = nw(ww.info)) && void 0 !== Fw ? Fw : {},
        qw = "string" === typeof ww.name ? ww.name : "",
        Mw = Hw.subtitle;
      if (Array.isArray(Hw.content) && 0 === Hw.content.length && !(Array.isArray(Mw) && Mw.length > 0)) return null;
      const mw = "number" === typeof ww.hideNameSeed ? ww.hideNameSeed : null,
        fw = "" === qw || !0 === ww.mesh ? qw : (0, Dw.d)(qw, !Uw.canSeeRealPlayerNames, mw);
      if (!fw && !Hw.content) return null;
      const Bw = "string" === typeof ww.colour ? ww.colour : "default",
        zw = Object.hasOwn(uw.v, Bw) ? uw.v[Bw] : void 0,
        Yw = Hw.content ? (0, Ew.h)(Hw.content, Ew.e.DEFAULT_FONT_SIZE, Uw, zw) : [{
          kind: "text",
          text: fw,
          size: Ew.e.DEFAULT_FONT_SIZE,
          colour: zw
        }],
        Sw = [],
        iw = "boolean" === typeof ww.player ? ww.player : Array.isArray(ww.ranks),
        kw = iw ? (0, hw.j)(Hw.backgroundColor) : null;
      kw && Sw.push({
        kind: "rank",
        rank: kw
      });
      for (const Dw of Array.isArray(ww.ranks) ? ww.ranks : []) {
        const ww = (0, Ew.t)(Dw);
        null !== ww && void 0 !== ww && ww.nameTag && ww.visible && Sw.push({
          kind: "rank",
          rank: ww
        })
      }
      Sw.push(...Yw);
      const xw = iw && "" !== qw ? Uw.socialBadge(qw) : null;
      null !== xw && Sw.push({
        kind: "rank",
        rank: Qw.j[xw]
      }), "number" === typeof ww.rK && Sw.push({
        kind: "text",
        text: ` ${ww.rK}m`,
        size: Ew.e.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const Gw = Mw ? (0, Ew.h)(Mw, Ew.e.DEFAULT_SUBTITLE_FONT_SIZE, Uw) : null,
        vw = nw(Hw.healthbar),
        Cw = nw(Hw.border),
        yw = Array.isArray(ww.effects) ? ww.effects.filter((ww => "string" === typeof ww && sw.has(ww))) : [],
        Rw = "number" === typeof ww.health ? Math.max(0, Math.min(1, ww.health)) : null,
        Ow = (0, Ew.g)(Sw, Pw, Uw),
        Tw = (0, Ew.g)(null !== Gw && void 0 !== Gw ? Gw : [], Pw, Uw),
        Jw = {
          width: Ew.e.EFFECT_ICON_SIZE * yw.length,
          height: yw.length > 0 ? Ew.e.EFFECT_ICON_SIZE : 0
        },
        Vw = Cw && lw(Cw, "nametag") ? dw(Cw) : 0,
        rw = aw(null === vw || void 0 === vw ? void 0 : vw.height, Kw),
        Iw = Cw && lw(Cw, "healthbar") ? dw(Cw) : 0,
        Xw = "never" === (null !== (tw = null === vw || void 0 === vw ? void 0 : vw.display) && void 0 !== tw ? tw : "onDamage") ? 0 : rw + Iw,
        Nw = Math.max(Jw.height, Vw),
        bw = Math.max(Ew.e.VERTICAL_PADDING, Xw, Vw);
      let wP = Math.max(Ow.width, Tw.width, Jw.width);
      if (Cw) {
        const ww = dw(Cw) + Ew.e.HORIZONTAL_PADDING / 2;
        wP = Math.max(wP, Math.max(Ow.width, Tw.width) + Ew.e.HORIZONTAL_PADDING + 2 * ww)
      }
      const PP = Ow.height + Tw.height + Nw + bw,
        UP = Ow.width + Ew.e.HORIZONTAL_PADDING,
        FP = Tw.width + Ew.e.HORIZONTAL_PADDING,
        DP = Math.max(UP, FP),
        uP = (wP - DP) / 2,
        jP = Math.max(Jw.height, Vw);
      return {
        width: wP,
        height: PP,
        draw: ww => {
          const Pw = [],
            Fw = {
              x: uP,
              y: jP,
              width: DP,
              height: Ow.height
            };
          if ((0, pw.w)(ww, Hw.backgroundColor, Fw, ow), (0, Ew.n)(Sw, (wP - UP) / 2 + Ew.e.HORIZONTAL_PADDING / 2, jP, Ow.height, ww, Uw, Pw), Gw) {
            const Fw = jP + Ow.height,
              Dw = {
                x: uP,
                y: Fw,
                width: DP,
                height: Tw.height
              };
            (0, pw.w)(ww, Hw.subtitleBackgroundColor, Dw, Lw), (0, Ew.n)(Gw, (wP - FP) / 2 + Ew.e.HORIZONTAL_PADDING / 2, Fw, Tw.height, ww, Uw, Pw)
          }
          let Dw = null;
          if (null !== Rw) {
            const Pw = PP - rw - Iw;
            null !== vw && void 0 !== vw && vw.backgroundColour && (ww.fillStyle = vw.backgroundColour, ww.fillRect(uP, Pw, DP, rw)), ww.fillStyle = function(ww, Pw) {
              const Uw = null === ww || void 0 === ww ? void 0 : ww.foregroundColour;
              if ("string" === typeof Uw) return Uw;
              const Fw = [...Array.isArray(Uw) && Uw.length > 0 ? Uw : Zw].sort(((ww, Pw) => ww.healthFraction - Pw.healthFraction)),
                Dw = Fw.find((ww => Pw <= ww.healthFraction));
              return (null !== Dw && void 0 !== Dw ? Dw : Fw[Fw.length - 1]).colour
            }(vw, Rw), ww.fillRect(uP, Pw, Math.round(DP * Rw), rw), Dw = {
              x: uP,
              y: Pw,
              width: DP,
              height: rw
            }
          }
          if (Cw) {
            const Pw = [];
            lw(Cw, "nametag") && Pw.push({
              x: uP,
              y: jP,
              width: DP,
              height: Ow.height + (Gw ? Tw.height : 0)
            }), Dw && lw(Cw, "healthbar") && Pw.push(Dw), Pw.length > 0 && function(ww, Pw, Uw) {
              const Fw = Aw(Pw),
                Dw = Fw / 2,
                uw = ww => ww.width > 0 && ww.height > 0,
                ow = Uw.map((ww => ({
                  x: ww.x + Dw,
                  y: ww.y + Dw,
                  width: ww.width - Fw,
                  height: ww.height - Fw
                }))).filter(uw);
              if (0 === ow.length) return;
              const Lw = Pw => {
                const Uw = Pw.filter(uw);
                if (0 !== Uw.length) {
                  ww.beginPath();
                  for (const Pw of Uw) ww.rect(Pw.x, Pw.y, Pw.width, Pw.height);
                  ww.stroke()
                }
              };
              if (ww.save(), (0, pw.E)(ww, "strokeStyle", (0, pw.l)(ww, Pw.colour, (0, pw.f)(ow), "black"), "black"), ww.lineWidth = Fw, ww.lineJoin = "round", "glow" === Pw.style) {
                var Kw;
                (0, pw.E)(ww, "shadowColor", null !== (Kw = (0, jw.h)(Pw.colour)) && void 0 !== Kw ? Kw : "black", "black"), ww.shadowBlur = Fw * ew, Lw(ow), Lw(ow)
              } else if ("double" === Pw.style) {
                Lw(ow);
                const ww = Fw + 2;
                Lw(ow.map((Pw => ({
                  x: Pw.x + ww,
                  y: Pw.y + ww,
                  width: Pw.width - 2 * ww,
                  height: Pw.height - 2 * ww
                }))))
              } else Lw(ow);
              ww.restore()
            }(ww, Cw, Pw)
          }(0, Ew.i)(Pw, ww);
          for (let uw = 0; uw < yw.length; uw++) {
            const Pw = Uw.effectImage(yw[uw]);
            Pw && (ww.imageSmoothingEnabled = !1, ww.drawImage(Pw, 5 + Ww * uw, 5, gw, gw))
          }
        }
      }
    }
  },
  41181: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow,
      g: () => aw,
      h: () => Zw,
      i: () => dw,
      j: () => lw,
      n: () => Aw,
      r: () => ew,
      t: () => hw
    });
    var Fw = Uw(769),
      Dw = Uw(459),
      uw = Uw(2820),
      jw = Uw(2814),
      pw = Uw(41185);
    const ow = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      Lw = 41;

    function Kw(ww) {
      return (0, uw.p)(ww.size, ww.face)
    }

    function tw(ww) {
      return "object" === typeof ww && null !== ww
    }

    function ew(ww, Pw) {
      const Uw = "number" === typeof ww ? ww : "string" === typeof ww ? Number(ww.replace("px", "")) : NaN;
      return Number.isFinite(Uw) && Uw > 0 ? Uw : Pw
    }

    function Qw(ww) {
      return tw(ww) ? ww : void 0
    }

    function hw(ww) {
      const Pw = "number" === typeof ww ? Fw.y[ww] : ww;
      return "string" === typeof Pw && Object.hasOwn(Fw.h, Pw) ? Fw.h[Pw] : void 0
    }

    function Ew(ww, Pw) {
      return "string" === typeof ww ? ww : tw(ww) ? "string" === typeof ww.translationKey ? Pw.translate(ww.translationKey, ww.params).map((ww => "string" === typeof ww ? ww : ww.icon)).join("") : "string" === typeof ww.entityName ? Pw.shownPlayerName(ww.entityName) : "" : void 0 === ww || null === ww ? "" : String(ww)
    }

    function Zw(ww, Pw, Uw, Fw) {
      if (!Array.isArray(ww)) return [];
      const jw = [];
      for (const gw of ww) {
        var pw, Lw, Kw, hw, Zw;
        if (tw(gw) && "chatTag" in gw) {
          jw.push({
            kind: "rank",
            rank: gw
          });
          continue
        }
        if (tw(gw) && "icon" in gw && !("mainRGB" in gw)) {
          const ww = Qw(gw.style);
          jw.push({
            kind: "icon",
            icon: String(gw.icon),
            size: ew(null === ww || void 0 === ww ? void 0 : ww.fontSize, ow.DEFAULT_FONT_SIZE),
            colour: (0, Dw.nc)(ww),
            opacity: (0, uw.j)(null === ww || void 0 === ww ? void 0 : ww.opacity)
          });
          continue
        }
        if (tw(gw) && (0, Dw.Ib)(gw)) {
          const ww = gw;
          jw.push({
            kind: "bar",
            bar: ww,
            ...(0, uw.A)(ww, Pw)
          });
          continue
        }
        let ww, Ww;
        tw(gw) && (0, Dw.Gb)(gw) ? (ww = Uw.keyBindingText(String(gw.action)), Ww = Qw(gw.style)) : tw(gw) && "str" in gw ? (ww = gw.str, Ww = Qw(gw.style)) : (ww = gw, Ww = tw(gw) && "entityName" in gw ? {
          color: (0, Dw.nc)(Qw(gw.style))
        } : void 0);
        const nw = ew(null === (pw = Ww) || void 0 === pw ? void 0 : pw.fontSize, Pw),
          sw = null !== (Lw = (0, Dw.nc)(Ww)) && void 0 !== Lw ? Lw : Fw,
          aw = {
            fontWeight: null === (Kw = Ww) || void 0 === Kw ? void 0 : Kw.fontWeight,
            fontStyle: null === (hw = Ww) || void 0 === hw ? void 0 : hw.fontStyle
          },
          Aw = (0, uw.j)(null === (Zw = Ww) || void 0 === Zw ? void 0 : Zw.opacity);
        if (tw(ww) && "string" === typeof ww.translationKey) {
          const Pw = Uw.translate(ww.translationKey, ww.params);
          if (Pw.some((ww => "string" !== typeof ww))) {
            for (const ww of Pw) jw.push("string" === typeof ww ? {
              kind: "text",
              text: ww,
              size: nw,
              colour: sw,
              face: aw,
              opacity: Aw
            } : {
              kind: "icon",
              icon: ww.icon,
              size: nw,
              opacity: Aw
            });
            continue
          }
        }
        jw.push({
          kind: "text",
          text: Ew(ww, Uw),
          size: nw,
          colour: sw,
          face: aw,
          opacity: Aw
        })
      }
      return jw
    }

    function gw(ww) {
      return void 0 !== ww && "rank" !== ww.kind
    }

    function Ww(ww, Pw) {
      const Uw = gw(ww),
        Fw = gw(Pw);
      return void 0 === ww && !Fw || !Uw && void 0 === Pw ? 0 : Uw !== Fw ? .5 * ow.HORIZONTAL_PADDING : 0
    }

    function nw(ww) {
      return "bar" === ww.kind ? ww.height : "rank" === ww.kind ? ow.DEFAULT_FONT_SIZE : ww.size
    }

    function sw(ww, Pw, Uw) {
      return "icon" === ww.kind ? ww.size : "bar" === ww.kind ? ww.width : "rank" === ww.kind ? ww.rank.icon === Fw.l ? jw.b + ow.HORIZONTAL_PADDING : function(ww, Pw) {
        const Uw = Pw.rankIcon(ww.rank.icon);
        return Uw ? Lw * (Uw.width / Uw.height) : Lw
      }(ww, Uw) + ow.HORIZONTAL_PADDING : (Uw.glyphsShown(ww.text), Pw.font = Kw(ww), Pw.measureText(ww.text).width)
    }

    function aw(ww, Pw, Uw) {
      if (0 === ww.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let Fw = 0;
      for (const jw of ww) Fw = Math.max(Fw, nw(jw));
      const Dw = [];
      let uw = Ww(void 0, ww[0]);
      for (let jw = 0; jw < ww.length; jw++) {
        const Fw = uw;
        uw += sw(ww[jw], Pw, Uw), uw += Ww(ww[jw], ww[jw + 1]), Dw.push({
          x: Fw,
          width: uw - Fw
        })
      }
      return {
        width: uw,
        height: Fw + ow.VERTICAL_PADDING,
        sizes: Dw
      }
    }

    function Aw(ww, Pw, Uw, Fw, Dw, uw, jw) {
      Pw += Ww(void 0, ww[0]);
      for (let pw = 0; pw < ww.length; pw++) {
        const ow = lw(ww[pw], Pw, Uw, Fw, Dw, uw, jw);
        Pw += 0 === ow ? 0 : ow + Ww(ww[pw], ww[pw + 1])
      }
    }

    function lw(ww, Pw, Uw, Dw, tw, ew, Qw, hw) {
      var Ew;
      if ("icon" === ww.kind) {
        var Zw;
        const Fw = Uw + ow.VERTICAL_PADDING / 2,
          Dw = null !== (Zw = ww.opacity) && void 0 !== Zw ? Zw : 1,
          uw = (0, pw.c)(ww.icon);
        var gw;
        if (uw) return Hw(uw, Pw, Fw, ww.size, null !== (gw = ww.colour) && void 0 !== gw ? gw : "white", Dw, tw), ww.size;
        if ((0, pw.g)(ww.icon, ew.isItemName)) {
          const Uw = ew.rankIcon(ww.icon);
          var Ww;
          if (Uw) Hw(Uw, Pw, Fw, ww.size, null !== (Ww = ww.colour) && void 0 !== Ww ? Ww : "white", Dw, tw);
          return ww.size
        }
        const jw = ew.iconImage(ww.icon);
        return jw && Qw.push({
          image: jw,
          x: Pw,
          y: Fw,
          size: ww.size,
          opacity: Dw
        }), ww.size
      }
      if ("bar" === ww.kind) return (0, uw.s)(tw, ww.bar, {
        x: Pw,
        y: Uw + (Dw - ww.height) / 2,
        width: ww.width,
        height: ww.height
      }), ww.width;
      if ("rank" === ww.kind) {
        const uw = null !== hw && void 0 !== hw ? hw : sw(ww, tw, ew);
        return function(ww, Pw, Uw, Dw, uw, pw, ow) {
          var Kw, tw;
          const {
            rank: ew
          } = ww;
          if (ew.icon === Fw.l) return void(0, jw.i)(pw, Pw, Uw, Dw, uw, ((ww, Pw, Uw, Fw, Dw, uw) => {
            qw(pw, ww, Pw, Uw, Fw, Dw, uw)
          }));
          pw.fillStyle = ew.mainRGB, pw.fillRect(Pw, Uw, Dw, uw);
          const Qw = ow.rankIcon(ew.icon);
          if (!Qw) return;
          const hw = Lw / Qw.height,
            Ew = Pw + (Dw - Qw.width * hw) / 2,
            Zw = Uw + (uw - Lw) / 2;
          qw(pw, new Path2D(Qw.path), Ew, Zw, hw, (null === (Kw = ew.nameTag) || void 0 === Kw ? void 0 : Kw.iconRGB) || "white", (null === (tw = ew.nameTag) || void 0 === tw ? void 0 : tw.iconShadowRGB) || "black")
        }(ww, Pw, Uw, uw, Dw, tw, ew), uw
      }
      if (0 === ww.text.length) return 0;
      const nw = Kw(ww);
      tw.font = nw;
      const aw = null !== hw && void 0 !== hw ? hw : tw.measureText(ww.text).width;
      return (0, uw.F)(tw, null !== (Ew = ww.opacity) && void 0 !== Ew ? Ew : 1, (() => {
        var Fw;
        ! function(ww, Pw, Uw, Fw, Dw, uw) {
          const jw = ow.TEXT_SHADOW_WIDTH;
          uw.font = Fw, uw.fillStyle = "black";
          for (const pw of [-1, 1])
            for (const Fw of [-1, 1]) uw.fillText(ww, Pw + jw * pw, Uw + jw * Fw);
          uw.fillStyle = Dw, uw.fillText(ww, Pw, Uw)
        }(ww.text, Pw, Uw + Dw - ow.VERTICAL_PADDING + 5, nw, null !== (Fw = ww.colour) && void 0 !== Fw ? Fw : "white", tw)
      })), aw
    }

    function dw(ww, Pw) {
      for (const {
          image: Uw,
          x: Fw,
          y: Dw,
          size: jw,
          opacity: pw
        }
        of ww) Pw.imageSmoothingEnabled = !1, (0, uw.F)(Pw, pw, (() => {
        Pw.drawImage(Uw, Fw, Dw, jw, jw)
      }))
    }

    function Hw(ww, Pw, Uw, Fw, Dw, jw, pw) {
      const ow = Fw / Math.max(ww.width, ww.height);
      (0, uw.F)(pw, jw, (() => {
        qw(pw, new Path2D(ww.path), Pw + (Fw - ww.width * ow) / 2, Uw + (Fw - ww.height * ow) / 2, ow, Dw, "black")
      }))
    }

    function qw(ww, Pw, Uw, Fw, Dw, uw, jw) {
      const pw = ow.TEXT_SHADOW_WIDTH;
      for (const ow of [-1, 1])
        for (const uw of [-1, 1]) Mw(ww, Pw, Uw + pw * ow, Fw + pw * uw, Dw, jw);
      Mw(ww, Pw, Uw, Fw, Dw, uw)
    }

    function Mw(ww, Pw, Uw, Fw, Dw, uw) {
      ww.save(), ww.translate(Uw, Fw), ww.scale(Dw, Dw), ww.fillStyle = uw, ww.fill(Pw), ww.restore()
    }
  },
  41250: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => UP,
      f: () => oP,
      i: () => Xw,
      k: () => bw,
      o: () => wP,
      q: () => PP,
      s: () => tP,
      v: () => Nw,
      y: () => rw
    });
    var Fw = Uw(7818),
      Dw = Uw(41286),
      uw = Uw(38707),
      jw = Uw(6183),
      pw = Uw(6179),
      ow = Uw(1866),
      Lw = Uw(41179),
      Kw = Uw(127),
      tw = Uw(1587),
      ew = Uw(41202),
      Qw = Uw(41258),
      hw = Uw(472),
      Ew = Uw(41261);
    const Zw = "Jetbrains Mono",
      gw = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      Ww = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function nw(ww) {
      return ww.split(",").map((ww => {
        const [Pw, Uw = Pw] = ww.slice(2).split("-");
        return [parseInt(Pw, 16), parseInt(Uw, 16)]
      }))
    }
    const sw = {
        latin: nw(gw),
        rest: nw(Ww)
      },
      aw = new RegExp(`[${sw.rest.map((ww=>{let[Pw,Uw]=ww;return`\\u{${Pw.toString(16)}}-\\u{${Uw.toString(16)}}`})).join("")}]`, "u");

    function Aw(ww) {
      return Pw => {
        console.warn(`[bloxd-wasm-client] the text font's ${ww} file did not load`, Pw)
      }
    }
    const lw = ["latin", "rest"];
    const dw = new Set,
      Hw = new Set;
    let qw = !1;
    var Mw = Uw(41278),
      mw = Uw(11502),
      fw = Uw(10850),
      Bw = Uw(11040),
      zw = Uw(11192),
      Yw = Uw(11317),
      Sw = Uw(11337),
      iw = Uw(11357),
      kw = Uw(41185);
    const xw = {
        youtube: mw.g,
        "person-military-pointing": fw.d,
        sparkle: Bw.f,
        user: zw.d,
        wifi: Yw.faWifi,
        wrench: Sw.i,
        zap: iw.g,
        ...ew.e
      },
      Gw = new Map(Object.entries(xw).map((ww => {
        let [Pw, Uw] = ww;
        return [Pw, (0, kw.b)(Uw)]
      })));
    let vw = !1;
    const Cw = new Set;
    const yw = 397,
      Rw = 1,
      Ow = {
        translate: ww => [ww],
        keyBindingText: ww => ww,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let Tw = null,
      Jw = 0,
      Vw = "none";

    function rw() {
      return Jw
    }
    const Iw = new Set;

    function Xw(ww) {
      return Iw.add(ww), () => {
        Iw.delete(ww)
      }
    }

    function Nw() {
      Jw++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (dw.clear(), Hw.clear(), qw = !1, Vw = "all") : "none" === Vw && (Vw = "notBoards");
      for (const ww of Iw) ww()
    }(0, ew.n)((() => {
      Nw(!1)
    })), (0, ow.s)((() => {
      (function() {
        const ww = vw;
        return vw = !1, ww
      })() && Nw(!1)
    }));
    const bw = new class {
      constructor(ww) {
        this.loaded = ww, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Zw, `url(${(0,Ew.d)()}) format("woff2")`, {
            unicodeRange: gw
          }).load().then((ww => {
            document.fonts.add(ww), this.land("latin")
          }), Aw("Latin"));
          const ww = new FontFace(Zw, `url(${(0,Ew.e)()}) format("woff2")`, {
            unicodeRange: Ww,
            display: "swap"
          });
          document.fonts.add(ww), ww.loaded.then((() => {
            this.land("rest")
          }), Aw("rest")), this.rest = ww, this.restWanted && ww.load()
        }
        return this.latin
      }
      land(ww) {
        this.landed.add(ww), this.loaded(ww)
      }
      drawsWithout(ww, Pw) {
        return !this.landed.has(ww) && ("latin" === ww || aw.test(Pw) || Pw.includes("\\u"))
      }
      loadRest() {
        var ww;
        this.restWanted || (this.restWanted = !0, null === (ww = this.rest) || void 0 === ww || ww.load())
      }
      async untilLoadedFor(ww) {
        await this.load(), this.loadFor(ww), await document.fonts.load(`16px '${Zw}'`, ww).catch((Pw => {
          console.warn("[bloxd-wasm-client] the text font did not load for", ww, Pw)
        }))
      }
      loadFor(ww) {
        !this.restWanted && aw.test(ww) && this.loadRest()
      }
    }((ww => {
      Nw(function(ww) {
        return dw.has(ww)
      }(ww))
    }));

    function wP(ww) {
      Object.assign(Ow, ww), Ow.loadsFontRest && bw.loadRest(), Nw(!1)
    }

    function PP(ww) {
      if (ww === Tw) return;
      const Pw = Tw;
      Tw = ww,
        function(ww) {
          if (qw) return !0;
          const Pw = ww.flatMap((ww => null === ww ? [] : [(0, hw.tc)(ww)]));
          for (const Uw of Hw)
            for (const ww of Pw)
              if (Uw.includes(ww)) return !0;
          return !1
        }([Pw, ww]) && Nw()
    }

    function UP(ww) {
      if ("none" === Vw || null === ww) return;
      ww(yw, "all" === Vw ? 0 : Rw, new Uint8Array(0)) && (Vw = "none")
    }
    const FP = new Map,
      DP = new Map;

    function uP(ww, Pw, Uw) {
      var Fw;
      const Dw = Uw ? `${ww}#${Uw.join(",")}` : ww,
        uw = FP.get(Dw);
      if (uw) return uw.image;
      const jw = {
        image: null !== (Fw = DP.get(Dw)) && void 0 !== Fw ? Fw : null
      };
      return FP.set(Dw, jw), Pw().then((async ww => {
        if (null === ww) return null;
        const Pw = new Image;
        Pw.crossOrigin = "anonymous", Pw.src = ww, await Pw.decode();
        const Fw = await createImageBitmap(Pw);
        if (!Uw) return Fw;
        try {
          return function(ww, Pw) {
            let [Uw, Fw, Dw] = Pw;
            const uw = (0, Lw.c)(ww.width, ww.height),
              {
                canvas: jw
              } = uw;
            return uw.drawImage(ww, 0, 0), uw.globalCompositeOperation = "multiply", uw.fillStyle = `rgb(${Uw}, ${Fw}, ${Dw})`, uw.fillRect(0, 0, jw.width, jw.height), uw.globalCompositeOperation = "destination-in", uw.drawImage(ww, 0, 0), jw
          }(Fw, Uw)
        } finally {
          Fw.close()
        }
      })).then((ww => {
        FP.get(Dw) === jw && DP.delete(Dw), ww !== jw.image && (jw.image = ww, Nw(!1))
      }), (Pw => {
        console.warn(`[bloxd-wasm-client] text icon ${ww} did not load`, Pw), FP.get(Dw) === jw && (FP.delete(Dw), DP.delete(Dw), null !== jw.image && Nw(!1))
      })), jw.image
    }(0, Qw.b)((() => {
      DP.clear();
      for (const [ww, {
          image: Pw
        }] of FP) null !== Pw && DP.set(ww, Pw);
      FP.clear(), Nw(!1)
    }));
    const jP = new Set(Fw.e),
      pP = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function oP() {
      (0, Mw.d)().catch((() => {}))
    }

    function LP(ww) {
      return jP.has(ww) ? uP(`icon:${ww}`, (async () => {
        var Pw, Uw;
        return null !== (Pw = null === (Uw = (0, Qw.d)()) || void 0 === Uw ? void 0 : Uw.textureUrl(ww)) && void 0 !== Pw ? Pw : (await (0, Mw.b)()).ingameIconUrl(ww)
      })) : null
    }
    let KP = "unasked";
    const tP = {
      get canSeeRealPlayerNames() {
        return Kw.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Kw.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return Tw
      },
      shownPlayerName: ww => (0, tw.g)(ww, Ow.hiddenNames),
      translate: (ww, Pw) => {
        const Uw = "object" === typeof Pw && null !== Pw ? Pw : void 0;
        return Ow.translate(ww, (0, tw.j)(Uw, Ow.hiddenNames))
      },
      keyBindingText: ww => Ow.keyBindingText(ww),
      socialBadge: ww => Ow.socialBadge(ww, Ow.hiddenNames),
      iconImage: function(ww) {
        if (jP.has(ww)) return LP(ww);
        if ("unasked" === KP && (KP = "loading", (0, pw.f)().then((() => {
            KP = "in", Nw(!1)
          }), (ww => {
            KP = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", ww)
          }))), "in" !== KP) return null;
        const Pw = (0, jw.d)(ww),
          Uw = void 0 === Pw ? void 0 : (0, uw.itemTypeNameOf)(Pw);
        if ("Gun" === Uw) return null;
        const Fw = (0, pw.c)(ww),
          ow = void 0 !== Uw && pP.has(Uw);
        if (ow && void 0 === Fw) return null;
        const Lw = void 0 !== Pw && "GrayscaleArmour" === (0, uw.itemTypeOf)(Pw) || Object.hasOwn(Dw.e, ww),
          Kw = null !== Fw && void 0 !== Fw ? Fw : ww;
        return uP(ow ? `block:${Kw}` : `item:${Kw}`, (async () => {
          var ww, Pw;
          const Uw = (0, Qw.d)(),
            Fw = await (0, Mw.d)();
          return null !== (ww = null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.textureUrl(Kw)) && void 0 !== Pw ? Pw : Fw.itemSpriteUrl(Kw)) && void 0 !== ww ? ww : ow ? null : Fw.notFoundUrl()
        }), Lw ? (0, Dw.i)(ww) : void 0)
      },
      effectImage: LP,
      rankIcon: function(ww) {
        const Pw = Gw.get(ww);
        if (Pw) return Pw;
        const Uw = (0, kw.h)(ww);
        return Uw ? (Gw.set(ww, Uw), Uw) : ((0, kw.d)() ? Cw.has(ww) || (Cw.add(ww), console.warn(`[bloxd-wasm-client] unknown rank icon "${ww}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : vw = !0, null)
      },
      isItemName: ww => void 0 !== (0, jw.d)(ww),
      glyphsShown: ww => {
        bw.loadFor(ww)
      },
      boardDrawn: (ww, Pw) => {
        ! function(ww, Pw, Uw) {
          for (const Fw of lw) Uw.drawsWithout(Fw, ww) && dw.add(Fw);
          !Pw || qw || Hw.has(ww) || (Hw.add(ww), Hw.size > 64 && (Hw.clear(), qw = !0))
        }(ww, Pw, bw)
      }
    }
  },
  41261: (ww, Pw, Uw) => {
    function Fw() {
      return Uw(41270)
    }

    function Dw() {
      return Uw(41274)
    }

    function uw(ww) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ww)
    }
    Uw.d(Pw, {
      c: () => uw,
      d: () => Fw,
      e: () => Dw
    })
  },
  41286: (ww, Pw, Uw) => {
    function Fw(ww) {
      let Pw = uw[ww];
      const Uw = ww.split(" ");
      if (Uw.splice(Uw.length - 2, 2), Uw.length > 0) {
        const ww = Uw.join(" "),
          Fw = Dw[ww];
        Fw && (Pw = Fw)
      }
      return Pw
    }
    Uw.d(Pw, {
      e: () => uw,
      i: () => Fw
    });
    const Dw = {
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
      uw = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41190: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw,
      e: () => Ew,
      g: () => hw,
      h: () => tw
    });
    var Fw = Uw(38945);
    const Dw = !1,
      uw = 12e3,
      jw = 101,
      pw = Fw.b,
      ow = (() => {
        const ww = (uw / 1e3) ** (1 / (jw - 2)),
          Pw = 1e3 / pw,
          Uw = [0, 0];
        for (let Fw = 2; Fw <= jw; Fw++) Uw.push(Uw[Fw - 1] + Math.round(Pw * ww ** (Fw - 2)) * pw);
        return Uw
      })();

    function Lw(ww) {
      return ww < jw ? ow[ww + 1] - ow[ww] : uw
    }

    function Kw(ww) {
      return ww <= jw ? ow[Math.max(ww, 1)] : ow[jw] + (ww - jw) * uw
    }

    function tw(ww) {
      let Pw;
      if (ww >= ow[jw]) Pw = jw + Math.floor((ww - ow[jw]) / uw);
      else
        for (Pw = 1; ow[Pw + 1] <= ww;) Pw++;
      return {
        level: Pw,
        xpIntoLevel: ww - Kw(Pw),
        xpForNextLevel: Lw(Pw)
      }
    }
    const ew = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Qw = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function hw(ww) {
      return Qw[function(ww) {
        var Pw;
        return (null !== (Pw = ew.findLast((Pw => {
          let [, Uw] = Pw;
          return ww >= Uw
        }))) && void 0 !== Pw ? Pw : ew[0])[0]
      }(ww)]
    }
    const Ew = "trophy"
  },
  38945: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = 10
  },
  7818: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw
    });
    const Fw = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  41270: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41274: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);