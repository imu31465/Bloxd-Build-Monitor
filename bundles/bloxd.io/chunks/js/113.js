export const id = 113;
export const ids = [113];
export const modules = {
  12855: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => yk,
      e: () => ck,
      i: () => Ek,
      j: () => Uk
    });
    var rk = jk(12815),
      Yk = jk(4435);
    const Qk = [{
        id: "shop",
        key: ".TouchInventoryKey.ShopKey",
        x: "--touch-shop-onscreen-x",
        y: "--touch-shop-onscreen-y",
        on: "--touch-shop-onscreen-on"
      }, {
        id: "bag",
        key: ".TouchInventoryKey.BagKey",
        x: "--touch-bag-onscreen-x",
        y: "--touch-bag-onscreen-y",
        on: null
      }],
      wk = ".HotBarContainer.Touch .TouchInventoryKeys";

    function Tk(kk) {
      return Qk.find((Rk => kk.matches(Rk.key)))
    }

    function ck(kk) {
      var Rk, jk;
      return null !== (Rk = null === (jk = Tk(kk)) || void 0 === jk ? void 0 : jk.id) && void 0 !== Rk ? Rk : null
    }

    function yk(kk) {
      const Rk = kk.getBoundingClientRect(),
        jk = function(kk) {
          var Rk;
          const jk = Tk(kk),
            rk = null === (Rk = kk.parentElement) || void 0 === Rk ? void 0 : Rk.style;
          return jk && rk ? {
            x: parseFloat(rk.getPropertyValue(jk.x)) || 0,
            y: parseFloat(rk.getPropertyValue(jk.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(kk);
      return {
        left: Rk.left - jk.x,
        top: Rk.top - jk.y,
        right: Rk.right - jk.x,
        bottom: Rk.bottom - jk.y,
        width: Rk.width,
        height: Rk.height,
        move: jk
      }
    }

    function Uk(kk, Rk) {
      return kk.classList.contains((0, Yk.K)(Rk))
    }

    function Ak(kk, Rk) {
      return ["hotbar", "inventory", Rk].some((Rk => kk.classList.contains((0, Yk.K)(Rk)) || "" !== kk.style.getPropertyValue((0, Yk.Q)(Rk))))
    }

    function Ck(kk) {
      return Math.abs(kk) < 1 ? 0 : Math.round(kk)
    }

    function Ek(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(kk) {
        var Rk;
        const jk = kk.defaultView;
        if (!jk || !kk.body) return null;
        let rk = Gk.get(kk);
        null !== (Rk = rk) && void 0 !== Rk && Rk.isConnected || (rk = kk.createElement("div"), rk.setAttribute("aria-hidden", "true"), rk.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", kk.body.appendChild(rk), Gk.set(kk, rk));
        const Yk = rk.getBoundingClientRect();
        if (Yk.width <= 0 || Yk.height <= 0) return null;
        return {
          top: Yk.top,
          right: jk.innerWidth - Yk.right,
          bottom: jk.innerHeight - Yk.bottom,
          left: Yk.left
        }
      }(kk);
      const jk = kk.querySelector(wk),
        Yk = kk.defaultView;
      if (!jk || !Yk || null === Rk || jk.classList.contains("InventoryOpen") || jk.closest(".TouchInventoryOpen") || jk.querySelector("[data-pressing]")) return;
      const Tk = (0, rk.F)(Yk.innerWidth, Yk.innerHeight, Rk),
        ck = Qk.map((Rk => {
          var rk;
          const Yk = jk.querySelector(Rk.key),
            Qk = Yk ? yk(Yk) : null;
          return {
            vars: Rk,
            was: null !== (rk = null === Qk || void 0 === Qk ? void 0 : Qk.move) && void 0 !== rk ? rk : {
              x: 0,
              y: 0
            },
            box: Qk && Qk.width > 0 && Qk.height > 0 ? Qk : null,
            placed: Ak(kk.documentElement, Rk.id),
            ownMove: Uk(kk.documentElement, Rk.id)
          }
        })),
        [Ek, Lk] = ck,
        Dk = Ek.box && Lk.box && !Ek.ownMove && !Lk.ownMove && (Ek.placed || Lk.placed) && Ek.box.left < Lk.box.right && Lk.box.left < Ek.box.right ? (0, rk.J)([Ek.box, Lk.box]) : null;
      for (const {
          vars: Qk,
          was: wk,
          box: yk,
          placed: Uk
        }
        of ck) {
        let kk = {
          x: 0,
          y: 0
        };
        if (Uk && !yk) continue;
        const Rk = null !== Dk && void 0 !== Dk ? Dk : Uk ? yk : null;
        if (Rk) {
          const jk = (0, rk.H)(Rk, Tk);
          kk = {
            x: Ck(jk.x),
            y: Ck(jk.y)
          }
        }
        kk.x === wk.x && kk.y === wk.y || (0 === kk.x && 0 === kk.y ? (jk.style.removeProperty(Qk.x), jk.style.removeProperty(Qk.y), Qk.on && jk.style.removeProperty(Qk.on)) : (jk.style.setProperty(Qk.x, `${kk.x}px`), jk.style.setProperty(Qk.y, `${kk.y}px`), Qk.on && jk.style.setProperty(Qk.on, "1")))
      }
    }
    const Gk = new WeakMap
  },
  12842: (kk, Rk, jk) => {
    jk.d(Rk, {
      D: () => Ik,
      G: () => Lk,
      J: () => Ek,
      K: () => yk,
      O: () => Gk,
      Q: () => qk,
      T: () => nk,
      X: () => Uk,
      c: () => Yk,
      e: () => Qk,
      h: () => Dk,
      l: () => Tk,
      n: () => wk,
      r: () => dk,
      u: () => Ak,
      x: () => Sk,
      z: () => ck
    });
    var rk = jk(12848);
    const Yk = 6,
      Qk = 4,
      wk = ["HudMove-inventory", "HudLocked-inventory"],
      Tk = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function ck(kk) {
      return kk.contains("TouchHotbar") && !kk.contains("TouchHotbarKeysAbove") && !wk.some((Rk => kk.contains(Rk)))
    }

    function yk(kk) {
      let {
        left: Rk,
        right: jk,
        height: rk,
        rowTop: wk,
        besideBottom: Tk,
        obstacles: ck
      } = kk;
      const yk = ck.filter((kk => kk.left < jk + Yk && kk.right > Rk - Yk));
      let Uk = Tk;
      for (let Yk = 0; Yk <= yk.length; Yk++) {
        const kk = yk.filter((kk => kk.top < Uk + Qk && kk.bottom > Uk - rk - Qk));
        if (0 === kk.length) break;
        Uk = Math.min(...kk.map((kk => kk.top))) - Qk
      }
      return Uk === Tk ? null : Math.ceil(wk - Uk)
    }

    function Uk(kk) {
      let {
        start: Rk,
        end: jk,
        width: rk,
        zoneRight: Qk
      } = kk;
      const wk = Math.max(0, Math.floor(jk - Rk - rk));
      return null === Qk ? 0 : Math.min(wk, Math.max(0, Math.ceil(Qk + Yk - Rk)))
    }

    function Ak(kk) {
      var Rk;
      const jk = kk.querySelector(".JoystickZone"),
        rk = null === jk || void 0 === jk ? void 0 : jk.getBoundingClientRect();
      if (!jk || !rk || 0 === rk.width) return null;
      const Yk = null === (Rk = jk.parentElement) || void 0 === Rk ? void 0 : Rk.getBoundingClientRect();
      return Yk && Yk.width > 0 ? Math.min(rk.right, Yk.left + Yk.width * Ck) : rk.right
    }
    const Ck = .35;

    function Ek(kk) {
      return Array.from(kk.children).filter((kk => !kk.classList.contains("HotBarRow")))
    }

    function Gk(kk, Rk, jk, rk) {
      let Yk = kk;
      for (let Qk = 0; Qk < Rk.length; Qk++) {
        const kk = jk(Yk),
          Qk = Rk.filter((Rk => Rk.left < kk.right && Rk.right > kk.left && Rk.top < kk.bottom && Rk.bottom > kk.top));
        if (0 === Qk.length) break;
        Yk = rk(Math.min(...Qk.map((kk => kk.top))))
      }
      return Yk
    }

    function Lk(kk) {
      return function(kk) {
        const Rk = [],
          jk = (kk, rk) => {
            const Yk = kk.getBoundingClientRect();
            if (Yk.width > 0 && Yk.height > 0) Rk.push(kk);
            else if (rk < 2)
              for (const Rk of Array.from(kk.children)) jk(Rk, rk + 1)
          };
        for (const rk of kk) jk(rk, 0);
        return Rk
      }(Ek(kk).flatMap((kk => kk.classList.contains("AuraBarWrapper") ? [] : kk.classList.contains("BottomScreenStatBarList") ? Array.from(kk.children) : [kk]))).filter((kk => !kk.matches(Dk)))
    }
    const Dk = "[data-over-keys]",
      bk = 8;

    function Bk(kk, Rk, jk) {
      const rk = (kk.top + kk.bottom) / 2;
      let Yk = kk.bottom;
      for (let wk = 0; wk <= Rk.length; wk++) {
        const jk = Yk - (kk.bottom - kk.top),
          Qk = Rk.filter((Rk => Rk.left < kk.right && Rk.right > kk.left && Rk.top < Yk + bk && Rk.bottom > jk));
        if (0 === Qk.length) break;
        const wk = Qk.reduce(((kk, Rk) => Rk.top < kk.top ? Rk : kk));
        if (wk.top < rk && wk.bottom < kk.bottom) return 0;
        Yk = wk.top - bk
      }
      const Qk = Math.ceil(kk.bottom - Yk);
      return kk.top - Qk < jk ? 0 : Qk
    }

    function Ik(kk) {
      const Rk = kk.querySelector(".BottomMiddleElements"),
        jk = Rk ? Array.from(Rk.querySelectorAll(Dk)) : [];
      if (0 === jk.length || kk.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Yk = Array.from(kk.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(rk.e).filter((kk => null !== kk));
      for (const rk of jk) {
        const kk = rk.getBoundingClientRect(),
          Rk = parseFloat(rk.style.getPropertyValue("--over-keys-lift")) || 0,
          jk = kk.width > 0 ? Bk({
            left: kk.left,
            top: kk.top + Rk,
            right: kk.right,
            bottom: kk.bottom + Rk
          }, Yk, 0) : 0;
        jk !== Rk && (0 === jk ? rk.style.removeProperty("--over-keys-lift") : rk.style.setProperty("--over-keys-lift", `${jk}px`))
      }
    }

    function dk(kk, Rk) {
      var jk;
      const rk = null === (jk = kk.querySelector(":scope > .AuraBarWrapper")) || void 0 === jk ? void 0 : jk.getBoundingClientRect();
      return (rk && rk.height > 0 ? rk.top : Rk) - Qk
    }
    const lk = ".BottomScreenMessage, [data-passing-over-row]";

    function Sk(kk, Rk, jk, rk, Yk) {
      const Qk = kk => kk.map((kk => kk.getBoundingClientRect())),
        wk = yk({
          ...jk,
          obstacles: Qk(jk.obstacles.filter((kk => !kk.matches(lk))))
        }),
        Tk = Rk.ownerDocument.defaultView,
        ck = `${null===Tk||void 0===Tk?void 0:Tk.innerWidth}x${null===Tk||void 0===Tk?void 0:Tk.innerHeight}:${rk}:${Math.round(jk.rowTop)}`,
        Uk = kk.get(Rk),
        Ak = (null === Uk || void 0 === Uk ? void 0 : Uk.at) === ck ? (Ck = Uk.rise, Ek = wk, null === Ck ? Ek : null === Ek ? Ck : Math.max(Ck, Ek)) : wk;
      var Ck, Ek;
      const Gk = yk({
        ...jk,
        besideBottom: null === Ak ? jk.besideBottom : jk.rowTop - Ak,
        obstacles: Qk(jk.obstacles)
      });
      return Yk && kk.set(Rk, {
        at: ck,
        rise: Ak
      }), null !== Gk && void 0 !== Gk ? Gk : Ak
    }

    function qk(kk, Rk, jk, rk) {
      var Yk;
      return (null === Rk || void 0 === Rk ? void 0 : Rk.shift) !== jk.shift && kk.style.setProperty(rk.shift, `${jk.shift}px`), (null === Rk || void 0 === Rk ? void 0 : Rk.rise) !== jk.rise && nk(kk, rk.riseClass, rk.rise, jk.rise), (null !== (Yk = null === Rk || void 0 === Rk ? void 0 : Rk.shift) && void 0 !== Yk ? Yk : 0) !== jk.shift
    }

    function nk(kk, Rk, jk, rk) {
      kk.classList.toggle(Rk, null !== rk), null === rk ? kk.style.removeProperty(jk) : kk.style.setProperty(jk, `${rk}px`)
    }
  },
  12836: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak
    });
    var rk = jk(12842),
      Yk = jk(4435),
      Qk = jk(1445),
      wk = jk(12855);
    const Tk = new WeakMap,
      ck = new WeakMap,
      yk = new WeakMap,
      Uk = 1.9;

    function Ak(kk) {
      Ck(kk) && Ck(kk)
    }

    function Ck(kk) {
      var Rk, jk, Ak;
      const Ck = kk.documentElement,
        Ek = Ck.classList;
      if (!Ek.contains("TouchHotbar") || !Ek.contains("TouchHotbarKeysAbove") || rk.n.some((kk => Ek.contains(kk))) || !1 !== (null === (Rk = kk.defaultView) || void 0 === Rk || null === (jk = Rk.matchMedia) || void 0 === jk ? void 0 : jk.call(Rk, Qk.f).matches)) return !1;
      const Gk = kk.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Lk = null === Gk || void 0 === Gk ? void 0 : Gk.closest(".BottomMiddleElements"),
        Dk = null === Gk || void 0 === Gk ? void 0 : Gk.parentElement,
        bk = null === Dk || void 0 === Dk ? void 0 : Dk.querySelector(".HotBarGameItemsContainer");
      if (!Gk || !Lk || !Dk || !bk || Lk.classList.contains("TouchInventoryOpen") || Gk.querySelector("[data-pressing]")) return !1;
      const Bk = function(kk, Rk) {
          const jk = kk.getBoundingClientRect();
          if (0 === jk.width) return null;
          const rk = [jk, ...Array.from(kk.children).filter((kk => {
            const jk = (0, wk.e)(kk);
            return null !== jk && !(0, wk.j)(Rk, jk)
          })).map((kk => (0, wk.d)(kk))).filter((kk => kk.width > 0))];
          return {
            left: Math.min(...rk.map((kk => kk.left))),
            top: Math.min(...rk.map((kk => kk.top))),
            right: Math.max(...rk.map((kk => kk.right))),
            bottom: Math.max(...rk.map((kk => kk.bottom)))
          }
        }(Gk, Ck),
        Ik = ck.get(Lk),
        dk = {
          shift: 0,
          rise: null
        };
      let lk = 0;
      if (Bk) {
        var Sk;
        const Rk = bk.getBoundingClientRect(),
          jk = Bk.right - Bk.left,
          Qk = Bk.bottom - Bk.top;
        dk.shift = (0, rk.X)({
          start: Rk.left,
          end: Rk.right,
          width: jk,
          zoneRight: (0, rk.u)(kk)
        });
        const ck = Dk.getBoundingClientRect().top,
          yk = (0, rk.r)(Lk, ck),
          Ak = (0, rk.G)(Lk).filter((kk => !kk.classList.contains("BottomScreenMessage"))),
          Ek = Rk.left + dk.shift;
        if (dk.rise = (0, rk.x)(Tk, Lk, {
            left: Ek,
            right: Ek + jk,
            height: Qk,
            rowTop: ck,
            besideBottom: yk,
            obstacles: Ak
          }, `${Math.round(Rk.left)}+${dk.shift}:${Math.round(jk)}x${Math.round(Qk)}`, (null !== (Sk = null === Ik || void 0 === Ik ? void 0 : Ik.shift) && void 0 !== Sk ? Sk : 0) === dk.shift), (0, wk.j)(Ck, "shop") || (0, wk.j)(Ck, "bag")) {
          const Rk = Uk * (0, Yk.V)(kk),
            jk = null !== dk.rise ? ck - dk.rise : ck - rk.e - (Gk.classList.contains("NoAuraBar") ? 0 : Rk);
          lk = Math.round(ck - rk.e - Rk - jk)
        }
      }
      return ck.set(Lk, dk), (null !== (Ak = yk.get(Lk)) && void 0 !== Ak ? Ak : 0) !== lk && (0 === lk ? Lk.style.removeProperty("--touch-keys-above-moved-drop") : Lk.style.setProperty("--touch-keys-above-moved-drop", `${lk}px`), yk.set(Lk, lk)), (0, rk.Q)(Lk, Ik, dk, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  12858: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Sk
    });
    var rk = jk(12815),
      Yk = jk(12848),
      Qk = jk(1445),
      wk = jk(12842),
      Tk = jk(12855);
    const ck = 6;
    var yk = jk(12836);
    const Uk = 8,
      Ak = 10,
      Ck = 6.5;

    function Ek(kk) {
      var Rk, jk, rk, Qk;
      const Tk = kk.querySelector(".BottomMiddleElements"),
        ck = null === Tk || void 0 === Tk || null === (Rk = Tk.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === Rk ? void 0 : Rk.getBoundingClientRect();
      if (!Tk || !ck || 0 === ck.width || Tk.classList.contains("TouchInventoryOpen")) return;
      const yk = null === (jk = Tk.querySelector(":scope > .AuraBarWrapper")) || void 0 === jk ? void 0 : jk.getBoundingClientRect(),
        Ek = parseFloat(null !== (rk = null === (Qk = kk.defaultView) || void 0 === Qk ? void 0 : Qk.getComputedStyle(kk.documentElement).fontSize) && void 0 !== rk ? rk : "") || 16,
        Gk = [...(0, wk.G)(Tk), ...Array.from(Tk.querySelectorAll(wk.h)), ...Array.from(Tk.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((kk => kk.classList.contains("TouchInventoryKey") ? (0, Yk.e)(kk) : kk.getBoundingClientRect())).filter((kk => null !== kk && kk.right > kk.left && kk.bottom > kk.top)),
        Lk = yk && yk.height > 0 ? null : function(kk) {
          let {
            slotsLeft: Rk,
            slotsRight: jk,
            slotsTop: rk,
            reach: Yk,
            minRoom: Qk,
            boxes: wk
          } = kk, Tk = jk + Uk;
          for (const yk of wk) yk.left < jk && yk.right > Rk && yk.top < rk && yk.bottom > rk - Yk && (Tk = Math.min(Tk, yk.left));
          const ck = Math.floor(Tk - Uk - Rk);
          return ck >= Qk ? ck : null
        }({
          slotsLeft: ck.left,
          slotsRight: ck.right,
          slotsTop: ck.top,
          reach: Ck * Ek,
          minRoom: Ak * Ek,
          boxes: Gk
        }),
        Dk = null === Lk ? "" : `${Lk}px`;
      Tk.style.getPropertyValue("--selected-name-room") !== Dk && (0, wk.T)(Tk, "NameOverSlots", "--selected-name-room", Lk)
    }
    var Gk = jk(12861);

    function Lk(kk) {
      var Rk, jk, rk, Yk;
      let Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rk => (0, wk.K)({
        ...kk,
        ...Rk
      });
      if (kk.shopMoved) return {
        overSlots: !0,
        shift: (0, wk.X)({
          start: kk.slotsLeft,
          end: kk.slotsRight,
          width: kk.width,
          zoneRight: kk.zoneRight
        }),
        rise: null
      };
      const Tk = null !== (Rk = kk.endLift) && void 0 !== Rk ? Rk : 0,
        ck = Math.min(null !== (jk = kk.roomWidth) && void 0 !== jk ? jk : kk.width, kk.width),
        yk = Math.min(null !== (rk = kk.roomHeight) && void 0 !== rk ? rk : kk.height, kk.height),
        Uk = Tk > 0 || ck !== kk.width || yk !== kk.height,
        Ak = {
          left: kk.endRight - ck,
          right: kk.endRight,
          height: yk,
          besideBottom: kk.endBottom,
          judge: Uk
        },
        Ck = function(kk, Rk, jk, rk) {
          const Yk = wk.c;
          return Bk(kk, Rk, jk, rk, kk.touchKeys, Yk, (kk => ({
            left: Rk.left - Yk,
            top: kk - Rk.height - Yk,
            right: Rk.right + Yk,
            bottom: kk + Yk
          })))
        }(kk, Ak, Qk(Ak), Qk);
      if (!Uk) return {
        overSlots: !1,
        shift: 0,
        rise: Dk(kk, bk(kk, Ak, Ck, Qk))
      };
      const Ek = kk.endBottom - Tk,
        Gk = null === Ck ? Ek : Math.min(Ek, kk.rowTop - Ck),
        Lk = {
          left: kk.endRight - kk.width,
          right: kk.endRight,
          height: kk.height,
          besideBottom: Gk
        },
        Ik = Gk === Ek ? Qk(Lk) : null !== (Yk = Qk(Lk)) && void 0 !== Yk ? Yk : Math.ceil(kk.rowTop - Gk);
      return {
        overSlots: !1,
        shift: 0,
        rise: Dk(kk, bk(kk, Lk, Ik, Qk))
      }
    }

    function Dk(kk, Rk) {
      return null === Rk ? null : Math.min(Rk, Math.max(0, Math.floor(kk.rowTop - kk.height)))
    }

    function bk(kk, Rk, jk, rk) {
      var Yk;
      const Qk = Rk.right - Math.max(kk.width, Ik);
      return Bk(kk, Rk, jk, rk, null !== (Yk = kk.keyFaces) && void 0 !== Yk ? Yk : [], wk.e, (jk => ({
        left: Qk,
        top: jk - Math.max(kk.height, Ik),
        right: Rk.right,
        bottom: jk
      })))
    }

    function Bk(kk, Rk, jk, rk, Yk, Qk, Tk) {
      return (0, wk.O)(jk, Yk, (jk => Tk(null === jk ? Rk.besideBottom : kk.rowTop - jk)), (jk => {
        var Yk;
        const wk = jk - Qk;
        return null !== (Yk = rk({
          ...Rk,
          besideBottom: wk,
          judge: !0
        })) && void 0 !== Yk ? Yk : Math.ceil(kk.rowTop - wk)
      }))
    }
    const Ik = 36,
      dk = new WeakMap,
      lk = new WeakMap;

    function Sk(kk) {
      let {
        inGame: Rk = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      qk(kk) && qk(kk), (0, yk.c)(kk), (0, Gk.j)(kk), Rk && (0, Tk.i)(kk), (0, wk.D)(kk), Ek(kk)
    }

    function qk(kk) {
      var Rk, jk;
      const Yk = kk.documentElement.classList,
        yk = (0, Tk.j)(kk.documentElement, "shop"),
        Uk = kk.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Ak = null === Uk || void 0 === Uk ? void 0 : Uk.parentElement,
        Ck = null === Uk || void 0 === Uk ? void 0 : Uk.closest(".BottomMiddleElements"),
        Ek = null === Ck || void 0 === Ck ? void 0 : Ck.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Uk || !Ak || !Ck || !Ek || Ck.classList.contains("TouchInventoryOpen")) return !1;
      const Gk = dk.get(Ck);
      if (function(kk, Rk) {
          var jk;
          return !(!kk.contains("TouchHotbar") || !kk.contains("TouchHotbarBagOnly")) && (wk.n.some((Rk => kk.contains(Rk))) || kk.contains("HudMove-shop") && !0 === (null === Rk || void 0 === Rk || null === (jk = Rk.matchMedia) || void 0 === jk ? void 0 : jk.call(Rk, Qk.f).matches))
        }(Yk, kk.defaultView)) return nk(Ck, Gk, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, wk.z)(Yk) || yk && (null === (Rk = kk.defaultView) || void 0 === Rk || null === (jk = Rk.matchMedia) || void 0 === jk || !jk.call(Rk, Qk.c).matches)) return !1;
      const Dk = Uk.getBoundingClientRect(),
        bk = function(kk) {
          const Rk = kk.querySelector(".BagKey"),
            jk = Rk.offsetHeight;
          if (0 === jk) return null;
          const rk = kk.getBoundingClientRect(),
            Yk = Math.max(0, Rk.getBoundingClientRect().height - jk);
          return {
            right: rk.right,
            bottom: rk.bottom - jk - ck,
            lift: Yk
          }
        }(Ak);
      if (0 === Dk.width || null === bk) return !1;
      const Bk = Ek.getBoundingClientRect(),
        Ik = Ak.getBoundingClientRect().top,
        Sk = (0, wk.G)(Ck),
        qk = Lk({
          slotsLeft: Bk.left,
          slotsRight: Bk.right,
          width: Dk.width,
          height: Dk.height,
          roomWidth: Uk.offsetWidth || Dk.width,
          roomHeight: Uk.offsetHeight || Dk.height,
          zoneRight: (0, wk.u)(kk),
          rowTop: Ik,
          obstacles: [],
          endRight: bk.right,
          endBottom: bk.bottom,
          endLift: bk.lift,
          touchKeys: (0, rk.x)(kk.querySelectorAll(ak)),
          keyFaces: Kk(kk),
          shopMoved: yk
        }, (kk => {
          var Rk, jk;
          return (0, wk.x)(lk, Ck, {
            ...kk,
            rowTop: Ik,
            obstacles: Sk
          }, `end ${Math.round(bk.bottom-kk.besideBottom)}:${Math.round(kk.right-kk.left)}x${Math.round(kk.height)}`, !(null !== (Rk = kk.judge) && void 0 !== Rk && Rk) && !(null !== (jk = null === Gk || void 0 === Gk ? void 0 : Gk.overSlots) && void 0 !== jk && jk))
        }));
      return nk(Ck, Gk, qk)
    }

    function nk(kk, Rk, jk) {
      var rk;
      dk.set(kk, jk), (null === Rk || void 0 === Rk ? void 0 : Rk.overSlots) !== jk.overSlots && kk.classList.toggle("ShopOverSlots", jk.overSlots);
      return (0, wk.Q)(kk, Rk, jk, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (rk = null === Rk || void 0 === Rk ? void 0 : Rk.overSlots) && void 0 !== rk && rk) !== jk.overSlots
    }

    function Kk(kk) {
      return Array.from(kk.querySelectorAll(ak)).flatMap((kk => {
        const Rk = kk.firstElementChild ? (0, Yk.d)(kk) : null;
        return Rk && Rk.right > Rk.left && Rk.bottom > Rk.top ? [Rk] : []
      }))
    }
    const ak = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  12861: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Bk,
      e: () => Ik,
      h: () => Lk,
      i: () => Dk,
      j: () => lk,
      l: () => dk
    });
    var rk = jk(12815),
      Yk = jk(12842),
      Qk = jk(12855),
      wk = jk(1445),
      Tk = jk(6905),
      ck = jk(7663);
    const yk = 36;

    function Uk(kk) {
      return {
        box: kk,
        gap: ck.d.minGap
      }
    }
    const Ak = new WeakMap,
      Ck = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function Ek(kk, Rk) {
      var jk;
      const rk = `${Rk.x},${Rk.y}`;
      if ((null !== (jk = Ak.get(kk)) && void 0 !== jk ? jk : "0,0") !== rk) {
        Ak.set(kk, rk);
        for (const [jk, Yk] of [
            [Ck[0], 0 === Rk.x ? "" : `${Rk.x}px`],
            [Ck[1], 0 === Rk.y ? "" : `${Rk.y}px`],
            [Ck[2], "0,0" === rk ? "" : "1"]
          ]) "" === Yk ? kk.style.removeProperty(jk) : kk.style.setProperty(jk, Yk)
      }
    }
    const Gk = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      Lk = ".LeftCentre",
      Dk = `${Lk} .CustomIcon`,
      bk = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      Bk = ".InGameHeaderAndChat",
      Ik = `${Bk} > .Chat`;

    function dk(kk) {
      const {
        classList: Rk,
        style: jk
      } = kk, rk = Rk.contains("Resting") || Rk.contains("AutorunHome");
      return [Rk.contains("Resting"), rk, jk.display, jk.width, rk ? jk.transform : "" !== jk.transform].join("|")
    }

    function lk(kk) {
      var Rk;
      const jk = kk.documentElement.classList,
        ck = kk.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Ak = null === ck || void 0 === ck ? void 0 : ck.closest(".BottomMiddleElements"),
        Ck = null !== Ak && void 0 !== Ak ? Ak : kk.querySelector(".BottomMiddleElements"),
        Lk = kk.defaultView,
        Bk = (0, Qk.j)(kk.documentElement, "shop"),
        Ik = (0, Yk.z)(jk) && !Bk;
      if (!ck || !Ak || !Lk || !jk.contains("TouchHotbar") || Bk || !Ik && (!jk.contains("TouchHotbarKeysAbove") || !0 !== (null === (Rk = Lk.matchMedia) || void 0 === Rk ? void 0 : Rk.call(Lk, wk.f).matches)) || "hidden" === getComputedStyle(ck).visibility) return void(Ck && Ek(Ck, {
        x: 0,
        y: 0
      }));
      if (ck.closest(".InventoryOpen") || kk.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const dk = function(kk, Rk) {
        const jk = kk.querySelector(".JoystickZone .Joystick"),
          Yk = null === jk || void 0 === jk ? void 0 : jk.closest(".JoystickZone");
        if (!jk || !Yk) return null;
        const Qk = jk.classList.contains("Resting"),
          wk = Qk && kk.documentElement.classList.contains(Tk.e),
          ck = function(kk) {
            let {
              resting: Rk,
              shown: jk,
              placed: rk
            } = kk;
            return Rk ? jk ? "drawn" : "none" : jk ? rk ? "hold" : "drawn" : "placeholder"
          }({
            resting: Qk || jk.classList.contains("AutorunHome"),
            shown: !wk && "none" !== Rk.getComputedStyle(jk).display,
            placed: "" !== jk.style.transform
          });
        if ("hold" === ck || "none" === ck) return "hold" === ck ? "hold" : null;
        const yk = Yk.getBoundingClientRect();
        if (0 === yk.width || 0 === yk.height) return null;
        const Uk = "drawn" === ck && (Qk || jk.classList.contains("AutorunHome")) ? function(kk, Rk) {
          const jk = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(kk.style.transform),
            rk = parseFloat(kk.style.width);
          if (!jk || !(rk > 0)) return null;
          const Yk = Rk.left + Number(jk[1]),
            Qk = Rk.top + Number(jk[2]);
          return {
            left: Yk,
            top: Qk,
            right: Yk + rk,
            bottom: Qk + rk
          }
        }(jk, yk) : null;
        if (Uk) return Uk;
        if ("drawn" === ck) {
          var Ak;
          const kk = (null !== (Ak = jk.querySelector(".JoystickBase")) && void 0 !== Ak ? Ak : jk).getBoundingClientRect();
          return kk.width > 0 ? (0, rk.k)(kk) : null
        }
        const Ck = parseFloat(jk.style.width);
        if (!(Ck > 0)) return null;
        const Ek = yk.left + .15 * Rk.innerWidth,
          Gk = yk.top + .5 * Rk.innerHeight;
        return {
          left: Ek,
          top: Gk,
          right: Ek + Ck,
          bottom: Gk + Ck
        }
      }(kk, Lk);
      if ("hold" === dk) return;
      Ek(Ak, {
        x: 0,
        y: 0
      });
      const lk = (0, Qk.d)(ck);
      if (0 === lk.width) return;
      const Sk = {
          left: Math.min(lk.left, lk.right - yk),
          top: Math.min(lk.top, lk.bottom - yk),
          right: lk.right,
          bottom: lk.bottom
        },
        qk = kk.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        nk = qk && "hidden" !== getComputedStyle(qk).visibility ? (0, Qk.d)(qk) : null,
        Kk = nk && nk.width > 0 && nk.height > 0 ? [{
          left: nk.left,
          top: Math.min(nk.top, nk.bottom - yk),
          right: Math.max(nk.right, nk.left + yk),
          bottom: nk.bottom
        }] : [],
        ak = Ik ? (0, Yk.G)(Ak) : [],
        pk = (0, rk.x)([...kk.querySelectorAll(Gk), ...ak]),
        zk = {
          left: 0,
          top: 0,
          right: Lk.innerWidth,
          bottom: Lk.innerHeight
        };
      if (Ik) return void Ek(Ak, function(kk, Rk, jk, Qk) {
        if (!Rk || !(0, rk.p)(kk, (0, rk.B)(Rk, Yk.c), 0)) return {
          x: 0,
          y: 0
        };
        const wk = (0, Yk.O)(Math.floor(Rk.top - Yk.c - kk.bottom), Qk, (Rk => ({
          left: kk.left,
          top: kk.top + Rk,
          right: kk.right,
          bottom: kk.bottom + Rk
        })), (Rk => Math.floor(Rk - Yk.c - kk.bottom)));
        return kk.top + wk >= jk.top ? {
          x: 0,
          y: wk
        } : {
          x: 0,
          y: 0
        }
      }(Sk, dk, zk, Kk.concat(pk)));
      var Fk;
      Ek(Ak, function(kk, Rk, jk, Yk, Qk) {
        var wk, Tk, ck;
        const yk = Rk.map((kk => {
            let {
              box: Rk,
              gap: jk
            } = kk;
            return (0, rk.B)(Rk, jk)
          })),
          Uk = Rk => ({
            left: kk.left + Rk.x,
            top: kk.top + Rk.y,
            right: kk.right + Rk.x,
            bottom: kk.bottom + Rk.y
          }),
          Ak = (kk, Rk) => !kk.some((kk => (0, rk.p)(Uk(Rk), kk, 0)));
        if (Ak(yk, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const Ck = yk.flatMap((Rk => [{
            x: 0,
            y: Rk.top - kk.bottom
          }, {
            x: 0,
            y: Rk.bottom - kk.top
          }, {
            x: Rk.left - kk.right,
            y: 0
          }, {
            x: Rk.right - kk.left,
            y: 0
          }])).sort(((kk, Rk) => Math.abs(kk.x) + Math.abs(kk.y) - (Math.abs(Rk.x) + Math.abs(Rk.y)))),
          Ek = kk => {
            const Rk = Uk(kk);
            return Rk.left >= jk.left && Rk.top >= jk.top && Rk.right <= jk.right && Rk.bottom <= jk.bottom
          },
          Gk = null !== (wk = null !== (Tk = null !== (ck = Ck.find((kk => Ak(yk, kk) && Ek(kk) && Ak(Yk, kk) && Ak(Qk, kk)))) && void 0 !== ck ? ck : Ck.find((kk => Ak(yk, kk) && Ek(kk) && Ak(Yk, kk)))) && void 0 !== Tk ? Tk : Ck.find(Ek)) && void 0 !== wk ? wk : Ck[0];
        return {
          x: Math.round(Gk.x),
          y: Math.round(Gk.y)
        }
      }(Sk, (dk ? [(Fk = dk, {
        box: Fk,
        gap: Yk.c
      })] : []).concat((0, rk.x)(kk.querySelectorAll(Dk)).map(Uk)), zk, Kk, pk.concat((0, rk.x)(kk.querySelectorAll(bk)))))
    }
  },
  12866: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => yk,
      f: () => Uk
    });
    var rk = jk(76),
      Yk = jk(1178),
      Qk = jk(1445),
      wk = jk(1963),
      Tk = jk(4435);

    function ck(kk, Rk) {
      return parseFloat(getComputedStyle(kk.documentElement).getPropertyValue(Rk))
    }

    function yk(kk) {
      var Rk, jk;
      if (ck(kk, "--touch-hotbar-ends-spare") >= 0) return "ends";
      const rk = kk.defaultView;
      return (!0 === (null === rk || void 0 === rk || null === (Rk = rk.matchMedia) || void 0 === Rk ? void 0 : Rk.call(rk, Qk.c).matches) || !0 === (null === rk || void 0 === rk || null === (jk = rk.matchMedia) || void 0 === jk ? void 0 : jk.call(rk, Qk.f).matches)) && !kk.documentElement.classList.contains(Tk.o) && ck(kk, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }

    function Uk() {
      const kk = (0, Yk.o)(((kk, Rk) => `${kk}:${(0,Qk.g)(kk,Rk)?"portrait":"landscape"}`)),
        [Rk, jk] = (0, rk.useState)((() => yk(document)));
      return (0, rk.useLayoutEffect)((() => {
        jk(yk(document))
      }), [kk]), (0, wk.e)(Tk.i, (() => {
        jk(yk(document))
      })), Rk
    }
  },
  12848: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ck,
      e: () => Ak,
      f: () => Lk
    });
    var rk = jk(76),
      Yk = jk(29),
      Qk = jk(12815),
      wk = jk(4435),
      Tk = jk(12828),
      ck = jk(12824),
      yk = jk(6423);

    function Uk(kk) {
      const Rk = kk.getBoundingClientRect();
      return Rk.width > 0 && Rk.height > 0 ? (0, Qk.k)(Rk) : null
    }

    function Ak(kk) {
      if (kk.classList.contains("TouchInventoryKey") && kk.classList.contains("Hidden")) return null;
      const Rk = kk.ownerDocument.documentElement.classList,
        jk = kk.classList.contains("ShopKey") ? "HudHide-shop" : kk.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== jk && (Rk.contains(jk) || Rk.contains("HudHide-inventory")) ? null : Uk(kk)
    }

    function Ck(kk) {
      const Rk = Uk(kk),
        jk = kk.firstElementChild;
      if (null === Rk) return null;
      const {
        x: rk,
        y: Yk
      } = (0, Qk.e)(Rk), wk = jk.offsetWidth / 2, Tk = jk.offsetHeight / 2;
      return {
        left: rk - wk,
        top: Yk - Tk,
        right: rk + wk,
        bottom: Yk + Tk
      }
    }
    const Ek = `.TouchInventoryKey, .TouchSprintKey, ${wk.e}`;

    function Gk(kk, Rk) {
      const jk = Rk.map((Rk => {
        const jk = kk.ownerDocument.createElement("div");
        return jk.className = `TouchSlotProbe TouchSlot${Rk}`, {
          slot: Rk,
          probe: jk
        }
      }));
      kk.append(...jk.map((kk => {
        let {
          probe: Rk
        } = kk;
        return Rk
      })));
      try {
        const rk = jk.map((kk => {
          let {
            slot: Rk,
            probe: jk
          } = kk;
          return {
            slot: Rk,
            face: Uk(jk)
          }
        }));
        if (rk.every((kk => {
            let {
              face: Rk
            } = kk;
            return null === Rk
          }))) return null;
        const Yk = [...kk.querySelectorAll(":scope > .TouchKeyHit")].filter((kk => kk.classList.contains("BoostKey") || !Rk.some((Rk => kk.classList.contains(`TouchSlot${Rk}`))))).map(Ck),
          wk = [...kk.ownerDocument.querySelectorAll(Ek)].map(Ak);
        return function(kk, Rk) {
          const jk = [...Rk],
            rk = [],
            Yk = [];
          for (const {
              face: Tk,
              slot: yk
            }
            of kk) null !== Tk && (jk.some((kk => (0, Qk.p)(Tk, kk, ck.b))) ? Yk.push(yk) : (rk.push(yk), jk.push(Tk)));
          const wk = [...rk, ...Yk];
          return kk.map((kk => {
            let {
              slot: Rk,
              face: jk
            } = kk;
            return null === jk ? Rk : wk.shift()
          }))
        }(rk, [...Yk, ...wk].filter((kk => null !== kk)))
      } finally {
        for (const {
            probe: kk
          }
          of jk) kk.remove()
      }
    }

    function Lk(kk, Rk) {
      const [jk, Qk] = (0, rk.useState)((() => (0, Tk.i)(kk)));
      return (0, rk.useLayoutEffect)((() => {
        var jk;
        const rk = Rk.current;
        if (!rk) return;
        const ck = (0, Tk.i)(kk),
          Uk = () => {
            const kk = Gk(rk, ck);
            Qk((Rk => {
              const jk = null !== kk && void 0 !== kk ? kk : Rk.length === ck.length ? Rk : ck;
              return jk.join() === Rk.join() ? Rk : jk
            }))
          };
        Uk(), window.addEventListener("resize", Uk);
        const Ak = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Uk);
        null === Ak || void 0 === Ak || Ak.observe(null !== (jk = rk.closest(".BottomRightElements")) && void 0 !== jk ? jk : rk);
        const Ck = [(0, Yk.p)(wk.i, Uk), (0, Yk.p)(yk.c, Uk), (0, Yk.p)(wk.y, Uk)];
        return () => {
          window.removeEventListener("resize", Uk), null === Ak || void 0 === Ak || Ak.disconnect();
          for (const kk of Ck) kk()
        }
      }), [kk, Rk]), jk.length === (0, Tk.i)(kk).length ? jk : (0, Tk.i)(kk)
    }
  },
  12815: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => Tk,
      D: () => Uk,
      E: () => Gk,
      F: () => Ak,
      H: () => Dk,
      J: () => Qk,
      e: () => Yk,
      i: () => yk,
      k: () => rk,
      m: () => bk,
      p: () => Lk,
      s: () => Ck,
      w: () => wk,
      x: () => ck,
      y: () => Ek
    });
    const rk = kk => ({
      left: kk.left,
      top: kk.top,
      right: kk.right,
      bottom: kk.bottom
    });

    function Yk(kk) {
      return {
        x: (kk.left + kk.right) / 2,
        y: (kk.top + kk.bottom) / 2
      }
    }

    function Qk(kk) {
      return 0 === kk.length ? null : kk.reduce(((kk, Rk) => ({
        left: Math.min(kk.left, Rk.left),
        top: Math.min(kk.top, Rk.top),
        right: Math.max(kk.right, Rk.right),
        bottom: Math.max(kk.bottom, Rk.bottom)
      })))
    }

    function wk(kk, Rk) {
      const jk = Math.max(0, (Rk - (kk.right - kk.left)) / 2),
        rk = Math.max(0, (Rk - (kk.bottom - kk.top)) / 2);
      return {
        left: kk.left - jk,
        top: kk.top - rk,
        right: kk.right + jk,
        bottom: kk.bottom + rk
      }
    }

    function Tk(kk, Rk) {
      return {
        left: kk.left - Rk,
        top: kk.top - Rk,
        right: kk.right + Rk,
        bottom: kk.bottom + Rk
      }
    }

    function ck(kk) {
      return Array.from(kk).flatMap((kk => {
        const Rk = kk.getBoundingClientRect();
        return Rk.width > 0 && Rk.height > 0 ? [rk(Rk)] : []
      }))
    }

    function yk(kk, Rk) {
      return Rk.x >= kk.left && Rk.x <= kk.right && Rk.y >= kk.top && Rk.y <= kk.bottom
    }

    function Uk(kk, Rk, jk) {
      let rk = null,
        Qk = 1 / 0;
      for (const {
          id: Yk,
          box: wk
        }
        of Rk) {
        const Rk = (wk.right - wk.left) * (wk.bottom - wk.top);
        yk(wk, kk) && Rk < Qk && (Qk = Rk, rk = Yk)
      }
      if (null !== rk) return rk;
      let Tk = 1 / 0;
      for (const {
          id: ck,
          box: Uk
        }
        of Rk) {
        if (!yk(wk(Uk, jk), kk)) continue;
        const Rk = Yk(Uk),
          Qk = Math.hypot(kk.x - Rk.x, kk.y - Rk.y);
        Qk < Tk && (Tk = Qk, rk = ck)
      }
      return rk
    }

    function Ak(kk, Rk, jk) {
      return {
        left: jk.left,
        top: jk.top,
        right: kk - jk.right,
        bottom: Rk - jk.bottom
      }
    }

    function Ck(kk, Rk, jk, rk) {
      const Yk = (kk, Rk, jk) => Math.max(Math.min(Rk, 0), Math.min(Math.max(jk, 0), kk));
      return {
        x: Yk(Rk, rk.left - kk.left, rk.right - kk.right),
        y: Yk(jk, rk.top - kk.top, rk.bottom - kk.bottom)
      }
    }

    function Ek(kk, Rk, jk, rk, Yk) {
      const Qk = kk.dx * rk + Rk,
        wk = kk.dy * Yk + jk,
        Tk = kk => Math.max(-1, Math.min(1, kk));
      return {
        dx: Tk(Qk / rk),
        dy: Tk(wk / Yk)
      }
    }

    function Gk(kk, Rk, jk, rk) {
      return Rk <= 0 || jk <= 0 ? 1 : Math.max(.05, Math.min(1, kk / Rk, rk / jk))
    }

    function Lk(kk, Rk, jk) {
      return Math.min(kk.right, Rk.right) - Math.max(kk.left, Rk.left) > jk && Math.min(kk.bottom, Rk.bottom) - Math.max(kk.top, Rk.top) > jk
    }

    function Dk(kk, Rk) {
      const jk = (kk, Rk, jk, rk) => Rk - kk > rk - jk ? jk - kk > Rk - rk ? rk - Rk : jk - kk : kk < jk ? jk - kk : Rk > rk ? rk - Rk : 0;
      return {
        x: jk(kk.left, kk.right, Rk.left, Rk.right),
        y: jk(kk.top, kk.bottom, Rk.top, Rk.bottom)
      }
    }

    function bk(kk, Rk, jk) {
      return Lk(kk, {
        left: 0,
        top: 0,
        right: Rk,
        bottom: jk
      }, 0)
    }
  },
  12806: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      d: () => dk,
      g: () => Ik,
      h: () => Bk,
      k: () => ck,
      l: () => Gk,
      m: () => Uk,
      o: () => Sk,
      q: () => lk,
      u: () => yk,
      w: () => Ek,
      y: () => Ck,
      z: () => Ak
    });
    var rk = jk(12815),
      Yk = jk(4362);
    const Qk = {
        sprint: "joystick",
        quickChat: "chat",
        jump: "cluster",
        crouch: "cluster",
        attack: "cluster",
        use: "cluster",
        extra: "cluster",
        game: "cluster",
        zoom: "cluster",
        drop: "cluster",
        inventory: "hotbar",
        shop: "inventory",
        bag: "inventory",
        ...Object.fromEntries(Yk.F.map((kk => [kk, "menu"])))
      },
      wk = kk => Yk.A.filter((Rk => Qk[Rk] === kk)),
      Tk = new Set(wk("cluster")),
      ck = new Set(wk("inventory")),
      yk = kk => "inventory" === kk || ck.has(kk),
      Uk = kk => {
        const Rk = Qk[kk];
        return void 0 === Rk ? [] : [Rk, ...Uk(Rk)]
      },
      Ak = kk => [kk, ...Uk(kk)],
      Ck = (kk, Rk, jk) => "bag" === kk && Rk ? jk("inventory") ? ["inventory"] : jk("shop") ? [kk, "shop"] : [kk] : [kk],
      Ek = (kk, Rk, jk, Yk) => {
        const Qk = kk => {
          const Qk = Rk[kk],
            {
              x: wk,
              y: Tk
            } = Qk && Yk(kk) ? (0, rk.H)(Qk, jk) : {
              x: 0,
              y: 0
            };
          return Qk && {
            left: Qk.left + wk,
            top: Qk.top + Tk,
            right: Qk.right + wk,
            bottom: Qk.bottom + Tk
          }
        };
        return kk.flatMap((kk => {
          const wk = Rk[kk];
          if ("inventory" !== kk || !wk || wk.right - wk.left <= jk.right - jk.left && wk.bottom - wk.top <= jk.bottom - jk.top) return [kk];
          const [Tk, ck] = [Qk("shop"), Qk("bag")];
          return Tk && ck && !(0, rk.p)(Tk, ck, 0) ? ["shop", "bag"].filter(Yk) : [kk]
        }))
      },
      Gk = new Map([
        ["cluster", Tk],
        ["inventory", ck]
      ]),
      Lk = ["cluster"],
      Dk = [...Lk, ...Yk.A.filter((kk => !Lk.includes(kk) && !Qk[kk]))],
      bk = kk => [kk, ...wk(kk).flatMap(bk)],
      Bk = Dk.flatMap(bk).map((kk => ({
        id: kk,
        label: `hudLayout:${kk}`,
        ...Yk.x[kk],
        parent: Qk[kk]
      }))),
      Ik = Object.fromEntries(Bk.map((kk => [kk.id, kk]))),
      dk = "data-hud-el";

    function lk(kk, Rk, jk, rk) {
      const Yk = jk(function(kk, Rk) {
          return "attack" !== kk || Rk ? Ik[kk].label : "hudLayout:attackContext"
        }(kk, Rk)),
        Qk = rk[kk];
      return Qk ? jk("hudLayout:slotWithKey", {
        slot: Yk,
        key: Qk
      }) : Yk
    }

    function Sk(kk, Rk, jk, rk) {
      return kk.map((kk => lk(kk, Rk, jk, rk))).join(", ")
    }
  },
  12828: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      d: () => Yk,
      g: () => rk,
      i: () => Qk,
      k: () => Ak,
      m: () => ck,
      q: () => Uk,
      r: () => yk,
      v: () => Tk
    });
    const rk = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Yk = {
        J: "jump",
        C: "crouch",
        A: "attack",
        P: "attack",
        U: "use",
        X: "extra",
        G: "game",
        Z: "zoom",
        D: "drop"
      };

    function Qk(kk) {
      return kk ? ["X"] : ["P", "X"]
    }
    const wk = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function Tk(kk) {
      const Rk = kk.querySelector(".InGameUi .TouchComponentsButtons");
      if (!Rk) return wk;
      const jk = {},
        Yk = {};
      for (const wk of rk) {
        const kk = Rk.querySelector(`.TouchSlot${wk} > .TouchKey`);
        if (kk) {
          var Qk, Tk;
          jk[wk] = kk.cloneNode(!0);
          const Rk = (null !== (Qk = null === (Tk = kk.querySelector(".TouchKeyLabel")) || void 0 === Tk ? void 0 : Tk.textContent) && void 0 !== Qk ? Qk : "").split(/\s+/).filter((kk => !/[\d\xd7]/.test(kk))).join(" ");
          Rk && (Yk[wk] = Rk)
        }
      }
      const ck = Rk => {
          const jk = kk.querySelector(`.InGameUi ${Rk}`);
          return null !== jk && !jk.classList.contains("Hidden")
        },
        yk = [...kk.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((kk => kk.cloneNode(!0)));
      return {
        faces: Object.keys(jk).length > 0 ? jk : null,
        names: Yk,
        shop: ck(".TouchInventoryKey.ShopKey"),
        bag: ck(".TouchInventoryKey.BagKey"),
        sprint: ck(".TouchSprintHit"),
        items: yk.length > 0 ? yk : null
      }
    }

    function ck(kk, Rk) {
      const {
        faces: jk
      } = kk;
      return null === jk || rk.some((kk => Yk[kk] === Rk && void 0 !== jk[kk]))
    }

    function yk(kk, Rk) {
      const jk = {};
      for (const rk of [...Qk(Rk), "G"]) {
        const Rk = kk.names[rk];
        Rk && (jk[Yk[rk]] = Rk)
      }
      return jk
    }

    function Uk(kk, Rk) {
      const {
        faces: jk
      } = kk;
      if (null === jk) return [];
      const rk = new Set(Object.keys(jk).map((kk => Yk[kk])));
      return Qk(Rk).filter((kk => !rk.has(Yk[kk])))
    }

    function Ak(kk, Rk) {
      kk.replaceChildren(...[...Rk.childNodes].map((kk => kk.cloneNode(!0))))
    }
  },
  12824: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      d: () => Uk
    });
    var rk = jk(12815),
      Yk = jk(12806),
      Qk = jk(4362),
      wk = jk(4428);
    const Tk = 2,
      ck = new Set(["effects"]),
      yk = (kk, Rk, jk) => {
        const rk = (0, Yk.m)(Rk).includes(kk) ? kk : (0, Yk.m)(kk).includes(Rk) ? Rk : null;
        if (null === rk || "joystick" === rk || "chat" === rk) return !1;
        const Tk = rk === kk ? Rk : kk;
        if ("menu" === rk) return (0, wk.t)(Tk, jk.hudElements[Tk]);
        if ("hotbar" !== rk || !(0, Yk.u)(Tk)) return !0;
        if ((0, Qk.M)(jk.hudElements[Tk]) || (0, Qk.M)(jk.hudElements.inventory)) return !1;
        return !(jk.hudLocked.includes(Tk) || jk.hudLocked.includes("inventory")) || (0, Qk.K)(jk.hudElements.hotbar)
      };

    function Uk(kk, Rk, jk) {
      const wk = kk => (0, Yk.z)(kk).some((kk => (0, Qk.v)(jk.hudElements, kk)));
      if (wk(kk) || ck.has(kk)) return [];
      const Uk = kk => {
          var Rk, rk;
          return "shop" === kk && 1 !== (null !== (Rk = null === (rk = jk.hudElements.bag) || void 0 === rk ? void 0 : rk[2]) && void 0 !== Rk ? Rk : 1) || (0, Yk.z)(kk).some((kk => void 0 !== jk.hudElements[kk]))
        },
        Ak = Yk.l.get(kk),
        Ck = Rk.filter((Rk => {
          let {
            id: jk
          } = Rk;
          return Ak ? Ak.has(jk) && !wk(jk) : jk === kk
        })),
        Ek = new Set;
      for (const Yk of Rk) Yk.id === kk || null !== Ak && void 0 !== Ak && Ak.has(Yk.id) || Ek.has(Yk.id) || wk(Yk.id) || ck.has(Yk.id) || Ck.some((kk => {
        let {
          id: Rk,
          box: Qk
        } = kk;
        return !yk(Rk, Yk.id, jk) && (Uk(Rk) || Uk(Yk.id)) && (0, rk.p)(Qk, Yk.box, Tk)
      })) && Ek.add(Yk.id);
      return [...Ek]
    }
  },
  10195: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      f: () => Ak
    });
    var rk = jk(76);
    const Yk = "data-tab-swipe-ignore",
      Qk = {
        [Yk]: ""
      },
      wk = 60,
      Tk = 2.5,
      ck = 700,
      yk = 24,
      Uk = `input, textarea, select, [contenteditable], [${Yk}]`;

    function Ak(kk, Rk, jk) {
      const Yk = (0, rk.useRef)(jk);
      Yk.current = jk, (0, rk.useEffect)((() => {
        const jk = kk.current;
        if (!Rk || null === jk) return;
        let rk = null;
        const Qk = kk => {
            rk = null;
            const Rk = kk.touches[0];
            1 !== kk.touches.length || !(kk.target instanceof Element) || Rk.clientX < yk || Rk.clientX > window.innerWidth - yk || null !== kk.target.closest(Uk) || (rk = {
              x: Rk.clientX,
              y: Rk.clientY,
              time: kk.timeStamp,
              target: kk.target
            })
          },
          Ak = kk => {
            const Rk = rk;
            if (rk = null, null === Rk || kk.touches.length > 0 || kk.timeStamp - Rk.time > ck) return;
            const Qk = kk.changedTouches[0],
              yk = Qk.clientX - Rk.x,
              Uk = Qk.clientY - Rk.y;
            Math.abs(yk) >= wk && Math.abs(yk) >= Tk * Math.abs(Uk) && ! function(kk, Rk) {
              for (let jk = kk; null !== jk && jk !== Rk; jk = jk.parentElement)
                if (jk.scrollWidth > jk.clientWidth + 1) {
                  const kk = getComputedStyle(jk).overflowX;
                  if ("auto" === kk || "scroll" === kk) return !0
                } return !1
            }(Rk.target, jk) && Yk.current(yk < 0 ? 1 : -1)
          },
          Ck = () => {
            rk = null
          };
        return jk.addEventListener("touchstart", Qk, {
          passive: !0
        }), jk.addEventListener("touchend", Ak, {
          passive: !0
        }), jk.addEventListener("touchcancel", Ck, {
          passive: !0
        }), () => {
          jk.removeEventListener("touchstart", Qk), jk.removeEventListener("touchend", Ak), jk.removeEventListener("touchcancel", Ck)
        }
      }), [kk, Rk])
    }
  },
  12524: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk,
      i: () => rk
    });
    const rk = "controllerOpenKeyboard",
      Yk = "controllerKeyboardVisible"
  },
  12663: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => bk,
      g: () => lk,
      k: () => dk,
      o: () => Ik,
      r: () => Sk,
      s: () => qk
    });
    var rk = jk(472),
      Yk = jk(76),
      Qk = jk(1963),
      wk = jk(1528),
      Tk = jk(29),
      ck = jk(39),
      yk = jk(12654);
    const Uk = "quickChatPhrases",
      Ak = "quickChatCustomPhrasesChanged",
      Ck = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Ek = kk => {
        if ("string" !== typeof kk) return null;
        const Rk = kk.trim().slice(0, rk.ed).trim();
        return "" === Rk || Rk.startsWith("/") ? null : Rk
      },
      Gk = kk => {
        const Rk = {};
        if (!Array.isArray(kk)) return Rk;
        for (const jk of kk) {
          if (!Array.isArray(jk)) continue;
          const kk = yk.i.find((kk => Ck[kk] === jk[0])),
            rk = Ek(jk[1]);
          void 0 !== kk && null !== rk && (Rk[kk] = rk)
        }
        return Rk
      };
    let Lk = Gk(ck.k.getItem(Uk));
    const Dk = () => {
      Lk = Gk(ck.k.getItem(Uk))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (kk => {
      kk.key !== ck.k.userKeyToStorageKey(Uk) && null !== kk.key || (Dk(), Tk.l.EA(Ak, Lk))
    }));
    const bk = () => Lk,
      Bk = kk => {
        Lk = kk;
        const Rk = (kk => yk.i.flatMap((Rk => {
          const jk = kk[Rk];
          return void 0 === jk ? [] : [
            [Ck[Rk], jk]
          ]
        })))(kk);
        0 === Rk.length ? ck.k.removeItem(Uk) : ck.k.setItem(Uk, Rk), Tk.l.EA(Ak, kk)
      },
      Ik = (kk, Rk, jk) => {
        const rk = Ek(Rk),
          Yk = {
            ...Lk
          };
        null === rk || rk === jk ? delete Yk[kk] : Yk[kk] = rk, Yk[kk] !== Lk[kk] && Bk(Yk)
      },
      dk = kk => {
        if (void 0 !== Lk[kk]) {
          const Rk = {
            ...Lk
          };
          delete Rk[kk], Bk(Rk)
        }
      },
      lk = () => {
        Object.keys(Lk).length > 0 && Bk({})
      },
      Sk = () => (0, Qk.h)(Ak, Lk),
      qk = () => {
        const {
          t: kk
        } = (0, wk.D)(), Rk = Sk();
        return (0, Yk.useMemo)((() => yk.i.map((jk => {
          var rk;
          return null !== (rk = Rk[jk]) && void 0 !== rk ? rk : kk(jk)
        }))), [kk, Rk])
      }
  },
  12654: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      i: () => rk,
      l: () => Yk
    });
    const rk = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const Yk = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(kk) {
          return !(kk - this.lastSendMs < 2e3) && (this.lastSendMs = kk, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      Qk = (kk, Rk, jk) => {
        if (!kk.startsWith("/")) return [];
        const rk = [];
        for (let Yk = Rk.length - 1; Yk >= 0 && rk.length < jk; Yk--) {
          const jk = Rk[Yk].trim();
          jk.startsWith(kk) && jk !== kk && !rk.includes(jk) && rk.push(jk)
        }
        return rk
      }
  },
  12790: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      d: () => ck
    });
    var rk = jk(21),
      Yk = jk(1802),
      Qk = jk(117);
    const wk = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function Tk() {
      return (0, Qk.isMobile)() && "function" === typeof navigator.vibrate
    }
    const ck = new class {
      constructor(kk) {
        this.deps = kk, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(kk, Rk) {
        var jk;
        if (!this.deps.enabled()) return;
        const rk = wk[kk],
          Yk = null !== Rk && void 0 !== Rk ? Rk : rk.pattern;
        if (null === Yk) return void console.warn("No vibration pattern for", kk);
        const Qk = this.deps.now();
        Qk - this.lastAnyAt < 40 && rk.priority < this.playingPriority || Qk - (null !== (jk = this.lastAt.get(kk)) && void 0 !== jk ? jk : -1 / 0) < rk.minGapMs || Qk < this.playingUntil && rk.priority < this.playingPriority || (this.lastAt.set(kk, Qk), this.lastAnyAt = Qk, this.playingUntil = Qk + Yk.reduce(((kk, Rk) => kk + Rk), 0), this.playingPriority = rk.priority, this.deps.vibrate(Yk))
      }
    }({
      vibrate: kk => {
        navigator.vibrate([...kk])
      },
      now: () => performance.now(),
      enabled: () => Tk() && rk.c.get("isTouchScreen") && rk.c.get("clientEscMenuOptions").vibration && !(0, Yk.i)()
    })
  },
  12719: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      c: () => Yk
    });
    let rk = null;

    function Yk() {
      rk = performance.now()
    }

    function Qk() {
      return rk
    }
  },
  7663: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk
    });
    const rk = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  },
  12647: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      return !kk.hidden && (Rk || !kk.isRewardedAd)
    }

    function Yk(kk) {
      return "object" === typeof kk ? kk.option : kk
    }

    function Qk(kk, Rk) {
      var jk;
      if ("dropdown" === (null === (jk = kk.userInput) || void 0 === jk ? void 0 : jk.type) && "object" === typeof kk.userInput.dropdownOptions[0]) {
        for (const jk of kk.userInput.dropdownOptions)
          if (Yk(jk) === Rk) return "object" === typeof jk ? jk.cost : kk.cost;
        console.error("Didn't find matching option for dropdown item. Item:", kk, "input:", Rk)
      }
      return kk.cost
    }

    function wk(kk, Rk, jk) {
      var rk;
      const Yk = null !== (rk = jk.excludedPlayers) && void 0 !== rk ? rk : [Rk];
      return kk.filter((kk => !Yk.includes(kk)))
    }
    jk.d(Rk, {
      d: () => Qk,
      e: () => Yk,
      i: () => wk,
      j: () => rk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);