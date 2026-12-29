export const id = 109;
export const ids = [109];
export const modules = {
  8449: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Yk,
      f: () => Vk,
      h: () => Qk,
      i: () => dk
    });
    var Xk = Ck(7630),
      Sk = Ck(8418),
      Tk = Ck(4924);
    const wk = [{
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
      ik = ".HotBarContainer.Touch .TouchInventoryKeys";

    function Gk(kk) {
      return wk.find((ek => kk.matches(ek.key)))
    }

    function Vk(kk) {
      var ek, Ck;
      return null !== (ek = null === (Ck = Gk(kk)) || void 0 === Ck ? void 0 : Ck.id) && void 0 !== ek ? ek : null
    }

    function Yk(kk) {
      const ek = kk.getBoundingClientRect(),
        Ck = function(kk) {
          var ek;
          const Ck = Gk(kk),
            Xk = null === (ek = kk.parentElement) || void 0 === ek ? void 0 : ek.style;
          return Ck && Xk ? {
            x: parseFloat(Xk.getPropertyValue(Ck.x)) || 0,
            y: parseFloat(Xk.getPropertyValue(Ck.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(kk);
      return {
        left: ek.left - Ck.x,
        top: ek.top - Ck.y,
        right: ek.right - Ck.x,
        bottom: ek.bottom - Ck.y,
        width: ek.width,
        height: ek.height,
        move: Ck
      }
    }

    function dk(kk, ek) {
      return kk.classList.contains((0, Tk.F)(ek))
    }

    function uk(kk, ek) {
      return ["hotbar", "inventory", ek].some((ek => kk.classList.contains((0, Tk.F)(ek)) || "" !== kk.style.getPropertyValue((0, Tk.R)(ek))))
    }

    function Kk(kk) {
      return Math.abs(kk) < 1 ? 0 : Math.round(kk)
    }

    function Qk(kk) {
      var ek, Ck;
      let Tk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(kk) {
        var ek;
        const Ck = kk.defaultView;
        if (!Ck || !kk.body) return null;
        let Xk = Jk.get(kk);
        null !== (ek = Xk) && void 0 !== ek && ek.isConnected || (Xk = kk.createElement("div"), Xk.setAttribute("aria-hidden", "true"), Xk.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", kk.body.appendChild(Xk), Jk.set(kk, Xk));
        const Sk = Xk.getBoundingClientRect();
        if (Sk.width <= 0 || Sk.height <= 0) return null;
        return {
          top: Sk.top,
          right: Ck.innerWidth - Sk.right,
          bottom: Ck.innerHeight - Sk.bottom,
          left: Sk.left
        }
      }(kk);
      const Gk = kk.querySelector(ik),
        Vk = kk.defaultView;
      if (!Gk || !Vk || null === Tk || Gk.classList.contains("InventoryOpen") || Gk.closest(".TouchInventoryOpen") || Gk.querySelector("[data-pressing]")) return;
      const Qk = Xk.c.heldHudSize(),
        Pk = (0, Sk.I)(null !== (ek = null === Qk || void 0 === Qk ? void 0 : Qk.width) && void 0 !== ek ? ek : Vk.innerWidth, null !== (Ck = null === Qk || void 0 === Qk ? void 0 : Qk.height) && void 0 !== Ck ? Ck : Vk.innerHeight, Tk),
        xk = wk.map((ek => {
          var Ck;
          const Xk = Gk.querySelector(ek.key),
            Sk = Xk ? Yk(Xk) : null;
          return {
            vars: ek,
            was: null !== (Ck = null === Sk || void 0 === Sk ? void 0 : Sk.move) && void 0 !== Ck ? Ck : {
              x: 0,
              y: 0
            },
            box: Sk && Sk.width > 0 && Sk.height > 0 ? Sk : null,
            placed: uk(kk.documentElement, ek.id),
            ownMove: dk(kk.documentElement, ek.id)
          }
        })),
        [ck, Ak] = xk,
        yk = ck.box && Ak.box && !ck.ownMove && !Ak.ownMove && (ck.placed || Ak.placed) && ck.box.left < Ak.box.right && Ak.box.left < ck.box.right ? (0, Sk.P)([ck.box, Ak.box]) : null;
      for (const {
          vars: Xk,
          was: wk,
          box: ik,
          placed: Yk
        }
        of xk) {
        let kk = {
          x: 0,
          y: 0
        };
        if (Yk && !ik) continue;
        const ek = null !== yk && void 0 !== yk ? yk : Yk ? ik : null;
        if (ek) {
          const Ck = (0, Sk.L)(ek, Pk);
          kk = {
            x: Kk(Ck.x),
            y: Kk(Ck.y)
          }
        }
        kk.x === wk.x && kk.y === wk.y || (0 === kk.x && 0 === kk.y ? (Gk.style.removeProperty(Xk.x), Gk.style.removeProperty(Xk.y), Xk.on && Gk.style.removeProperty(Xk.on)) : (Gk.style.setProperty(Xk.x, `${kk.x}px`), Gk.style.setProperty(Xk.y, `${kk.y}px`), Xk.on && Gk.style.setProperty(Xk.on, "1")))
      }
    }
    const Jk = new WeakMap
  },
  8445: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Kk,
      C: () => Vk,
      G: () => Qk,
      H: () => lk,
      J: () => pk,
      M: () => Yk,
      c: () => Sk,
      g: () => Tk,
      i: () => Pk,
      j: () => ik,
      l: () => wk,
      m: () => yk,
      p: () => dk,
      q: () => Rk,
      t: () => Gk,
      u: () => Ak,
      y: () => Jk
    });
    var Xk = Ck(8423);
    const Sk = 6,
      Tk = 4,
      wk = ["HudMove-inventory", "HudLocked-inventory"],
      ik = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function Gk(kk) {
      return kk.contains("TouchHotbar") && !kk.contains("TouchHotbarKeysAbove") && !wk.some((ek => kk.contains(ek)))
    }

    function Vk(kk) {
      let {
        left: ek,
        right: Ck,
        height: Xk,
        rowTop: wk,
        besideBottom: ik,
        obstacles: Gk
      } = kk;
      const Vk = Gk.filter((kk => kk.left < Ck + Sk && kk.right > ek - Sk));
      let Yk = ik;
      for (let Sk = 0; Sk <= Vk.length; Sk++) {
        const kk = Vk.filter((kk => kk.top < Yk + Tk && kk.bottom > Yk - Xk - Tk));
        if (0 === kk.length) break;
        Yk = Math.min(...kk.map((kk => kk.top))) - Tk
      }
      return Yk === ik ? null : Math.ceil(wk - Yk)
    }

    function Yk(kk) {
      let {
        start: ek,
        end: Ck,
        width: Xk,
        zoneRight: Tk
      } = kk;
      const wk = Math.max(0, Math.floor(Ck - ek - Xk));
      return null === Tk ? 0 : Math.min(wk, Math.max(0, Math.ceil(Tk + Sk - ek)))
    }

    function dk(kk) {
      var ek;
      const Ck = kk.querySelector(".JoystickZone"),
        Xk = null === Ck || void 0 === Ck ? void 0 : Ck.getBoundingClientRect();
      if (!Ck || !Xk || 0 === Xk.width) return null;
      const Sk = null === (ek = Ck.parentElement) || void 0 === ek ? void 0 : ek.getBoundingClientRect();
      return Sk && Sk.width > 0 ? Math.min(Xk.right, Sk.left + Sk.width * uk) : Xk.right
    }
    const uk = .35;

    function Kk(kk) {
      return Array.from(kk.children).filter((kk => !kk.classList.contains("HotBarRow")))
    }

    function Qk(kk, ek, Ck, Xk) {
      let Sk = kk;
      for (let Tk = 0; Tk < ek.length; Tk++) {
        const kk = Ck(Sk),
          Tk = ek.filter((ek => ek.left < kk.right && ek.right > kk.left && ek.top < kk.bottom && ek.bottom > kk.top));
        if (0 === Tk.length) break;
        Sk = Xk(Math.min(...Tk.map((kk => kk.top))))
      }
      return Sk
    }

    function Jk(kk) {
      return function(kk) {
        const ek = [],
          Ck = (kk, Xk) => {
            const Sk = kk.getBoundingClientRect();
            if (Sk.width > 0 && Sk.height > 0) ek.push(kk);
            else if (Xk < 2)
              for (const ek of Array.from(kk.children)) Ck(ek, Xk + 1)
          };
        for (const Xk of kk) Ck(Xk, 0);
        return ek
      }(Kk(kk).flatMap((kk => kk.classList.contains("AuraBarWrapper") ? [] : kk.classList.contains("BottomScreenStatBarList") ? Array.from(kk.children) : [kk]))).filter((kk => !kk.matches(Pk)))
    }
    const Pk = "[data-over-keys]",
      xk = 8;

    function ck(kk, ek, Ck) {
      const Xk = (kk.top + kk.bottom) / 2;
      let Sk = kk.bottom;
      for (let wk = 0; wk <= ek.length; wk++) {
        const Ck = Sk - (kk.bottom - kk.top),
          Tk = ek.filter((ek => ek.left < kk.right && ek.right > kk.left && ek.top < Sk + xk && ek.bottom > Ck));
        if (0 === Tk.length) break;
        const wk = Tk.reduce(((kk, ek) => ek.top < kk.top ? ek : kk));
        if (wk.top < Xk && wk.bottom < kk.bottom) return 0;
        Sk = wk.top - xk
      }
      const Tk = Math.ceil(kk.bottom - Sk);
      return kk.top - Tk < Ck ? 0 : Tk
    }

    function Ak(kk) {
      const ek = kk.querySelector(".BottomMiddleElements"),
        Ck = ek ? Array.from(ek.querySelectorAll(Pk)) : [];
      if (0 === Ck.length || kk.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Sk = Array.from(kk.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Xk.g).filter((kk => null !== kk));
      for (const Xk of Ck) {
        const kk = Xk.getBoundingClientRect(),
          ek = parseFloat(Xk.style.getPropertyValue("--over-keys-lift")) || 0,
          Ck = kk.width > 0 ? ck({
            left: kk.left,
            top: kk.top + ek,
            right: kk.right,
            bottom: kk.bottom + ek
          }, Sk, 0) : 0;
        Ck !== ek && (0 === Ck ? Xk.style.removeProperty("--over-keys-lift") : Xk.style.setProperty("--over-keys-lift", `${Ck}px`))
      }
    }

    function yk(kk, ek) {
      var Ck;
      const Xk = null === (Ck = kk.querySelector(":scope > .AuraBarWrapper")) || void 0 === Ck ? void 0 : Ck.getBoundingClientRect();
      return (Xk && Xk.height > 0 ? Xk.top : ek) - Tk
    }
    const Uk = ".BottomScreenMessage, [data-passing-over-row]";

    function Rk(kk, ek, Ck, Xk, Sk) {
      const Tk = kk => kk.map((kk => kk.getBoundingClientRect())),
        wk = Vk({
          ...Ck,
          obstacles: Tk(Ck.obstacles.filter((kk => !kk.matches(Uk))))
        }),
        ik = ek.ownerDocument.defaultView,
        Gk = `${null===ik||void 0===ik?void 0:ik.innerWidth}x${null===ik||void 0===ik?void 0:ik.innerHeight}:${Xk}:${Math.round(Ck.rowTop)}`,
        Yk = kk.get(ek),
        dk = (null === Yk || void 0 === Yk ? void 0 : Yk.at) === Gk ? (uk = Yk.rise, Kk = wk, null === uk ? Kk : null === Kk ? uk : Math.max(uk, Kk)) : wk;
      var uk, Kk;
      const Qk = Vk({
        ...Ck,
        besideBottom: null === dk ? Ck.besideBottom : Ck.rowTop - dk,
        obstacles: Tk(Ck.obstacles)
      });
      return Sk && kk.set(ek, {
        at: Gk,
        rise: dk
      }), null !== Qk && void 0 !== Qk ? Qk : dk
    }

    function lk(kk, ek, Ck, Xk) {
      var Sk;
      return (null === ek || void 0 === ek ? void 0 : ek.shift) !== Ck.shift && kk.style.setProperty(Xk.shift, `${Ck.shift}px`), (null === ek || void 0 === ek ? void 0 : ek.rise) !== Ck.rise && pk(kk, Xk.riseClass, Xk.rise, Ck.rise), (null !== (Sk = null === ek || void 0 === ek ? void 0 : ek.shift) && void 0 !== Sk ? Sk : 0) !== Ck.shift
    }

    function pk(kk, ek, Ck, Xk) {
      kk.classList.toggle(ek, null !== Xk), null === Xk ? kk.style.removeProperty(Ck) : kk.style.setProperty(Ck, `${Xk}px`)
    }
  },
  8454: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => dk
    });
    var Xk = Ck(8445),
      Sk = Ck(4924),
      Tk = Ck(1411),
      wk = Ck(8449);
    const ik = new WeakMap,
      Gk = new WeakMap,
      Vk = new WeakMap,
      Yk = 1.9;

    function dk(kk) {
      uk(kk) && uk(kk)
    }

    function uk(kk) {
      var ek, Ck, dk;
      const uk = kk.documentElement,
        Kk = uk.classList;
      if (!Kk.contains("TouchHotbar") || !Kk.contains("TouchHotbarKeysAbove") || Xk.l.some((kk => Kk.contains(kk))) || !1 !== (null === (ek = kk.defaultView) || void 0 === ek || null === (Ck = ek.matchMedia) || void 0 === Ck ? void 0 : Ck.call(ek, Tk.c).matches)) return !1;
      const Qk = kk.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Jk = null === Qk || void 0 === Qk ? void 0 : Qk.closest(".BottomMiddleElements"),
        Pk = null === Qk || void 0 === Qk ? void 0 : Qk.parentElement,
        xk = null === Pk || void 0 === Pk ? void 0 : Pk.querySelector(".HotBarGameItemsContainer");
      if (!Qk || !Jk || !Pk || !xk || Jk.classList.contains("TouchInventoryOpen") || Qk.querySelector("[data-pressing]")) return !1;
      const ck = function(kk, ek) {
          const Ck = kk.getBoundingClientRect();
          if (0 === Ck.width) return null;
          const Xk = [Ck, ...Array.from(kk.children).filter((kk => {
            const Ck = (0, wk.f)(kk);
            return null !== Ck && !(0, wk.i)(ek, Ck)
          })).map((kk => (0, wk.d)(kk))).filter((kk => kk.width > 0))];
          return {
            left: Math.min(...Xk.map((kk => kk.left))),
            top: Math.min(...Xk.map((kk => kk.top))),
            right: Math.max(...Xk.map((kk => kk.right))),
            bottom: Math.max(...Xk.map((kk => kk.bottom)))
          }
        }(Qk, uk),
        Ak = Gk.get(Jk),
        yk = {
          shift: 0,
          rise: null
        };
      let Uk = 0;
      if (ck) {
        var Rk;
        const ek = xk.getBoundingClientRect(),
          Ck = ck.right - ck.left,
          Tk = ck.bottom - ck.top;
        yk.shift = (0, Xk.M)({
          start: ek.left,
          end: ek.right,
          width: Ck,
          zoneRight: (0, Xk.p)(kk)
        });
        const Gk = Pk.getBoundingClientRect().top,
          Vk = (0, Xk.m)(Jk, Gk),
          dk = (0, Xk.y)(Jk).filter((kk => !kk.classList.contains("BottomScreenMessage"))),
          Kk = ek.left + yk.shift;
        if (yk.rise = (0, Xk.q)(ik, Jk, {
            left: Kk,
            right: Kk + Ck,
            height: Tk,
            rowTop: Gk,
            besideBottom: Vk,
            obstacles: dk
          }, `${Math.round(ek.left)}+${yk.shift}:${Math.round(Ck)}x${Math.round(Tk)}`, (null !== (Rk = null === Ak || void 0 === Ak ? void 0 : Ak.shift) && void 0 !== Rk ? Rk : 0) === yk.shift), (0, wk.i)(uk, "shop") || (0, wk.i)(uk, "bag")) {
          const ek = Yk * (0, Sk.V)(kk),
            Ck = null !== yk.rise ? Gk - yk.rise : Gk - Xk.g - (Qk.classList.contains("NoAuraBar") ? 0 : ek);
          Uk = Math.round(Gk - Xk.g - ek - Ck)
        }
      }
      return Gk.set(Jk, yk), (null !== (dk = Vk.get(Jk)) && void 0 !== dk ? dk : 0) !== Uk && (0 === Uk ? Jk.style.removeProperty("--touch-keys-above-moved-drop") : Jk.style.setProperty("--touch-keys-above-moved-drop", `${Uk}px`), Vk.set(Jk, Uk)), (0, Xk.H)(Jk, Ak, yk, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  8414: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => fk,
      h: () => Rk
    });
    var Xk = Ck(8418),
      Sk = Ck(8423),
      Tk = Ck(1411),
      wk = Ck(8445),
      ik = Ck(8449);
    const Gk = 6;
    var Vk = Ck(8454);
    const Yk = 8,
      dk = 10,
      uk = 6.5;

    function Kk(kk) {
      var ek, Ck, Xk, Tk;
      const ik = kk.querySelector(".BottomMiddleElements"),
        Gk = null === ik || void 0 === ik || null === (ek = ik.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === ek ? void 0 : ek.getBoundingClientRect();
      if (!ik || !Gk || 0 === Gk.width || ik.classList.contains("TouchInventoryOpen")) return;
      const Vk = null === (Ck = ik.querySelector(":scope > .AuraBarWrapper")) || void 0 === Ck ? void 0 : Ck.getBoundingClientRect(),
        Kk = parseFloat(null !== (Xk = null === (Tk = kk.defaultView) || void 0 === Tk ? void 0 : Tk.getComputedStyle(kk.documentElement).fontSize) && void 0 !== Xk ? Xk : "") || 16,
        Qk = [...(0, wk.y)(ik), ...Array.from(ik.querySelectorAll(wk.i)), ...Array.from(ik.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((kk => kk.classList.contains("TouchInventoryKey") ? (0, Sk.g)(kk) : kk.getBoundingClientRect())).filter((kk => null !== kk && kk.right > kk.left && kk.bottom > kk.top)),
        Jk = Vk && Vk.height > 0 ? null : function(kk) {
          let {
            slotsLeft: ek,
            slotsRight: Ck,
            slotsTop: Xk,
            reach: Sk,
            minRoom: Tk,
            boxes: wk
          } = kk, ik = Ck + Yk;
          for (const Vk of wk) Vk.left < Ck && Vk.right > ek && Vk.top < Xk && Vk.bottom > Xk - Sk && (ik = Math.min(ik, Vk.left));
          const Gk = Math.floor(ik - Yk - ek);
          return Gk >= Tk ? Gk : null
        }({
          slotsLeft: Gk.left,
          slotsRight: Gk.right,
          slotsTop: Gk.top,
          reach: uk * Kk,
          minRoom: dk * Kk,
          boxes: Qk
        }),
        Pk = null === Jk ? "" : `${Jk}px`;
      ik.style.getPropertyValue("--selected-name-room") !== Pk && (0, wk.J)(ik, "NameOverSlots", "--selected-name-room", Jk)
    }
    var Qk = Ck(8460);

    function Jk(kk) {
      var ek, Ck, Xk, Sk;
      let Tk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ek => (0, wk.C)({
        ...kk,
        ...ek
      });
      if (kk.shopMoved) return {
        overSlots: !0,
        shift: (0, wk.M)({
          start: kk.slotsLeft,
          end: kk.slotsRight,
          width: kk.width,
          zoneRight: kk.zoneRight
        }),
        rise: null
      };
      const ik = null !== (ek = kk.endLift) && void 0 !== ek ? ek : 0,
        Gk = Math.min(null !== (Ck = kk.roomWidth) && void 0 !== Ck ? Ck : kk.width, kk.width),
        Vk = Math.min(null !== (Xk = kk.roomHeight) && void 0 !== Xk ? Xk : kk.height, kk.height),
        Yk = ik > 0 || Gk !== kk.width || Vk !== kk.height,
        dk = {
          left: kk.endRight - Gk,
          right: kk.endRight,
          height: Vk,
          besideBottom: kk.endBottom,
          judge: Yk
        },
        uk = function(kk, ek, Ck, Xk) {
          const Sk = wk.c;
          return ck(kk, ek, Ck, Xk, kk.touchKeys, Sk, (kk => ({
            left: ek.left - Sk,
            top: kk - ek.height - Sk,
            right: ek.right + Sk,
            bottom: kk + Sk
          })))
        }(kk, dk, Tk(dk), Tk);
      if (!Yk) return {
        overSlots: !1,
        shift: 0,
        rise: Pk(kk, xk(kk, dk, uk, Tk))
      };
      const Kk = kk.endBottom - ik,
        Qk = null === uk ? Kk : Math.min(Kk, kk.rowTop - uk),
        Jk = {
          left: kk.endRight - kk.width,
          right: kk.endRight,
          height: kk.height,
          besideBottom: Qk
        },
        Ak = Qk === Kk ? Tk(Jk) : null !== (Sk = Tk(Jk)) && void 0 !== Sk ? Sk : Math.ceil(kk.rowTop - Qk);
      return {
        overSlots: !1,
        shift: 0,
        rise: Pk(kk, xk(kk, Jk, Ak, Tk))
      }
    }

    function Pk(kk, ek) {
      return null === ek ? null : Math.min(ek, Math.max(0, Math.floor(kk.rowTop - kk.height)))
    }

    function xk(kk, ek, Ck, Xk) {
      var Sk;
      const Tk = ek.right - Math.max(kk.width, Ak);
      return ck(kk, ek, Ck, Xk, null !== (Sk = kk.keyFaces) && void 0 !== Sk ? Sk : [], wk.g, (Ck => ({
        left: Tk,
        top: Ck - Math.max(kk.height, Ak),
        right: ek.right,
        bottom: Ck
      })))
    }

    function ck(kk, ek, Ck, Xk, Sk, Tk, ik) {
      return (0, wk.G)(Ck, Sk, (Ck => ik(null === Ck ? ek.besideBottom : kk.rowTop - Ck)), (Ck => {
        var Sk;
        const wk = Ck - Tk;
        return null !== (Sk = Xk({
          ...ek,
          besideBottom: wk,
          judge: !0
        })) && void 0 !== Sk ? Sk : Math.ceil(kk.rowTop - wk)
      }))
    }
    const Ak = 36,
      yk = new WeakMap,
      Uk = new WeakMap;

    function Rk(kk) {
      let {
        inGame: ek = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      lk(kk) && lk(kk), (0, Vk.c)(kk), (0, Qk.n)(kk), ek && (0, ik.h)(kk), (0, wk.u)(kk), Kk(kk)
    }

    function lk(kk) {
      var ek, Ck;
      const Sk = kk.documentElement.classList,
        Vk = (0, ik.i)(kk.documentElement, "shop"),
        Yk = kk.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        dk = null === Yk || void 0 === Yk ? void 0 : Yk.parentElement,
        uk = null === Yk || void 0 === Yk ? void 0 : Yk.closest(".BottomMiddleElements"),
        Kk = null === uk || void 0 === uk ? void 0 : uk.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Yk || !dk || !uk || !Kk || uk.classList.contains("TouchInventoryOpen")) return !1;
      const Qk = yk.get(uk);
      if (function(kk, ek) {
          var Ck;
          return !(!kk.contains("TouchHotbar") || !kk.contains("TouchHotbarBagOnly")) && (wk.l.some((ek => kk.contains(ek))) || kk.contains("HudMove-shop") && !0 === (null === ek || void 0 === ek || null === (Ck = ek.matchMedia) || void 0 === Ck ? void 0 : Ck.call(ek, Tk.c).matches))
        }(Sk, kk.defaultView)) return pk(uk, Qk, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, wk.t)(Sk) || Vk && (null === (ek = kk.defaultView) || void 0 === ek || null === (Ck = ek.matchMedia) || void 0 === Ck || !Ck.call(ek, Tk.b).matches)) return !1;
      const Pk = Yk.getBoundingClientRect(),
        xk = function(kk) {
          const ek = kk.querySelector(".BagKey"),
            Ck = ek.offsetHeight;
          if (0 === Ck) return null;
          const Xk = kk.getBoundingClientRect(),
            Sk = Math.max(0, ek.getBoundingClientRect().height - Ck);
          return {
            right: Xk.right,
            bottom: Xk.bottom - Ck - Gk,
            lift: Sk
          }
        }(dk);
      if (0 === Pk.width || null === xk) return !1;
      const ck = Kk.getBoundingClientRect(),
        Ak = dk.getBoundingClientRect().top,
        Rk = (0, wk.y)(uk),
        lk = Jk({
          slotsLeft: ck.left,
          slotsRight: ck.right,
          width: Pk.width,
          height: Pk.height,
          roomWidth: Yk.offsetWidth || Pk.width,
          roomHeight: Yk.offsetHeight || Pk.height,
          zoneRight: (0, wk.p)(kk),
          rowTop: Ak,
          obstacles: [],
          endRight: xk.right,
          endBottom: xk.bottom,
          endLift: xk.lift,
          touchKeys: (0, Xk.t)(kk.querySelectorAll(fk)),
          keyFaces: nk(kk),
          shopMoved: Vk
        }, (kk => {
          var ek, Ck;
          return (0, wk.q)(Uk, uk, {
            ...kk,
            rowTop: Ak,
            obstacles: Rk
          }, `end ${Math.round(xk.bottom-kk.besideBottom)}:${Math.round(kk.right-kk.left)}x${Math.round(kk.height)}`, !(null !== (ek = kk.judge) && void 0 !== ek && ek) && !(null !== (Ck = null === Qk || void 0 === Qk ? void 0 : Qk.overSlots) && void 0 !== Ck && Ck))
        }));
      return pk(uk, Qk, lk)
    }

    function pk(kk, ek, Ck) {
      var Xk;
      yk.set(kk, Ck), (null === ek || void 0 === ek ? void 0 : ek.overSlots) !== Ck.overSlots && kk.classList.toggle("ShopOverSlots", Ck.overSlots);
      return (0, wk.H)(kk, ek, Ck, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (Xk = null === ek || void 0 === ek ? void 0 : ek.overSlots) && void 0 !== Xk && Xk) !== Ck.overSlots
    }

    function nk(kk) {
      return Array.from(kk.querySelectorAll(fk)).flatMap((kk => {
        const ek = kk.firstElementChild ? (0, Sk.e)(kk) : null;
        return ek && ek.right > ek.left && ek.bottom > ek.top ? [ek] : []
      }))
    }
    const fk = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  8460: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ck,
      g: () => Ak,
      k: () => Jk,
      l: () => Pk,
      n: () => Uk,
      r: () => yk
    });
    var Xk = Ck(8418),
      Sk = Ck(8445),
      Tk = Ck(8449),
      wk = Ck(1411),
      ik = Ck(7594),
      Gk = Ck(8380);
    const Vk = 36;

    function Yk(kk) {
      return {
        box: kk,
        gap: Gk.d.minGap
      }
    }
    const dk = new WeakMap,
      uk = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function Kk(kk, ek) {
      var Ck;
      const Xk = `${ek.x},${ek.y}`;
      if ((null !== (Ck = dk.get(kk)) && void 0 !== Ck ? Ck : "0,0") !== Xk) {
        dk.set(kk, Xk);
        for (const [Ck, Sk] of [
            [uk[0], 0 === ek.x ? "" : `${ek.x}px`],
            [uk[1], 0 === ek.y ? "" : `${ek.y}px`],
            [uk[2], "0,0" === Xk ? "" : "1"]
          ]) "" === Sk ? kk.style.removeProperty(Ck) : kk.style.setProperty(Ck, Sk)
      }
    }
    const Qk = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      Jk = ".LeftCentre",
      Pk = `${Jk} .CustomIcon`,
      xk = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      ck = ".InGameHeaderAndChat",
      Ak = `${ck} > .Chat`;

    function yk(kk) {
      const {
        classList: ek,
        style: Ck
      } = kk, Xk = ek.contains("Resting") || ek.contains("AutorunHome");
      return [ek.contains("Resting"), Xk, Ck.display, Ck.width, Xk ? Ck.transform : "" !== Ck.transform].join("|")
    }

    function Uk(kk) {
      var ek;
      const Ck = kk.documentElement.classList,
        Gk = kk.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        dk = null === Gk || void 0 === Gk ? void 0 : Gk.closest(".BottomMiddleElements"),
        uk = null !== dk && void 0 !== dk ? dk : kk.querySelector(".BottomMiddleElements"),
        Jk = kk.defaultView,
        ck = (0, Tk.i)(kk.documentElement, "shop"),
        Ak = (0, Sk.t)(Ck) && !ck;
      if (!Gk || !dk || !Jk || !Ck.contains("TouchHotbar") || ck || !Ak && (!Ck.contains("TouchHotbarKeysAbove") || !0 !== (null === (ek = Jk.matchMedia) || void 0 === ek ? void 0 : ek.call(Jk, wk.c).matches)) || "hidden" === getComputedStyle(Gk).visibility) return void(uk && Kk(uk, {
        x: 0,
        y: 0
      }));
      if (Gk.closest(".InventoryOpen") || kk.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const yk = function(kk, ek) {
        const Ck = kk.querySelector(".JoystickZone .Joystick"),
          Sk = null === Ck || void 0 === Ck ? void 0 : Ck.closest(".JoystickZone");
        if (!Ck || !Sk) return null;
        const Tk = Ck.classList.contains("Resting"),
          wk = Tk && kk.documentElement.classList.contains(ik.c),
          Gk = function(kk) {
            let {
              resting: ek,
              shown: Ck,
              placed: Xk
            } = kk;
            return ek ? Ck ? "drawn" : "none" : Ck ? Xk ? "hold" : "drawn" : "placeholder"
          }({
            resting: Tk || Ck.classList.contains("AutorunHome"),
            shown: !wk && "none" !== ek.getComputedStyle(Ck).display,
            placed: "" !== Ck.style.transform
          });
        if ("hold" === Gk || "none" === Gk) return "hold" === Gk ? "hold" : null;
        const Vk = Sk.getBoundingClientRect();
        if (0 === Vk.width || 0 === Vk.height) return null;
        const Yk = "drawn" === Gk && (Tk || Ck.classList.contains("AutorunHome")) ? function(kk, ek) {
          const Ck = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(kk.style.transform),
            Xk = parseFloat(kk.style.width);
          if (!Ck || !(Xk > 0)) return null;
          const Sk = ek.left + Number(Ck[1]),
            Tk = ek.top + Number(Ck[2]);
          return {
            left: Sk,
            top: Tk,
            right: Sk + Xk,
            bottom: Tk + Xk
          }
        }(Ck, Vk) : null;
        if (Yk) return Yk;
        if ("drawn" === Gk) {
          var dk;
          const kk = (null !== (dk = Ck.querySelector(".JoystickBase")) && void 0 !== dk ? dk : Ck).getBoundingClientRect();
          return kk.width > 0 ? (0, Xk.g)(kk) : null
        }
        const uk = parseFloat(Ck.style.width);
        if (!(uk > 0)) return null;
        const Kk = Vk.left + .15 * ek.innerWidth,
          Qk = Vk.top + .5 * ek.innerHeight;
        return {
          left: Kk,
          top: Qk,
          right: Kk + uk,
          bottom: Qk + uk
        }
      }(kk, Jk);
      if ("hold" === yk) return;
      Kk(dk, {
        x: 0,
        y: 0
      });
      const Uk = (0, Tk.d)(Gk);
      if (0 === Uk.width) return;
      const Rk = {
          left: Math.min(Uk.left, Uk.right - Vk),
          top: Math.min(Uk.top, Uk.bottom - Vk),
          right: Uk.right,
          bottom: Uk.bottom
        },
        lk = kk.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        pk = lk && "hidden" !== getComputedStyle(lk).visibility ? (0, Tk.d)(lk) : null,
        nk = pk && pk.width > 0 && pk.height > 0 ? [{
          left: pk.left,
          top: Math.min(pk.top, pk.bottom - Vk),
          right: Math.max(pk.right, pk.left + Vk),
          bottom: pk.bottom
        }] : [],
        fk = Ak ? (0, Sk.y)(dk) : [],
        Zk = (0, Xk.t)([...kk.querySelectorAll(Qk), ...fk]),
        ak = {
          left: 0,
          top: 0,
          right: Jk.innerWidth,
          bottom: Jk.innerHeight
        };
      if (Ak) return void Kk(dk, function(kk, ek, Ck, Tk) {
        if (!ek || !(0, Xk.k)(kk, (0, Xk.A)(ek, Sk.c), 0)) return {
          x: 0,
          y: 0
        };
        const wk = (0, Sk.G)(Math.floor(ek.top - Sk.c - kk.bottom), Tk, (ek => ({
          left: kk.left,
          top: kk.top + ek,
          right: kk.right,
          bottom: kk.bottom + ek
        })), (ek => Math.floor(ek - Sk.c - kk.bottom)));
        return kk.top + wk >= Ck.top ? {
          x: 0,
          y: wk
        } : {
          x: 0,
          y: 0
        }
      }(Rk, yk, ak, nk.concat(Zk)));
      var qk;
      Kk(dk, function(kk, ek, Ck, Sk, Tk) {
        var wk, ik, Gk;
        const Vk = ek.map((kk => {
            let {
              box: ek,
              gap: Ck
            } = kk;
            return (0, Xk.A)(ek, Ck)
          })),
          Yk = ek => ({
            left: kk.left + ek.x,
            top: kk.top + ek.y,
            right: kk.right + ek.x,
            bottom: kk.bottom + ek.y
          }),
          dk = (kk, ek) => !kk.some((kk => (0, Xk.k)(Yk(ek), kk, 0)));
        if (dk(Vk, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const uk = Vk.flatMap((ek => [{
            x: 0,
            y: ek.top - kk.bottom
          }, {
            x: 0,
            y: ek.bottom - kk.top
          }, {
            x: ek.left - kk.right,
            y: 0
          }, {
            x: ek.right - kk.left,
            y: 0
          }])).sort(((kk, ek) => Math.abs(kk.x) + Math.abs(kk.y) - (Math.abs(ek.x) + Math.abs(ek.y)))),
          Kk = kk => {
            const ek = Yk(kk);
            return ek.left >= Ck.left && ek.top >= Ck.top && ek.right <= Ck.right && ek.bottom <= Ck.bottom
          },
          Qk = null !== (wk = null !== (ik = null !== (Gk = uk.find((kk => dk(Vk, kk) && Kk(kk) && dk(Sk, kk) && dk(Tk, kk)))) && void 0 !== Gk ? Gk : uk.find((kk => dk(Vk, kk) && Kk(kk) && dk(Sk, kk)))) && void 0 !== ik ? ik : uk.find(Kk)) && void 0 !== wk ? wk : uk[0];
        return {
          x: Math.round(Qk.x),
          y: Math.round(Qk.y)
        }
      }(Rk, (yk ? [(qk = yk, {
        box: qk,
        gap: Sk.c
      })] : []).concat((0, Xk.t)(kk.querySelectorAll(Pk)).map(Yk)), ak, nk, Zk.concat((0, Xk.t)(kk.querySelectorAll(xk)))))
    }
  },
  8467: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => uk,
      f: () => Kk,
      g: () => Qk,
      i: () => Ak
    });
    var Xk = Ck(62),
      Sk = Ck(21),
      Tk = Ck(7630),
      wk = Ck(1168),
      ik = Ck(1411),
      Gk = Ck(1994),
      Vk = Ck(4765),
      Yk = Ck(4823),
      dk = Ck(4924);
    const uk = "--touch-hotbar-ends-spare";

    function Kk(kk, ek) {
      return parseFloat(getComputedStyle(kk.documentElement).getPropertyValue(ek))
    }

    function Qk(kk) {
      var ek, Ck;
      if (Kk(kk, uk) >= 0) return "ends";
      const Xk = kk.defaultView;
      return (!0 === (null === Xk || void 0 === Xk || null === (ek = Xk.matchMedia) || void 0 === ek ? void 0 : ek.call(Xk, ik.b).matches) || !0 === (null === Xk || void 0 === Xk || null === (Ck = Xk.matchMedia) || void 0 === Ck ? void 0 : Ck.call(Xk, ik.c).matches)) && !kk.documentElement.classList.contains(dk.i) && Kk(kk, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }
    const [, Jk, , Pk] = dk.N, xk = new WeakMap;

    function ck(kk) {
      var ek;
      const Ck = Tk.c.isHeld(),
        Xk = (0, Yk.t)(),
        Gk = null !== (ek = xk.get(Xk)) && void 0 !== ek ? ek : new Map,
        Vk = function() {
          const {
            left: kk,
            right: ek
          } = Sk.b.get("notchSize"), {
            style: Ck,
            classList: Xk
          } = document.documentElement;
          return [...(0, wk.e)(((kk, ek) => [kk, (0, ik.f)(kk, ek), (0, ik.l)(kk, ek)])), Sk.b.get("isTouchScreen"), Math.min(kk, ek), Math.max(kk, ek), Ck.getPropertyValue("--ui-size"), Ck.getPropertyValue(Pk), Ck.getPropertyValue(Jk), Xk.contains(dk.i)].join("|")
        }(),
        ck = Gk.get(Vk);
      if (void 0 !== ck && ("ends" !== ck.place || ck.join === kk)) return ck.place;
      const Ak = Qk(document);
      return void 0 !== ck ? (ck.join = kk, Ck || "bagOnly" !== Ak || (ck.place = Ak), ck.place) : (Ck || Number.isNaN(Kk(document, uk)) || xk.set(Xk, Gk.set(Vk, {
        place: Ak,
        join: kk
      })), Ak)
    }

    function Ak() {
      const kk = (0, wk.m)(((kk, ek) => `${kk}:${(0,ik.f)(kk,ek)?"portrait":"landscape"}`)),
        {
          left: ek,
          right: Ck
        } = (0, Sk.r)(["notchSize"]).notchSize,
        Yk = (0, Vk.i)(),
        [uk, Kk] = (0, Xk.useState)((() => ck(Yk))),
        Qk = (0, Xk.useCallback)((() => {
          Tk.c.heldHudSize() || Kk(ck(Yk))
        }), [Yk]);
      return (0, Xk.useLayoutEffect)(Qk, [Qk, kk, ek, Ck]), (0, Gk.h)(dk.e, Qk), (0, Xk.useEffect)((() => Tk.c.onRelease(Qk)), [Qk]), uk
    }
  },
  8423: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk,
      g: () => dk,
      h: () => Jk
    });
    var Xk = Ck(62),
      Sk = Ck(26),
      Tk = Ck(8418),
      wk = Ck(4924),
      ik = Ck(8432),
      Gk = Ck(8439),
      Vk = Ck(7059);

    function Yk(kk) {
      const ek = kk.getBoundingClientRect();
      return ek.width > 0 && ek.height > 0 ? (0, Tk.g)(ek) : null
    }

    function dk(kk) {
      if (kk.classList.contains("TouchInventoryKey") && kk.classList.contains("Hidden")) return null;
      const ek = kk.ownerDocument.documentElement.classList,
        Ck = kk.classList.contains("ShopKey") ? "HudHide-shop" : kk.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== Ck && (ek.contains(Ck) || ek.contains("HudHide-inventory")) ? null : Yk(kk)
    }

    function uk(kk) {
      const ek = Yk(kk),
        Ck = kk.firstElementChild;
      if (null === ek) return null;
      const {
        x: Xk,
        y: Sk
      } = (0, Tk.b)(ek), wk = Ck.offsetWidth / 2, ik = Ck.offsetHeight / 2;
      return {
        left: Xk - wk,
        top: Sk - ik,
        right: Xk + wk,
        bottom: Sk + ik
      }
    }
    const Kk = `.TouchInventoryKey, .TouchSprintKey, ${wk.c}`;

    function Qk(kk, ek) {
      const Ck = ek.map((ek => {
        const Ck = kk.ownerDocument.createElement("div");
        return Ck.className = `TouchSlotProbe TouchSlot${ek}`, {
          slot: ek,
          probe: Ck
        }
      }));
      kk.append(...Ck.map((kk => {
        let {
          probe: ek
        } = kk;
        return ek
      })));
      try {
        const Xk = Ck.map((kk => {
          let {
            slot: ek,
            probe: Ck
          } = kk;
          return {
            slot: ek,
            face: Yk(Ck)
          }
        }));
        if (Xk.every((kk => {
            let {
              face: ek
            } = kk;
            return null === ek
          }))) return null;
        const Sk = [...kk.querySelectorAll(":scope > .TouchKeyHit")].filter((kk => kk.classList.contains("BoostKey") || !ek.some((ek => kk.classList.contains(`TouchSlot${ek}`))))).map(uk),
          wk = [...kk.ownerDocument.querySelectorAll(Kk)].map(dk);
        return function(kk, ek) {
          const Ck = [...ek],
            Xk = [],
            Sk = [];
          for (const {
              face: ik,
              slot: Vk
            }
            of kk) null !== ik && (Ck.some((kk => (0, Tk.k)(ik, kk, Gk.d))) ? Sk.push(Vk) : (Xk.push(Vk), Ck.push(ik)));
          const wk = [...Xk, ...Sk];
          return kk.map((kk => {
            let {
              slot: ek,
              face: Ck
            } = kk;
            return null === Ck ? ek : wk.shift()
          }))
        }(Xk, [...Sk, ...wk].filter((kk => null !== kk)))
      } finally {
        for (const {
            probe: kk
          }
          of Ck) kk.remove()
      }
    }

    function Jk(kk, ek) {
      const [Ck, Tk] = (0, Xk.useState)((() => (0, ik.j)(kk)));
      return (0, Xk.useLayoutEffect)((() => {
        var Ck;
        const Xk = ek.current;
        if (!Xk) return;
        const Gk = (0, ik.j)(kk),
          Yk = () => {
            const kk = Qk(Xk, Gk);
            Tk((ek => {
              const Ck = null !== kk && void 0 !== kk ? kk : ek.length === Gk.length ? ek : Gk;
              return Ck.join() === ek.join() ? ek : Ck
            }))
          };
        Yk(), window.addEventListener("resize", Yk);
        const dk = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Yk);
        null === dk || void 0 === dk || dk.observe(null !== (Ck = Xk.closest(".BottomRightElements")) && void 0 !== Ck ? Ck : Xk);
        const uk = [(0, Sk.l)(wk.e, Yk), (0, Sk.l)(Vk.b, Yk), (0, Sk.l)(wk.q, Yk)];
        return () => {
          window.removeEventListener("resize", Yk), null === dk || void 0 === dk || dk.disconnect();
          for (const kk of uk) kk()
        }
      }), [kk, ek]), Ck.length === (0, ik.j)(kk).length ? Ck : (0, ik.j)(kk)
    }
  },
  8418: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => ik,
      C: () => Yk,
      G: () => Qk,
      I: () => dk,
      L: () => Pk,
      P: () => Tk,
      b: () => Sk,
      f: () => Vk,
      g: () => Xk,
      j: () => xk,
      k: () => Jk,
      o: () => uk,
      q: () => wk,
      t: () => Gk,
      w: () => Kk
    });
    const Xk = kk => ({
      left: kk.left,
      top: kk.top,
      right: kk.right,
      bottom: kk.bottom
    });

    function Sk(kk) {
      return {
        x: (kk.left + kk.right) / 2,
        y: (kk.top + kk.bottom) / 2
      }
    }

    function Tk(kk) {
      return 0 === kk.length ? null : kk.reduce(((kk, ek) => ({
        left: Math.min(kk.left, ek.left),
        top: Math.min(kk.top, ek.top),
        right: Math.max(kk.right, ek.right),
        bottom: Math.max(kk.bottom, ek.bottom)
      })))
    }

    function wk(kk, ek) {
      const Ck = Math.max(0, (ek - (kk.right - kk.left)) / 2),
        Xk = Math.max(0, (ek - (kk.bottom - kk.top)) / 2);
      return {
        left: kk.left - Ck,
        top: kk.top - Xk,
        right: kk.right + Ck,
        bottom: kk.bottom + Xk
      }
    }

    function ik(kk, ek) {
      return {
        left: kk.left - ek,
        top: kk.top - ek,
        right: kk.right + ek,
        bottom: kk.bottom + ek
      }
    }

    function Gk(kk) {
      return Array.from(kk).flatMap((kk => {
        const ek = kk.getBoundingClientRect();
        return ek.width > 0 && ek.height > 0 ? [Xk(ek)] : []
      }))
    }

    function Vk(kk, ek) {
      return ek.x >= kk.left && ek.x <= kk.right && ek.y >= kk.top && ek.y <= kk.bottom
    }

    function Yk(kk, ek, Ck) {
      let Xk = null,
        Tk = 1 / 0;
      for (const {
          id: Sk,
          box: wk
        }
        of ek) {
        const ek = (wk.right - wk.left) * (wk.bottom - wk.top);
        Vk(wk, kk) && ek < Tk && (Tk = ek, Xk = Sk)
      }
      if (null !== Xk) return Xk;
      let ik = 1 / 0;
      for (const {
          id: Gk,
          box: Yk
        }
        of ek) {
        if (!Vk(wk(Yk, Ck), kk)) continue;
        const ek = Sk(Yk),
          Tk = Math.hypot(kk.x - ek.x, kk.y - ek.y);
        Tk < ik && (ik = Tk, Xk = Gk)
      }
      return Xk
    }

    function dk(kk, ek, Ck) {
      return {
        left: Ck.left,
        top: Ck.top,
        right: kk - Ck.right,
        bottom: ek - Ck.bottom
      }
    }

    function uk(kk, ek, Ck, Xk) {
      const Sk = (kk, ek, Ck) => Math.max(Math.min(ek, 0), Math.min(Math.max(Ck, 0), kk));
      return {
        x: Sk(ek, Xk.left - kk.left, Xk.right - kk.right),
        y: Sk(Ck, Xk.top - kk.top, Xk.bottom - kk.bottom)
      }
    }

    function Kk(kk, ek, Ck, Xk, Sk) {
      const Tk = kk.dx * Xk + ek,
        wk = kk.dy * Sk + Ck,
        ik = kk => Math.max(-1, Math.min(1, kk));
      return {
        dx: ik(Tk / Xk),
        dy: ik(wk / Sk)
      }
    }

    function Qk(kk, ek, Ck, Xk) {
      return ek <= 0 || Ck <= 0 ? 1 : Math.max(.05, Math.min(1, kk / ek, Xk / Ck))
    }

    function Jk(kk, ek, Ck) {
      return Math.min(kk.right, ek.right) - Math.max(kk.left, ek.left) > Ck && Math.min(kk.bottom, ek.bottom) - Math.max(kk.top, ek.top) > Ck
    }

    function Pk(kk, ek) {
      const Ck = (kk, ek, Ck, Xk) => ek - kk > Xk - Ck ? Ck - kk > ek - Xk ? Xk - ek : Ck - kk : kk < Ck ? Ck - kk : ek > Xk ? Xk - ek : 0;
      return {
        x: Ck(kk.left, kk.right, ek.left, ek.right),
        y: Ck(kk.top, kk.bottom, ek.top, ek.bottom)
      }
    }

    function xk(kk, ek, Ck) {
      return Jk(kk, {
        left: 0,
        top: 0,
        right: ek,
        bottom: Ck
      }, 0)
    }
  },
  8443: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Kk,
      B: () => xk,
      D: () => Pk,
      G: () => Jk,
      d: () => dk,
      f: () => fk,
      i: () => nk,
      m: () => uk,
      o: () => ck,
      r: () => Qk,
      u: () => pk,
      w: () => ak,
      x: () => Zk
    });
    var Xk = Ck(8418),
      Sk = Ck(4823);
    const Tk = {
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
        ...Object.fromEntries(Sk.M.map((kk => [kk, "menu"])))
      },
      wk = {
        ...Tk,
        ...Object.fromEntries(Sk.$.map((kk => [kk, "menuRow"])))
      },
      ik = ["menuRow", "menuChat", "social"],
      Gk = Sk.D.filter((kk => !ik.includes(kk))),
      Vk = Gk.filter((kk => !(0, Sk.W)(kk, !0) && "chat" !== kk && "quickChat" !== kk)).flatMap((kk => "menu" === kk ? ["menuRow", ...Sk.$] : [kk])),
      Yk = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ck = ek ? wk : Tk;
        return (ek ? Vk : Gk).filter((ek => Ck[ek] === kk))
      },
      dk = new Set(Yk("cluster")),
      uk = new Set(Yk("inventory")),
      Kk = kk => "inventory" === kk || uk.has(kk),
      Qk = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ck = (ek ? wk : Tk)[kk];
        return void 0 === Ck ? [] : [Ck, ...Qk(Ck, ek)]
      },
      Jk = function(kk) {
        return [kk, ...Qk(kk, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])]
      },
      Pk = (kk, ek, Ck) => "bag" === kk && ek ? Ck("inventory") ? ["inventory"] : Ck("shop") ? [kk, "shop"] : [kk] : [kk],
      xk = (kk, ek, Ck, Sk) => {
        const Tk = kk => {
          const Tk = ek[kk],
            {
              x: wk,
              y: ik
            } = Tk && Sk(kk) ? (0, Xk.L)(Tk, Ck) : {
              x: 0,
              y: 0
            };
          return Tk && {
            left: Tk.left + wk,
            top: Tk.top + ik,
            right: Tk.right + wk,
            bottom: Tk.bottom + ik
          }
        };
        return kk.flatMap((kk => {
          const wk = ek[kk];
          if ("inventory" !== kk || !wk || wk.right - wk.left <= Ck.right - Ck.left && wk.bottom - wk.top <= Ck.bottom - Ck.top) return [kk];
          const [ik, Gk] = [Tk("shop"), Tk("bag")];
          return ik && Gk && !(0, Xk.k)(ik, Gk, 0) ? ["shop", "bag"].filter(Sk) : [kk]
        }))
      },
      ck = new Map([
        ["cluster", dk],
        ["inventory", uk]
      ]),
      Ak = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return {
          id: kk,
          label: `hudLayout:${kk}`,
          ...Sk.C[kk],
          parent: (ek ? wk : Tk)[kk]
        }
      },
      yk = ["cluster"],
      Uk = kk => {
        const ek = kk ? wk : Tk,
          Ck = ek => [ek, ...Yk(ek, kk).flatMap(Ck)],
          Xk = [...yk, ...(kk ? Vk : Gk).filter((kk => !yk.includes(kk) && !ek[kk]))];
        return Xk.flatMap(Ck).map((ek => Ak(ek, kk)))
      },
      Rk = Uk(!1),
      lk = Uk(!0),
      pk = kk => kk ? lk : Rk,
      nk = Object.fromEntries(Sk.D.map((kk => [kk, Ak(kk)]))),
      fk = "data-hud-el";

    function Zk(kk, ek, Ck, Xk) {
      const Sk = Ck(function(kk, ek) {
          return "attack" !== kk || ek ? nk[kk].label : "hudLayout:attackContext"
        }(kk, ek)),
        Tk = Xk[kk];
      return Tk ? Ck("hudLayout:slotWithKey", {
        slot: Sk,
        key: Tk
      }) : Sk
    }

    function ak(kk, ek, Ck, Xk) {
      return kk.map((kk => Zk(kk, ek, Ck, Xk))).join(", ")
    }
  },
  8432: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      f: () => Sk,
      i: () => Xk,
      j: () => Tk,
      k: () => dk,
      n: () => Gk,
      p: () => Yk,
      s: () => Vk,
      v: () => ik
    });
    const Xk = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Sk = {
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

    function Tk(kk) {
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

    function ik(kk) {
      const ek = kk.querySelector(".InGameUi .TouchComponentsButtons");
      if (!ek) return wk;
      const Ck = {},
        Sk = {};
      for (const wk of Xk) {
        const kk = ek.querySelector(`.TouchSlot${wk} > .TouchKey`);
        if (kk) {
          var Tk, ik;
          Ck[wk] = kk.cloneNode(!0);
          const ek = (null !== (Tk = null === (ik = kk.querySelector(".TouchKeyLabel")) || void 0 === ik ? void 0 : ik.textContent) && void 0 !== Tk ? Tk : "").split(/\s+/).filter((kk => !/[\d\xd7]/.test(kk))).join(" ");
          ek && (Sk[wk] = ek)
        }
      }
      const Gk = ek => {
          const Ck = kk.querySelector(`.InGameUi ${ek}`);
          return null !== Ck && !Ck.classList.contains("Hidden")
        },
        Vk = [...kk.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((kk => kk.cloneNode(!0)));
      return {
        faces: Object.keys(Ck).length > 0 ? Ck : null,
        names: Sk,
        shop: Gk(".TouchInventoryKey.ShopKey"),
        bag: Gk(".TouchInventoryKey.BagKey"),
        sprint: Gk(".TouchSprintHit"),
        items: Vk.length > 0 ? Vk : null
      }
    }

    function Gk(kk, ek) {
      const {
        faces: Ck
      } = kk;
      return null === Ck || Xk.some((kk => Sk[kk] === ek && void 0 !== Ck[kk]))
    }

    function Vk(kk, ek) {
      const Ck = {};
      for (const Xk of [...Tk(ek), "G"]) {
        const ek = kk.names[Xk];
        ek && (Ck[Sk[Xk]] = ek)
      }
      return Ck
    }

    function Yk(kk, ek) {
      const {
        faces: Ck
      } = kk;
      if (null === Ck) return [];
      const Xk = new Set(Object.keys(Ck).map((kk => Sk[kk])));
      return Tk(ek).filter((kk => !Xk.has(Sk[kk])))
    }

    function dk(kk, ek) {
      kk.replaceChildren(...[...ek.childNodes].map((kk => kk.cloneNode(!0))))
    }
  },
  8439: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      g: () => Yk
    });
    var Xk = Ck(8418),
      Sk = Ck(8443),
      Tk = Ck(4823),
      wk = Ck(4911);
    const ik = 2,
      Gk = new Set(["effects"]),
      Vk = (kk, ek, Ck, Xk) => {
        const ik = (0, Sk.r)(ek, Xk).includes(kk) ? kk : (0, Sk.r)(kk, Xk).includes(ek) ? ek : null;
        if (null === ik || "joystick" === ik || "chat" === ik) return !1;
        const Gk = ik === kk ? ek : kk;
        if ((0, Tk.X)(ik)) return (0, wk.n)(Gk, Ck.hudElements[Gk], Xk);
        if ("hotbar" !== ik || !(0, Sk.A)(Gk)) return !0;
        if ((0, Tk.U)(Ck.hudElements[Gk]) || (0, Tk.U)(Ck.hudElements.inventory)) return !1;
        return !(Ck.hudLocked.includes(Gk) || Ck.hudLocked.includes("inventory")) || (0, Tk.R)(Ck.hudElements.hotbar)
      };

    function Yk(kk, ek, Ck) {
      let wk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Yk = kk => (0, Sk.G)(kk, wk).some((kk => (0, Tk.z)(Ck.hudElements, kk)));
      if (Yk(kk) || Gk.has(kk)) return [];
      const dk = kk => {
          var ek, Xk;
          return "shop" === kk && 1 !== (null !== (ek = null === (Xk = Ck.hudElements.bag) || void 0 === Xk ? void 0 : Xk[2]) && void 0 !== ek ? ek : 1) || (0, Sk.G)(kk, wk).some((kk => void 0 !== Ck.hudElements[kk]))
        },
        uk = Sk.o.get(kk),
        Kk = ek.filter((ek => {
          let {
            id: Ck
          } = ek;
          return uk ? uk.has(Ck) && !Yk(Ck) : Ck === kk
        })),
        Qk = new Set;
      for (const Sk of ek) Sk.id === kk || null !== uk && void 0 !== uk && uk.has(Sk.id) || Qk.has(Sk.id) || Yk(Sk.id) || Gk.has(Sk.id) || Kk.some((kk => {
        let {
          id: ek,
          box: Tk
        } = kk;
        return !Vk(ek, Sk.id, Ck, wk) && (dk(ek) || dk(Sk.id)) && (0, Xk.k)(Tk, Sk.box, ik)
      })) && Qk.add(Sk.id);
      return [...Qk]
    }
  },
  8380: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk
    });
    const Xk = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);