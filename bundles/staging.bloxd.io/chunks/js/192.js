export const id = 192;
export const ids = [192];
export const modules = {
  11452: (ff, tf, If) => {
    If.d(tf, {
      c: () => df,
      g: () => af,
      k: () => uf,
      l: () => sf
    });
    var bf = If(11421),
      ef = If(4089);
    const Lf = [{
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
      nf = ".HotBarContainer.Touch .TouchInventoryKeys";

    function Ef(ff) {
      return Lf.find((tf => ff.matches(tf.key)))
    }

    function af(ff) {
      var tf, If;
      return null !== (tf = null === (If = Ef(ff)) || void 0 === If ? void 0 : If.id) && void 0 !== tf ? tf : null
    }

    function df(ff) {
      const tf = ff.getBoundingClientRect(),
        If = function(ff) {
          var tf;
          const If = Ef(ff),
            bf = null === (tf = ff.parentElement) || void 0 === tf ? void 0 : tf.style;
          return If && bf ? {
            x: parseFloat(bf.getPropertyValue(If.x)) || 0,
            y: parseFloat(bf.getPropertyValue(If.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(ff);
      return {
        left: tf.left - If.x,
        top: tf.top - If.y,
        right: tf.right - If.x,
        bottom: tf.bottom - If.y,
        width: tf.width,
        height: tf.height,
        move: If
      }
    }

    function sf(ff, tf) {
      return ff.classList.contains((0, ef.N)(tf))
    }

    function Df(ff, tf) {
      return ["hotbar", "inventory", tf].some((tf => ff.classList.contains((0, ef.N)(tf)) || "" !== ff.style.getPropertyValue((0, ef.V)(tf))))
    }

    function zf(ff) {
      return Math.abs(ff) < 1 ? 0 : Math.round(ff)
    }

    function uf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ff) {
        var tf;
        const If = ff.defaultView;
        if (!If || !ff.body) return null;
        let bf = Xf.get(ff);
        null !== (tf = bf) && void 0 !== tf && tf.isConnected || (bf = ff.createElement("div"), bf.setAttribute("aria-hidden", "true"), bf.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", ff.body.appendChild(bf), Xf.set(ff, bf));
        const ef = bf.getBoundingClientRect();
        if (ef.width <= 0 || ef.height <= 0) return null;
        return {
          top: ef.top,
          right: If.innerWidth - ef.right,
          bottom: If.innerHeight - ef.bottom,
          left: ef.left
        }
      }(ff);
      const If = ff.querySelector(nf),
        ef = ff.defaultView;
      if (!If || !ef || null === tf || If.classList.contains("InventoryOpen") || If.closest(".TouchInventoryOpen") || If.querySelector("[data-pressing]")) return;
      const Ef = (0, bf.B)(ef.innerWidth, ef.innerHeight, tf),
        af = Lf.map((tf => {
          var bf;
          const ef = If.querySelector(tf.key),
            Lf = ef ? df(ef) : null;
          return {
            vars: tf,
            was: null !== (bf = null === Lf || void 0 === Lf ? void 0 : Lf.move) && void 0 !== bf ? bf : {
              x: 0,
              y: 0
            },
            box: Lf && Lf.width > 0 && Lf.height > 0 ? Lf : null,
            placed: Df(ff.documentElement, tf.id),
            ownMove: sf(ff.documentElement, tf.id)
          }
        })),
        [uf, of] = af,
        Cf = uf.box && of.box && !uf.ownMove && !of.ownMove && (uf.placed || of.placed) && uf.box.left < of.box.right && of.box.left < uf.box.right ? (0, bf.G)([uf.box, of.box]) : null;
      for (const {
          vars: Lf,
          was: nf,
          box: df,
          placed: sf
        }
        of af) {
        let ff = {
          x: 0,
          y: 0
        };
        if (sf && !df) continue;
        const tf = null !== Cf && void 0 !== Cf ? Cf : sf ? df : null;
        if (tf) {
          const If = (0, bf.E)(tf, Ef);
          ff = {
            x: zf(If.x),
            y: zf(If.y)
          }
        }
        ff.x === nf.x && ff.y === nf.y || (0 === ff.x && 0 === ff.y ? (If.style.removeProperty(Lf.x), If.style.removeProperty(Lf.y), Lf.on && If.style.removeProperty(Lf.on)) : (If.style.setProperty(Lf.x, `${ff.x}px`), If.style.setProperty(Lf.y, `${ff.y}px`), Lf.on && If.style.setProperty(Lf.on, "1")))
      }
    }
    const Xf = new WeakMap
  },
  11445: (ff, tf, If) => {
    If.d(tf, {
      A: () => Xf,
      E: () => zf,
      G: () => af,
      J: () => uf,
      L: () => Of,
      O: () => kf,
      S: () => df,
      d: () => ef,
      h: () => Lf,
      i: () => of,
      j: () => nf,
      n: () => Jf,
      q: () => sf,
      u: () => Tf,
      v: () => Ef,
      z: () => Uf
    });
    var bf = If(11450);
    const ef = 6,
      Lf = 4,
      nf = ["HudMove-inventory", "HudLocked-inventory"];

    function Ef(ff) {
      return ff.contains("TouchHotbar") && !ff.contains("TouchHotbarKeysAbove") && !nf.some((tf => ff.contains(tf)))
    }

    function af(ff) {
      let {
        left: tf,
        right: If,
        height: bf,
        rowTop: nf,
        besideBottom: Ef,
        obstacles: af
      } = ff;
      const df = af.filter((ff => ff.left < If + ef && ff.right > tf - ef));
      let sf = Ef;
      for (let ef = 0; ef <= df.length; ef++) {
        const ff = df.filter((ff => ff.top < sf + Lf && ff.bottom > sf - bf - Lf));
        if (0 === ff.length) break;
        sf = Math.min(...ff.map((ff => ff.top))) - Lf
      }
      return sf === Ef ? null : Math.ceil(nf - sf)
    }

    function df(ff) {
      let {
        start: tf,
        end: If,
        width: bf,
        zoneRight: Lf
      } = ff;
      const nf = Math.max(0, Math.floor(If - tf - bf));
      return null === Lf ? 0 : Math.min(nf, Math.max(0, Math.ceil(Lf + ef - tf)))
    }

    function sf(ff) {
      var tf;
      const If = ff.querySelector(".JoystickZone"),
        bf = null === If || void 0 === If ? void 0 : If.getBoundingClientRect();
      if (!If || !bf || 0 === bf.width) return null;
      const ef = null === (tf = If.parentElement) || void 0 === tf ? void 0 : tf.getBoundingClientRect();
      return ef && ef.width > 0 ? Math.min(bf.right, ef.left + ef.width * Df) : bf.right
    }
    const Df = .35;

    function zf(ff) {
      return Array.from(ff.children).filter((ff => !ff.classList.contains("HotBarRow")))
    }

    function uf(ff, tf, If, bf) {
      let ef = ff;
      for (let Lf = 0; Lf < tf.length; Lf++) {
        const ff = If(ef),
          Lf = tf.filter((tf => tf.left < ff.right && tf.right > ff.left && tf.top < ff.bottom && tf.bottom > ff.top));
        if (0 === Lf.length) break;
        ef = bf(Math.min(...Lf.map((ff => ff.top))))
      }
      return ef
    }

    function Xf(ff) {
      return function(ff) {
        const tf = [],
          If = (ff, bf) => {
            const ef = ff.getBoundingClientRect();
            if (ef.width > 0 && ef.height > 0) tf.push(ff);
            else if (bf < 2)
              for (const tf of Array.from(ff.children)) If(tf, bf + 1)
          };
        for (const bf of ff) If(bf, 0);
        return tf
      }(zf(ff).flatMap((ff => ff.classList.contains("AuraBarWrapper") ? [] : ff.classList.contains("BottomScreenStatBarList") ? Array.from(ff.children) : [ff]))).filter((ff => !ff.matches(of)))
    }
    const of = "[data-over-keys]", Cf = 8;

    function wf(ff, tf, If) {
      const bf = (ff.top + ff.bottom) / 2;
      let ef = ff.bottom;
      for (let nf = 0; nf <= tf.length; nf++) {
        const If = ef - (ff.bottom - ff.top),
          Lf = tf.filter((tf => tf.left < ff.right && tf.right > ff.left && tf.top < ef + Cf && tf.bottom > If));
        if (0 === Lf.length) break;
        const nf = Lf.reduce(((ff, tf) => tf.top < ff.top ? tf : ff));
        if (nf.top < bf && nf.bottom < ff.bottom) return 0;
        ef = nf.top - Cf
      }
      const Lf = Math.ceil(ff.bottom - ef);
      return ff.top - Lf < If ? 0 : Lf
    }

    function Uf(ff) {
      const tf = ff.querySelector(".BottomMiddleElements"),
        If = tf ? Array.from(tf.querySelectorAll(of)) : [];
      if (0 === If.length || ff.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const ef = Array.from(ff.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(bf.f).filter((ff => null !== ff));
      for (const bf of If) {
        const ff = bf.getBoundingClientRect(),
          tf = parseFloat(bf.style.getPropertyValue("--over-keys-lift")) || 0,
          If = ff.width > 0 ? wf({
            left: ff.left,
            top: ff.top + tf,
            right: ff.right,
            bottom: ff.bottom + tf
          }, ef, 0) : 0;
        If !== tf && (0 === If ? bf.style.removeProperty("--over-keys-lift") : bf.style.setProperty("--over-keys-lift", `${If}px`))
      }
    }

    function Jf(ff, tf) {
      var If;
      const bf = null === (If = ff.querySelector(":scope > .AuraBarWrapper")) || void 0 === If ? void 0 : If.getBoundingClientRect();
      return (bf && bf.height > 0 ? bf.top : tf) - Lf
    }
    const rf = ".BottomScreenMessage, [data-passing-over-row]";

    function Tf(ff, tf, If, bf, ef) {
      const Lf = ff => ff.map((ff => ff.getBoundingClientRect())),
        nf = af({
          ...If,
          obstacles: Lf(If.obstacles.filter((ff => !ff.matches(rf))))
        }),
        Ef = tf.ownerDocument.defaultView,
        df = `${null===Ef||void 0===Ef?void 0:Ef.innerWidth}x${null===Ef||void 0===Ef?void 0:Ef.innerHeight}:${bf}:${Math.round(If.rowTop)}`,
        sf = ff.get(tf),
        Df = (null === sf || void 0 === sf ? void 0 : sf.at) === df ? (zf = sf.rise, uf = nf, null === zf ? uf : null === uf ? zf : Math.max(zf, uf)) : nf;
      var zf, uf;
      const Xf = af({
        ...If,
        besideBottom: null === Df ? If.besideBottom : If.rowTop - Df,
        obstacles: Lf(If.obstacles)
      });
      return ef && ff.set(tf, {
        at: df,
        rise: Df
      }), null !== Xf && void 0 !== Xf ? Xf : Df
    }

    function Of(ff, tf, If, bf) {
      var ef;
      return (null === tf || void 0 === tf ? void 0 : tf.shift) !== If.shift && ff.style.setProperty(bf.shift, `${If.shift}px`), (null === tf || void 0 === tf ? void 0 : tf.rise) !== If.rise && kf(ff, bf.riseClass, bf.rise, If.rise), (null !== (ef = null === tf || void 0 === tf ? void 0 : tf.shift) && void 0 !== ef ? ef : 0) !== If.shift
    }

    function kf(ff, tf, If, bf) {
      ff.classList.toggle(tf, null !== bf), null === bf ? ff.style.removeProperty(If) : ff.style.setProperty(If, `${bf}px`)
    }
  },
  11443: (ff, tf, If) => {
    If.d(tf, {
      e: () => sf,
      h: () => Df
    });
    var bf = If(11445),
      ef = If(4089),
      Lf = If(11452);
    const nf = new WeakMap,
      Ef = new WeakMap,
      af = new WeakMap,
      df = 1.9,
      sf = "(orientation: portrait) and (max-width: 600px)";

    function Df(ff) {
      zf(ff) && zf(ff)
    }

    function zf(ff) {
      var tf, If, Df;
      const zf = ff.documentElement,
        uf = zf.classList;
      if (!uf.contains("TouchHotbar") || !uf.contains("TouchHotbarKeysAbove") || bf.j.some((ff => uf.contains(ff))) || !1 !== (null === (tf = ff.defaultView) || void 0 === tf || null === (If = tf.matchMedia) || void 0 === If ? void 0 : If.call(tf, sf).matches)) return !1;
      const Xf = ff.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        of = null === Xf || void 0 === Xf ? void 0 : Xf.closest(".BottomMiddleElements"),
        Cf = null === Xf || void 0 === Xf ? void 0 : Xf.parentElement,
        wf = null === Cf || void 0 === Cf ? void 0 : Cf.querySelector(".HotBarGameItemsContainer");
      if (!Xf || !of || !Cf || !wf || of.classList.contains("TouchInventoryOpen") || Xf.querySelector("[data-pressing]")) return !1;
      const Uf = function(ff, tf) {
          const If = ff.getBoundingClientRect();
          if (0 === If.width) return null;
          const bf = [If, ...Array.from(ff.children).filter((ff => {
            const If = (0, Lf.g)(ff);
            return null !== If && !(0, Lf.l)(tf, If)
          })).map((ff => (0, Lf.c)(ff))).filter((ff => ff.width > 0))];
          return {
            left: Math.min(...bf.map((ff => ff.left))),
            top: Math.min(...bf.map((ff => ff.top))),
            right: Math.max(...bf.map((ff => ff.right))),
            bottom: Math.max(...bf.map((ff => ff.bottom)))
          }
        }(Xf, zf),
        Jf = Ef.get(of),
        rf = {
          shift: 0,
          rise: null
        };
      let Tf = 0;
      if (Uf) {
        var Of;
        const tf = wf.getBoundingClientRect(),
          If = Uf.right - Uf.left,
          Ef = Uf.bottom - Uf.top;
        rf.shift = (0, bf.S)({
          start: tf.left,
          end: tf.right,
          width: If,
          zoneRight: (0, bf.q)(ff)
        });
        const af = Cf.getBoundingClientRect().top,
          sf = (0, bf.n)(of, af),
          Df = (0, bf.A)(of).filter((ff => !ff.classList.contains("BottomScreenMessage"))),
          uf = tf.left + rf.shift;
        if (rf.rise = (0, bf.u)(nf, of, {
            left: uf,
            right: uf + If,
            height: Ef,
            rowTop: af,
            besideBottom: sf,
            obstacles: Df
          }, `${Math.round(tf.left)}+${rf.shift}:${Math.round(If)}x${Math.round(Ef)}`, (null !== (Of = null === Jf || void 0 === Jf ? void 0 : Jf.shift) && void 0 !== Of ? Of : 0) === rf.shift), (0, Lf.l)(zf, "shop") || (0, Lf.l)(zf, "bag")) {
          const tf = df * (0, ef.cb)(ff),
            If = null !== rf.rise ? af - rf.rise : af - bf.h - (Xf.classList.contains("NoAuraBar") ? 0 : tf);
          Tf = Math.round(af - bf.h - tf - If)
        }
      }
      return Ef.set(of, rf), (null !== (Df = af.get(of)) && void 0 !== Df ? Df : 0) !== Tf && (0 === Tf ? of.style.removeProperty("--touch-keys-above-moved-drop") : of.style.setProperty("--touch-keys-above-moved-drop", `${Tf}px`), af.set(of, Tf)), (0, bf.L)(of, Jf, rf, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  11461: (ff, tf, If) => {
    If.d(tf, {
      b: () => Bf,
      e: () => Vf
    });
    var bf = If(77),
      ef = If(28),
      Lf = If(11421),
      nf = If(4089),
      Ef = If(11450),
      af = If(5711),
      df = If(1297),
      sf = If(11445),
      Df = If(11452),
      zf = If(11443);
    const uf = 8,
      Xf = 10,
      of = 6.5;

    function Cf(ff) {
      var tf, If, bf, ef;
      const Lf = ff.querySelector(".BottomMiddleElements"),
        nf = null === Lf || void 0 === Lf || null === (tf = Lf.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === tf ? void 0 : tf.getBoundingClientRect();
      if (!Lf || !nf || 0 === nf.width || Lf.classList.contains("TouchInventoryOpen")) return;
      const af = null === (If = Lf.querySelector(":scope > .AuraBarWrapper")) || void 0 === If ? void 0 : If.getBoundingClientRect(),
        df = parseFloat(null !== (bf = null === (ef = ff.defaultView) || void 0 === ef ? void 0 : ef.getComputedStyle(ff.documentElement).fontSize) && void 0 !== bf ? bf : "") || 16,
        Df = [...(0, sf.A)(Lf), ...Array.from(Lf.querySelectorAll(sf.i)), ...Array.from(Lf.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((ff => ff.classList.contains("TouchInventoryKey") ? (0, Ef.f)(ff) : ff.getBoundingClientRect())).filter((ff => null !== ff && ff.right > ff.left && ff.bottom > ff.top)),
        zf = af && af.height > 0 ? null : function(ff) {
          let {
            slotsLeft: tf,
            slotsRight: If,
            slotsTop: bf,
            reach: ef,
            minRoom: Lf,
            boxes: nf
          } = ff, Ef = If + uf;
          for (const df of nf) df.left < If && df.right > tf && df.top < bf && df.bottom > bf - ef && (Ef = Math.min(Ef, df.left));
          const af = Math.floor(Ef - uf - tf);
          return af >= Lf ? af : null
        }({
          slotsLeft: nf.left,
          slotsRight: nf.right,
          slotsTop: nf.top,
          reach: of * df,
          minRoom: Xf * df,
          boxes: Df
        }),
        Cf = null === zf ? "" : `${zf}px`;
      Lf.style.getPropertyValue("--selected-name-room") !== Cf && (0, sf.O)(Lf, "NameOverSlots", "--selected-name-room", zf)
    }
    var wf = If(11468);

    function Uf(ff) {
      var tf, If, bf, ef;
      let Lf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tf => (0, sf.G)({
        ...ff,
        ...tf
      });
      if (ff.shopMoved) return {
        overSlots: !0,
        shift: (0, sf.S)({
          start: ff.slotsLeft,
          end: ff.slotsRight,
          width: ff.width,
          zoneRight: ff.zoneRight
        }),
        rise: null
      };
      const nf = null !== (tf = ff.endLift) && void 0 !== tf ? tf : 0,
        Ef = Math.min(null !== (If = ff.roomWidth) && void 0 !== If ? If : ff.width, ff.width),
        af = Math.min(null !== (bf = ff.roomHeight) && void 0 !== bf ? bf : ff.height, ff.height),
        df = nf > 0 || Ef !== ff.width || af !== ff.height,
        Df = {
          left: ff.endRight - Ef,
          right: ff.endRight,
          height: af,
          besideBottom: ff.endBottom,
          judge: df
        },
        zf = function(ff, tf, If, bf) {
          const ef = sf.d;
          return Tf(ff, tf, If, bf, ff.touchKeys, ef, (ff => ({
            left: tf.left - ef,
            top: ff - tf.height - ef,
            right: tf.right + ef,
            bottom: ff + ef
          })))
        }(ff, Df, Lf(Df), Lf);
      if (!df) return {
        overSlots: !1,
        shift: 0,
        rise: Jf(ff, rf(ff, Df, zf, Lf))
      };
      const uf = ff.endBottom - nf,
        Xf = null === zf ? uf : Math.min(uf, ff.rowTop - zf),
        of = {
          left: ff.endRight - ff.width,
          right: ff.endRight,
          height: ff.height,
          besideBottom: Xf
        },
        Cf = Xf === uf ? Lf(of) : null !== (ef = Lf(of)) && void 0 !== ef ? ef : Math.ceil(ff.rowTop - Xf);
      return {
        overSlots: !1,
        shift: 0,
        rise: Jf(ff, rf(ff, of, Cf, Lf))
      }
    }

    function Jf(ff, tf) {
      return null === tf ? null : Math.min(tf, Math.max(0, Math.floor(ff.rowTop - ff.height)))
    }

    function rf(ff, tf, If, bf) {
      var ef;
      const Lf = tf.right - Math.max(ff.width, Of);
      return Tf(ff, tf, If, bf, null !== (ef = ff.keyFaces) && void 0 !== ef ? ef : [], sf.h, (If => ({
        left: Lf,
        top: If - Math.max(ff.height, Of),
        right: tf.right,
        bottom: If
      })))
    }

    function Tf(ff, tf, If, bf, ef, Lf, nf) {
      return (0, sf.J)(If, ef, (If => nf(null === If ? tf.besideBottom : ff.rowTop - If)), (If => {
        var ef;
        const nf = If - Lf;
        return null !== (ef = bf({
          ...tf,
          besideBottom: nf,
          judge: !0
        })) && void 0 !== ef ? ef : Math.ceil(ff.rowTop - nf)
      }))
    }
    const Of = 36,
      kf = 6,
      Kf = new WeakMap,
      lf = new WeakMap;

    function Bf(ff) {
      let {
        inGame: tf = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Qf(ff) && Qf(ff), (0, zf.h)(ff), (0, wf.d)(ff), tf && (0, Df.k)(ff), (0, sf.z)(ff), Cf(ff)
    }

    function Qf(ff) {
      var tf, If, bf;
      const ef = ff.documentElement.classList,
        Lf = (0, Df.l)(ff.documentElement, "shop");
      if (!(0, sf.v)(ef) || Lf && (null === (tf = ff.defaultView) || void 0 === tf || null === (If = tf.matchMedia) || void 0 === If || !If.call(tf, df.h).matches)) return !1;
      const nf = ff.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Ef = null === nf || void 0 === nf ? void 0 : nf.parentElement,
        af = null === nf || void 0 === nf ? void 0 : nf.closest(".BottomMiddleElements"),
        zf = null === af || void 0 === af ? void 0 : af.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!nf || !Ef || !af || !zf || af.classList.contains("TouchInventoryOpen")) return !1;
      const uf = nf.getBoundingClientRect(),
        Xf = function(ff) {
          const tf = ff.querySelector(".BagKey"),
            If = tf.offsetHeight;
          if (0 === If) return null;
          const bf = ff.getBoundingClientRect(),
            ef = Math.max(0, tf.getBoundingClientRect().height - If);
          return {
            right: bf.right,
            bottom: bf.bottom - If - kf,
            lift: ef
          }
        }(Ef);
      if (0 === uf.width || null === Xf) return !1;
      const of = zf.getBoundingClientRect(), Cf = Ef.getBoundingClientRect().top, wf = Kf.get(af), Jf = (0, sf.A)(af), rf = Uf({
        slotsLeft: of.left,
        slotsRight: of.right,
        width: uf.width,
        height: uf.height,
        roomWidth: nf.offsetWidth || uf.width,
        roomHeight: nf.offsetHeight || uf.height,
        zoneRight: (0, sf.q)(ff),
        rowTop: Cf,
        obstacles: [],
        endRight: Xf.right,
        endBottom: Xf.bottom,
        endLift: Xf.lift,
        touchKeys: Sf(ff),
        keyFaces: Yf(ff),
        shopMoved: Lf
      }, (ff => {
        var tf, If;
        return (0, sf.u)(lf, af, {
          ...ff,
          rowTop: Cf,
          obstacles: Jf
        }, `end ${Math.round(Xf.bottom-ff.besideBottom)}:${Math.round(ff.right-ff.left)}x${Math.round(ff.height)}`, !(null !== (tf = ff.judge) && void 0 !== tf && tf) && !(null !== (If = null === wf || void 0 === wf ? void 0 : wf.overSlots) && void 0 !== If && If))
      }));
      Kf.set(af, rf), (null === wf || void 0 === wf ? void 0 : wf.overSlots) !== rf.overSlots && af.classList.toggle("ShopOverSlots", rf.overSlots);
      return (0, sf.L)(af, wf, rf, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (bf = null === wf || void 0 === wf ? void 0 : wf.overSlots) && void 0 !== bf && bf) !== rf.overSlots
    }

    function Yf(ff) {
      return Array.from(ff.querySelectorAll(Af)).flatMap((ff => {
        const tf = ff.firstElementChild ? (0, Ef.b)(ff) : null;
        return tf && tf.right > tf.left && tf.bottom > tf.top ? [tf] : []
      }))
    }
    const Af = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function Sf(ff) {
      return Array.from(ff.querySelectorAll(Af)).flatMap((ff => {
        const tf = ff.getBoundingClientRect();
        return tf.width > 0 && tf.height > 0 ? [(0, Lf.g)(tf)] : []
      }))
    }

    function Vf(ff, tf, If) {
      (0, bf.useLayoutEffect)((() => {
        var tf;
        const bf = null === (tf = ff.current) || void 0 === tf ? void 0 : tf.closest(".BottomMiddleElements");
        if (!bf || If) return;
        const Lf = new ResizeObserver((() => {
          Xf(!1)
        }));
        let Ef = "";
        const df = new MutationObserver((ff => {
            const tf = (0, wf.f)(ff[0].target);
            tf !== Ef && (Ef = tf, Xf(!1))
          })),
          Df = () => {
            Lf.disconnect(), df.disconnect();
            const ff = document.querySelector(".JoystickZone"),
              tf = null === ff || void 0 === ff ? void 0 : ff.querySelector(".Joystick");
            tf && (Ef = (0, wf.f)(tf), df.observe(tf, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const If of [ff, document.querySelector(".BottomRightElements"), bf, bf.querySelector(".HotBarGameItemsContainer"), ...(0, sf.A)(bf), ...bf.querySelectorAll(sf.i)]) If && Lf.observe(If)
          };
        let zf = null,
          uf = !1;
        const Xf = ff => {
            uf ||= ff, zf ??= requestAnimationFrame((() => {
              zf = null, uf && (uf = !1, Df()), Bf(document)
            }))
          },
          of = new MutationObserver((() => {
            Xf(!0)
          }));
        of.observe(bf, {
          childList: !0
        });
        for (const ff of (0, sf.E)(bf)) of.observe(ff, {
          childList: !0,
          subtree: !0
        });
        Bf(document), Df();
        const Cf = () => {
            Xf(!0)
          },
          Uf = [(0, ef.g)(nf.i, Cf), (0, ef.g)(af.e, Cf)],
          Jf = new MutationObserver((() => {
            Xf(!1)
          }));
        return ff.current && Jf.observe(ff.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          Jf.disconnect(), null !== zf && cancelAnimationFrame(zf), Lf.disconnect(), df.disconnect(), of.disconnect();
          for (const ff of Uf) ff()
        }
      }), [ff, tf, If])
    }
  },
  11468: (ff, tf, If) => {
    If.d(tf, {
      d: () => Cf,
      f: () => of
    });
    var bf = If(11421),
      ef = If(11445),
      Lf = If(11452),
      nf = If(11443),
      Ef = If(6206);
    const af = 36;

    function df(ff, tf, If, Lf) {
      var nf, Ef;
      let af = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ef.d;
      if (!tf) return {
        x: 0,
        y: 0
      };
      const df = {
        left: tf.left - af,
        top: tf.top - af,
        right: tf.right + af,
        bottom: tf.bottom + af
      };
      if (!(0, bf.k)(ff, df, 0)) return {
        x: 0,
        y: 0
      };
      const sf = [{
          x: 0,
          y: df.top - ff.bottom
        }, {
          x: 0,
          y: df.bottom - ff.top
        }, {
          x: df.left - ff.right,
          y: 0
        }, {
          x: df.right - ff.left,
          y: 0
        }].sort(((ff, tf) => Math.abs(ff.x) + Math.abs(ff.y) - (Math.abs(tf.x) + Math.abs(tf.y)))),
        Df = tf => ({
          left: ff.left + tf.x,
          top: ff.top + tf.y,
          right: ff.right + tf.x,
          bottom: ff.bottom + tf.y
        }),
        zf = ff => {
          const tf = Df(ff);
          return tf.left >= If.left && tf.top >= If.top && tf.right <= If.right && tf.bottom <= If.bottom
        },
        uf = null !== (nf = null !== (Ef = sf.find((ff => zf(ff) && (ff => !Lf.some((tf => (0, bf.k)(Df(ff), tf, 0))))(ff)))) && void 0 !== Ef ? Ef : sf.find(zf)) && void 0 !== nf ? nf : sf[0];
      return {
        x: Math.round(uf.x),
        y: Math.round(uf.y)
      }
    }

    function sf(ff, tf, If, Lf) {
      let nf = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ef.d;
      if (!tf || !(0, bf.k)(ff, {
          left: tf.left - nf,
          top: tf.top - nf,
          right: tf.right + nf,
          bottom: tf.bottom + nf
        }, 0)) return {
        x: 0,
        y: 0
      };
      const Ef = (0, ef.J)(Math.floor(tf.top - nf - ff.bottom), Lf, (tf => ({
        left: ff.left,
        top: ff.top + tf,
        right: ff.right,
        bottom: ff.bottom + tf
      })), (tf => Math.floor(tf - nf - ff.bottom)));
      return ff.top + Ef >= If.top ? {
        x: 0,
        y: Ef
      } : {
        x: 0,
        y: 0
      }
    }
    const Df = new WeakMap,
      zf = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function uf(ff, tf) {
      var If;
      const bf = `${tf.x},${tf.y}`;
      if ((null !== (If = Df.get(ff)) && void 0 !== If ? If : "0,0") !== bf) {
        Df.set(ff, bf);
        for (const [If, ef] of [
            [zf[0], 0 === tf.x ? "" : `${tf.x}px`],
            [zf[1], 0 === tf.y ? "" : `${tf.y}px`],
            [zf[2], "0,0" === bf ? "" : "1"]
          ]) "" === ef ? ff.style.removeProperty(If) : ff.style.setProperty(If, ef)
      }
    }
    const Xf = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function of(ff) {
      const {
        classList: tf,
        style: If
      } = ff, bf = tf.contains("Resting") || tf.contains("AutorunHome");
      return [tf.contains("Resting"), bf, If.display, If.width, bf ? If.transform : "" !== If.transform].join("|")
    }

    function Cf(ff) {
      var tf;
      const If = ff.documentElement.classList,
        bf = ff.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Df = null === bf || void 0 === bf ? void 0 : bf.closest(".BottomMiddleElements"),
        zf = null !== Df && void 0 !== Df ? Df : ff.querySelector(".BottomMiddleElements"),
        of = ff.defaultView,
        Cf = (0, Lf.l)(ff.documentElement, "shop"),
        wf = (0, ef.v)(If) && !Cf;
      if (!bf || !Df || !of || !If.contains("TouchHotbar") || Cf || !wf && (!If.contains("TouchHotbarKeysAbove") || !0 !== (null === (tf = of.matchMedia) || void 0 === tf ? void 0 : tf.call(of, nf.e).matches)) || "hidden" === getComputedStyle(bf).visibility) return void(zf && uf(zf, {
        x: 0,
        y: 0
      }));
      if (bf.closest(".InventoryOpen") || ff.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Uf = function(ff, tf) {
        const If = ff.querySelector(".JoystickZone .Joystick"),
          bf = null === If || void 0 === If ? void 0 : If.closest(".JoystickZone");
        if (!If || !bf) return null;
        const ef = If.classList.contains("Resting"),
          Lf = ef && ff.documentElement.classList.contains(Ef.e),
          nf = function(ff) {
            let {
              resting: tf,
              shown: If,
              placed: bf
            } = ff;
            return tf ? If ? "drawn" : "none" : If ? bf ? "hold" : "drawn" : "placeholder"
          }({
            resting: ef || If.classList.contains("AutorunHome"),
            shown: !Lf && "none" !== tf.getComputedStyle(If).display,
            placed: "" !== If.style.transform
          });
        if ("hold" === nf || "none" === nf) return "hold" === nf ? "hold" : null;
        const af = bf.getBoundingClientRect();
        if (0 === af.width || 0 === af.height) return null;
        const df = "drawn" === nf && (ef || If.classList.contains("AutorunHome")) ? function(ff, tf) {
          const If = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(ff.style.transform),
            bf = parseFloat(ff.style.width);
          if (!If || !(bf > 0)) return null;
          const ef = tf.left + Number(If[1]),
            Lf = tf.top + Number(If[2]);
          return {
            left: ef,
            top: Lf,
            right: ef + bf,
            bottom: Lf + bf
          }
        }(If, af) : null;
        if (df) return df;
        if ("drawn" === nf) {
          var sf;
          const ff = (null !== (sf = If.querySelector(".JoystickBase")) && void 0 !== sf ? sf : If).getBoundingClientRect();
          return ff.width > 0 ? {
            left: ff.left,
            top: ff.top,
            right: ff.right,
            bottom: ff.bottom
          } : null
        }
        const Df = parseFloat(If.style.width);
        if (!(Df > 0)) return null;
        const zf = af.left + .15 * tf.innerWidth,
          uf = af.top + .5 * tf.innerHeight;
        return {
          left: zf,
          top: uf,
          right: zf + Df,
          bottom: uf + Df
        }
      }(ff, of);
      if ("hold" === Uf) return;
      uf(Df, {
        x: 0,
        y: 0
      });
      const Jf = (0, Lf.c)(bf);
      if (0 === Jf.width) return;
      const rf = {
          left: Math.min(Jf.left, Jf.right - af),
          top: Math.min(Jf.top, Jf.bottom - af),
          right: Jf.right,
          bottom: Jf.bottom
        },
        Tf = ff.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        Of = Tf && "hidden" !== getComputedStyle(Tf).visibility ? (0, Lf.c)(Tf) : null,
        kf = Of && Of.width > 0 && Of.height > 0 ? [{
          left: Of.left,
          top: Math.min(Of.top, Of.bottom - af),
          right: Math.max(Of.right, Of.left + af),
          bottom: Of.bottom
        }] : [],
        Kf = wf ? (0, ef.A)(Df) : [],
        lf = kf.concat(Array.from(ff.querySelectorAll(Xf)).concat(Kf).flatMap((ff => {
          const tf = ff.getBoundingClientRect();
          return tf.width > 0 && tf.height > 0 ? [{
            left: tf.left,
            top: tf.top,
            right: tf.right,
            bottom: tf.bottom
          }] : []
        })));
      uf(Df, (wf ? sf : df)(rf, Uf, {
        left: 0,
        top: 0,
        right: of.innerWidth,
        bottom: of.innerHeight
      }, lf))
    }
  },
  11450: (ff, tf, If) => {
    If.d(tf, {
      b: () => zf,
      f: () => Df,
      g: () => of
    });
    var bf = If(77),
      ef = If(28),
      Lf = If(11421),
      nf = If(4089),
      Ef = If(11438),
      af = If(11429),
      df = If(5711);

    function sf(ff) {
      const tf = ff.getBoundingClientRect();
      return tf.width > 0 && tf.height > 0 ? (0, Lf.g)(tf) : null
    }

    function Df(ff) {
      if (ff.classList.contains("TouchInventoryKey") && ff.classList.contains("Hidden")) return null;
      const tf = ff.ownerDocument.documentElement.classList,
        If = ff.classList.contains("ShopKey") ? "HudHide-shop" : ff.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== If && (tf.contains(If) || tf.contains("HudHide-inventory")) ? null : sf(ff)
    }

    function zf(ff) {
      const tf = sf(ff),
        If = ff.firstElementChild;
      if (null === tf) return null;
      const {
        x: bf,
        y: ef
      } = (0, Lf.e)(tf), nf = If.offsetWidth / 2, Ef = If.offsetHeight / 2;
      return {
        left: bf - nf,
        top: ef - Ef,
        right: bf + nf,
        bottom: ef + Ef
      }
    }
    const uf = `.TouchInventoryKey, .TouchSprintKey, ${nf.e}`;

    function Xf(ff, tf) {
      const If = tf.map((tf => {
        const If = ff.ownerDocument.createElement("div");
        return If.className = `TouchSlotProbe TouchSlot${tf}`, {
          slot: tf,
          probe: If
        }
      }));
      ff.append(...If.map((ff => {
        let {
          probe: tf
        } = ff;
        return tf
      })));
      try {
        const bf = If.map((ff => {
          let {
            slot: tf,
            probe: If
          } = ff;
          return {
            slot: tf,
            face: sf(If)
          }
        }));
        if (bf.every((ff => {
            let {
              face: tf
            } = ff;
            return null === tf
          }))) return null;
        const ef = [...ff.querySelectorAll(":scope > .TouchKeyHit")].filter((ff => ff.classList.contains("BoostKey") || !tf.some((tf => ff.classList.contains(`TouchSlot${tf}`))))).map(zf),
          nf = [...ff.ownerDocument.querySelectorAll(uf)].map(Df);
        return function(ff, tf) {
          const If = [...tf],
            bf = [],
            ef = [];
          for (const {
              face: Ef,
              slot: df
            }
            of ff) null !== Ef && (If.some((ff => (0, Lf.k)(Ef, ff, af.e))) ? ef.push(df) : (bf.push(df), If.push(Ef)));
          const nf = [...bf, ...ef];
          return ff.map((ff => {
            let {
              slot: tf,
              face: If
            } = ff;
            return null === If ? tf : nf.shift()
          }))
        }(bf, [...ef, ...nf].filter((ff => null !== ff)))
      } finally {
        for (const {
            probe: ff
          }
          of If) ff.remove()
      }
    }

    function of(ff, tf) {
      const [If, Lf] = (0, bf.useState)((() => (0, Ef.h)(ff)));
      return (0, bf.useLayoutEffect)((() => {
        var If;
        const bf = tf.current;
        if (!bf) return;
        const af = (0, Ef.h)(ff),
          sf = () => {
            const ff = Xf(bf, af);
            Lf((tf => {
              const If = null !== ff && void 0 !== ff ? ff : tf.length === af.length ? tf : af;
              return If.join() === tf.join() ? tf : If
            }))
          };
        sf(), window.addEventListener("resize", sf);
        const Df = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(sf);
        null === Df || void 0 === Df || Df.observe(null !== (If = bf.closest(".BottomRightElements")) && void 0 !== If ? If : bf);
        const zf = [(0, ef.g)(nf.i, sf), (0, ef.g)(df.e, sf), (0, ef.g)(nf.u, sf)];
        return () => {
          window.removeEventListener("resize", sf), null === Df || void 0 === Df || Df.disconnect();
          for (const ff of zf) ff()
        }
      }), [ff, tf]), If.length === (0, Ef.h)(ff).length ? If : (0, Ef.h)(ff)
    }
  },
  11421: (ff, tf, If) => {
    If.d(tf, {
      B: () => df,
      E: () => Xf,
      G: () => Lf,
      e: () => ef,
      f: () => Ef,
      g: () => bf,
      j: () => of,
      k: () => uf,
      m: () => sf,
      n: () => nf,
      q: () => Cf,
      s: () => Df,
      v: () => af,
      z: () => zf
    });
    const bf = ff => ({
      left: ff.left,
      top: ff.top,
      right: ff.right,
      bottom: ff.bottom
    });

    function ef(ff) {
      return {
        x: (ff.left + ff.right) / 2,
        y: (ff.top + ff.bottom) / 2
      }
    }

    function Lf(ff) {
      return 0 === ff.length ? null : ff.reduce(((ff, tf) => ({
        left: Math.min(ff.left, tf.left),
        top: Math.min(ff.top, tf.top),
        right: Math.max(ff.right, tf.right),
        bottom: Math.max(ff.bottom, tf.bottom)
      })))
    }

    function nf(ff, tf) {
      const If = Math.max(0, (tf - (ff.right - ff.left)) / 2),
        bf = Math.max(0, (tf - (ff.bottom - ff.top)) / 2);
      return {
        left: ff.left - If,
        top: ff.top - bf,
        right: ff.right + If,
        bottom: ff.bottom + bf
      }
    }

    function Ef(ff, tf) {
      return tf.x >= ff.left && tf.x <= ff.right && tf.y >= ff.top && tf.y <= ff.bottom
    }

    function af(ff, tf, If) {
      let bf = null,
        Lf = 1 / 0;
      for (const {
          id: ef,
          box: nf
        }
        of tf) {
        const tf = (nf.right - nf.left) * (nf.bottom - nf.top);
        Ef(nf, ff) && tf < Lf && (Lf = tf, bf = ef)
      }
      if (null !== bf) return bf;
      let af = 1 / 0;
      for (const {
          id: df,
          box: sf
        }
        of tf) {
        if (!Ef(nf(sf, If), ff)) continue;
        const tf = ef(sf),
          Lf = Math.hypot(ff.x - tf.x, ff.y - tf.y);
        Lf < af && (af = Lf, bf = df)
      }
      return bf
    }

    function df(ff, tf, If) {
      return {
        left: If.left,
        top: If.top,
        right: ff - If.right,
        bottom: tf - If.bottom
      }
    }

    function sf(ff, tf, If, bf) {
      const ef = (ff, tf, If) => Math.max(Math.min(tf, 0), Math.min(Math.max(If, 0), ff));
      return {
        x: ef(tf, bf.left - ff.left, bf.right - ff.right),
        y: ef(If, bf.top - ff.top, bf.bottom - ff.bottom)
      }
    }

    function Df(ff, tf, If, bf, ef) {
      const Lf = ff.dx * bf + tf,
        nf = ff.dy * ef + If,
        Ef = ff => Math.max(-1, Math.min(1, ff));
      return {
        dx: Ef(Lf / bf),
        dy: Ef(nf / ef)
      }
    }

    function zf(ff, tf, If, bf) {
      return tf <= 0 || If <= 0 ? 1 : Math.max(.05, Math.min(1, ff / tf, bf / If))
    }

    function uf(ff, tf, If) {
      return Math.min(ff.right, tf.right) - Math.max(ff.left, tf.left) > If && Math.min(ff.bottom, tf.bottom) - Math.max(ff.top, tf.top) > If
    }

    function Xf(ff, tf) {
      const If = (ff, tf, If, bf) => tf - ff > bf - If ? If - ff > tf - bf ? bf - tf : If - ff : ff < If ? If - ff : tf > bf ? bf - tf : 0;
      return {
        x: If(ff.left, ff.right, tf.left, tf.right),
        y: If(ff.top, ff.bottom, tf.top, tf.bottom)
      }
    }

    function of(ff, tf, If) {
      return uf(ff, {
        left: 0,
        top: 0,
        right: tf,
        bottom: If
      }, 0)
    }

    function Cf(ff, tf) {
      let {
        avoid: If = null,
        bounds: bf = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, ef = 0, Lf = 1 / 0;
      return ff.forEach(((ff, nf) => {
        const Ef = tf.filter((tf => uf(ff, tf, 0))).length,
          af = null !== bf && (ff.left < bf.left || ff.top < bf.top || ff.right > bf.right || ff.bottom > bf.bottom),
          df = Ef + (If && uf(ff, If, 0) ? 1e3 : 0) + (af ? 1e6 : 0);
        df < Lf && (ef = nf, Lf = df)
      })), ef
    }
  },
  11413: (ff, tf, If) => {
    If.d(tf, {
      B: () => Tf,
      F: () => df,
      G: () => uf,
      K: () => zf,
      M: () => Df,
      d: () => Ef,
      h: () => rf,
      k: () => Jf,
      n: () => Uf,
      q: () => af,
      u: () => Xf,
      v: () => sf,
      x: () => Of
    });
    var bf = If(11421),
      ef = If(4013);
    const Lf = {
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
        ...Object.fromEntries(ef.G.map((ff => [ff, "menu"])))
      },
      nf = ff => ef.y.filter((tf => Lf[tf] === ff)),
      Ef = new Set(nf("cluster")),
      af = new Set(nf("inventory")),
      df = ff => "inventory" === ff || af.has(ff),
      sf = ff => {
        const tf = Lf[ff];
        return void 0 === tf ? [] : [tf, ...sf(tf)]
      },
      Df = ff => [ff, ...sf(ff)],
      zf = (ff, tf, If) => "bag" === ff && tf ? If("inventory") ? ["inventory"] : If("shop") ? [ff, "shop"] : [ff] : [ff],
      uf = (ff, tf, If, ef) => {
        const Lf = ff => {
          const Lf = tf[ff],
            {
              x: nf,
              y: Ef
            } = Lf && ef(ff) ? (0, bf.E)(Lf, If) : {
              x: 0,
              y: 0
            };
          return Lf && {
            left: Lf.left + nf,
            top: Lf.top + Ef,
            right: Lf.right + nf,
            bottom: Lf.bottom + Ef
          }
        };
        return ff.flatMap((ff => {
          const nf = tf[ff];
          if ("inventory" !== ff || !nf || nf.right - nf.left <= If.right - If.left && nf.bottom - nf.top <= If.bottom - If.top) return [ff];
          const [Ef, af] = [Lf("shop"), Lf("bag")];
          return Ef && af && !(0, bf.k)(Ef, af, 0) ? ["shop", "bag"].filter(ef) : [ff]
        }))
      },
      Xf = new Map([
        ["cluster", Ef],
        ["inventory", af]
      ]),
      of = ["cluster"],
      Cf = [...of, ...ef.y.filter((ff => !of.includes(ff) && !Lf[ff]))],
      wf = ff => [ff, ...nf(ff).flatMap(wf)],
      Uf = Cf.flatMap(wf).map((ff => ({
        id: ff,
        label: `hudLayout:${ff}`,
        ...ef.w[ff],
        parent: Lf[ff]
      }))),
      Jf = Object.fromEntries(Uf.map((ff => [ff.id, ff]))),
      rf = "data-hud-el";

    function Tf(ff, tf, If, bf) {
      const ef = If(function(ff, tf) {
          return "attack" !== ff || tf ? Jf[ff].label : "hudLayout:attackContext"
        }(ff, tf)),
        Lf = bf[ff];
      return Lf ? If("hudLayout:slotWithKey", {
        slot: ef,
        key: Lf
      }) : ef
    }

    function Of(ff, tf, If, bf) {
      return ff.map((ff => Tf(ff, tf, If, bf))).join(", ")
    }
  },
  11438: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef,
      d: () => Lf,
      g: () => ef,
      h: () => nf,
      l: () => zf,
      n: () => df,
      q: () => Df,
      u: () => sf,
      x: () => af
    });
    var bf = If(4013);
    const ef = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Lf = {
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

    function nf(ff) {
      return ff ? ["X"] : ["P", "X"]
    }
    const Ef = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: bf.G,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function af(ff, tf, If) {
      const bf = ff.querySelector(".InGameUi .TouchComponentsButtons");
      if (!bf) return Ef;
      const Lf = {},
        nf = {};
      for (const Ef of ef) {
        const ff = bf.querySelector(`.TouchSlot${Ef} > .TouchKey`);
        if (ff) {
          var af, df;
          Lf[Ef] = ff.cloneNode(!0);
          const tf = (null !== (af = null === (df = ff.querySelector(".TouchKeyLabel")) || void 0 === df ? void 0 : df.textContent) && void 0 !== af ? af : "").split(/\s+/).filter((ff => !/[\d\xd7]/.test(ff))).join(" ");
          tf && (nf[Ef] = tf)
        }
      }
      const sf = tf => {
          const If = ff.querySelector(`.InGameUi ${tf}`);
          return null !== If && !If.classList.contains("Hidden")
        },
        Df = [...ff.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((ff => ff.cloneNode(!0)));
      return {
        faces: Object.keys(Lf).length > 0 ? Lf : null,
        names: nf,
        shop: sf(".TouchInventoryKey.ShopKey"),
        bag: sf(".TouchInventoryKey.BagKey"),
        sprint: sf(".TouchSprintHit"),
        items: Df.length > 0 ? Df : null,
        rowIcons: tf,
        pinnedIcons: If
      }
    }

    function df(ff, tf) {
      const {
        faces: If
      } = ff;
      return null === If || ef.some((ff => Lf[ff] === tf && void 0 !== If[ff]))
    }

    function sf(ff, tf) {
      const If = {};
      for (const bf of [...nf(tf), "G"]) {
        const tf = ff.names[bf];
        tf && (If[Lf[bf]] = tf)
      }
      return If
    }

    function Df(ff, tf) {
      const {
        faces: If
      } = ff;
      if (null === If) return [];
      const bf = new Set(Object.keys(If).map((ff => Lf[ff])));
      return nf(tf).filter((ff => !bf.has(Lf[ff])))
    }

    function zf(ff, tf) {
      ff.replaceChildren(...[...tf.childNodes].map((ff => ff.cloneNode(!0))))
    }
  },
  11429: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      f: () => sf
    });
    var bf = If(11421),
      ef = If(11413),
      Lf = If(4013),
      nf = If(4073);
    const Ef = 2,
      af = new Set(["effects"]),
      df = (ff, tf, If) => {
        const bf = (0, ef.v)(tf).includes(ff) ? ff : (0, ef.v)(ff).includes(tf) ? tf : null;
        if (null === bf || "joystick" === bf || "chat" === bf) return !1;
        const Ef = bf === ff ? tf : ff;
        if ("menu" === bf) return (0, nf.y)(Ef, If.hudElements[Ef]);
        if ("hotbar" !== bf || !(0, ef.F)(Ef)) return !0;
        if ((0, Lf.M)(If.hudElements[Ef]) || (0, Lf.M)(If.hudElements.inventory)) return !1;
        return !(If.hudLocked.includes(Ef) || If.hudLocked.includes("inventory")) || (0, Lf.K)(If.hudElements.hotbar)
      };

    function sf(ff, tf, If, sf) {
      const Df = ff => (0, ef.M)(ff).some((ff => (0, Lf.s)(If.hudElements, ff) || (0, nf.u)(ff, If, sf)));
      if (Df(ff) || af.has(ff)) return [];
      const zf = ff => {
          var tf, bf;
          return "shop" === ff && 1 !== (null !== (tf = null === (bf = If.hudElements.bag) || void 0 === bf ? void 0 : bf[2]) && void 0 !== tf ? tf : 1) || (0, ef.M)(ff).some((ff => void 0 !== If.hudElements[ff]))
        },
        uf = ef.u.get(ff),
        Xf = tf.filter((tf => {
          let {
            id: If
          } = tf;
          return uf ? uf.has(If) && !Df(If) : If === ff
        })),
        of = new Set;
      for (const ef of tf) ef.id === ff || null !== uf && void 0 !== uf && uf.has(ef.id) || of.has(ef.id) || Df(ef.id) || af.has(ef.id) || Xf.some((ff => {
        let {
          id: tf,
          box: Lf
        } = ff;
        return !df(tf, ef.id, If) && (zf(tf) || zf(ef.id)) && (0, bf.k)(Lf, ef.box, Ef)
      })) && of.add(ef.id);
      return [...of]
    }
  },
  11169: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      f: () => bf
    });
    const bf = "controllerOpenKeyboard",
      ef = "controllerKeyboardVisible"
  },
  11282: (ff, tf, If) => {
    If.d(tf, {
      c: () => wf,
      g: () => Tf,
      i: () => rf,
      m: () => Jf,
      o: () => Of,
      q: () => kf
    });
    var bf = If(452),
      ef = If(77),
      Lf = If(1761),
      nf = If(1379),
      Ef = If(28),
      af = If(36),
      df = If(11276);
    const sf = "quickChatPhrases",
      Df = "quickChatCustomPhrasesChanged",
      zf = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      uf = ff => {
        if ("string" !== typeof ff) return null;
        const tf = ff.trim().slice(0, bf.Vc).trim();
        return "" === tf || tf.startsWith("/") ? null : tf
      },
      Xf = ff => {
        const tf = {};
        if (!Array.isArray(ff)) return tf;
        for (const If of ff) {
          if (!Array.isArray(If)) continue;
          const ff = df.f.find((ff => zf[ff] === If[0])),
            bf = uf(If[1]);
          void 0 !== ff && null !== bf && (tf[ff] = bf)
        }
        return tf
      };
    let of = Xf(af.l.getItem(sf));
    const Cf = () => {
      of = Xf(af.l.getItem(sf))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (ff => {
      ff.key !== af.l.userKeyToStorageKey(sf) && null !== ff.key || (Cf(), Ef.f.Os(Df, of))
    }));
    const wf = () => of,
      Uf = ff => {
        of = ff;
        const tf = (ff => df.f.flatMap((tf => {
          const If = ff[tf];
          return void 0 === If ? [] : [
            [zf[tf], If]
          ]
        })))(ff);
        0 === tf.length ? af.l.removeItem(sf) : af.l.setItem(sf, tf), Ef.f.Os(Df, ff)
      },
      Jf = (ff, tf, If) => {
        const bf = uf(tf),
          ef = {
            ...of
          };
        null === bf || bf === If ? delete ef[ff] : ef[ff] = bf, ef[ff] !== of [ff] && Uf(ef)
      },
      rf = ff => {
        if (void 0 !== of [ff]) {
          const tf = {
            ...of
          };
          delete tf[ff], Uf(tf)
        }
      },
      Tf = () => {
        Object.keys(of).length > 0 && Uf({})
      },
      Of = () => (0, Lf.f)(Df, of),
      kf = () => {
        const {
          t: ff
        } = (0, nf.B)(), tf = Of();
        return (0, ef.useMemo)((() => df.f.map((If => {
          var bf;
          return null !== (bf = tf[If]) && void 0 !== bf ? bf : ff(If)
        }))), [ff, tf])
      }
  },
  11276: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf,
      f: () => bf,
      h: () => ef
    });
    const bf = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const ef = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(ff) {
          return !(ff - this.lastSendMs < 2e3) && (this.lastSendMs = ff, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      Lf = (ff, tf, If) => {
        if (!ff.startsWith("/")) return [];
        const bf = [];
        for (let ef = tf.length - 1; ef >= 0 && bf.length < If; ef--) {
          const If = tf[ef].trim();
          If.startsWith(ff) && If !== ff && !bf.includes(If) && bf.push(If)
        }
        return bf
      }
  },
  11398: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef,
      e: () => af
    });
    var bf = If(22),
      ef = If(1628),
      Lf = If(99);
    const nf = {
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

    function Ef() {
      return (0, Lf.isMobile)() && "function" === typeof navigator.vibrate
    }
    const af = new class {
      constructor(ff) {
        this.deps = ff, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ff, tf) {
        var If;
        if (!this.deps.enabled()) return;
        const bf = nf[ff],
          ef = null !== tf && void 0 !== tf ? tf : bf.pattern;
        if (null === ef) return void console.warn("No vibration pattern for", ff);
        const Lf = this.deps.now();
        Lf - this.lastAnyAt < 40 && bf.priority < this.playingPriority || Lf - (null !== (If = this.lastAt.get(ff)) && void 0 !== If ? If : -1 / 0) < bf.minGapMs || Lf < this.playingUntil && bf.priority < this.playingPriority || (this.lastAt.set(ff, Lf), this.lastAnyAt = Lf, this.playingUntil = Lf + ef.reduce(((ff, tf) => ff + tf), 0), this.playingPriority = bf.priority, this.deps.vibrate(ef))
      }
    }({
      vibrate: ff => {
        navigator.vibrate([...ff])
      },
      now: () => performance.now(),
      enabled: () => Ef() && bf.c.get("isTouchScreen") && bf.c.get("clientEscMenuOptions").vibration && !(0, ef.g)()
    })
  },
  11391: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      g: () => nf,
      i: () => Ef,
      k: () => af
    });
    var bf = If(28);
    const ef = "touchSprintChanged";
    let Lf = !0;

    function nf() {
      return Lf
    }

    function Ef(ff) {
      ff !== Lf && (Lf = ff, bf.f.Os(ef, ff))
    }

    function af(ff, tf) {
      return null !== ff && null !== tf && ff > tf
    }
  },
  11267: (ff, tf, If) => {
    function bf(ff, tf) {
      return !ff.hidden && (tf || !ff.isRewardedAd)
    }

    function ef(ff) {
      return "object" === typeof ff ? ff.option : ff
    }

    function Lf(ff, tf) {
      var If;
      if ("dropdown" === (null === (If = ff.userInput) || void 0 === If ? void 0 : If.type) && "object" === typeof ff.userInput.dropdownOptions[0]) {
        for (const If of ff.userInput.dropdownOptions)
          if (ef(If) === tf) return "object" === typeof If ? If.cost : ff.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ff, "input:", tf)
      }
      return ff.cost
    }

    function nf(ff, tf, If) {
      var bf;
      const ef = null !== (bf = If.excludedPlayers) && void 0 !== bf ? bf : [tf];
      return ff.filter((ff => !ef.includes(ff)))
    }
    If.d(tf, {
      d: () => Lf,
      e: () => ef,
      f: () => nf,
      g: () => bf
    })
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);