export const id = 132;
export const ids = [132, 303, 321];
export const modules = {
  41544: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      h: () => wk
    });
    var rk = jk(6312);
    let Yk = null,
      Qk = null;

    function wk() {
      return Qk ??= jk.e(316).then((() => jk(41367))).then((kk => {
        let {
          ITEM_SPRITES: Rk,
          ITEM_SPRITES_WITHOUT_FILE: jk,
          ITEM_FILES_WITHOUT_SPRITE: Qk
        } = kk;
        Yk = function(kk, Rk, jk) {
          const Yk = new Set,
            Qk = (0, rk.w)(Rk);
          let wk = 0;
          for (const [rk, Tk] of kk.entries()) rk === Qk[wk] ? wk++ : Yk.add(Tk);
          if ("" !== jk)
            for (const Tk of jk.split(rk.r)) Yk.add(Tk);
          return Yk
        }(Rk.split(rk.r), jk, Qk)
      }), (kk => {
        throw Qk = null, kk
      })), Qk
    }

    function Tk(kk) {
      var Rk, jk;
      return null !== (Rk = null === (jk = Yk) || void 0 === jk ? void 0 : jk.has(kk)) && void 0 !== Rk && Rk
    }
  },
  41449: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Sk,
      d: () => pk,
      g: () => zk,
      i: () => Fk
    });
    var rk = jk(41457),
      Yk = jk(10500),
      Qk = jk(10591),
      wk = jk(41465),
      Tk = jk(41470),
      ck = jk(41478),
      yk = jk(10928),
      Uk = jk(11073),
      Ak = jk(41487),
      Ck = jk(11295),
      Ek = jk(10343),
      Gk = jk(11519),
      Lk = jk(41495),
      Dk = jk(41504),
      bk = jk(11543),
      Bk = jk(41506),
      Ik = jk(41513),
      dk = jk(472);
    const lk = {
        redTeam: Qk.e,
        blueTeam: Dk.i,
        greenTeam: Ik.e,
        yellowTeam: bk.f,
        cyanTeam: ck.i,
        whiteTeam: Ek.faPlus,
        pinkTeam: Uk.d,
        grayTeam: Ak.f,
        blackTeam: Lk.f,
        orangeTeam: Bk.i,
        lilacTeam: wk.f,
        purpleTeam: Ck.f,
        magentaTeam: Tk.e,
        brownTeam: rk.f,
        limeTeam: Yk.faBolt,
        lightGrayTeam: yk.f,
        lightBlueTeam: Gk.g
      },
      Sk = Object.fromEntries(Object.values(lk).map((kk => [qk(kk), kk])));

    function qk(kk) {
      return `team-${kk.iconName}`
    }
    const nk = new Map;
    for (const [Hk, Zk] of Object.entries(lk)) {
      const kk = qk(Zk),
        Rk = dk.B[Hk];
      Rk && nk.set(Rk.toLowerCase(), {
        icon: kk,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let Kk = !1;
    const ak = new Set;

    function pk(kk) {
      if (kk !== Kk) {
        Kk = kk;
        for (const kk of ak) kk()
      }
    }

    function zk(kk) {
      var Rk;
      return "string" === typeof kk && Kk && null !== (Rk = nk.get(kk.toLowerCase())) && void 0 !== Rk ? Rk : null
    }

    function Fk(kk) {
      return ak.add(kk), () => {
        ak.delete(kk)
      }
    }
  },
  41432: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      e: () => yk,
      g: () => Ck,
      i: () => Ak,
      l: () => Ek
    });
    var rk = jk(11636),
      Yk = jk(9663),
      Qk = jk(41436),
      wk = jk(1884);

    function Tk(kk) {
      const [Rk, jk, , , rk] = kk.icon;
      return {
        width: Rk,
        height: jk,
        path: "string" === typeof rk ? rk : rk.join(" ")
      }
    }
    const ck = new Map([
      ["trophy", Tk(rk.h)]
    ]);

    function yk(kk) {
      var Rk;
      return null !== (Rk = ck.get(kk)) && void 0 !== Rk ? Rk : null
    }
    const Uk = new Set(Yk.e.filter((kk => kk !== Qk.f)));

    function Ak(kk, Rk) {
      return Uk.has(kk) && !Rk(kk)
    }

    function Ck() {
      return void 0 !== (0, wk.f)("brands") && void 0 !== (0, wk.f)("solid")
    }

    function Ek(kk) {
      const Rk = (0, wk.d)(kk, (0, wk.i)(kk));
      return Rk ? Tk(Rk) : null
    }
  },
  41528: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Uk,
      e: () => ck,
      h: () => Tk,
      k: () => yk
    });
    var rk = jk(2617);
    let Yk = null,
      Qk = 0;
    const wk = new Set;

    function Tk() {
      return Yk
    }

    function ck() {
      return Qk
    }

    function yk(kk) {
      Yk = kk, Qk++, (0, rk.d)();
      for (const Rk of wk) Rk()
    }

    function Uk(kk) {
      wk.add(kk)
    }
  },
  41537: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      g: () => Tk
    });
    var rk = jk(41544);
    let Yk = null,
      Qk = null;

    function wk() {
      return Yk ??= jk.e(89).then((() => jk(45700))).catch((kk => {
        throw Yk = null, kk
      })), Yk
    }

    function Tk() {
      return Qk ??= Promise.all([wk(), (0, rk.h)()]).then((kk => {
        let [Rk] = kk;
        return Rk
      }), (kk => {
        throw Qk = null, kk
      })), Qk
    }
  },
  41444: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Kk
    });
    var rk = jk(7841),
      Yk = jk(1593),
      Qk = jk(757),
      wk = jk(2807),
      Tk = jk(2798);
    const ck = "#22283b",
      yk = "#1a1e2d",
      Uk = 10,
      Ak = 3,
      Ck = 3;
    var Ek = jk(2672),
      Gk = jk(41449),
      Lk = jk(41429);
    const Dk = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      bk = 64,
      Bk = 69;

    function Ik(kk) {
      return "object" !== typeof kk || null === kk || Array.isArray(kk) ? void 0 : kk
    }
    const dk = new Set(rk.b);

    function lk(kk, Rk) {
      return "string" === typeof kk ? (0, Lk.t)(kk, Rk) : Rk
    }

    function Sk(kk) {
      return lk(kk.width, Ak)
    }

    function qk(kk, Rk) {
      var jk;
      const rk = null !== (jk = kk.applyTo) && void 0 !== jk ? jk : "both";
      return "both" === rk || rk === Rk
    }

    function nk(kk) {
      const Rk = Sk(kk);
      return "glow" === kk.style ? Rk * Ck : Math.ceil(Rk / 2) + 1
    }

    function Kk(kk, Rk, jk) {
      var rk, Ak;
      const Kk = null !== (rk = Ik(kk.info)) && void 0 !== rk ? rk : {},
        ak = "string" === typeof kk.name ? kk.name : "",
        pk = Kk.subtitle;
      if (Array.isArray(Kk.content) && 0 === Kk.content.length && !(Array.isArray(pk) && pk.length > 0)) return null;
      const zk = "number" === typeof kk.hideNameSeed ? kk.hideNameSeed : null,
        Fk = "" === ak || !0 === kk.mesh ? ak : (0, Yk.d)(ak, !jk.canSeeRealPlayerNames, zk);
      if (!Fk && !Kk.content) return null;
      const Hk = "string" === typeof kk.colour ? kk.colour : "default",
        Zk = Object.hasOwn(Qk.t, Hk) ? Qk.t[Hk] : void 0,
        tk = Kk.content ? (0, Lk.j)(Kk.content, Lk.d.DEFAULT_FONT_SIZE, jk, Zk) : [{
          kind: "text",
          text: Fk,
          size: Lk.d.DEFAULT_FONT_SIZE,
          colour: Zk
        }],
        Xk = [],
        xk = "boolean" === typeof kk.player ? kk.player : Array.isArray(kk.ranks),
        Jk = xk ? (0, Gk.g)(Kk.backgroundColor) : null;
      Jk && Xk.push({
        kind: "rank",
        rank: Jk
      });
      for (const Yk of Array.isArray(kk.ranks) ? kk.ranks : []) {
        const kk = (0, Lk.u)(Yk);
        null !== kk && void 0 !== kk && kk.nameTag && kk.visible && Xk.push({
          kind: "rank",
          rank: kk
        })
      }
      Xk.push(...tk);
      const Nk = xk && "" !== ak ? jk.socialBadge(ak) : null;
      null !== Nk && Xk.push({
        kind: "rank",
        rank: Ek.g[Nk]
      }), "number" === typeof kk.MT && Xk.push({
        kind: "text",
        text: ` ${kk.MT}m`,
        size: Lk.d.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const vk = pk ? (0, Lk.j)(pk, Lk.d.DEFAULT_SUBTITLE_FONT_SIZE, jk) : null,
        fk = Ik(Kk.healthbar),
        ik = Ik(Kk.border),
        Vk = Array.isArray(kk.effects) ? kk.effects.filter((kk => "string" === typeof kk && dk.has(kk))) : [],
        sk = "number" === typeof kk.health ? Math.max(0, Math.min(1, kk.health)) : null,
        uk = (0, Lk.h)(Xk, Rk, jk),
        Pk = (0, Lk.h)(null !== vk && void 0 !== vk ? vk : [], Rk, jk),
        mk = {
          width: Lk.d.EFFECT_ICON_SIZE * Vk.length,
          height: Vk.length > 0 ? Lk.d.EFFECT_ICON_SIZE : 0
        },
        hk = ik && qk(ik, "nametag") ? nk(ik) : 0,
        gk = lk(null === fk || void 0 === fk ? void 0 : fk.height, Uk),
        ek = ik && qk(ik, "healthbar") ? nk(ik) : 0,
        Wk = "never" === (null !== (Ak = null === fk || void 0 === fk ? void 0 : fk.display) && void 0 !== Ak ? Ak : "onDamage") ? 0 : gk + ek,
        Ok = Math.max(mk.height, hk),
        Mk = Math.max(Lk.d.VERTICAL_PADDING, Wk, hk);
      let kR = Math.max(uk.width, Pk.width, mk.width);
      if (ik) {
        const kk = nk(ik) + Lk.d.HORIZONTAL_PADDING / 2;
        kR = Math.max(kR, Math.max(uk.width, Pk.width) + Lk.d.HORIZONTAL_PADDING + 2 * kk)
      }
      const RR = uk.height + Pk.height + Ok + Mk,
        jR = uk.width + Lk.d.HORIZONTAL_PADDING,
        rR = Pk.width + Lk.d.HORIZONTAL_PADDING,
        YR = Math.max(jR, rR),
        QR = (kR - YR) / 2,
        wR = Math.max(mk.height, hk);
      return {
        width: kR,
        height: RR,
        draw: kk => {
          const Rk = [],
            rk = {
              x: QR,
              y: wR,
              width: YR,
              height: uk.height
            };
          if ((0, Tk.p)(kk, Kk.backgroundColor, rk, ck), (0, Lk.r)(Xk, (kR - jR) / 2 + Lk.d.HORIZONTAL_PADDING / 2, wR, uk.height, kk, jk, Rk), vk) {
            const rk = wR + uk.height,
              Yk = {
                x: QR,
                y: rk,
                width: YR,
                height: Pk.height
              };
            (0, Tk.p)(kk, Kk.subtitleBackgroundColor, Yk, yk), (0, Lk.r)(vk, (kR - rR) / 2 + Lk.d.HORIZONTAL_PADDING / 2, rk, Pk.height, kk, jk, Rk)
          }
          let Yk = null;
          if (null !== sk) {
            const Rk = RR - gk - ek;
            null !== fk && void 0 !== fk && fk.backgroundColour && (kk.fillStyle = fk.backgroundColour, kk.fillRect(QR, Rk, YR, gk)), kk.fillStyle = function(kk, Rk) {
              const jk = null === kk || void 0 === kk ? void 0 : kk.foregroundColour;
              if ("string" === typeof jk) return jk;
              const rk = [...Array.isArray(jk) && jk.length > 0 ? jk : Dk].sort(((kk, Rk) => kk.healthFraction - Rk.healthFraction)),
                Yk = rk.find((kk => Rk <= kk.healthFraction));
              return (null !== Yk && void 0 !== Yk ? Yk : rk[rk.length - 1]).colour
            }(fk, sk), kk.fillRect(QR, Rk, Math.round(YR * sk), gk), Yk = {
              x: QR,
              y: Rk,
              width: YR,
              height: gk
            }
          }
          if (ik) {
            const Rk = [];
            qk(ik, "nametag") && Rk.push({
              x: QR,
              y: wR,
              width: YR,
              height: uk.height + (vk ? Pk.height : 0)
            }), Yk && qk(ik, "healthbar") && Rk.push(Yk), Rk.length > 0 && function(kk, Rk, jk) {
              const rk = Sk(Rk),
                Yk = rk / 2,
                Qk = kk => kk.width > 0 && kk.height > 0,
                ck = jk.map((kk => ({
                  x: kk.x + Yk,
                  y: kk.y + Yk,
                  width: kk.width - rk,
                  height: kk.height - rk
                }))).filter(Qk);
              if (0 === ck.length) return;
              const yk = Rk => {
                const jk = Rk.filter(Qk);
                if (0 !== jk.length) {
                  kk.beginPath();
                  for (const Rk of jk) kk.rect(Rk.x, Rk.y, Rk.width, Rk.height);
                  kk.stroke()
                }
              };
              if (kk.save(), (0, Tk.u)(kk, "strokeStyle", (0, Tk.k)(kk, Rk.colour, (0, Tk.e)(ck), "black"), "black"), kk.lineWidth = rk, kk.lineJoin = "round", "glow" === Rk.style) {
                var Uk;
                (0, Tk.u)(kk, "shadowColor", null !== (Uk = (0, wk.f)(Rk.colour)) && void 0 !== Uk ? Uk : "black", "black"), kk.shadowBlur = rk * Ck, yk(ck), yk(ck)
              } else if ("double" === Rk.style) {
                yk(ck);
                const kk = rk + 2;
                yk(ck.map((Rk => ({
                  x: Rk.x + kk,
                  y: Rk.y + kk,
                  width: Rk.width - 2 * kk,
                  height: Rk.height - 2 * kk
                }))))
              } else yk(ck);
              kk.restore()
            }(kk, ik, Rk)
          }(0, Lk.k)(Rk, kk);
          for (let Qk = 0; Qk < Vk.length; Qk++) {
            const Rk = jk.effectImage(Vk[Qk]);
            Rk && (kk.imageSmoothingEnabled = !1, kk.drawImage(Rk, 5 + Bk * Qk, 5, bk, bk))
          }
        }
      }
    }
  },
  41429: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck,
      h: () => lk,
      j: () => Dk,
      k: () => nk,
      n: () => qk,
      r: () => Sk,
      t: () => Ck,
      u: () => Gk
    });
    var rk = jk(757),
      Yk = jk(460),
      Qk = jk(2798),
      wk = jk(2790),
      Tk = jk(41432);
    const ck = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      yk = 41;

    function Uk(kk) {
      return (0, Qk.m)(kk.size, kk.face)
    }

    function Ak(kk) {
      return "object" === typeof kk && null !== kk
    }

    function Ck(kk, Rk) {
      const jk = "number" === typeof kk ? kk : "string" === typeof kk ? Number(kk.replace("px", "")) : NaN;
      return Number.isFinite(jk) && jk > 0 ? jk : Rk
    }

    function Ek(kk) {
      return Ak(kk) ? kk : void 0
    }

    function Gk(kk) {
      const Rk = "number" === typeof kk ? rk.u[kk] : kk;
      return "string" === typeof Rk && Object.hasOwn(rk.l, Rk) ? rk.l[Rk] : void 0
    }

    function Lk(kk, Rk) {
      return "string" === typeof kk ? kk : Ak(kk) ? "string" === typeof kk.translationKey ? Rk.translate(kk.translationKey, kk.params).map((kk => "string" === typeof kk ? kk : kk.icon)).join("") : "string" === typeof kk.entityName ? Rk.shownPlayerName(kk.entityName) : "" : void 0 === kk || null === kk ? "" : String(kk)
    }

    function Dk(kk, Rk, jk, rk) {
      if (!Array.isArray(kk)) return [];
      const wk = [];
      for (const bk of kk) {
        var Tk, yk, Uk, Gk, Dk;
        if (Ak(bk) && "chatTag" in bk) {
          wk.push({
            kind: "rank",
            rank: bk
          });
          continue
        }
        if (Ak(bk) && "icon" in bk && !("mainRGB" in bk)) {
          const kk = Ek(bk.style);
          wk.push({
            kind: "icon",
            icon: String(bk.icon),
            size: Ck(null === kk || void 0 === kk ? void 0 : kk.fontSize, ck.DEFAULT_FONT_SIZE),
            colour: (0, Yk.mc)(kk),
            opacity: (0, Qk.g)(null === kk || void 0 === kk ? void 0 : kk.opacity)
          });
          continue
        }
        if (Ak(bk) && (0, Yk.Ib)(bk)) {
          const kk = bk;
          wk.push({
            kind: "bar",
            bar: kk,
            ...(0, Qk.q)(kk, Rk)
          });
          continue
        }
        let kk, Bk;
        Ak(bk) && (0, Yk.Gb)(bk) ? (kk = jk.keyBindingText(String(bk.action)), Bk = Ek(bk.style)) : Ak(bk) && "str" in bk ? (kk = bk.str, Bk = Ek(bk.style)) : (kk = bk, Bk = Ak(bk) && "entityName" in bk ? {
          color: (0, Yk.mc)(Ek(bk.style))
        } : void 0);
        const Ik = Ck(null === (Tk = Bk) || void 0 === Tk ? void 0 : Tk.fontSize, Rk),
          dk = null !== (yk = (0, Yk.mc)(Bk)) && void 0 !== yk ? yk : rk,
          lk = {
            fontWeight: null === (Uk = Bk) || void 0 === Uk ? void 0 : Uk.fontWeight,
            fontStyle: null === (Gk = Bk) || void 0 === Gk ? void 0 : Gk.fontStyle
          },
          Sk = (0, Qk.g)(null === (Dk = Bk) || void 0 === Dk ? void 0 : Dk.opacity);
        if (Ak(kk) && "string" === typeof kk.translationKey) {
          const Rk = jk.translate(kk.translationKey, kk.params);
          if (Rk.some((kk => "string" !== typeof kk))) {
            for (const kk of Rk) wk.push("string" === typeof kk ? {
              kind: "text",
              text: kk,
              size: Ik,
              colour: dk,
              face: lk,
              opacity: Sk
            } : {
              kind: "icon",
              icon: kk.icon,
              size: Ik,
              opacity: Sk
            });
            continue
          }
        }
        wk.push({
          kind: "text",
          text: Lk(kk, jk),
          size: Ik,
          colour: dk,
          face: lk,
          opacity: Sk
        })
      }
      return wk
    }

    function bk(kk) {
      return void 0 !== kk && "rank" !== kk.kind
    }

    function Bk(kk, Rk) {
      const jk = bk(kk),
        rk = bk(Rk);
      return void 0 === kk && !rk || !jk && void 0 === Rk ? 0 : jk !== rk ? .5 * ck.HORIZONTAL_PADDING : 0
    }

    function Ik(kk) {
      return "bar" === kk.kind ? kk.height : "rank" === kk.kind ? ck.DEFAULT_FONT_SIZE : kk.size
    }

    function dk(kk, Rk, jk) {
      return "icon" === kk.kind ? kk.size : "bar" === kk.kind ? kk.width : "rank" === kk.kind ? kk.rank.icon === rk.o ? wk.d + ck.HORIZONTAL_PADDING : function(kk, Rk) {
        const jk = Rk.rankIcon(kk.rank.icon);
        return jk ? yk * (jk.width / jk.height) : yk
      }(kk, jk) + ck.HORIZONTAL_PADDING : (jk.glyphsShown(kk.text), Rk.font = Uk(kk), Rk.measureText(kk.text).width)
    }

    function lk(kk, Rk, jk) {
      if (0 === kk.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let rk = 0;
      for (const wk of kk) rk = Math.max(rk, Ik(wk));
      const Yk = [];
      let Qk = Bk(void 0, kk[0]);
      for (let wk = 0; wk < kk.length; wk++) {
        const rk = Qk;
        Qk += dk(kk[wk], Rk, jk), Qk += Bk(kk[wk], kk[wk + 1]), Yk.push({
          x: rk,
          width: Qk - rk
        })
      }
      return {
        width: Qk,
        height: rk + ck.VERTICAL_PADDING,
        sizes: Yk
      }
    }

    function Sk(kk, Rk, jk, rk, Yk, Qk, wk) {
      Rk += Bk(void 0, kk[0]);
      for (let Tk = 0; Tk < kk.length; Tk++) {
        const ck = qk(kk[Tk], Rk, jk, rk, Yk, Qk, wk);
        Rk += 0 === ck ? 0 : ck + Bk(kk[Tk], kk[Tk + 1])
      }
    }

    function qk(kk, Rk, jk, Yk, Ak, Ck, Ek, Gk) {
      var Lk;
      if ("icon" === kk.kind) {
        var Dk;
        const rk = jk + ck.VERTICAL_PADDING / 2,
          Yk = null !== (Dk = kk.opacity) && void 0 !== Dk ? Dk : 1,
          Qk = (0, Tk.e)(kk.icon);
        var bk;
        if (Qk) return Kk(Qk, Rk, rk, kk.size, null !== (bk = kk.colour) && void 0 !== bk ? bk : "white", Yk, Ak), kk.size;
        if ((0, Tk.i)(kk.icon, Ck.isItemName)) {
          const jk = Ck.rankIcon(kk.icon);
          var Bk;
          if (jk) Kk(jk, Rk, rk, kk.size, null !== (Bk = kk.colour) && void 0 !== Bk ? Bk : "white", Yk, Ak);
          return kk.size
        }
        const wk = Ck.iconImage(kk.icon);
        return wk && Ek.push({
          image: wk,
          x: Rk,
          y: rk,
          size: kk.size,
          opacity: Yk
        }), kk.size
      }
      if ("bar" === kk.kind) return (0, Qk.n)(Ak, kk.bar, {
        x: Rk,
        y: jk + (Yk - kk.height) / 2,
        width: kk.width,
        height: kk.height
      }), kk.width;
      if ("rank" === kk.kind) {
        const Qk = null !== Gk && void 0 !== Gk ? Gk : dk(kk, Ak, Ck);
        return function(kk, Rk, jk, Yk, Qk, Tk, ck) {
          var Uk, Ak;
          const {
            rank: Ck
          } = kk;
          if (Ck.icon === rk.o) return void(0, wk.h)(Tk, Rk, jk, Yk, Qk, ((kk, Rk, jk, rk, Yk, Qk) => {
            ak(Tk, kk, Rk, jk, rk, Yk, Qk)
          }));
          Tk.fillStyle = Ck.mainRGB, Tk.fillRect(Rk, jk, Yk, Qk);
          const Ek = ck.rankIcon(Ck.icon);
          if (!Ek) return;
          const Gk = yk / Ek.height,
            Lk = Rk + (Yk - Ek.width * Gk) / 2,
            Dk = jk + (Qk - yk) / 2;
          ak(Tk, new Path2D(Ek.path), Lk, Dk, Gk, (null === (Uk = Ck.nameTag) || void 0 === Uk ? void 0 : Uk.iconRGB) || "white", (null === (Ak = Ck.nameTag) || void 0 === Ak ? void 0 : Ak.iconShadowRGB) || "black")
        }(kk, Rk, jk, Qk, Yk, Ak, Ck), Qk
      }
      if (0 === kk.text.length) return 0;
      const Ik = Uk(kk);
      Ak.font = Ik;
      const lk = null !== Gk && void 0 !== Gk ? Gk : Ak.measureText(kk.text).width;
      return (0, Qk.y)(Ak, null !== (Lk = kk.opacity) && void 0 !== Lk ? Lk : 1, (() => {
        var rk;
        ! function(kk, Rk, jk, rk, Yk, Qk) {
          const wk = ck.TEXT_SHADOW_WIDTH;
          Qk.font = rk, Qk.fillStyle = "black";
          for (const Tk of [-1, 1])
            for (const rk of [-1, 1]) Qk.fillText(kk, Rk + wk * Tk, jk + wk * rk);
          Qk.fillStyle = Yk, Qk.fillText(kk, Rk, jk)
        }(kk.text, Rk, jk + Yk - ck.VERTICAL_PADDING + 5, Ik, null !== (rk = kk.colour) && void 0 !== rk ? rk : "white", Ak)
      })), lk
    }

    function nk(kk, Rk) {
      for (const {
          image: jk,
          x: rk,
          y: Yk,
          size: wk,
          opacity: Tk
        }
        of kk) Rk.imageSmoothingEnabled = !1, (0, Qk.y)(Rk, Tk, (() => {
        Rk.drawImage(jk, rk, Yk, wk, wk)
      }))
    }

    function Kk(kk, Rk, jk, rk, Yk, wk, Tk) {
      const ck = rk / Math.max(kk.width, kk.height);
      (0, Qk.y)(Tk, wk, (() => {
        ak(Tk, new Path2D(kk.path), Rk + (rk - kk.width * ck) / 2, jk + (rk - kk.height * ck) / 2, ck, Yk, "black")
      }))
    }

    function ak(kk, Rk, jk, rk, Yk, Qk, wk) {
      const Tk = ck.TEXT_SHADOW_WIDTH;
      for (const ck of [-1, 1])
        for (const Qk of [-1, 1]) pk(kk, Rk, jk + Tk * ck, rk + Tk * Qk, Yk, wk);
      pk(kk, Rk, jk, rk, Yk, Qk)
    }

    function pk(kk, Rk, jk, rk, Yk, Qk) {
      kk.save(), kk.translate(jk, rk), kk.scale(Yk, Yk), kk.fillStyle = Qk, kk.fill(Rk), kk.restore()
    }
  },
  41522: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => jR,
      g: () => cR,
      j: () => Wk,
      k: () => Mk,
      n: () => kR,
      r: () => RR,
      t: () => AR,
      x: () => Ok,
      z: () => gk
    });
    var rk = jk(7841),
      Yk = jk(9668),
      Qk = jk(39112),
      wk = jk(6308),
      Tk = jk(6304),
      ck = jk(1884),
      yk = jk(41422),
      Uk = jk(117),
      Ak = jk(1591),
      Ck = jk(41449),
      Ek = jk(41528),
      Gk = jk(472),
      Lk = jk(41530);
    const Dk = "Jetbrains Mono",
      bk = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      Bk = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function Ik(kk) {
      return kk.split(",").map((kk => {
        const [Rk, jk = Rk] = kk.slice(2).split("-");
        return [parseInt(Rk, 16), parseInt(jk, 16)]
      }))
    }
    const dk = {
        latin: Ik(bk),
        rest: Ik(Bk)
      },
      lk = new RegExp(`[${dk.rest.map((kk=>{let[Rk,jk]=kk;return`\\u{${Rk.toString(16)}}-\\u{${jk.toString(16)}}`})).join("")}]`, "u");

    function Sk(kk) {
      return Rk => {
        console.warn(`[bloxd-wasm-client] the text font's ${kk} file did not load`, Rk)
      }
    }
    const qk = ["latin", "rest"];
    const nk = new Set,
      Kk = new Set;
    let ak = !1;
    var pk = jk(41537),
      zk = jk(11939),
      Fk = jk(11371),
      Hk = jk(11532),
      Zk = jk(11659),
      tk = jk(11773),
      Xk = jk(11786),
      xk = jk(11803),
      Jk = jk(41432);
    const Nk = {
        youtube: zk.h,
        "person-military-pointing": Fk.d,
        sparkle: Hk.c,
        user: Zk.e,
        wifi: tk.faWifi,
        wrench: Xk.g,
        zap: xk.e,
        ...Ck.b
      },
      vk = new Map(Object.entries(Nk).map((kk => {
        let [Rk, jk] = kk;
        return [Rk, (0, Jk.b)(jk)]
      })));
    let fk = !1;
    const ik = new Set;
    const Vk = 397,
      sk = 1,
      uk = {
        translate: kk => [kk],
        keyBindingText: kk => kk,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let Pk = null,
      mk = 0,
      hk = "none";

    function gk() {
      return mk
    }
    const ek = new Set;

    function Wk(kk) {
      return ek.add(kk), () => {
        ek.delete(kk)
      }
    }

    function Ok() {
      mk++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (nk.clear(), Kk.clear(), ak = !1, hk = "all") : "none" === hk && (hk = "notBoards");
      for (const kk of ek) kk()
    }(0, Ck.i)((() => {
      Ok(!1)
    })), (0, ck.r)((() => {
      (function() {
        const kk = fk;
        return fk = !1, kk
      })() && Ok(!1)
    }));
    const Mk = new class {
      constructor(kk) {
        this.loaded = kk, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Dk, `url(${(0,Lk.d)()}) format("woff2")`, {
            unicodeRange: bk
          }).load().then((kk => {
            document.fonts.add(kk), this.land("latin")
          }), Sk("Latin"));
          const kk = new FontFace(Dk, `url(${(0,Lk.h)()}) format("woff2")`, {
            unicodeRange: Bk,
            display: "swap"
          });
          document.fonts.add(kk), kk.loaded.then((() => {
            this.land("rest")
          }), Sk("rest")), this.rest = kk, this.restWanted && kk.load()
        }
        return this.latin
      }
      land(kk) {
        this.landed.add(kk), this.loaded(kk)
      }
      drawsWithout(kk, Rk) {
        return !this.landed.has(kk) && ("latin" === kk || lk.test(Rk) || Rk.includes("\\u"))
      }
      loadRest() {
        var kk;
        this.restWanted || (this.restWanted = !0, null === (kk = this.rest) || void 0 === kk || kk.load())
      }
      async untilLoadedFor(kk) {
        await this.load(), this.loadFor(kk), await document.fonts.load(`16px '${Dk}'`, kk).catch((Rk => {
          console.warn("[bloxd-wasm-client] the text font did not load for", kk, Rk)
        }))
      }
      loadFor(kk) {
        !this.restWanted && lk.test(kk) && this.loadRest()
      }
    }((kk => {
      Ok(function(kk) {
        return nk.has(kk)
      }(kk))
    }));

    function kR(kk) {
      Object.assign(uk, kk), uk.loadsFontRest && Mk.loadRest(), Ok(!1)
    }

    function RR(kk) {
      if (kk === Pk) return;
      const Rk = Pk;
      Pk = kk,
        function(kk) {
          if (ak) return !0;
          const Rk = kk.flatMap((kk => null === kk ? [] : [(0, Gk.wc)(kk)]));
          for (const jk of Kk)
            for (const kk of Rk)
              if (jk.includes(kk)) return !0;
          return !1
        }([Rk, kk]) && Ok()
    }

    function jR(kk) {
      if ("none" === hk || null === kk) return;
      kk(Vk, "all" === hk ? 0 : sk, new Uint8Array(0)) && (hk = "none")
    }
    const rR = new Map,
      YR = new Map;

    function QR(kk, Rk, jk) {
      var rk;
      const Yk = jk ? `${kk}#${jk.join(",")}` : kk,
        Qk = rR.get(Yk);
      if (Qk) return Qk.image;
      const wk = {
        image: null !== (rk = YR.get(Yk)) && void 0 !== rk ? rk : null
      };
      return rR.set(Yk, wk), Rk().then((async kk => {
        if (null === kk) return null;
        const Rk = new Image;
        Rk.crossOrigin = "anonymous", Rk.src = kk, await Rk.decode();
        const rk = await createImageBitmap(Rk);
        if (!jk) return rk;
        try {
          return function(kk, Rk) {
            let [jk, rk, Yk] = Rk;
            const Qk = (0, yk.e)(kk.width, kk.height),
              {
                canvas: wk
              } = Qk;
            return Qk.drawImage(kk, 0, 0), Qk.globalCompositeOperation = "multiply", Qk.fillStyle = `rgb(${jk}, ${rk}, ${Yk})`, Qk.fillRect(0, 0, wk.width, wk.height), Qk.globalCompositeOperation = "destination-in", Qk.drawImage(kk, 0, 0), wk
          }(rk, jk)
        } finally {
          rk.close()
        }
      })).then((kk => {
        rR.get(Yk) === wk && YR.delete(Yk), kk !== wk.image && (wk.image = kk, Ok(!1))
      }), (Rk => {
        console.warn(`[bloxd-wasm-client] text icon ${kk} did not load`, Rk), rR.get(Yk) === wk && (rR.delete(Yk), YR.delete(Yk), null !== wk.image && Ok(!1))
      })), wk.image
    }(0, Ek.b)((() => {
      YR.clear();
      for (const [kk, {
          image: Rk
        }] of rR) null !== Rk && YR.set(kk, Rk);
      rR.clear(), Ok(!1)
    }));
    const wR = new Set(rk.b),
      TR = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function cR() {
      (0, pk.g)().catch((() => {}))
    }

    function yR(kk) {
      return wR.has(kk) ? QR(`icon:${kk}`, (async () => {
        var Rk, jk;
        return null !== (Rk = null === (jk = (0, Ek.h)()) || void 0 === jk ? void 0 : jk.textureUrl(kk)) && void 0 !== Rk ? Rk : (await (0, pk.e)()).ingameIconUrl(kk)
      })) : null
    }
    let UR = "unasked";
    const AR = {
      get canSeeRealPlayerNames() {
        return Uk.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Uk.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return Pk
      },
      shownPlayerName: kk => (0, Ak.e)(kk, uk.hiddenNames),
      translate: (kk, Rk) => {
        const jk = "object" === typeof Rk && null !== Rk ? Rk : void 0;
        return uk.translate(kk, (0, Ak.f)(jk, uk.hiddenNames))
      },
      keyBindingText: kk => uk.keyBindingText(kk),
      socialBadge: kk => uk.socialBadge(kk, uk.hiddenNames),
      iconImage: function(kk) {
        if (wR.has(kk)) return yR(kk);
        if ("unasked" === UR && (UR = "loading", (0, Tk.d)().then((() => {
            UR = "in", Ok(!1)
          }), (kk => {
            UR = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", kk)
          }))), "in" !== UR) return null;
        const Rk = (0, wk.d)(kk),
          jk = void 0 === Rk ? void 0 : (0, Qk.itemTypeNameOf)(Rk);
        if ("Gun" === jk) return null;
        const rk = (0, Tk.c)(kk),
          ck = void 0 !== jk && TR.has(jk);
        if (ck && void 0 === rk) return null;
        const yk = void 0 !== Rk && "GrayscaleArmour" === (0, Qk.itemTypeOf)(Rk) || Object.hasOwn(Yk.c, kk),
          Uk = null !== rk && void 0 !== rk ? rk : kk;
        return QR(ck ? `block:${Uk}` : `item:${Uk}`, (async () => {
          var kk, Rk;
          const jk = (0, Ek.h)(),
            rk = await (0, pk.g)();
          return null !== (kk = null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.textureUrl(Uk)) && void 0 !== Rk ? Rk : rk.itemSpriteUrl(Uk)) && void 0 !== kk ? kk : ck ? null : rk.notFoundUrl()
        }), yk ? (0, Yk.f)(kk) : void 0)
      },
      effectImage: yR,
      rankIcon: function(kk) {
        const Rk = vk.get(kk);
        if (Rk) return Rk;
        const jk = (0, Jk.l)(kk);
        return jk ? (vk.set(kk, jk), jk) : ((0, Jk.g)() ? ik.has(kk) || (ik.add(kk), console.warn(`[bloxd-wasm-client] unknown rank icon "${kk}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : fk = !0, null)
      },
      isItemName: kk => void 0 !== (0, wk.d)(kk),
      glyphsShown: kk => {
        Mk.loadFor(kk)
      },
      boardDrawn: (kk, Rk) => {
        ! function(kk, Rk, jk) {
          for (const rk of qk) jk.drawsWithout(rk, kk) && nk.add(rk);
          !Rk || ak || Kk.has(kk) || (Kk.add(kk), Kk.size > 64 && (Kk.clear(), ak = !0))
        }(kk, Rk, Mk)
      }
    }
  },
  41530: (kk, Rk, jk) => {
    function rk() {
      return jk(41532)
    }

    function Yk() {
      return jk(41534)
    }

    function Qk(kk) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(kk)
    }
    jk.d(Rk, {
      b: () => Qk,
      d: () => rk,
      h: () => Yk
    })
  },
  9668: (kk, Rk, jk) => {
    function rk(kk) {
      let Rk = Qk[kk];
      const jk = kk.split(" ");
      if (jk.splice(jk.length - 2, 2), jk.length > 0) {
        const kk = jk.join(" "),
          rk = Yk[kk];
        rk && (Rk = rk)
      }
      return Rk
    }
    jk.d(Rk, {
      c: () => Qk,
      f: () => rk
    });
    const Yk = {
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
      Qk = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41436: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk,
      f: () => Lk,
      j: () => Gk,
      k: () => Ak
    });
    var rk = jk(39237);
    const Yk = !1,
      Qk = 12e3,
      wk = 101,
      Tk = rk.e,
      ck = (() => {
        const kk = (Qk / 1e3) ** (1 / (wk - 2)),
          Rk = 1e3 / Tk,
          jk = [0, 0];
        for (let rk = 2; rk <= wk; rk++) jk.push(jk[rk - 1] + Math.round(Rk * kk ** (rk - 2)) * Tk);
        return jk
      })();

    function yk(kk) {
      return kk < wk ? ck[kk + 1] - ck[kk] : Qk
    }

    function Uk(kk) {
      return kk <= wk ? ck[Math.max(kk, 1)] : ck[wk] + (kk - wk) * Qk
    }

    function Ak(kk) {
      let Rk;
      if (kk >= ck[wk]) Rk = wk + Math.floor((kk - ck[wk]) / Qk);
      else
        for (Rk = 1; ck[Rk + 1] <= kk;) Rk++;
      return {
        level: Rk,
        xpIntoLevel: kk - Uk(Rk),
        xpForNextLevel: yk(Rk)
      }
    }
    const Ck = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Ek = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Gk(kk) {
      return Ek[function(kk) {
        var Rk;
        return (null !== (Rk = Ck.findLast((Rk => {
          let [, jk] = Rk;
          return kk >= jk
        }))) && void 0 !== Rk ? Rk : Ck[0])[0]
      }(kk)]
    }
    const Lk = "trophy"
  },
  9663: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk,
      f: () => Yk
    });
    const rk = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Yk = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wifi", "wrench", "x", "xmark"]
  },
  39237: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = 10
  },
  7841: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk
    });
    const rk = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  41532: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41534: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);